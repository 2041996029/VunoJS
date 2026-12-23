<template>
  <view class="hx-field"
    ><text>{{ label }} · {{ modelValue }} / 5</text
    ><view class="hx-space"
      ><button
        v-for="n in 5"
        :key="n"
        class="hx-inline hx-rate"
        :disabled="readonly"
        :aria-label="n + ' 星'"
        :aria-pressed="modelValue >= n"
        @click="set(half && modelValue !== n - 0.5 ? n - 0.5 : n)"
        @keydown="key"
      >
        <view class="hx-icon hx-icon-star"
          ><view class="hx-icon-path" :style="{ background: paint(n) }"
        /></view></button
      ><button v-if="clearable && !readonly" class="hx-inline" @click="set(0)">清除</button></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue: number;
  label: string;
  half?: boolean;
  readonly?: boolean;
  clearable?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [n: number] }>();
function paint(n: number) {
  return props.modelValue >= n
    ? "var(--hn-accent)"
    : props.modelValue >= n - 0.5
      ? "linear-gradient(90deg,var(--hn-accent) 50%,var(--hn-edge) 50%)"
      : "var(--hn-edge)";
}
function set(n: number) {
  if (!props.readonly) emit("update:modelValue", Math.min(5, Math.max(0, n)));
}
function key(e: KeyboardEvent) {
  if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    set(props.modelValue + (e.key === "ArrowRight" ? 1 : -1) * (props.half ? 0.5 : 1));
  }
}
</script>
