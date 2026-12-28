<template>
  <view class="hx-side"
    ><button class="hx-btn" :aria-expanded="modelValue" @click="toggle">
      {{ modelValue ? "收起" : "展开" }}{{ title || "导航" }}</button
    ><view v-if="modelValue" :class="{ 'hx-shade hx-side-mask': narrow }" @click.self="dismiss"
      ><view
        ref="pane"
        class="hx-side-body"
        :role="narrow ? 'dialog' : 'navigation'"
        :aria-modal="narrow ? 'true' : undefined"
        :aria-label="title || '导航'"
        :style="{ width: Math.max(128, width || 240) + 'px' }"
        ><button v-if="narrow" class="hx-btn" @click="dismiss">关闭导航</button
        ><slot /></view></view
  ></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ modelValue: boolean; title?: string; width?: number }>();
const emit = defineEmits<{ "update:modelValue": [open: boolean] }>();
import { useModal } from "./overlay";
import { useNarrow } from "./layout";
const narrow = useNarrow();
const { pane, dismiss } = useModal(
  () => narrow.value && props.modelValue,
  () => emit("update:modelValue", false),
);
function toggle() {
  emit("update:modelValue", !props.modelValue);
}
</script>
