<template>
  <view class="hx-field">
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
      @blur="touch"
    />
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import { useField } from "./field";
import { inputText } from "./platform";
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
function update(event: Parameters<typeof inputText>[0]) {
  if (!props.disabled) emit("update:modelValue", inputText(event));
}
</script>
