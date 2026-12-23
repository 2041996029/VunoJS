<template>
  <view class="hx-schema"
    ><input class="hx-control" placeholder="输入关键字" :value="query" @input="input" /><view
      class="hx-space"
      ><button class="hx-btn" @click="search">查询</button
      ><button
        class="hx-btn"
        :disabled="!selected.length || busy"
        @click="emit('batch', selected.slice())"
      >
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
const props = defineProps<{
  label: string;
  columns: { key: string; label: string }[];
  request: (
    params: { page: number; size: number; query: string },
    cancel: (fn: () => void) => void,
  ) => Promise<{ rows: Row[]; total: number }>;
  pageSize?: number;
}>();
const emit = defineEmits<{ batch: [keys: string[]]; select: [key: string] }>();
import HnTable from "./HnTable.vue";
import HnPagination from "./HnPagination.vue";
import { ref, onMounted } from "vue";
import { inputText } from "./platform";
import { useTask } from "./task";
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
function input(e: Event) {
  query.value = inputText(e);
}
function change(keys: string[]) {
  selected.value = [
    ...new Set([...selected.value.filter((k) => !rows.value.some((x) => x.id === k)), ...keys]),
  ];
}
function goto(n: number) {
  page.value = n;
  load();
}
function search() {
  applied.value = query.value;
  selected.value = [];
  goto(1);
}
async function load() {
  busy.value = true;
  const result = await task.run((cancel) =>
    props.request({ page: page.value, size: props.pageSize || 10, query: applied.value }, cancel),
  );
  if (result.status === "cancelled") return;
  busy.value = false;
  error.value = result.status !== "success";
  if (result.status === "success") {
    rows.value = result.value.rows;
    total.value = result.value.total;
  }
}
onMounted(load);
</script>
