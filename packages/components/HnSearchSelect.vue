<template>
  <view ref="root" class="hx-field"
    ><text>{{ label }}</text
    ><input class="hx-control" :aria-label="label" :value="query" @input="input" /><view
      v-if="busy"
      role="status"
      >搜索中…</view
    ><button v-else-if="error" class="hx-inline" @click="run">查询失败，重试</button
    ><view v-else-if="active"
      ><button v-for="item in items" :key="item" class="hx-option" @click="select(item)">
        {{ item }}</button
      ><text v-if="!items.length">没有匹配项</text></view
    ><button class="hx-inline" @click="select('')">清空</button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string;
  label: string;
  search: (query: string, cancel: (fn: () => void) => void) => Promise<string[]>;
  delay?: number;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
import { ref, watch, onBeforeUnmount, onMounted } from "vue";
import { useTask } from "./task";
import { bindNativeInput, hasNativeInput, inputText } from "./platform";
const query = ref(props.modelValue),
  items = ref<string[]>([]),
  active = ref(false),
  busy = ref(false),
  error = ref(false),
  task = useTask();
const root = ref<unknown>(null);
let timer: ReturnType<typeof setTimeout> | undefined;
let unbind: (() => void) | undefined;
onMounted(() => {
  unbind = bindNativeInput(root.value, (value) => schedule(value));
});
function reset() {
  clearTimeout(timer);
  timer = undefined;
  task.cancel();
  active.value = busy.value = error.value = false;
}
watch(
  () => props.modelValue,
  (v) => {
    reset();
    query.value = v;
  },
);
onBeforeUnmount(() => {
  unbind?.();
  reset();
});
function schedule(text: string) {
  reset();
  query.value = text;
  busy.value = true;
  timer = setTimeout(run, props.delay ?? 250);
}
function input(e: Event) {
  if (hasNativeInput()) return;
  const text = inputText(e);
  // 原生桥接已经按最新文本排期时，忽略紧随其后的节流 input，避免把防抖重新延后。
  if (text === query.value && timer !== undefined) return;
  schedule(text);
}
async function run() {
  busy.value = true;
  const r = await task.run((cancel) => props.search(query.value, cancel));
  if (r.status === "cancelled") return;
  busy.value = false;
  active.value = true;
  error.value = r.status !== "success";
  items.value = r.status === "success" ? r.value : [];
}
function select(s: string) {
  reset();
  query.value = s;
  emit("update:modelValue", s);
}
</script>
