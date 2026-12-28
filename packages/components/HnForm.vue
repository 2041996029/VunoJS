<template>
  <view class="hx-form" role="form" :aria-label="label" :aria-busy="busy">
    <slot />
    <view class="hx-actions hx-form-actions">
      <button class="hx-btn hx-reset" :disabled="busy" @click="action('reset')">重置</button>
      <button v-if="cancelable" class="hx-btn hx-cancel" :disabled="busy" @click="action('cancel')">
        取消
      </button>
      <button
        class="hx-btn hx-primary hx-confirm"
        :disabled="busy || invalid"
        @click="action('submit')"
      >
        {{ busy ? "处理中…" : submitLabel || "确认" }}
      </button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { nextTick } from "vue";
const props = defineProps<{
  label: string;
  busy?: boolean;
  invalid?: boolean;
  cancelable?: boolean;
  submitLabel?: string;
}>();
const emit = defineEmits<{ reset: []; cancel: []; submit: [] }>();
let locked = false;
function action(kind: "reset" | "cancel" | "submit") {
  if (props.busy || locked) return;
  if (kind === "reset") emit("reset");
  else if (kind === "cancel") emit("cancel");
  else if (!props.invalid) {
    locked = true;
    nextTick(() => {
      locked = false;
    });
    emit("submit");
  }
}
</script>
