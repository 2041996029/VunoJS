<template>
  <view class="hx-field"
    ><text class="hx-label">{{ label }}</text
    ><view class="hx-line"
      ><button
        v-for="d in [-1, 1]"
        :key="d"
        class="hx-btn"
        :style="{ order: d }"
        :disabled="
          disabled || (modelValue != null && (d === 1 ? modelValue >= high : modelValue <= low))
        "
        :aria-label="d === 1 ? '增加' : '减少'"
        @click="click(d)"
        @pointerdown="hold(d)"
        @pointerup="stop"
        @pointerleave="stop"
        @pointercancel="stop"
        @longpress="repeat(d)"
        @touchend="stop"
        @touchcancel="stop"
      >
        {{ d === 1 ? "＋" : "−" }}</button
      ><input
        class="hx-control hx-num"
        :aria-label="label"
        :value="raw"
        :disabled="disabled"
        @input="input"
        @blur="commit"
        @confirm="commit"
        @keydown.enter="commit" /></view
    ><text v-if="error" class="hx-error" role="alert">{{ error }}</text></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue: number | null;
  label: string;
  step?: number;
  precision?: number;
  min?: number;
  max?: number;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: number | null] }>();
import { computed, ref, watch, onBeforeUnmount } from "vue";
import { inputText } from "./platform";
const raw = ref(""),
  error = ref("");
const low = computed(() => props.min ?? -Number.MAX_SAFE_INTEGER),
  high = computed(() => props.max ?? Number.MAX_SAFE_INTEGER);
watch(
  () => props.modelValue,
  (v) => {
    raw.value = v == null ? "" : String(v);
    error.value = "";
  },
  { immediate: true },
);
function input(e: Event) {
  raw.value = inputText(e);
}
function save(v: number | null) {
  if (props.disabled) return;
  const n =
    v === null
      ? null
      : Math.min(
          high.value,
          Math.max(low.value, +v.toFixed(Math.min(12, Math.max(0, props.precision ?? 8)))),
        );
  raw.value = n === null ? "" : String(n);
  error.value = "";
  if (n !== props.modelValue) emit("update:modelValue", n);
}
function commit() {
  const s = raw.value.trim();
  if (!s) return save(null);
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s) || !Number.isFinite(+s)) {
    error.value = "请输入有效数字";
    return;
  }
  save(+s);
}
let timer: ReturnType<typeof setTimeout> | undefined;
let repeated = false;
function step(d: number) {
  save((props.modelValue ?? 0) + d * (props.step || 1));
}
function stop() {
  clearTimeout(timer);
}
function repeat(d: number) {
  stop();
  if (
    props.disabled ||
    (d > 0 ? (props.modelValue ?? 0) >= high.value : (props.modelValue ?? 0) <= low.value)
  )
    return;
  repeated = true;
  step(d);
  timer = setTimeout(() => repeat(d), 130);
}
function hold(d: number) {
  stop();
  repeated = false;
  timer = setTimeout(() => repeat(d), 500);
}
function click(d: number) {
  stop();
  if (!repeated) step(d);
  repeated = false;
}
onBeforeUnmount(stop);
</script>
