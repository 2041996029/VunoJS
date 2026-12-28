<template>
  <view @touchstart="begin" @touchmove="track" @touchend="finish" @touchcancel="reset"
    ><button class="hx-inline" :disabled="busy" @click="run">
      {{ busy ? "刷新中" : distance > 0 ? "下拉 " + distance + "px" : status }}</button
    ><slot
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  refresh: (cancel: (f: () => void) => void) => Promise<void>;
  scrollTop?: number;
  threshold?: number;
}>();
import { ref } from "vue";
import { useTask } from "./task";
import { swipe } from "./gesture";
const status = ref("下拉或点击刷新"),
  busy = ref(false),
  task = useTask();
const { start, track, finish, reset, distance } = swipe(
  "y",
  (d) => {
    if (d > 0) run();
  },
  props.threshold || 64,
);
function begin(e: TouchEvent) {
  if (!busy.value && !props.scrollTop) start(e);
  else reset();
}
async function run() {
  if (busy.value) return;
  busy.value = true;
  const r = await task.run(props.refresh);
  busy.value = false;
  status.value = r.status === "success" ? "已刷新，点击重载" : "刷新失败，重试";
}
</script>
