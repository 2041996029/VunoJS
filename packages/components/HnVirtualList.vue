<template>
  <scroll-view
    ref="box"
    class="hx-window"
    scroll-y
    :scroll-top="position"
    :style="{ height: heightPx + 'px' }"
    @scroll="scroll"
    ><view
      :style="{
        height: items.length * row + 'px',
        boxSizing: 'border-box',
        paddingTop: begin * row + 'px',
      }"
      ><view
        v-for="item in visible"
        :key="item.key"
        class="hx-virtual-item"
        :style="{ height: row + 'px' }"
        ><slot :item="item">{{ item.label }}</slot></view
      ></view
    ></scroll-view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  items: { key: string; label: string }[];
  height?: number;
  rowHeight?: number;
  index?: number;
  more?: boolean;
}>();
const emit = defineEmits<{ more: [] }>();
import { scrollWindow } from "./nav";
import { computed, ref, watch, watchEffect } from "vue";
const box = ref<unknown>();
const top = ref(0),
  row = computed(() => Math.max(16, props.rowHeight || 44)),
  heightPx = computed(() => Math.max(40, props.height || 240));
const position = computed(() =>
  Math.min(
    Math.max(0, props.items.length * row.value - heightPx.value),
    Math.max(0, (props.index || 0) * row.value),
  ),
);
watchEffect(() => scrollWindow(box.value, position.value), { flush: "post" });
watch(
  () => props.items.length,
  () => {
    top.value = Math.min(top.value, Math.max(0, props.items.length * row.value - heightPx.value));
  },
);
watch(position, (v) => (top.value = v), { immediate: true });
const begin = computed(() => Math.max(0, Math.floor(top.value / row.value) - 3));
const visible = computed(() =>
  props.items.slice(begin.value, begin.value + Math.ceil(heightPx.value / row.value) + 7),
);
let last = -1;
function scroll(e: { detail?: { scrollTop: number }; target?: { scrollTop: number } }) {
  top.value = e.detail?.scrollTop ?? e.target?.scrollTop ?? 0;
  if (
    props.more &&
    last !== props.items.length &&
    top.value + heightPx.value >= props.items.length * row.value - row.value
  ) {
    last = props.items.length;
    emit("more");
  }
}
</script>
