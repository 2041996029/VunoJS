<template>
  <view class="hx-viz hx-viz-area" role="img" :aria-label="chart.summary">
    <view class="hx-viz-head" aria-hidden="true">
      <text class="hx-viz-title">{{ chart.title }}</text>
      <text v-if="chart.unitText" class="hx-viz-unit">单位：{{ chart.unitText }}</text>
    </view>
    <view
      v-if="chart.empty"
      class="hx-viz-empty hx-viz-area-empty"
      :style="{ minHeight: heightPx + 'px' }"
      aria-hidden="true"
      >暂无数据</view
    >
    <template v-else>
      <view class="hx-viz-area-body">
        <view class="hx-viz-yaxis" :style="{ height: heightPx + 'px' }" aria-hidden="true">
          <text
            v-for="(t, i) in chart.ticks"
            :key="'y' + i"
            class="hx-viz-ytick"
            :style="{ bottom: t.bottom + '%' }"
            >{{ t.text }}</text
          >
        </view>
        <view class="hx-viz-area-main">
          <view class="hx-viz-plot" :style="{ height: heightPx + 'px' }">
            <view class="hx-viz-plot-inner">
              <view
                v-for="(t, i) in chart.ticks"
                :key="'g' + i"
                class="hx-viz-gridline"
                :style="{ bottom: t.bottom + '%' }"
              />
              <view v-for="s in chart.layers" :key="s.key" class="hx-viz-area-layer" :style="s.layerStyle" />
              <view v-for="m in chart.markers" :key="m.key" class="hx-viz-dot" :style="m.style" />
            </view>
          </view>
          <view v-if="chart.xTicks.length" class="hx-viz-xaxis" aria-hidden="true">
            <text
              v-for="t in chart.xTicks"
              :key="t.key"
              class="hx-viz-xtick"
              :class="{
                'hx-viz-xtick-start': t.align === 'start',
                'hx-viz-xtick-end': t.align === 'end',
                'hx-viz-xtick-minor': t.minor,
              }"
              :style="{ left: t.left + '%' }"
              >{{ t.text }}</text
            >
          </view>
        </view>
      </view>
      <view v-if="showLegend !== false && chart.legend.length" class="hx-viz-legend" aria-hidden="true">
        <view v-for="item in chart.legend" :key="item.key" class="hx-viz-legend-item">
          <view class="hx-viz-swatch" :style="{ backgroundColor: item.color }" />
          <text class="hx-viz-legend-text">{{ item.name }}</text>
        </view>
      </view>
    </template>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";

type AreaSeries = { name: string; values: number[]; color?: string };
// Vue 会把缺省的 Boolean prop 转成 false，因此“默认显示”的开关必须显式 withDefaults。
const props = withDefaults(
  defineProps<{
    series: AreaSeries[];
    labels?: string[];
    label: string;
    height?: number;
    unit?: string;
    precision?: number;
    showLegend?: boolean;
  }>(),
  { showLegend: true },
);

// 每个系列先生成只含白色几何的 SVG，再经 data URI 作为 CSS mask，由 background-color
// 取主题变量上色：暗色主题随 --hn-* 自动切换，几何与颜色分离，模板仅使用 view/text。
// 面积图只支持一张画布宽度；ranges 由宿主切换 series/labels 实现（组件保持无状态）。
const PALETTE = ["var(--hn-accent)", "var(--hn-violet)", "var(--hn-success)", "var(--hn-warning)", "var(--hn-danger)"];
const VIEW_W = 1000;
const VIEW_H = 300;
const X_PAD = 0.8;
const Y_PAD = 1.5;
const COLOR_PATTERN = /^(?:#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|(?:rgb|rgba|hsl|hsla)\(\s*[0-9.%\s,/+-]+\)|var\(--hn-[a-z0-9-]+\))$/;

function safeColor(value: unknown, fallback: string) {
  const color = typeof value === "string" ? value.trim() : "";
  return color && COLOR_PATTERN.test(color) ? color : fallback;
}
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
// 取 1 / 2 / 2.5 / 5 / 10 × 10^n 的“整齐”刻度，避免 y 轴出现 37.4 之类的边界。
function tickStep(range: number, count: number) {
  const raw = range / count;
  if (!(raw > 0) || !Number.isFinite(raw)) return 1;
  const exponent = Math.floor(Math.log10(raw));
  const fraction = raw / 10 ** exponent;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10;
  return nice * 10 ** exponent;
}
function decimalsOf(step: number) {
  let digits = 0;
  while (digits < 6 && Math.abs(step * 10 ** digits - Math.round(step * 10 ** digits)) > 1e-7) digits += 1;
  return digits;
}
function maskStyle(svg: string, color: string) {
  const image = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return {
    backgroundColor: color,
    WebkitMaskImage: image,
    maskImage: image,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "0 0",
    maskPosition: "0 0",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  };
}

const heightPx = computed(() => Math.round(clampNum(props.height, 220, 120, 520)));

const chart = computed(() => {
  const title = typeof props.label === "string" && props.label.trim() ? props.label.trim() : "趋势图";
  const unitText = typeof props.unit === "string" ? props.unit.trim() : "";
  const labels = Array.isArray(props.labels) ? props.labels.map((item) => String(item ?? "").trim()) : [];
  const source: AreaSeries[] = Array.isArray(props.series) ? props.series : [];
  const normalized = source.map((item, index) => ({
    name: typeof item?.name === "string" && item.name.trim() ? item.name.trim() : `系列 ${index + 1}`,
    color: safeColor(item?.color, PALETTE[index % PALETTE.length]),
    values: Array.isArray(item?.values)
      ? item.values.map((value) => (typeof value === "number" && Number.isFinite(value) ? value : null))
      : [],
  }));
  const active = normalized.filter((item) => item.values.some((value) => value !== null));
  const pointCount = Math.max(labels.length, ...active.map((item) => item.values.length), 0);
  if (!active.length || pointCount === 0) {
    return {
      title,
      unitText,
      empty: true,
      ticks: [] as { value: number; text: string; bottom: number }[],
      xTicks: [] as { key: string; text: string; left: number; align: "start" | "center" | "end"; minor: boolean }[],
      layers: [] as { key: string; layerStyle: Record<string, string> }[],
      drawn: [] as { key: string; name: string; color: string; last: number; maxValue: number }[],
      markers: [] as { key: string; style: Record<string, string> }[],
      legend: [] as { key: string; name: string; color: string }[],
      summary: `${title}：暂无数据`,
    };
  }
  // 含 0 基线的极值用循环求：长序列（如 24h 高频点）不会触发 Math.min(...array) 的参数上限。
  let min = 0;
  let max = 0;
  for (const item of active) {
    for (const value of item.values) {
      if (value === null) continue;
      if (value < min) min = value;
      if (value > max) max = value;
    }
  }
  const allZero = !(max > 0) && !(min < 0);
  let lo = 0;
  let hi = 1;
  let step = 1;
  if (!allZero && min < 0) {
    step = tickStep(max - min, 4);
    lo = Math.floor(min / step + 1e-9) * step;
    hi = Math.ceil(max / step - 1e-9) * step;
    if (hi <= lo) hi = lo + step;
  } else if (!allZero) {
    step = tickStep(max, 4);
    lo = 0;
    hi = Math.ceil(max / step - 1e-9) * step;
  }
  const span = hi - lo;
  const intervals = Math.max(1, Math.round(span / step));
  const requested =
    props.precision != null && Number.isFinite(Number(props.precision))
      ? Math.round(clampNum(props.precision, 0, 0, 6))
      : 0;
  // 用户精度作为下限：数据很小时自动补足小数位，避免所有刻度格式化后挤成同一个数字。
  const precision = Math.max(requested, allZero ? 0 : Math.min(6, decimalsOf(step)));
  const yTop = (value: number) => Y_PAD + (1 - (value - lo) / span) * (100 - 2 * Y_PAD);
  const ticks: { value: number; text: string; bottom: number }[] = [];
  for (let i = 0; i <= intervals; i++) {
    const value = i === intervals ? hi : lo + i * step;
    const text = formatNumber(value, precision);
    if (ticks.length && ticks[ticks.length - 1].text === text) continue;
    ticks.push({ value, text, bottom: +(100 - yTop(value)).toFixed(4) });
  }
  const xTicks: { key: string; text: string; left: number; align: "start" | "center" | "end"; minor: boolean }[] = [];
  if (labels.length) {
    const count = Math.min(5, pointCount);
    const picked: { key: string; text: string; raw: number }[] = [];
    for (let k = 0; k < count; k++) {
      const index = pointCount === 1 ? 0 : Math.round((k * (pointCount - 1)) / (count - 1));
      if (picked.some((item) => item.key === "x" + index)) continue;
      const raw = pointCount > 1 ? X_PAD + (index / (pointCount - 1)) * (100 - 2 * X_PAD) : 50;
      const text = labels[index] || "";
      if (text) picked.push({ key: "x" + index, text, raw });
    }
    picked.forEach((item, i) => {
      xTicks.push({
        key: item.key,
        text: item.text,
        left: +item.raw.toFixed(3),
        align: item.raw <= 1 ? "start" : item.raw >= 99 ? "end" : "center",
        minor: picked.length >= 4 && i % 2 === 1,
      });
    });
  }
  const baseY = yTop(0);
  const markers: { key: string; style: Record<string, string> }[] = [];
  const drawn = active.map((item, seriesIndex) => {
    const values = Array.from({ length: pointCount }, (_, i) => (i < item.values.length ? item.values[i] : null));
    const xPct = (index: number) => (pointCount > 1 ? X_PAD + (index / (pointCount - 1)) * (100 - 2 * X_PAD) : 50);
    const svgX = (pct: number) => (pct * 10).toFixed(2);
    const svgY = (pct: number) => (pct * 3).toFixed(2);
    const line: string[] = [];
    const area: string[] = [];
    let run: { index: number; value: number }[] = [];
    const flush = () => {
      if (run.length >= 2) {
        const points = run.map((p) => `${svgX(xPct(p.index))},${svgY(yTop(p.value))}`);
        line.push("M" + points.join(" L"));
        area.push(
          `M${svgX(xPct(run[0].index))},${svgY(baseY)} L${points.join(" L")} L${svgX(xPct(run[run.length - 1].index))},${svgY(baseY)} Z`,
        );
      } else if (run.length === 1) {
        // 连续区间只有一个点时折线画不出长度：用 DOM 圆点标记，位置与 mask 坐标一致。
        const point = run[0];
        markers.push({
          key: `m${seriesIndex}-${point.index}`,
          style: {
            left: xPct(point.index).toFixed(3) + "%",
            top: yTop(point.value).toFixed(3) + "%",
            backgroundColor: item.color,
          },
        });
      }
      run = [];
    };
    for (let i = 0; i < values.length; i++) {
      const value = values[i];
      if (value === null) flush();
      else run.push({ index: i, value });
    }
    flush();
    const shapes: string[] = [];
    if (area.length) shapes.push(`<path d="${area.join(" ")}" fill="#000" fill-opacity="0.16"/>`);
    if (line.length) {
      shapes.push(
        `<path d="${line.join(" ")}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`,
      );
    }
    const svg = shapes.length
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" preserveAspectRatio="none">${shapes.join("")}</svg>`
      : "";
    let lastValue = 0;
    let peak = -Infinity;
    // active 已保证至少一个有限值，循环结束后 peak 必为有限数（负值序列也取真实最大值而非 0）。
    for (const value of item.values) {
      if (value === null) continue;
      lastValue = value;
      if (value > peak) peak = value;
    }
    return {
      key: `s${seriesIndex}`,
      name: item.name,
      color: item.color,
      last: lastValue,
      maxValue: peak,
      layerStyle: svg ? maskStyle(svg, item.color) : null,
    };
  });
  const parts = drawn.map((item) => {
    const latest = withUnit(formatNumber(item.last, precision), unitText);
    const peak = withUnit(formatNumber(item.maxValue, precision), unitText);
    return `${item.name}最新 ${latest}，最高 ${peak}`;
  });
  return {
    title,
    unitText,
    empty: false,
    ticks,
    xTicks,
    layers: drawn.filter((item) => item.layerStyle).map((item) => ({ key: item.key, layerStyle: item.layerStyle as Record<string, string> })),
    drawn,
    markers,
    legend: drawn.map((item) => ({ key: item.key, name: item.name, color: item.color })),
    summary: `${title}：共 ${pointCount} 个数据点。${parts.join("；")}`,
  };
});
</script>
