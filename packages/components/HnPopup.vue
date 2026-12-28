<template>
  <view
    v-if="modelValue"
    class="hx-shade hx-popup"
    :class="{ 'hx-bottom': position === 'bottom' }"
    @click="dismiss"
  >
    <view
      ref="pane"
      class="hx-pane hx-popup-pane"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      @click.stop
    >
      <text class="hx-heading">{{ title }}</text>
      <view class="hx-popup-body"><slot /></view>
      <button class="hx-btn hx-popup-cancel" @click="dismiss">{{ cancelLabel || "取消" }}</button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useModal } from "./overlay";
const props = defineProps<{
  modelValue: boolean;
  title: string;
  position?: "center" | "bottom";
  cancelLabel?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean]; cancel: [] }>();
const { pane, dismiss } = useModal(
  () => props.modelValue,
  () => {
    emit("update:modelValue", false);
    emit("cancel");
  },
);
</script>
