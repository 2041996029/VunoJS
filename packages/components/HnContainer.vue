<template>
  <view
    class="hx-container"
    :style="{
      maxWidth: Math.max(0, width ?? 1120) + 'px',
      padding: '0 ' + Math.max(0, padding ?? 16) + 'px',
    }"
    ><slot
  /></view>
</template>
<script setup lang="ts">
defineProps<{ width?: number; padding?: number }>();
</script>
