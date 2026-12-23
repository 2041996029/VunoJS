<template>
  <view class="hx-field"
    ><text class="hx-label">{{ label }}</text
    ><textarea
      class="hx-control hx-area"
      :aria-label="label"
      :auto-height="autoHeight"
      :maxlength="limit ?? -1"
      :disabled="disabled"
      :value="modelValue"
      :placeholder="placeholder"
      @compositionstart="composing = true"
      @compositionend="end"
      @input="input"
    /><text class="hx-hint"
      >{{ modelValue.length }}{{ limit != null ? " / " + limit : "" }}</text
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue: string;
  label: string;
  limit?: number;
  disabled?: boolean;
  autoHeight?: boolean;
  placeholder?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [text: string] }>();
import { inputText } from "./platform";
import { fitText } from "./controls";
let composing = false;
function input(e: Event) {
  if (props.disabled || composing) return;
  if (props.autoHeight) fitText(e);
  emit("update:modelValue", inputText(e).slice(0, props.limit));
}
function end(e: Event) {
  composing = false;
  input(e);
}
</script>
