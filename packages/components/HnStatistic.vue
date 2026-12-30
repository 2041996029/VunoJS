<template>
  <view class="hx-stat" role="group" :aria-label="summary">
    <view class="hx-stat-head">
      <view v-if="icon || ($slots && $slots.icon)" class="hx-stat-icon">
        <slot name="icon"><HnIcon v-if="icon" :name="icon" :size="18" /></slot>
      </view>
      <view class="hx-type-muted hx-stat-label">{{ label }}</view>
    </view>
    <view class="hx-stat-value">
      <text v-if="prefix" class="hx-stat-prefix">{{ prefix }}</text>
      <slot name="value"><view class="hx-figure">{{ display }}</view></slot>
      <text v-if="unit" class="hx-stat-unit">{{ unit }}</text>
      <text v-if="suffix" class="hx-stat-suffix">{{ suffix }}</text>
      <slot name="extra" />
    </view>
    <text v-if="trendText" class="hx-stat-trend">{{ trendText }}</text>
    <view v-if="description" class="hx-type-muted hx-stat-description">{{ description }}</view>
    <slot />
  </view>
</template>
<script setup lang="ts">
// 统计数值（VUNO-11）：保留 label/value/precision/trend/description 与旧展示（千分位、非有限值「—」、
// 趋势隐藏规则）；新增 unit/suffix/prefix/icon 与 value/icon/extra/默认插槽。
// 默认插槽放在底部供 sparkline 等嵌入，extra 插槽追加在数值行内。
// role=group + aria-label 摘要「label：prefix+显示值+unit+suffix」，非有限值摘要为「—」。
import "./brand-console";
import { computed } from "vue";
import HnIcon from "./HnIcon.vue";
import type { IconName } from "./icons";
const props = defineProps<{
  label: string;
  value: number;
  precision?: number;
  trend?: number;
  description?: string;
  unit?: string;
  suffix?: string;
  prefix?: string;
  icon?: IconName;
}>();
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
const summary = computed(() => {
  const amount = Number.isFinite(props.value)
    ? (props.prefix || "") + display.value + (props.unit || "") + (props.suffix || "")
    : "—";
  return props.label + "：" + amount;
});
</script>
