<template>
  <view class="hx-line hx-switch-row">
    <text class="hx-label">{{ label }}</text>
    <button
      role="switch"
      class="hx-switch"
      :class="{ 'hx-on': modelValue, 'hx-switch-ink': variant === 'ink' }"
      :aria-label="label"
      :aria-checked="modelValue"
      :disabled="disabled"
      @click="toggle"
    >
      <view class="hx-track">
        <view v-if="variant === 'ink'" class="hx-ink-wash" aria-hidden="true" />
        <view class="hx-thumb" />
      </view>
      <view v-if="variant === 'ink'" class="hx-ink-splash" aria-hidden="true">
        <view class="hx-ink-dot hx-ink-dot-a" />
        <view class="hx-ink-dot hx-ink-dot-b" />
        <view class="hx-ink-dot hx-ink-dot-c" />
      </view>
    </button>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label: string;
  modelValue: boolean;
  disabled?: boolean;
  variant?: "ink";
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
function toggle() {
  if (!props.disabled) emit("update:modelValue", !props.modelValue);
}
</script>
