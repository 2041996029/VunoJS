<template>
  <view class="hx-field" role="group" :aria-label="description">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view class="hx-options">
      <button
        v-for="item in options"
        :key="item"
        class="hx-choice hx-checkbox"
        role="checkbox"
        :aria-checked="checked(item)"
        :class="{ 'hx-checked': checked(item) }"
        :disabled="blocked(item)"
        @click="choose(item)"
      >
        <text class="hx-mark" aria-hidden="true">{{ checked(item) ? "✓" : "" }}</text
        ><text>{{ item }}</text>
      </button>
    </view>
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import { useField } from "./field";
const props = defineProps<{
  label: string;
  modelValue: string[];
  options: string[];
  disabledOptions?: string[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();
const { message, description, touch } = useField(props);
const checked = (item: string) => props.modelValue.includes(item);
const blocked = (item: string) => !!props.disabled || !!props.disabledOptions?.includes(item);
function choose(item: string) {
  if (blocked(item) || !props.options.includes(item)) return;
  touch();
  emit(
    "update:modelValue",
    checked(item)
      ? props.modelValue.filter((value) => value !== item)
      : [...props.modelValue, item],
  );
}
</script>
