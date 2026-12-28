<template>
  <view ref="root" class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <input
      class="hx-control"
      :aria-label="description"
      :aria-invalid="!!message"
      :class="{ 'hx-invalid': message }"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :maxlength="limit"
      @input="update"
      @focus="focus"
      @blur="leave"
      @confirm="sync"
      @keydown.enter="sync"
    />
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
    <!-- 失焦与下一控件的按下、松开可能交错，预留必填校验行避免点击目标位移。 -->
    <text v-else-if="required && !disabled" class="hx-hint" aria-hidden="true">&#160;</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
import { useInputBoundary } from "./input-boundary";
import { inputText } from "./platform";
import { ref } from "vue";
const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: string;
    disabled?: boolean;
    required?: boolean;
    resetKey?: string | number;
    error?: string;
    hint?: string;
    placeholder?: string;
    limit?: number;
  }>(),
  { limit: 64 },
);
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const { message, description, touch } = useField(props);
const root = ref<unknown>(null);
const boundary = useInputBoundary({ root: () => root.value, value: () => props.modelValue });
function update(event: Parameters<typeof inputText>[0]) {
  if (props.disabled) return;
  const value = inputText(event);
  if (boundary.late(value)) return;
  emit("update:modelValue", value);
}
function sync(event: Event) {
  if (props.disabled) return;
  const value = boundary.readValue(event);
  if (value !== props.modelValue) emit("update:modelValue", value);
}
function focus() {
  boundary.unmute();
}
function leave(event: Event) {
  sync(event);
  boundary.mute();
  touch();
}
</script>
