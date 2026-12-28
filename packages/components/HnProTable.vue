<template>
  <view ref="root" class="hx-schema"
    ><input class="hx-control" :aria-label="'搜索' + label" placeholder="输入关键字" :value="query" @input="input" /><view
      class="hx-space"
      ><button class="hx-btn" @click="search">查询</button
      ><button class="hx-btn" :disabled="!selected.length || busy" @click="batch">
        批量处理 {{ selected.length }}</button
      ><slot name="actions" /></view
    ><text v-if="busy">读取中…</text
    ><button v-else-if="error" class="hx-inline" @click="load">请求失败，重试</button
    ><view v-else-if="!rows.length">暂无数据</view
    ><HnTable
      v-else
      :rows="rows"
      :columns="columns"
      :label="label"
      selectable
      :checked-ids="selected"
      @update:checked-ids="change"
      @select="emit('select', $event)" /><HnPagination
      :model-value="page"
      :total="total"
      :page-size="pageSize || 10"
      @update:model-value="goto"
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label: string;
  columns: { key: string; label: string }[];
  request: (
    params: { page: number; size: number; query: string },
    cancel: (fn: () => void) => void,
  ) => Promise<{ rows: Row[]; total: number }>;
  pageSize?: number;
  /** 数据源身份。省略时退回比较 request 引用；传它可让内联 request 重建不触发请求。 */
  dataSourceKey?: string | number;
}>();
const emit = defineEmits<{ batch: [keys: string[]]; select: [key: string] }>();
import HnTable from "./HnTable.vue";
import HnPagination from "./HnPagination.vue";
import { ref, onMounted, watch } from "vue";
import { inputText, readInputValues } from "./platform";
import { useTask } from "./task";
import { pageCount, pageNumber } from "./pagination";
import type { Row } from "./schema";
const task = useTask(),
  page = ref(1),
  total = ref(0),
  rows = ref<Row[]>([]),
  selected = ref<string[]>([]),
  busy = ref(false),
  error = ref(false),
  query = ref(""),
  applied = ref("");
const root = ref<unknown>(null);
let loadId = 0;
function sourceKey() {
  return props.dataSourceKey !== undefined ? props.dataSourceKey : props.request;
}
function input(e: Event) {
  query.value = inputText(e);
}
function change(keys: string[]) {
  selected.value = [
    ...new Set([...selected.value.filter((k) => !rows.value.some((x) => x.id === k)), ...keys]),
  ];
}
function batch() {
  if (busy.value || !selected.value.length) return;
  emit("batch", selected.value.slice());
}
function goto(n: number) {
  page.value = n;
  void load();
}
function search() {
  // 点击查询时 uni H5 的最后一个 input 可能仍在 100ms 节流窗口里：以当前输入框文本为准。
  const values = readInputValues(root.value);
  if (values && typeof values[0] === "string") query.value = values[0];
  applied.value = query.value;
  selected.value = [];
  page.value = 1;
  void load();
}
// 数据源/页容量变化：先立即作废请求、选择集、行和页码；加载成功前批量入口保持禁用。
function invalidate() {
  loadId++;
  task.cancel();
  page.value = 1;
  total.value = 0;
  rows.value = [];
  selected.value = [];
  error.value = false;
  busy.value = false;
}
async function load() {
  const token = ++loadId;
  busy.value = true;
  error.value = false;
  const result = await task.run((cancel) =>
    props.request(
      { page: page.value, size: props.pageSize || 10, query: applied.value },
      cancel,
    ),
  );
  if (result.status === "cancelled" || token !== loadId) return;
  if (result.status !== "success") {
    busy.value = false;
    error.value = true;
    return;
  }
  error.value = false;
  rows.value = result.value.rows;
  total.value = result.value.total;
  // 成功响应把总页数缩小到当前页之外：先修正页码并重新载入该页，期间保持 busy。
  const current = pageNumber(page.value, pageCount(total.value, props.pageSize || 10));
  if (current !== page.value) {
    page.value = current;
    await load();
    return;
  }
  busy.value = false;
}
/** 刷新当前页；需要重新拉数据又不想重建 key 时由宿主调用。 */
function refresh() {
  return load();
}
defineExpose({ refresh });
watch(
  () => [sourceKey(), props.pageSize],
  () => {
    invalidate();
    void load();
  },
);
onMounted(load);
</script>
