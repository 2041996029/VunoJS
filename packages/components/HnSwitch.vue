<template>
  <view class="hx-line hx-switch-row">
    <text class="hx-label">{{ label }}</text>
    <button
      role="switch"
      class="hx-switch"
      :class="{ 'hx-on': modelValue }"
      :aria-label="label"
      :aria-checked="modelValue"
      :disabled="disabled"
      @click="toggle"
    >
      <view class="hx-track"><view class="hx-thumb" /></view>
    </button>
  </view>
</template>
<script setup lang="ts">
const props = defineProps<{ label: string; modelValue: boolean; disabled?: boolean }>();
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
function toggle() {
  if (!props.disabled) emit("update:modelValue", !props.modelValue);
}
</script>
