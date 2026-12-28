<template>
  <view class="hx-schema"
    ><button class="hx-btn" :disabled="picking" @click="add">选择文件</button
    ><text class="hx-error" v-if="error">{{ error }}</text
    ><view v-for="item in queue" :key="item.id" class="hx-entry"
      ><text>{{ item.file.name }} · {{ item.status }} {{ item.progress }}%</text
      ><view class="hx-space"
        ><button class="hx-inline" @click="emit('preview', item.file)">预览</button
        ><button v-if="item.status === '上传中'" class="hx-inline" @click="task.cancel()">
          取消</button
        ><button
          v-if="item.status === '失败' || item.status === '已取消'"
          class="hx-inline"
          @click="retry(item)"
        >
          重试</button
        ><button class="hx-inline" @click="remove(item)">移除</button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  choose: () => Promise<LocalFile[]>;
  request: (
    file: LocalFile,
    progress: (n: number) => void,
    cancel: (fn: () => void) => void,
  ) => Promise<void>;
  accept?: string[];
  maxSize?: number;
}>();
const emit = defineEmits<{ preview: [file: LocalFile]; success: [file: LocalFile] }>();
import { ref, onBeforeUnmount } from "vue";
import { useTask } from "./task";
import type { UploadItem, LocalFile } from "./schema";
const picking = ref(false),
  queue = ref<UploadItem[]>([]),
  error = ref(""),
  task = useTask();
let id = 0,
  active = false,
  disposed = false;
onBeforeUnmount(() => (disposed = true));
async function add() {
  if (picking.value) return;
  picking.value = true;
  error.value = "";
  try {
    const files = await props.choose();
    if (disposed) return;
    for (const file of files) {
      if (
        !Number.isFinite(file.size) ||
        file.size < 0 ||
        file.size > (props.maxSize ?? Infinity) ||
        (props.accept && !props.accept.includes(file.type))
      ) {
        error.value = "文件类型或大小不符合要求";
        continue;
      }
      queue.value.push({ id: ++id, file, progress: 0, status: "等待" });
    }
    run();
  } catch {
    error.value = "选择失败，请重试";
  } finally {
    picking.value = false;
  }
}
function remove(x: UploadItem) {
  if (x.status === "上传中") task.cancel();
  queue.value = queue.value.filter((i) => i.id !== x.id);
}
function retry(x: UploadItem) {
  x.status = "等待";
  x.progress = 0;
  run();
}
async function run() {
  if (active || disposed) return;
  const x = queue.value.find((i) => i.status === "等待");
  if (!x) return;
  active = true;
  x.status = "上传中";
  let live = true;
  const result = await task.run(
    (cancel) =>
      props.request(
        x.file,
        (n) => {
          if (live && !disposed && Number.isFinite(n)) x.progress = Math.max(0, Math.min(100, n));
        },
        cancel,
      ),
    60000,
  );
  live = false;
  active = false;
  x.status =
    result.status === "success" ? "完成" : result.status === "cancelled" ? "已取消" : "失败";
  if (result.status === "success") {
    x.progress = 100;
    emit("success", x.file);
  }
  run();
}
</script>
