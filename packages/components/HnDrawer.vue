<template>
  <view
    v-if="modelValue"
    class="hx-shade hx-drawer"
    :class="'hx-drawer-' + (side || 'right')"
    @click="dismiss"
    ><view
      ref="pane"
      class="hx-drawer-sheet"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      @click.stop
      ><view class="hx-line hx-drawer-head"
        ><text class="hx-heading">{{ title }}</text
        ><button class="hx-inline hx-dismiss" aria-label="关闭抽屉" @click="dismiss">
          <text class="hx-dismiss-stroke"></text><text class="hx-dismiss-stroke"></text></button></view
      ><view class="hx-drawer-body"><slot /></view></view
  ></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: boolean;
  title: string;
  side?: "left" | "right" | "bottom";
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean]; cancel: [] }>();
import { useModal } from "./overlay";
const { pane, dismiss } = useModal(
  () => props.modelValue,
  () => {
    emit("update:modelValue", false);
    emit("cancel");
  },
);
</script>
