<template>
  <button
    class="hx-btn"
    :class="{ 'hx-primary': primary }"
    :disabled="disabled || loading"
    :aria-busy="loading"
    @click="press"
  >
    {{ loading ? "处理中…" : label }}
  </button>
</template>
<script setup lang="ts">
const props = defineProps<{
  label: string;
  primary?: boolean;
  disabled?: boolean;
  loading?: boolean;
}>();
const emit = defineEmits<{ click: [] }>();
function press() {
  if (!props.disabled && !props.loading) emit("click");
}
</script>
