<template>
  <button
    class="hx-btn"
    :class="{
      'hx-primary': primary,
      'hx-btn-copy': variant === 'copy',
      'hx-copied': variant === 'copy' && copied,
    }"
    :disabled="disabled || loading"
    :aria-busy="loading"
    :aria-label="variant === 'copy' ? copyText : undefined"
    :aria-live="variant === 'copy' ? 'polite' : undefined"
    @click="press"
  >
    <template v-if="variant === 'copy'">
      <text class="hx-copy-line hx-copy-idle" aria-hidden="true">{{
        loading ? "处理中…" : label
      }}</text>
      <text class="hx-copy-line hx-copy-done" aria-hidden="true">{{ copiedLabel || "已复制" }}</text>
    </template>
    <template v-else>{{ loading ? "处理中…" : label }}</template>
  </button>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
const props = defineProps<{
  label: string;
  primary?: boolean;
  disabled?: boolean;
  loading?: boolean;
  variant?: "copy";
  copied?: boolean;
  copiedLabel?: string;
}>();
const emit = defineEmits<{ click: [] }>();
const copyText = computed(() =>
  props.copied ? props.copiedLabel || "已复制" : props.loading ? "处理中…" : props.label,
);
function press() {
  if (!props.disabled && !props.loading) emit("click");
}
</script>
