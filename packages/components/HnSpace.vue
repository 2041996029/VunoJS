<template>
  <view
    class="hx-space"
    :style="{
      flexDirection: vertical ? 'column' : 'row',
      flexWrap: nowrap ? 'nowrap' : 'wrap',
      gap: Math.max(0, gap ?? 8) + 'px',
    }"
    ><slot
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ vertical?: boolean; gap?: number; nowrap?: boolean }>();
</script>
