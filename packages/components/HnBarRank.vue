<template>
  <view class="hx-viz hx-viz-rank">
    <view class="hx-viz-head">
      <text class="hx-viz-title">{{ title }}</text>
      <text v-if="unitText" class="hx-viz-unit">单位：{{ unitText }}</text>
    </view>
    <view v-if="isEmpty" class="hx-viz-empty hx-viz-rank-empty">暂无数据</view>
    <view v-else class="hx-viz-rank-list" role="list" :aria-label="title">
      <view
        v-for="row in rows"
        :key="row.key"
        class="hx-viz-rank-row"
        :class="{ 'hx-viz-zero': row.zero }"
        role="listitem"
      >
        <text
          v-if="showRank !== false"
          class="hx-viz-rank-no"
          :class="{ 'hx-viz-rank-top': row.rank <= 3 && !row.zero }"
          >{{ row.rank }}</text
        >
        <view class="hx-viz-rank-main">
          <view class="hx-viz-rank-head">
            <text class="hx-viz-rank-name">{{ row.label }}</text>
            <text v-if="row.tag" class="hx-viz-rank-tag">{{ row.tag }}</text>
            <text class="hx-viz-rank-value">{{ row.valueText }}</text>
          </view>
          <view class="hx-viz-rank-track" aria-hidden="true">
            <view class="hx-viz-rank-bar" :style="{ width: row.width + '%', backgroundColor: row.color }" />
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";

type RankItem = { label: string; value: number; tag?: string; color?: string };
// Vue 会把缺省的 Boolean prop 转成 false，排名与默认降序需显式 withDefaults。
const props = withDefaults(
  defineProps<{
    items: RankItem[];
    label: string;
    max?: number;
    unit?: string;
    precision?: number;
    showRank?: boolean;
    limit?: number;
    sort?: boolean;
  }>(),
  { showRank: true, sort: true },
);

// 排行以真实文本给出排名、名称、标签与数值，横条只是视觉辅助（aria-hidden），
// 因此读屏与纯文本环境仍能获得完整信息。默认按数值降序、不限条数；limit 取前 N 条。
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

const model = computed(() => {
  const title = typeof props.label === "string" && props.label.trim() ? props.label.trim() : "排行";
  const unitText = typeof props.unit === "string" ? props.unit.trim() : "";
  const source: RankItem[] = Array.isArray(props.items) ? props.items : [];
  const mapped = source.map((item, index) => {
    const numeric = Number(item?.value);
    return {
      key: index,
      label: typeof item?.label === "string" && item.label.trim() ? item.label.trim() : `项目 ${index + 1}`,
      tag: typeof item?.tag === "string" ? item.tag.trim() : "",
      // 排行条无法表达负向长度：负数与非有限值都按 0 处理并在文本中显示 0。
      value: Number.isFinite(numeric) && numeric > 0 ? numeric : 0,
      color: safeColor(item?.color, "var(--hn-accent)"),
    };
  });
  const ordered =
    props.sort === false ? mapped : mapped.slice().sort((a, b) => b.value - a.value || a.key - b.key);
  const limit = Number(props.limit);
  const limited = Number.isFinite(limit) && limit >= 1 ? ordered.slice(0, Math.floor(limit)) : ordered;
  if (!limited.length) return { title, unitText, empty: true, rows: [] };
  const givenMax = Number(props.max);
  const domain = Number.isFinite(givenMax) && givenMax > 0 ? givenMax : Math.max(1, ...limited.map((item) => item.value));
  const requested =
    props.precision != null && Number.isFinite(Number(props.precision))
      ? Math.round(clampNum(props.precision, 0, 0, 6))
      : autoPrecision(Math.max(domain, ...limited.map((item) => item.value), 0));
  const rows = limited.map((item, index) => ({
    ...item,
    rank: index + 1,
    zero: item.value <= 0,
    width: +Math.min(100, Math.max(0, (item.value / domain) * 100)).toFixed(2),
    valueText: withUnit(formatNumber(item.value, requested), unitText),
  }));
  return { title, unitText, empty: false, rows };
});
const title = computed(() => model.value.title);
const unitText = computed(() => model.value.unitText);
const isEmpty = computed(() => model.value.empty);
const rows = computed(() => model.value.rows);
</script>
