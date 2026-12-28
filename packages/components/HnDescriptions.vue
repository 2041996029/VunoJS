<template>
  <view class="hx-desc" :style="{ gridTemplateColumns: 'repeat(' + cols + ',minmax(0,1fr))' }"
    ><view
      v-for="item in items"
      :key="item.label"
      :style="{ gridColumn: 'span ' + Math.min(cols, Math.max(1, item.span || 1)) }"
      ><view class="hx-type-muted">{{ item.label }}</view
      ><text>{{
        item.value == null || item.value === "" ? placeholder || "—" : item.value
      }}</text></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  items: { label: string; value?: string | number | null; span?: number }[];
  columns?: number;
  placeholder?: string;
}>();
import { computed } from "vue";
import { useNarrow } from "./layout";
const narrow = useNarrow(),
  cols = computed(() =>
    narrow.value ? 1 : Math.min(6, Math.max(1, Math.floor(props.columns || 2))),
  );
</script>
