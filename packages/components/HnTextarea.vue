<template>
  <view ref="root" class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <textarea
      ref="area"
      class="hx-control hx-area"
      :class="{ 'hx-invalid': message }"
      :aria-label="description"
      :aria-describedby="describedBy || undefined"
      :aria-invalid="!!message"
      :aria-required="required ? 'true' : undefined"
      :auto-height="autoHeight"
      :maxlength="maxLength"
      :disabled="disabled"
      :value="modelValue"
      :placeholder="placeholder"
      @compositionstart="composeStart"
      @compositionend="end"
      @input="input"
      @focus="focus"
      @blur="leave"
    />
    <view class="hx-area-foot">
      <view class="hx-area-notes">
        <text v-if="message" :id="describedBy" class="hx-error" role="alert">{{ message }}</text>
        <text v-else-if="hint" :id="describedBy" class="hx-hint">{{ hint }}</text>
      </view>
      <text class="hx-area-count">{{ length }}{{ limit != null ? " / " + limit : "" }}</text>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useField } from "./field";
import { useInputBoundary } from "./input-boundary";
const props = defineProps<{
  modelValue: string;
  label: string;
  limit?: number;
  disabled?: boolean;
  autoHeight?: boolean;
  placeholder?: string;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [text: string] }>();
const { message, description, touch, describedBy } = useField(props);
const length = computed(() => String(props.modelValue ?? "").length);
/**
 * 普通 Vue 省略 maxlength 即不限制；uni H5/微信的 textarea 默认 140，不显式传 -1 会继续截断
 * 长文本（PEM 等）。只有运行在 uni 环境（全局 uni 存在）时才回退 -1，Vue 端不设置该属性。
 */
const maxLength = computed(() => {
  if (props.limit != null) return props.limit;
  return typeof (globalThis as { uni?: unknown }).uni !== "undefined" ? -1 : undefined;
});
let composing = false;
const area = ref<unknown>();
const root = ref<unknown>(null);
const boundary = useInputBoundary({ root: () => root.value, value: () => props.modelValue });
/** 未传 limit 时不裁剪；传了才按长度截断（与 maxlength 一起构成可预期的提交值）。 */
function clip(text: string) {
  return props.limit != null ? text.slice(0, props.limit) : text;
}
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
  const next = clip(text);
  if (next === props.modelValue) return;
  if (props.autoHeight) fitArea();
  emit("update:modelValue", next);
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
  const next = clip(text);
  if (next === props.modelValue) return;
  if (props.autoHeight) fitArea();
  emit("update:modelValue", next);
}
function focus() {
  boundary.unmute();
}
function leave(e: Event) {
  composing = false;
  sync(e);
  boundary.mute();
  touch();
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
