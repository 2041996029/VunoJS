<template>
  <view
    class="hx-divider"
    :class="{ 'hx-divider-v': vertical }"
    :style="{ margin: vertical ? '0 ' + space : space + ' 0' }"
    :aria-hidden="!label"
    ><text v-if="label">{{ label }}</text></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ vertical?: boolean; label?: string; gap?: number }>();
import { computed } from "vue";
const space = computed(() => Math.max(0, props.gap ?? 12) + "px");
</script>
