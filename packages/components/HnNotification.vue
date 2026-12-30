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
type NoticeItem = {
  key: string;
  title: string;
  message: string;
  kind?: "success" | "error" | "info";
  duration?: number;
};
const props = defineProps<{
  items: NoticeItem[];
}>();
const emit = defineEmits<{ close: [key: string] }>();
import { computed, watch, onBeforeUnmount } from "vue";
const DEFAULT_DURATION = 4500;
const queue = computed(() => Array.from(new Map(props.items.map((x) => [x.key, x])).values()));
// 有效时长：缺省 4500ms；非有限值、0 与负数都不自动关闭（持续展示，由手动 close 或宿主移除）。
function lifetime(item: NoticeItem) {
  const n = Number(item.duration ?? DEFAULT_DURATION);
  return Number.isFinite(n) && n > 0 ? n : 0;
}
type Task = { item: NoticeItem; duration: number; timer?: ReturnType<typeof setTimeout> };
// 逐 key 记住当前对象、有效时长与计时器；timer 为空表示「该对象/该时长已触发过或不自动关闭」。
const tasks = new Map<string, Task>();
let disposed = false;
function remove(key: string) {
  const task = tasks.get(key);
  if (task?.timer !== undefined) {
    clearTimeout(task.timer);
    task.timer = undefined;
  }
  if (!disposed) emit("close", key);
}
function sync() {
  // 同键保留最后一条；只有 duration 变化或对象替换（含新增/移除）才重建该 key 的计时器。
  const latest = new Map<string, { item: NoticeItem; duration: number }>();
  for (const item of props.items) latest.set(item.key, { item, duration: lifetime(item) });
  for (const [key, task] of tasks) {
    if (!latest.has(key)) {
      if (task.timer !== undefined) clearTimeout(task.timer);
      tasks.delete(key);
    }
  }
  for (const [key, task] of tasks) {
    const next = latest.get(key);
    if (!next || next.item !== task.item || next.duration !== task.duration) {
      if (task.timer !== undefined) clearTimeout(task.timer);
      tasks.delete(key);
    }
  }
  for (const [key, next] of latest) {
    if (tasks.has(key)) continue;
    if (next.duration > 0) {
      const task: Task = { item: next.item, duration: next.duration };
      task.timer = setTimeout(() => {
        const current = tasks.get(key);
        if (!current || current.timer !== task.timer) return;
        // 只清 timer、保留条目：同一对象/时长不会因其它通知变化被重新计时。
        current.timer = undefined;
        if (!disposed) emit("close", key);
      }, next.duration);
      tasks.set(key, task);
    } else {
      tasks.set(key, { item: next.item, duration: next.duration });
    }
  }
}
watch(
  () => props.items.map((item) => ({ key: item.key, item, duration: lifetime(item) })),
  sync,
  { immediate: true },
);
onBeforeUnmount(() => {
  disposed = true;
  for (const task of tasks.values()) if (task.timer !== undefined) clearTimeout(task.timer);
  tasks.clear();
});
</script>
