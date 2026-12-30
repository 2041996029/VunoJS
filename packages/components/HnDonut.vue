<template>
  <view class="hx-viz hx-viz-donut" role="img" :aria-label="model.summary">
    <view class="hx-viz-head" aria-hidden="true">
      <text class="hx-viz-title">{{ model.title }}</text>
      <text v-if="model.unitText" class="hx-viz-unit">单位：{{ model.unitText }}</text>
    </view>
    <view v-if="model.empty" class="hx-viz-empty hx-viz-donut-empty" aria-hidden="true">暂无数据</view>
    <view v-else class="hx-viz-donut-body">
      <view
        class="hx-viz-donut-ring"
        :class="{ 'hx-viz-donut-track': model.total <= 0 }"
        :style="ringStyle"
        aria-hidden="true"
      >
        <view class="hx-viz-donut-hole">
          <text class="hx-viz-donut-caption">总计</text>
          <text class="hx-viz-donut-total" :style="{ fontSize: totalFont + 'px' }">{{ model.totalText }}</text>
          <text v-if="model.unitText" class="hx-viz-donut-unit">{{ model.unitText }}</text>
        </view>
      </view>
      <view v-if="showLegend !== false" class="hx-viz-donut-legend" aria-hidden="true">
        <view
          v-for="(row, i) in model.rows"
          :key="i"
          class="hx-viz-donut-item"
          :class="{ 'hx-viz-zero': row.zero }"
        >
          <view class="hx-viz-swatch" :style="{ backgroundColor: row.color }" />
          <text class="hx-viz-donut-name">{{ row.label }}</text>
          <text class="hx-viz-donut-value">{{ row.valueText }}</text>
          <text class="hx-viz-donut-pct">{{ row.pctText }}</text>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";

type DonutTone = "default" | "success" | "warning" | "danger" | "info";
type DonutSegment = { label: string; value: number; color?: string; tone?: DonutTone };
// Vue 会把缺省的 Boolean prop 转成 false，图例默认显示需显式 withDefaults。
const props = withDefaults(
  defineProps<{
    segments: DonutSegment[];
    label: string;
    size?: number;
    unit?: string;
    precision?: number;
    showLegend?: boolean;
  }>(),
  { showLegend: true },
);

// 环形只用 conic-gradient + 主题色 token（无 SVG、图片或第三方图表库）；
// 图例以“色块 + 名称 + 数值 + 占比”表达，零值分段弱化但不隐藏。颜色由宿主传入时
// 仅接受 hex / rgb() / hsl() / var(--hn-*) 形式，其余回退到主题色板，避免注入外部 URL。
const PALETTE = ["var(--hn-accent)", "var(--hn-violet)", "var(--hn-success)", "var(--hn-warning)", "var(--hn-danger)"];
const TONE_COLORS: Record<DonutTone, string> = {
  default: "var(--hn-accent)",
  success: "var(--hn-success)",
  warning: "var(--hn-warning)",
  danger: "var(--hn-danger)",
  info: "var(--hn-violet)",
};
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
function autoPrecision(maxAbs: number) {
  if (maxAbs >= 100) return 0;
  if (maxAbs >= 10) return 1;
  if (maxAbs >= 1) return 2;
  return 3;
}
// 占比最多保留 1 位小数并去掉 .0；极小非零值显示 <0.1%，零值固定 0%，避免“看起来是零”。
function formatPercent(pct: number) {
  if (!Number.isFinite(pct) || pct <= 0) return "0%";
  if (pct >= 99.95) return "100%";
  if (pct < 0.1) return "<0.1%";
  const rounded = Math.round(pct * 10) / 10;
  return (rounded >= 100 ? "100" : rounded.toFixed(1).replace(/\.0$/, "")) + "%";
}
function round3(value: number) {
  return Math.round(value * 1000) / 1000;
}

const sizePx = computed(() => Math.round(clampNum(props.size, 148, 96, 280)));
const totalFont = computed(() => Math.round(clampNum(sizePx.value * 0.14, 19, 11, 28)));

const model = computed(() => {
  const title = typeof props.label === "string" && props.label.trim() ? props.label.trim() : "占比";
  const unitText = typeof props.unit === "string" ? props.unit.trim() : "";
  const source: DonutSegment[] = Array.isArray(props.segments) ? props.segments : [];
  const normalized = source.map((segment, index) => {
    const numeric = Number(segment?.value);
    const value = Number.isFinite(numeric) && numeric > 0 ? numeric : 0;
    const toneColor =
      typeof segment?.tone === "string" && segment.tone in TONE_COLORS
        ? TONE_COLORS[segment.tone as DonutTone]
        : undefined;
    return {
      label:
        typeof segment?.label === "string" && segment.label.trim() ? segment.label.trim() : `分段 ${index + 1}`,
      value,
      color: safeColor(segment?.color, toneColor || PALETTE[index % PALETTE.length]),
    };
  });
  const total = normalized.reduce((sum, item) => sum + item.value, 0);
  const maxAbs = Math.max(total, ...normalized.map((item) => item.value), 0);
  const requested =
    props.precision != null && Number.isFinite(Number(props.precision))
      ? Math.round(clampNum(props.precision, 0, 0, 6))
      : autoPrecision(maxAbs);
  const zeroText = withUnit(formatNumber(0, requested), unitText);
  if (!normalized.length) {
    return {
      title,
      unitText,
      empty: true,
      total: 0,
      totalText: "0",
      rows: [] as { label: string; color: string; zero: boolean; valueText: string; pctText: string }[],
      stops: [] as string[],
      summary: `${title}：暂无数据`,
    };
  }
  if (total <= 0) {
    const rows = normalized.map((item) => ({ label: item.label, color: item.color, zero: true, valueText: zeroText, pctText: "0%" }));
    return {
      title,
      unitText,
      empty: false,
      total: 0,
      totalText: formatNumber(0, requested),
      rows,
      stops: [] as string[],
      summary: `${title}：总计 0。` + rows.map((row) => `${row.label} ${row.valueText}，占 0%`).join("；"),
    };
  }
  let accumulated = 0;
  const stops: string[] = [];
  const rows = normalized.map((item) => {
    const start = (accumulated / total) * 100;
    accumulated += item.value;
    const end = (accumulated / total) * 100;
    if (item.value > 0) stops.push(`${item.color} ${round3(start)}% ${round3(end)}%`);
    return {
      label: item.label,
      color: item.color,
      zero: item.value <= 0,
      valueText: withUnit(formatNumber(item.value, requested), unitText),
      pctText: formatPercent((item.value / total) * 100),
    };
  });
  const totalText = formatNumber(total, requested);
  return {
    title,
    unitText,
    empty: false,
    total,
    totalText,
    rows,
    stops,
    summary:
      `${title}：总计 ${withUnit(totalText, unitText)}。` +
      rows.map((row) => `${row.label} ${row.valueText}，占 ${row.pctText}`).join("；"),
  };
});

const ringStyle = computed(() => {
  const base = { width: sizePx.value + "px", height: sizePx.value + "px" };
  if (model.value.total <= 0) return base;
  return { ...base, backgroundImage: "conic-gradient(from 0deg, " + model.value.stops.join(", ") + ")" };
});
</script>
