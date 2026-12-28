<template>
  <view ref="root" class="hx-field"
    ><text class="hx-label">{{ label }}</text
    ><textarea
      ref="area"
      class="hx-control hx-area"
      :aria-label="label"
      :auto-height="autoHeight"
      :maxlength="limit ?? -1"
      :disabled="disabled"
      :value="modelValue"
      :placeholder="placeholder"
      @compositionstart="composeStart"
      @compositionend="end"
      @input="input"
      @focus="focus"
      @blur="leave"
    /><text class="hx-hint"
      >{{ modelValue.length }}{{ limit != null ? " / " + limit : "" }}</text
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string;
  label: string;
  limit?: number;
  disabled?: boolean;
  autoHeight?: boolean;
  placeholder?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [text: string] }>();
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useInputBoundary } from "./input-boundary";
let composing = false;
const area = ref<unknown>();
const root = ref<unknown>(null);
const boundary = useInputBoundary({ root: () => root.value, value: () => props.modelValue });
/** 先清内联高度再按 scrollHeight 写回；仅 H5 有真实 DOM，微信交给 textarea 的 auto-height。 */
function fitArea() {
  // #ifdef H5
  const el = area.value;
  if (el instanceof HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + 2 + "px";
  }
  // #endif
}
function input(e: Event) {
  if (props.disabled || composing) return;
  const text = boundary.readValue(e);
  if (boundary.late(text)) return;
  if (text.slice(0, props.limit) === props.modelValue) return;
  if (props.autoHeight) fitArea();
  emit("update:modelValue", text.slice(0, props.limit));
}
function composeStart() {
  composing = true;
}
function end(e: Event) {
  composing = false;
  // 组合结束后直接读当前文本：uni 的 compositionend detail 是本次合成片段，不是整段内容。
  sync(e);
  if (props.autoHeight) scheduleFit();
}
function sync(e: Event) {
  if (props.disabled) return;
  const text = boundary.readValue(e);
  if (text.slice(0, props.limit) === props.modelValue) return;
  if (props.autoHeight) fitArea();
  emit("update:modelValue", text.slice(0, props.limit));
}
function focus() {
  boundary.unmute();
}
function leave(e: Event) {
  composing = false;
  sync(e);
  boundary.mute();
}
let frame = 0;
function scheduleFit() {
  // #ifdef H5
  if (frame || !props.autoHeight) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    fitArea();
  });
  // #endif
}
// 父级清空/回填/重置会改变 modelValue 而不触发 input，等 DOM 更新后重算高度。
watch(
  () => [props.autoHeight, props.modelValue] as const,
  async ([autoHeight]) => {
    if (!autoHeight) return;
    await nextTick();
    fitArea();
  },
);
onMounted(() => {
  // #ifdef H5
  window.addEventListener("resize", scheduleFit);
  // #endif
  if (props.autoHeight) fitArea();
});
onBeforeUnmount(() => {
  // #ifdef H5
  window.removeEventListener("resize", scheduleFit);
  if (frame) cancelAnimationFrame(frame);
  // #endif
});
</script>
