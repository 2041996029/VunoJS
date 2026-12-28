<template>
  <view
    v-if="active"
    ref="pane"
    class="hx-loading"
    :class="{ 'hx-loading-mask': mask }"
    role="status"
    aria-live="polite"
    tabindex="-1"
    @click.stop
  >
    <view class="hx-loading-content">
      <view class="hx-spinner" aria-hidden="true"></view>
      <text>{{ label || "加载中…" }}</text>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useOverlay } from "./overlay";
const props = defineProps<{ active: boolean; label?: string; mask?: boolean }>();
const pane = useOverlay(
  "loading",
  () => props.active && !!props.mask,
  () => {},
);
</script>
