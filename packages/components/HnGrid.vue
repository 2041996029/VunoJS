<template>
  <view class="hx-grid" :style="layout"
    ><view v-for="cell in cells" :key="cell.key" class="hx-cell" :style="cellStyle(cell)"
      ><slot name="cell" :cell="cell">{{ cell.label }}</slot></view
    ><slot
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  columns?: number;
  mobile?: number;
  gap?: number;
  cells?: { key: string; label: string; span?: number; offset?: number }[];
}>();
import { computed } from "vue";
import { useNarrow } from "./layout";
const narrow = useNarrow();
const cols = computed(() =>
  Math.min(
    24,
    Math.max(
      1,
      Math.floor((narrow.value ? props.mobile : props.columns) || (narrow.value ? 1 : 3)),
    ),
  ),
);
const layout = computed(() => ({
  display: "grid",
  gridTemplateColumns: "repeat(" + cols.value + ", minmax(0,1fr))",
  gap: Math.max(0, props.gap ?? 12) + "px",
}));
function cellStyle(cell: { span?: number; offset?: number }) {
  const offset = Math.min(cols.value - 1, Math.max(0, Math.floor(cell.offset || 0)));
  const span = Math.min(cols.value - offset, Math.max(1, Math.floor(cell.span || 1)));
  return { gridColumn: (cell.offset != null ? offset + 1 + " / " : "") + "span " + span };
}
</script>
