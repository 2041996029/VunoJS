<template>
  <view ref="root" class="hx-field"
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
        :aria-invalid="!!error"
        :value="raw"
        :disabled="disabled"
        @input="input"
        @focus="focus"
        @blur="leave"
        @confirm="boundaryCommit"
        @keydown.enter="boundaryCommit" /></view
    ><text v-if="error" class="hx-error" role="alert">{{ error }}</text></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: number | null;
  label: string;
  step?: number;
  precision?: number;
  min?: number;
  max?: number;
  disabled?: boolean;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: number | null];
  /** 草稿输入是否可解析为有效数字；用于父级在提交前禁用/提示；detail 为 false 时需阻止提交。 */
  validity: [valid: boolean];
}>();
import { computed, ref, watch, onBeforeUnmount } from "vue";
import { useInputBoundary } from "./input-boundary";
import { inputText } from "./platform";
const raw = ref(""),
  error = ref("");
const root = ref<unknown>(null);
const boundary = useInputBoundary({ root: () => root.value, value: () => raw.value });
const low = computed(() => props.min ?? -Number.MAX_SAFE_INTEGER),
  high = computed(() => props.max ?? Number.MAX_SAFE_INTEGER);
let lastValid = true;
function setValid(valid: boolean) {
  if (lastValid === valid) return;
  lastValid = valid;
  emit("validity", valid);
}
function isNumericDraft(text: string) {
  return !text || (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && Number.isFinite(+text));
}
watch(
  () => props.modelValue,
  (v) => {
    raw.value = v == null ? "" : String(v);
    error.value = "";
    setValid(true);
  },
  { immediate: true },
);
function input(e: Event) {
  const text = inputText(e);
  if (boundary.late(text)) return;
  raw.value = text;
  setValid(isNumericDraft(raw.value.trim()));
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
  setValid(true);
  if (n !== props.modelValue) emit("update:modelValue", n);
}
function commit() {
  const s = raw.value.trim();
  if (!s) return save(null);
  if (!isNumericDraft(s)) {
    error.value = "请输入有效数字";
    setValid(false);
    return;
  }
  save(+s);
}
function syncRaw(e: Event) {
  // 失焦 / 确认时 uni H5 的最后一次 input 可能仍在 100ms 节流窗口里；读当前 DOM 草稿再提交。
  const text = boundary.readValue(e);
  raw.value = text;
  setValid(isNumericDraft(text.trim()));
}
function boundaryCommit(e: Event) {
  if (props.disabled) return;
  syncRaw(e);
  commit();
}
function focus() {
  boundary.unmute();
}
function leave(e: Event) {
  if (props.disabled) return;
  syncRaw(e);
  commit();
  boundary.mute();
}
/** 提交前校验草稿；不改变已提交的 modelValue，但会显示错误并更新 validity。 */
function validate(): boolean {
  const valid = isNumericDraft(raw.value.trim());
  error.value = valid ? "" : "请输入有效数字";
  setValid(valid);
  return valid;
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
defineExpose({ validate });
</script>
