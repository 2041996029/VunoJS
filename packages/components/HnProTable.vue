<template>
  <view ref="root" class="hx-schema"
    ><input class="hx-control" :aria-label="'搜索' + label" placeholder="输入关键字" :value="query" @input="input" /><view
      class="hx-space"
      ><button class="hx-btn" @click="search">查询</button
      ><button class="hx-btn" :disabled="batchBlocked" @click="batch">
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
      @select="emit('select', $event)" /><text v-if="batchNotice" class="hx-hint" role="status">{{ batchNotice }}</text
    ><HnPagination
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
  /** 宿主强制禁用批量入口（权限/离线校验等）；不影响查询、翻页与选择。默认 false。 */
  batchDisabled?: boolean;
  /**
   * 宿主批量前复核：在 emit('batch') 之前调用，只有返回 true 才提交；返回 false 或抛错都不提交，
   * 保留选择并提示待确认，宿主可稍后再次触发。异步复核期间批量入口保持禁用。
   */
  verifyBatch?: (keys: string[]) => boolean | Promise<boolean>;
}>();
const emit = defineEmits<{ batch: [keys: string[]]; select: [key: string] }>();
import HnTable from "./HnTable.vue";
import HnPagination from "./HnPagination.vue";
import { computed, ref, onMounted, onBeforeUnmount, watch } from "vue";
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
  applied = ref(""),
  verifying = ref(false),
  verifyNotice = ref("");
const root = ref<unknown>(null);
let loadId = 0;
let disposed = false;
onBeforeUnmount(() => {
  disposed = true;
});
/**
 * 已确认的非空当前页行 id，按「页码|已应用查询」记录。刷新成功后只剔除「上次确认在当前页、
 * 这次已消失」的已选项；其他页的选择不受影响，跨页批量保持可用。
 */
const confirmedPage = new Map<string, string[]>();
const viewOf = () => `${page.value}|${applied.value}`;
/**
 * 批量入口的阻断条件：失败态、同源空集（rows 为空且非加载中）、忙碌/复核中、无选择或宿主禁用。
 * 失败时 rows 仍是旧数据但界面不再展示表格，所以必须显式按 error 阻断，不能只看行数。
 */
const batchBlocked = computed(
  () =>
    props.batchDisabled === true ||
    busy.value ||
    verifying.value ||
    !selected.value.length ||
    error.value ||
    !rows.value.length,
);
/**
 * 失败或空集时保留选择，但明确标为待确认（不可见旧选择不能当作当前可执行数据）。
 * 正常成功且 rows 非空时不显示待确认提示，跨页选择照常提交。
 */
const pendingNotice = computed(() => {
  if (!selected.value.length) return "";
  if (error.value) return `刷新失败，已选 ${selected.value.length} 项待确认`;
  if (!busy.value && !rows.value.length) return `当前结果为空，已选 ${selected.value.length} 项待确认`;
  return "";
});
const batchNotice = computed(() => pendingNotice.value || verifyNotice.value);
function sourceKey() {
  return props.dataSourceKey !== undefined ? props.dataSourceKey : props.request;
}
function input(e: Event) {
  query.value = inputText(e);
}
function change(keys: string[]) {
  verifyNotice.value = "";
  selected.value = [
    ...new Set([...selected.value.filter((k) => !rows.value.some((x) => x.id === k)), ...keys]),
  ];
}
/**
 * 批量入口。旧用法（不传新 props）只在失败/空集/忙碌时阻断；传 verifyBatch 时先异步复核，
 * 只有返回 true 才 emit。复核失败或异常不提交、保留选择并提示；复核期间刷新、选择变化或卸载均作废旧载荷。
 */
async function batch() {
  if (batchBlocked.value) return;
  verifyNotice.value = "";
  const keys = selected.value.slice();
  if (props.verifyBatch) {
    const verifiedAt = loadId;
    verifying.value = true;
    let ok = false;
    let failure: "" | "failed" | "error" = "";
    try {
      ok = (await props.verifyBatch(keys.slice())) === true;
      if (!ok) failure = "failed";
    } catch {
      failure = "error";
    } finally {
      verifying.value = false;
    }
    if (!ok) {
      // 卸载或数据刷新导致的失败不再提示旧载荷。
      if (disposed || loadId !== verifiedAt) return;
      verifyNotice.value =
        failure === "error"
          ? `批量复核失败，已选 ${keys.length} 项待确认`
          : `批量复核未通过，已选 ${keys.length} 项待确认`;
      return;
    }
    // 复核期间卸载、刷新或选择变化：旧载荷不再提交，需基于最新状态重新触发。
    if (disposed || loadId !== verifiedAt || batchBlocked.value) return;
    if (keys.length !== selected.value.length || keys.some((k, i) => k !== selected.value[i])) {
      verifyNotice.value = `选择已变化，已选 ${selected.value.length} 项待确认`;
      return;
    }
  }
  emit("batch", keys);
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
  verifyNotice.value = "";
  confirmedPage.clear();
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
  verifyNotice.value = "";
  confirmedPage.clear();
}
async function load() {
  const token = ++loadId;
  const view = viewOf();
  busy.value = true;
  error.value = false;
  verifyNotice.value = "";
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
  // 同一查询/页码刷新成功（rows 非空）后，剔除「上次确认在当前页、这次已消失」的已选项；
  // 其他页的选择保持，跨页批量不受影响。空结果保留选择并进入待确认，不在这里清空。
  // 当 total 不超过本页行数时，本页已覆盖全部结果（含页码被修正回退的情形），
  // 不在本页的已选项同样可判定失效，一并剔除；否则跨页选择一律保留交给宿主/verifyBatch。
  if (rows.value.length) {
    const previous = confirmedPage.get(view);
    const present = new Set(rows.value.map((row) => row.id));
    const gone = new Set<string>();
    if (previous) for (const id of previous) if (!present.has(id)) gone.add(id);
    if (total.value <= rows.value.length) {
      for (const id of selected.value) if (!present.has(id)) gone.add(id);
    }
    if (gone.size && selected.value.length)
      selected.value = selected.value.filter((id) => !gone.has(id));
    confirmedPage.set(
      view,
      rows.value.map((row) => row.id),
    );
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
