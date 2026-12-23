<template>
  <view
    class="hx-icon"
    :class="'hx-icon-' + name"
    :style="{ fontSize: Math.min(96, Math.max(12, size || 20)) + 'px', color }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="!label"
    ><view class="hx-icon-path"
  /></view>
</template>
<script setup lang="ts">
defineProps<{
  name: "add" | "check" | "close" | "search" | "right" | "left" | "star";
  size?: number;
  color?: string;
  label?: string;
}>();
</script>
