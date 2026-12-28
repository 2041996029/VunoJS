<template>
  <view class="hx-carousel" @touchstart="start" @touchend="finish" @touchcancel="reset"
    ><view class="hx-slide"
      ><slot :index="index" :item="items[index]">{{ items[index] || "暂无内容" }}</slot></view
    ><view class="hx-space"
      ><button class="hx-inline" :disabled="!loop && !index" @click="move(-1)">上一页</button
      ><text>{{ items.length ? index + 1 : 0 }} / {{ items.length }}</text
      ><button class="hx-inline" :disabled="!loop && index >= items.length - 1" @click="move(1)">
        下一页</button
      ><button v-if="delay && items.length > 1" class="hx-inline" @click="toggle">
        {{ stopped ? "播放" : "暂停" }}
      </button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  items: string[];
  modelValue: number;
  loop?: boolean;
  interval?: number;
}>();
const emit = defineEmits<{ "update:modelValue": [index: number] }>();
import { computed, ref, watch, watchEffect } from "vue";
import { swipe, reduced } from "./gesture";
const index = computed(() => Math.max(0, Math.min(props.items.length - 1, props.modelValue)));
// 用户暂停（含 prefers-reduced-motion 初始值）与非循环“到末页”分开：
// 换数据或索引回到前面时由 atEnd 自动恢复，不再需要用户手动点播放。
const paused = ref(reduced());
// interval 按毫秒计时，最低 1000ms（catalog 平台说明同步）；非有限值或 ≤0 视为不自动播放。
const delay = computed(() => {
  const n = Number(props.interval);
  return Number.isFinite(n) && n > 0 ? Math.max(1000, n) : 0;
});
const atEnd = computed(
  () => !props.loop && props.items.length > 0 && index.value >= props.items.length - 1,
);
const stopped = computed(() => paused.value || atEnd.value);
watch(
  index,
  (n) => {
    if (n !== props.modelValue) emit("update:modelValue", n);
  },
  { immediate: true },
);
function move(d: number) {
  const count = props.items.length;
  if (count < 2) return;
  const i = index.value + d;
  if (!props.loop && (i < 0 || i >= count)) return;
  emit("update:modelValue", (i + count) % count);
}
function toggle() {
  if (stopped.value) {
    paused.value = false;
    // 非循环已到末页：从首页重新开始，避免停在末页无法推进。
    if (atEnd.value) emit("update:modelValue", 0);
  } else paused.value = true;
}
const { start, finish, reset } = swipe("x", (n) => move(n > 0 ? -1 : 1));
watchEffect((clean) => {
  if (delay.value && !stopped.value && props.items.length > 1) {
    const id = setInterval(() => move(1), delay.value);
    clean(() => clearInterval(id));
  }
});
</script>
