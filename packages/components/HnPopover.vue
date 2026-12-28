<template>
  <view
    ref="root"
    class="hx-anchor"
    @mouseenter="hoverEnter"
    @mouseleave="hoverLeave"
    ><button class="hx-btn" :aria-expanded="open" @click="toggle">{{ label }}</button
    ><view v-if="open" ref="panel" class="hx-float"
      ><slot /><button class="hx-inline" @click="close">关闭</button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ label: string; hover?: boolean }>();
import { useFloat } from "./floating";
import { ref } from "vue";
const open = ref(false);
// 记录当前是否由 hover 打开：hover 打开的首次点击改为“钉住”，不立即关闭；
// 钉住后离开仍保持，点击/关闭按钮/Escape/外部点击才会关闭。
let byHover = false;
function close() {
  open.value = false;
  byHover = false;
}
function hoverEnter() {
  if (!props.hover || open.value) return;
  byHover = true;
  open.value = true;
}
function hoverLeave() {
  if (props.hover && byHover) close();
}
function toggle() {
  if (!open.value) {
    byHover = false;
    open.value = true;
  } else if (byHover) {
    byHover = false;
  } else {
    close();
  }
}
// hover 仅由指针触发，不把键盘焦点从当前输入抢进浮层；点击/键盘（非 hover）保留原聚焦行为。
const { root, panel } = useFloat(open, close, !props.hover);
</script>
