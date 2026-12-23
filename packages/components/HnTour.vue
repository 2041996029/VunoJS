<template>
  <view v-if="modelValue && step" class="hx-guide"
    ><view v-if="rect" class="hx-highlight" :style="rect" /><view class="hx-tour"
      ><view class="hx-heading">{{ index + 1 }} / {{ steps.length }} · {{ step.title }}</view
      ><view>{{ step.message }}</view
      ><text v-if="step.target && !rect" class="hx-type-muted">当前使用步骤说明</text
      ><view class="hx-space"
        ><button class="hx-inline" @click="finish(false)">跳过</button
        ><button v-if="index" class="hx-btn" @click="index--">上一步</button
        ><button class="hx-btn hx-primary" @click="next">
          {{ index === steps.length - 1 ? "完成" : "下一步" }}
        </button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
  steps: { title: string; message: string; target?: string }[];
}>();
const emit = defineEmits<{ "update:modelValue": [open: boolean]; finish: [complete: boolean] }>();
import { computed, ref, watch } from "vue";
import { rectFor } from "./floating";
const index = ref(0),
  step = computed(() => props.steps[index.value]),
  rect = computed(() => (props.modelValue ? rectFor(step.value?.target) : null));
watch(
  () => [props.modelValue, props.steps],
  () => (index.value = 0),
);
function next() {
  if (index.value === props.steps.length - 1) finish(true);
  else index.value++;
}
function finish(complete: boolean) {
  emit("update:modelValue", false);
  emit("finish", complete);
}
</script>
