<template>
  <view ref="root" class="hx-anchor" @mouseenter="open = true" @mouseleave="close"
    ><button
      class="hx-inline"
      tabindex="0"
      :aria-label="label + ' ' + content"
      @focus="focusIn"
      @blur="close"
      @longpress="open = true"
      @click="toggle"
    >
      {{ label }}</button
    ><view v-if="open" ref="panel" role="tooltip" class="hx-float" @click="close">{{
      content
    }}</view></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ label: string; content: string }>();
import { useFloat, hoverDevice } from "./floating";
import { ref } from "vue";
const open = ref(false);
function close() {
  open.value = false;
}
const { root, panel } = useFloat(open, close, false);
let focusedAt = 0;
function focusIn() {
  focusedAt = Date.now();
  open.value = true;
}
function toggle() {
  open.value = !open.value || hoverDevice() || Date.now() - focusedAt < 250;
}
</script>
