<template>
  <view class="hx-space" role="progressbar" :aria-label="label" :aria-valuenow="n"
    ><view
      v-if="circle"
      class="hx-ring"
      :style="{
        background: 'conic-gradient(var(--hn-accent) ' + (n ?? 25) + '%,var(--hn-line) 0)',
      }"
    /><view v-else class="hx-meter"
      ><view
        class="hx-fill"
        :class="{ 'hx-busy-fill': n == null }"
        :style="{ width: (n ?? 33) + '%' }" /></view
    ><text
      >{{ label }} · {{ n == null ? "处理中" : n + "%"
      }}{{ n != null && threshold != null && n >= threshold ? " · 已达标" : "" }}</text
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  value?: number;
  label: string;
  circle?: boolean;
  threshold?: number;
}>();
import { computed } from "vue";
const n = computed(() =>
  props.value == null ? undefined : Math.max(0, Math.min(100, props.value)),
);
</script>
