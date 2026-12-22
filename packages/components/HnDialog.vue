<template>
  <view v-if="modelValue" class="hx-shade hx-modal" @click="dismiss">
    <view
      ref="pane"
      class="hx-pane hx-dialog-pane"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      @click.stop
    >
      <text class="hx-heading">{{ title }}</text>
      <view class="hx-message" :class="{ 'hx-custom-actions': customActions }"><slot /></view>
      <view v-if="!customActions" class="hx-actions">
        <button class="hx-btn hx-cancel" :disabled="locked" @click="dismiss">取消</button>
        <button
          class="hx-btn hx-primary hx-confirm"
          :disabled="confirmDisabled || locked"
          @click="finish(true)"
        >
          确认
        </button>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { useModal } from "./overlay";
const props = defineProps<{
  modelValue: boolean;
  title: string;
  confirmDisabled?: boolean;
  customActions?: boolean;
  locked?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean]; confirm: []; cancel: [] }>();
const { pane, dismiss } = useModal(
  () => props.modelValue,
  () => finish(false),
  () => !!props.locked,
);
function finish(ok: boolean) {
  if (!props.modelValue || props.locked || (ok && props.confirmDisabled)) return;
  emit("update:modelValue", false);
  if (ok) emit("confirm");
  else emit("cancel");
}
</script>
