<template>
  <view class="hx-viz hx-viz-spark" :style="rootStyle" role="img" :aria-label="summary">
    <view v-if="labelText || showLast" class="hx-viz-spark-head" aria-hidden="true">
      <text v-if="labelText" class="hx-viz-label">{{ labelText }}</text>
      <text v-if="showLast" class="hx-viz-spark-last">{{ lastText }}</text>
    </view>
    <view
      v-if="isEmpty"
      class="hx-viz-empty hx-viz-spark-empty"
      :style="{ height: dims.h + 'px' }"
      aria-hidden="true"
      >暂无数据</view
    >
    <view v-else class="hx-viz-spark-body" :style="{ height: dims.h + 'px' }" aria-hidden="true">
      <view v-if="hasShape" class="hx-viz-spark-layer" :style="layerStyle" />
      <view v-for="(dot, i) in dots" :key="i" class="hx-viz-dot" :style="dot.style" />
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";

type SparkTone = "default" | "success" | "warning" | "danger" | "info";
const props = defineProps<{
  values: number[];
  label?: string;
  unit?: string;
  precision?: number;
  tone?: SparkTone;
  height?: number;
  width?: number;
  showLast?: boolean;
}>();

// 折线/面积由脚本生成只含白色几何的 SVG，经 data URI 作为 CSS mask 交给
// background-color 上色：颜色因此始终来自 --hn-* 主题变量（暗色自动切换），
// 模板只出现 view/text，不依赖浏览器 DOM 或原始 <svg> 标签。
const VIEW = 100;
const PAD_X = 2;
const PAD_Y = 5;
const TONE_COLORS: Record<SparkTone, string> = {
  default: "var(--hn-accent)",
  success: "var(--hn-success)",
  warning: "var(--hn-warning)",
  danger: "var(--hn-danger)",
  info: "var(--hn-violet)",
};

function clampNum(value: unknown, fallback: number, min: number, max: number) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}
function formatNumber(value: number, precision: number) {
  if (!Number.isFinite(value)) return "—";
  const fixed = value.toFixed(precision);
  const negative = Number(fixed) < 0;
  const body = fixed.startsWith("-") ? fixed.slice(1) : fixed;
  const [whole, decimal] = body.split(".");
  return (negative ? "-" : "") + whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (decimal ? "." + decimal : "");
}
function withUnit(text: string, unit?: string) {
  const suffix = typeof unit === "string" ? unit.trim() : "";
  if (!suffix) return text;
  return /^[%％]$/.test(suffix) ? text + suffix : text + " " + suffix;
}
function autoPrecision(maxAbs: number) {
  if (maxAbs >= 100) return 0;
  if (maxAbs >= 10) return 1;
  if (maxAbs >= 1) return 2;
  return 3;
}

const dims = computed(() => ({
  h: Math.round(clampNum(props.height, 40, 20, 200)),
  w: Number.isFinite(Number(props.width)) && Number(props.width) > 0 ? Math.round(clampNum(props.width, 0, 40, 1200)) : 0,
}));
const precision = computed(() => {
  if (props.precision != null && Number.isFinite(Number(props.precision))) {
    return Math.round(clampNum(props.precision, 0, 0, 6));
  }
  return autoPrecision(model.value.maxAbs);
});
const color = computed(() => TONE_COLORS[props.tone && props.tone in TONE_COLORS ? props.tone : "default"]);
const labelText = computed(() => (typeof props.label === "string" ? props.label.trim() : ""));
const name = computed(() => labelText.value || "趋势");

const model = computed(() => {
  const raw = Array.isArray(props.values) ? props.values : [];
  const points = raw.map((value, index) => ({
    index,
    value: typeof value === "number" && Number.isFinite(value) ? value : null,
  }));
  const finite = points.filter((point): point is { index: number; value: number } => point.value !== null);
  if (!finite.length) {
    return {
      empty: true,
      count: 0,
      maxAbs: 0,
      last: 0,
      min: 0,
      max: 0,
      svg: "",
      dots: [] as { x: number; y: number }[],
    };
  }
  // 用循环求极值：序列可能很长，避免 Math.min(...array) 触发参数个数上限。
  let min = finite[0].value;
  let max = finite[0].value;
  let maxAbs = 0;
  for (const point of finite) {
    if (point.value < min) min = point.value;
    if (point.value > max) max = point.value;
    const abs = Math.abs(point.value);
    if (abs > maxAbs) maxAbs = abs;
  }
  const total = raw.length;
  const xOf = (index: number) => (total > 1 ? PAD_X + (index / (total - 1)) * (VIEW - 2 * PAD_X) : VIEW / 2);
  const yOf = (value: number) =>
    max === min ? VIEW / 2 : PAD_Y + (1 - (value - min) / (max - min)) * (VIEW - 2 * PAD_Y);
  const line: string[] = [];
  const area: string[] = [];
  const isolated: { x: number; y: number }[] = [];
  let run: { x: number; y: number }[] = [];
  const flush = () => {
    if (run.length === 1) {
      // 孤立点（前后都是非有限值）没有线段可画，用圆点标出，避免这一格数据不可见。
      isolated.push(run[0]);
    } else if (run.length >= 2) {
      const coords = run.map((point) => `${point.x.toFixed(2)},${point.y.toFixed(2)}`);
      line.push("M" + coords.join(" L"));
      area.push("M" + coords[0] + " L" + coords.slice(1).join(" L") + ` L${run[run.length - 1].x.toFixed(2)},${VIEW} L${run[0].x.toFixed(2)},${VIEW} Z`);
    }
    run = [];
  };
  for (const point of points) {
    if (point.value === null) flush();
    else run.push({ x: xOf(point.index), y: yOf(point.value) });
  }
  flush();
  const shapes = [];
  if (area.length) shapes.push(`<path d="${area.join(" ")}" fill="#000" fill-opacity="0.16"/>`);
  if (line.length) {
    shapes.push(
      `<path d="${line.join(" ")}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`,
    );
  }
  const last = finite[finite.length - 1];
  const lastPoint = { x: xOf(last.index), y: yOf(last.value) };
  const dots = isolated.some((point) => point.x === lastPoint.x && point.y === lastPoint.y)
    ? isolated
    : [...isolated, lastPoint];
  return {
    empty: false,
    count: finite.length,
    maxAbs,
    last: last.value,
    min,
    max,
    svg: shapes.length
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW} ${VIEW}" preserveAspectRatio="none">${shapes.join("")}</svg>`
      : "",
    dots,
  };
});
const isEmpty = computed(() => model.value.empty);
const hasShape = computed(() => !!model.value.svg);

const maskStyle = computed(() => {
  const image = model.value.svg ? `url("data:image/svg+xml,${encodeURIComponent(model.value.svg)}")` : "none";
  return {
    backgroundColor: color.value,
    WebkitMaskImage: image,
    maskImage: image,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "0 0",
    maskPosition: "0 0",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  };
});
const layerStyle = computed(() => maskStyle.value);
const dots = computed(() =>
  model.value.dots.map((point) => ({
    style: { left: point.x.toFixed(3) + "%", top: point.y.toFixed(3) + "%", backgroundColor: color.value },
  })),
);
const lastText = computed(() => {
  if (isEmpty.value) return "—";
  return withUnit(formatNumber(model.value.last, precision.value), props.unit);
});
const summary = computed(() => {
  if (isEmpty.value) return `${name.value}：暂无数据`;
  const p = precision.value;
  const latest = withUnit(formatNumber(model.value.last, p), props.unit);
  if (model.value.count === 1) return `${name.value}：仅 1 个有效数据点，${latest}`;
  const low = withUnit(formatNumber(model.value.min, p), props.unit);
  const high = withUnit(formatNumber(model.value.max, p), props.unit);
  return `${name.value}：${model.value.count} 个有效数据点，最新 ${latest}，最低 ${low}，最高 ${high}`;
});
const rootStyle = computed(() => ({
  width: dims.value.w ? dims.value.w + "px" : "100%",
  maxWidth: "100%",
}));
</script>
