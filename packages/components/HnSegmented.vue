<template>
  <view class="hx-segments" role="group" :aria-label="label"
    ><button
      v-for="item in options"
      :key="item"
      class="hx-btn"
      :class="{ 'hx-primary': modelValue === item }"
      :disabled="disabled?.includes(item)"
      :aria-pressed="modelValue === item"
      @click="choose(item)"
      @keydown="key($event, item)"
    >
      {{ item }}
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string;
  options: string[];
  disabled?: string[];
  label: string;
}>();
const emit = defineEmits<{ "update:modelValue": [item: string] }>();
import { nextChoice } from "./controls";
function choose(item: string) {
  if (!props.disabled?.includes(item)) emit("update:modelValue", item);
}
function key(e: KeyboardEvent, item: string) {
  const n = nextChoice(
    e,
    props.options.filter((x) => !props.disabled?.includes(x)),
    item,
  );
  if (n) choose(n);
}
</script>
