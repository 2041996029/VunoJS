<template>
  <view class="hx-field"
    ><text>{{ label }} · {{ modelValue }} / 5</text
    ><view class="hx-space" :class="{ 'hx-rate-pebble-wrap': variant === 'pebble' }"
      ><button
        v-for="n in 5"
        :key="n"
        class="hx-inline hx-rate"
        :class="{ 'hx-rate-pebble': variant === 'pebble' }"
        :disabled="readonly"
        :aria-label="n + ' 星'"
        :aria-pressed="modelValue >= n"
        @click="set(half && modelValue !== n - 0.5 ? n - 0.5 : n)"
        @keydown="key"
      >
        <view
          v-if="variant === 'pebble'"
          class="hx-pebble"
          :class="{ 'hx-pebble-lit': modelValue >= n, 'hx-pebble-pop': pop === n }"
          :style="{ background: paint(n) }"
          aria-hidden="true"
        />
        <view v-else class="hx-icon hx-rate-star"
          ><view class="hx-icon-path" :style="{ background: paint(n) }"
        /></view></button
      ><button v-if="clearable && !readonly" class="hx-inline" @click="set(0)">清除</button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: number;
  label: string;
  half?: boolean;
  readonly?: boolean;
  clearable?: boolean;
  variant?: "pebble";
}>();
const emit = defineEmits<{ "update:modelValue": [n: number] }>();
import { onBeforeUnmount, ref } from "vue";
const pop = ref(0);
let popTimer: ReturnType<typeof setTimeout> | undefined;
function paint(n: number) {
  return props.modelValue >= n
    ? "var(--hn-accent)"
    : props.modelValue >= n - 0.5
      ? "linear-gradient(90deg,var(--hn-accent) 50%,var(--hn-edge) 50%)"
      : "var(--hn-edge)";
}
function set(n: number) {
  if (props.readonly) return;
  const next = Math.min(5, Math.max(0, n));
  if (props.variant === "pebble") {
    if (popTimer) clearTimeout(popTimer);
    pop.value = next;
    popTimer = setTimeout(() => {
      pop.value = 0;
      popTimer = undefined;
    }, 520);
  }
  emit("update:modelValue", next);
}
function key(e: KeyboardEvent) {
  if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    set(props.modelValue + (e.key === "ArrowRight" ? 1 : -1) * (props.half ? 0.5 : 1));
  }
}
onBeforeUnmount(() => {
  if (popTimer) clearTimeout(popTimer);
});
</script>
