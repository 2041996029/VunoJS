<template>
  <view
    class="hx-skeleton"
    :class="{ 'hx-skeleton-compact': compact }"
    role="status"
    aria-busy="true"
    :aria-label="label || title || '加载中'"
  >
    <view v-if="title || ($slots && $slots.title)" class="hx-skeleton-title">
      <slot name="title">{{ title }}</slot>
    </view>
    <view v-if="description || ($slots && $slots.description)" class="hx-skeleton-description">
      <slot name="description">{{ description }}</slot>
    </view>
    <slot>
      <view v-for="n in count" :key="n" class="hx-placeholder" aria-hidden="true"></view>
    </slot>
  </view>
</template>
<script setup lang="ts">
// 骨架屏（VUNO-11）：保留 label/rows 与 3 行默认、最多 20 行；新增 title/description、
// 默认插槽（自定义骨架内容，取代占位条）与 compact。role=status + aria-busy=true；
// 流光仅由 CSS 关键帧驱动（_gap-feedback.scss，prefers-reduced-motion 下关闭），不创建任何 JS 计时器。
import "./brand-console";
import { computed } from "vue";
const props = defineProps<{
  rows?: number;
  label?: string;
  title?: string;
  description?: string;
  compact?: boolean;
}>();
const count = computed(() =>
  props.rows && Number.isSafeInteger(props.rows) && props.rows > 0 ? Math.min(props.rows, 20) : 3,
);
</script>
