<template>
  <view
    ><view class="hx-type-muted">{{ label }}</view
    ><view class="hx-figure">{{ display }}</view
    ><text v-if="trendText" class="hx-stat-trend">{{ trendText }}</text
    ><view class="hx-type-muted">{{ description }}</view></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label: string;
  value: number;
  precision?: number;
  trend?: number;
  description?: string;
}>();
import { computed } from "vue";
// 趋势非有限数字（NaN、Infinity）时不渲染，避免“持平 NaN%”。
const trendText = computed(() => {
  const trend = props.trend;
  if (trend == null || !Number.isFinite(trend)) return "";
  return (trend > 0 ? "增长" : trend < 0 ? "下降" : "持平") + " " + Math.abs(trend) + "%";
});
const display = computed(() => {
  if (!Number.isFinite(props.value)) return "—";
  const [whole, decimal] = props.value
    .toFixed(Math.max(0, Math.min(12, props.precision ?? 0)))
    .split(".");
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (decimal ? "." + decimal : "");
});
</script>
