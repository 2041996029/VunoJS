<template>
  <text
    class="hx-tag"
    :class="{ 'hx-tag-success': kind === 'success', 'hx-tag-error': kind === 'error' }"
    >{{ label }}</text
  >
</template>
<script setup lang="ts">
defineProps<{ label: string; kind?: "info" | "success" | "error" }>();
</script>
