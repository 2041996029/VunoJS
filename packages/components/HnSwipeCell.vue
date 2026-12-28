<template>
  <view class="hx-entry" @touchstart="start" @touchend="finish" @touchcancel="reset"
    ><view class="hx-line"
      ><slot /><button
        class="hx-inline"
        @click="show(modelValue === itemKey ? '' : right ? 'right' : 'left')"
      >
        {{ modelValue === itemKey ? "收起" : "操作" }}
      </button></view
    ><view v-if="modelValue === itemKey" class="hx-space"
      ><button v-if="left && !confirming" class="hx-inline" @click="act('left')">{{ left }}</button
      ><button
        v-if="right"
        class="hx-inline"
        :class="{ 'hx-destructive': danger }"
        @click="act('right')"
      >
        {{ confirming ? "确认" + right : right }}</button
      ><button class="hx-inline" @click="show('')">取消</button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string;
  itemKey: string;
  left?: string;
  right?: string;
  danger?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [key: string]; action: [side: string] }>();
import { ref, watch } from "vue";
import { swipe } from "./gesture";
const confirming = ref(false);
watch(
  () => props.modelValue,
  () => (confirming.value = false),
);
function show(side: string) {
  confirming.value = false;
  emit("update:modelValue", side ? props.itemKey : "");
}
const { start, finish, reset } = swipe("x", (n) =>
  show(n > 0 ? (props.left ? "left" : "") : props.right ? "right" : ""),
);
function act(side: string) {
  if (side === "right" && props.danger && !confirming.value) {
    confirming.value = true;
    return;
  }
  emit("action", side);
  show("");
}
</script>
