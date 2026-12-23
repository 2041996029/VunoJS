<template>
  <view class="hx-carousel" @touchstart="start" @touchend="finish" @touchcancel="reset"
    ><view class="hx-slide"
      ><slot :index="index" :item="items[index]">{{ items[index] || "暂无内容" }}</slot></view
    ><view class="hx-space"
      ><button class="hx-inline" :disabled="!loop && !index" @click="move(-1)">上一页</button
      ><text>{{ items.length ? index + 1 : 0 }} / {{ items.length }}</text
      ><button class="hx-inline" :disabled="!loop && index >= items.length - 1" @click="move(1)">
        下一页</button
      ><button v-if="interval" class="hx-inline" @click="paused = !paused">
        {{ paused ? "播放" : "暂停" }}
      </button></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  items: string[];
  modelValue: number;
  loop?: boolean;
  interval?: number;
}>();
const emit = defineEmits<{ "update:modelValue": [index: number] }>();
import { ref, computed, watch, watchEffect } from "vue";
import { swipe, reduced } from "./gesture";
const index = computed(() => Math.max(0, Math.min(props.items.length - 1, props.modelValue)));
const paused = ref(reduced());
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
  if (!props.loop && (i < 0 || i >= count)) {
    paused.value = true;
    return;
  }
  emit("update:modelValue", (i + count) % count);
}
const { start, finish, reset } = swipe("x", (n) => move(n > 0 ? -1 : 1));
watchEffect((clean) => {
  if (props.interval && !paused.value && props.items.length > 1) {
    const id = setInterval(() => move(1), Math.max(1000, props.interval));
    clean(() => clearInterval(id));
  }
});
</script>
