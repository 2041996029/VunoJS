<template>
  <view
    v-if="modelValue"
    class="hx-toast"
    :class="{ 'hx-toast-error': kind === 'error', 'hx-toast-success': kind === 'success' }"
    :role="kind === 'error' ? 'alert' : 'status'"
  >
    <text class="hx-toast-symbol" aria-hidden="true">{{
      kind === "error" ? "!" : kind === "success" ? "✓" : "i"
    }}</text>
    <text class="hx-toast-text">{{ modelValue }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { watch } from "vue";
const props = defineProps<{
  modelValue: string;
  kind?: "info" | "success" | "error";
  duration?: number;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
// 更新消息和卸载时都清除旧定时器，避免提前关闭后一条提示。
watch(
  () => [props.modelValue, props.kind, props.duration],
  (_, __, cleanup) => {
    if (!props.modelValue || props.duration === 0) return;
    const delay =
      props.duration && props.duration > 0 && Number.isFinite(props.duration)
        ? props.duration
        : 2400;
    const timer = setTimeout(() => emit("update:modelValue", ""), delay);
    cleanup(() => clearTimeout(timer));
  },
  { immediate: true },
);
</script>
