<template>
  <view class="hx-badge-wrap"
    ><slot /><text
      class="hx-badge"
      :class="{ 'hx-dot': dot }"
      :aria-label="label || String(value ?? '新消息')"
      >{{
        dot ? "" : typeof value === "number" && value > (max ?? 99) ? (max ?? 99) + "+" : value
      }}</text
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ value?: number | string; max?: number; dot?: boolean; label?: string }>();
</script>
