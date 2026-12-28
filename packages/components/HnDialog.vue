<template>
  <view v-if="modelValue" class="hx-shade hx-modal" @click="dismiss">
    <view
      ref="pane"
      class="hx-pane hx-dialog-pane"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      tabindex="-1"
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
import "./brand-console";
import { useModal } from "./overlay";
import { nextTick } from "vue";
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
let settling = false;
function finish(ok: boolean) {
  if (settling || !props.modelValue || props.locked || (ok && props.confirmDisabled)) return;
  settling = true;
  nextTick(() => {
    settling = false;
  });
  emit("update:modelValue", false);
  if (ok) emit("confirm");
  else emit("cancel");
}
</script>
