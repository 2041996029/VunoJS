<template>
  <view class="hx-notices" aria-live="polite"
    ><view
      class="hx-notice"
      v-for="item in queue"
      :key="item.key"
      :class="'hx-notice-' + (item.kind || 'info')"
    >
      <view class="hx-line">
        <view class="hx-heading">
          <text class="hx-notice-dot" aria-hidden="true"></text>
          <text
            >{{ item.kind === "error" ? "错误" : item.kind === "success" ? "成功" : "通知" }} ·
            {{ item.title }}</text
          >
        </view>
        <button class="hx-inline hx-dismiss" aria-label="关闭通知" @click="remove(item.key)">
          <text class="hx-dismiss-stroke"></text><text class="hx-dismiss-stroke"></text>
        </button>
      </view>
      <view class="hx-notice-body">{{ item.message }}</view></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  items: {
    key: string;
    title: string;
    message: string;
    kind?: "success" | "error" | "info";
    duration?: number;
  }[];
}>();
const emit = defineEmits<{ close: [key: string] }>();
import { computed, watch, onBeforeUnmount } from "vue";
const queue = computed(() => Array.from(new Map(props.items.map((x) => [x.key, x])).values()));
const timers = new Map<string, ReturnType<typeof setTimeout>>();
function remove(key: string) {
  clearTimeout(timers.get(key));
  timers.delete(key);
  emit("close", key);
}
watch(
  queue,
  (items, old) => {
    for (const [k, t] of timers) {
      if (!items.some((x) => x.key === k && old?.includes(x))) {
        clearTimeout(t);
        timers.delete(k);
      }
    }
    for (const x of items) {
      if (!timers.has(x.key) && (x.duration ?? 4500) > 0)
        timers.set(
          x.key,
          setTimeout(() => remove(x.key), x.duration ?? 4500),
        );
    }
  },
  { immediate: true },
);
onBeforeUnmount(() => timers.forEach((t) => clearTimeout(t)));
</script>
