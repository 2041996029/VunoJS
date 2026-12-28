<template>
  <view class="hx-field"
    ><text class="hx-label">{{ label }} · {{ values.join(" – ") }}</text
    ><view v-for="(v, i) in values" :key="i" class="hx-range"
      ><!-- #ifdef VUNO_WEB --><input
        type="range"
        :aria-label="label + (values.length > 1 ? (i ? '上限' : '下限') : '')"
        :value="v"
        :min="lower(i)"
        :max="upper(i)"
        :step="step || 1"
        :disabled="disabled"
        @input="move(i, $event, false)"
        @change="move(i, $event, true)"
      /><!-- #endif --><!-- #ifndef VUNO_WEB --><slider
        :value="v"
        :min="lower(i)"
        :max="upper(i)"
        :step="step || 1"
        :disabled="disabled"
        @changing="move(i, $event, false)"
        @change="move(i, $event, true)"
      /><!-- #endif --></view
    ><view class="hx-line"
      ><text v-for="tick in ticks" :key="tick">{{ tick }}</text></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: number | number[];
  min?: number;
  max?: number;
  step?: number;
  label: string;
  disabled?: boolean;
  ticks?: number[];
}>();
const emit = defineEmits<{ "update:modelValue": [value: number | number[]] }>();
import { computed, ref, watch } from "vue";

import { inputText } from "./platform";
const draft = ref<number[]>();
watch(
  () => props.modelValue,
  () => (draft.value = undefined),
);
const values = computed(
  () =>
    draft.value ??
    (Array.isArray(props.modelValue) ? props.modelValue.slice(0, 2) : [props.modelValue]),
);
function lower(i: number) {
  return i ? values.value[0] : (props.min ?? 0);
}
function upper(i: number) {
  return !i && values.value.length > 1 ? values.value[1] : (props.max ?? 100);
}
function move(i: number, e: Event, done: boolean) {
  if (props.disabled) return;
  const v = Number(inputText(e));
  if (!Number.isFinite(v)) return;
  const next = [...values.value];
  next[i] = Math.min(upper(i), Math.max(lower(i), v));
  if (!done) {
    draft.value = next;
    return;
  }
  draft.value = undefined;
  emit("update:modelValue", Array.isArray(props.modelValue) ? next : next[0]);
}
</script>
