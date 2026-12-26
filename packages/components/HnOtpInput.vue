<template>
  <view ref="root" class="hx-field hx-otp" :class="{ 'hx-otp-disabled': disabled }">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view class="hx-otp-slots" role="group" :aria-label="description" :style="slotStyle">
      <input
        v-for="(char, i) in chars"
        :key="i"
        class="hx-control hx-otp-slot"
        :class="{ 'hx-invalid': message }"
        :value="char"
        :aria-label="label + ' 第 ' + (i + 1) + ' 位，共 ' + len + ' 位'"
        :aria-invalid="!!message"
        :inputmode="numeric ? 'numeric' : 'text'"
        :autocomplete="i === 0 ? 'one-time-code' : 'off'"
        :disabled="disabled"
        @input="input(i, $event)"
        @focus="focused = i"
        @blur="leave"
        @keydown="keys(i, $event)"
      />
    </view>
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { useField } from "./field";
import { inputText } from "./platform";
const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: string;
    length?: number;
    numeric?: boolean;
    disabled?: boolean;
    required?: boolean;
    resetKey?: string | number;
    error?: string;
    hint?: string;
  }>(),
  { length: 6, numeric: true },
);
const emit = defineEmits<{
  "update:modelValue": [value: string];
  complete: [value: string];
}>();
const { message, description, touch } = useField(props);
const len = computed(() => Math.max(1, Math.min(12, Math.trunc(Number(props.length)) || 6)));
const chars = ref<string[]>(Array(len.value).fill(""));
const focused = ref(-1);
const root = ref<unknown>(null);
const slotStyle = computed(() => ({
  gridTemplateColumns: "repeat(" + len.value + ", minmax(0, 1fr))",
}));
function allowed(char: string) {
  return props.numeric ? /^[0-9]$/.test(char) : /^[A-Za-z0-9]$/.test(char);
}
function clean(raw: string) {
  return Array.from(String(raw ?? ""))
    .filter(allowed)
    .join("")
    .slice(0, len.value);
}
function sync() {
  const value = String(props.modelValue ?? "");
  chars.value = Array.from({ length: len.value }, (_, i) => clean(value[i] || ""));
}
watch(() => [props.modelValue, len.value], sync, { immediate: true });
function focusAt(index: number) {
  const el = (root.value as { $el?: unknown } | null)?.$el ?? root.value;
  if (!el || typeof (el as Element).querySelectorAll !== "function") return;
  const inputs = (el as Element).querySelectorAll("input");
  const target = inputs[index] as HTMLInputElement | undefined;
  if (!target || target.disabled) return;
  target.focus();
  try {
    target.select();
  } catch {
    /* 仅 H5 有选区；微信端依赖 focus 属性 */
  }
}
function go(index: number) {
  const next = Math.max(0, Math.min(len.value - 1, index));
  focused.value = next;
  nextTick(() => focusAt(next));
}
function publish(next: string[]) {
  chars.value = next;
  const value = next.join("");
  emit("update:modelValue", value);
  if (value.length === len.value) emit("complete", value);
}
function input(index: number, event: Event) {
  if (props.disabled) return;
  const raw = clean(inputText(event));
  const next = [...chars.value];
  if (!raw) {
    next[index] = "";
    publish(next);
    return;
  }
  if (raw.length === 1) {
    next[index] = raw;
    publish(next);
    if (index < len.value - 1) go(index + 1);
    return;
  }
  const count = Math.min(len.value - index, raw.length);
  for (let k = 0; k < count; k++) next[index + k] = raw[k];
  for (let k = index + count; k < len.value; k++) next[k] = "";
  publish(next);
  go(index + count);
}
function keys(index: number, event: KeyboardEvent) {
  if (props.disabled || event.isComposing) return;
  if (event.key === "Backspace" && !chars.value[index] && index > 0) {
    event.preventDefault();
    const next = [...chars.value];
    next[index - 1] = "";
    publish(next);
    go(index - 1);
  } else if (event.key === "ArrowLeft" && index > 0) {
    event.preventDefault();
    go(index - 1);
  } else if (event.key === "ArrowRight" && index < len.value - 1) {
    event.preventDefault();
    go(index + 1);
  }
}
function leave() {
  focused.value = -1;
  touch();
}
</script>
