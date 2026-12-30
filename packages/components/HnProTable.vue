<template>
  <view ref="root" class="hx-schema hx-pro-table" :class="{ 'hx-pro-cursor': cursorMode }">
    <view v-if="$slots && $slots.filters" class="hx-pro-filters">
      <slot name="filters" />
    </view>
    <view v-if="showSearch" ref="searchBox" class="hx-pro-search">
      <input
        class="hx-control"
        :aria-label="'搜索' + label"
        placeholder="输入关键字"
        :value="query"
        @input="input"
      />
    </view>
    <view
      v-if="showSearch || showBatch || ($slots && ($slots.actions || $slots.toolbar))"
      class="hx-space hx-pro-tools"
    >
      <button v-if="showSearch" class="hx-btn" @click="search">{{ queryLabel }}</button>
      <button v-if="showBatch" class="hx-btn" :disabled="batchBlocked" @click="batch">
        {{ batchLabel }} {{ selected.length }}
      </button>
      <slot name="actions" />
      <slot name="toolbar" />
    </view>
    <view v-if="busy" class="hx-pro-state hx-pro-loading" role="status" aria-live="polite">
      <slot v-if="$slots && $slots.loading" name="loading" />
      <text v-else>{{ loadingText }}</text>
    </view>
    <view v-else-if="error" class="hx-pro-state hx-pro-error" role="alert">
      <slot v-if="$slots && $slots.error" name="error" :retry="load" :message="errorMessage" />
      <template v-else-if="customError">
        <text class="hx-pro-state-text">{{ errorMessage }}</text>
        <button class="hx-inline hx-pro-retry" @click="load">{{ retryText }}</button>
      </template>
      <button v-else class="hx-inline" @click="load">{{ errorText }}</button>
    </view>
    <view v-else-if="!rows.length" class="hx-pro-state hx-pro-empty" role="status">
      <slot v-if="$slots && $slots.empty" name="empty" :retry="load" />
      <text v-else>{{ emptyText }}</text>
    </view>
    <HnTable
      v-else
      :rows="rows"
      :columns="columns"
      :label="label"
      :row-key="rowKey"
      :show-actions="showActions !== false"
      selectable
      :checked-ids="selected"
      :clickable-rows="clickableRows"
      :active-key="activeKey"
      :selected-key="selectedKey"
      @update:checked-ids="change"
      @select="emit('select', $event)"
      @row-click="rowClick"
      @sort="emit('sort', $event)"
      @update:active-key="emit('update:activeKey', $event)"
      @update:selected-key="emit('update:selectedKey', $event)"
    >
      <!--
        ProTable 总是把 cell/actions 透传给 HnTable：无 ProTable 插槽时在这里输出等价默认内容，
        保证旧调用方的默认文本、查看详情按钮与可访问名不变；微信端静态插槽名保持固定。
      -->
      <template #cell="{ row, column, value }">
        <slot v-if="$slots && $slots.cell" name="cell" :row="row" :column="column" :value="value" />
        <text v-else>{{ cellText(row, column, value) }}</text>
      </template>
      <template #actions="{ row, select }">
        <slot
          v-if="$slots && $slots['row-actions']"
          name="row-actions"
          :row="row"
          :select="select"
        />
        <button v-else class="hx-link" :aria-label="viewLabel(row)" @click="select(row)">
          查看详情
        </button>
      </template>
    </HnTable>
    <text v-if="batchNotice" class="hx-hint" role="status">{{ batchNotice }}</text>
    <template v-if="showPager">
      <slot
        v-if="$slots && $slots.pager"
        name="pager"
        :page="page"
        :pages="pages"
        :busy="busy"
        :has-more="hasMore"
        :has-previous="cursorStack.length > 0"
        :refresh="refresh"
      />
      <HnPagination
        v-else-if="cursorMode"
        mode="cursor"
        :has-more="hasMore"
        :has-previous="cursorStack.length > 0"
        :loading="busy"
        :disabled="!!error"
        :previous-label="previousLabel"
        :next-label="nextLabel"
        :status-text="cursorStatus"
        @prev="cursorPrev"
        @next="cursorNext"
      />
      <HnPagination
        v-else
        :model-value="page"
        :total="total"
        :page-size="pageSize || 10"
        @update:model-value="goto"
      />
    </template>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import HnTable from "./HnTable.vue";
import HnPagination from "./HnPagination.vue";
import { computed, ref, onMounted, onBeforeUnmount, watch } from "vue";
import { inputText, readInputValues } from "./platform";
import { useTask } from "./task";
import { pageCount, pageNumber } from "./pagination";

type ProTableValue = string | number | boolean | null | undefined;
type ProTableRow = Record<string, ProTableValue>;
type ProColumn = {
  key: string;
  label: string;
  width?: number | string;
  minWidth?: number | string;
  align?: "left" | "right" | "center";
  sortable?: boolean;
  cell?: (scope: {
    row: ProTableRow;
    column: ProColumn;
    value: ProTableValue;
  }) => string | number | null | undefined;
  hidden?: boolean;
  mobileHidden?: boolean;
};
/** 请求参数：分页模式 { page, size, query }（旧契约）；游标模式追加 cursor（首屏为空字符串）。 */
type ProTableParams = { page: number; size: number; query: string; cursor?: string };
/** 响应：分页模式 total 已被视为可选（缺失时按当前行数）；游标模式使用 hasMore/nextCursor。 */
type ProTableResponse = {
  rows: ProTableRow[];
  total?: number;
  hasMore?: boolean;
  nextCursor?: string | null;
};
type ProTableSort = { key: string; direction: "asc" | "desc" | "none" };

const props = withDefaults(
  defineProps<{
    label: string;
    columns: ProColumn[];
    request: (params: ProTableParams, cancel: (fn: () => void) => void) => Promise<ProTableResponse>;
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
    /** 行身份字段，默认 id；传给 HnTable，并用于选择/失效复核。 */
    rowKey?: string;
    /** paged（默认，页码模式）或 cursor（游标模式：上一页/下一页 + nextCursor/hasMore）。 */
    mode?: "paged" | "cursor";
    /** mode="cursor" 的兼容别名；两者都传时 mode 优先。 */
    cursored?: boolean;
    /** 显示搜索框（默认 true）；hideSearch 为 true 时不渲染输入框与查询按钮。 */
    searchable?: boolean;
    hideSearch?: boolean;
    /** 隐藏批量入口（选择仍可用）；showBatch=false 等价。 */
    hideBatch?: boolean;
    showBatch?: boolean;
    /** 是否显示操作列（默认 true，保留旧「操作/查看详情」）；false 时不渲染操作列。 */
    showActions?: boolean;
    /** 默认 true；false 时交给宿主自管分页（或提供 pager 插槽）。 */
    showPager?: boolean;
    emptyText?: string;
    errorText?: string;
    loadingText?: string;
    queryLabel?: string;
    batchLabel?: string;
    /** 仅错误文案/重试文案被覆盖时使用独立重试按钮；默认保持旧单按钮「请求失败，重试」。 */
    retryLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    /** 行点击激活透传（HnTable clickableRows）。 */
    clickableRows?: boolean;
    activeKey?: string | null;
    selectedKey?: string | null;
  }>(),
  {
    rowKey: "id",
    mode: "paged",
    cursored: false,
    searchable: true,
    hideSearch: false,
    hideBatch: false,
    showBatch: true,
    showActions: true,
    showPager: true,
    emptyText: "暂无数据",
    errorText: "请求失败，重试",
    loadingText: "读取中…",
    queryLabel: "查询",
    batchLabel: "批量处理",
    previousLabel: "上一页",
    nextLabel: "下一页",
  },
);
/**
 * 公开插槽契约显式声明，使用 ProTable 自己的 ProTableRow/ProColumn 类型；避免生成的 .d.ts 引用
 * HnTable.vue 内部未导出的类型（TS4023），同时保留 __VLS_Slots 供消费端获得准确的插槽类型。
 * 每个插槽的作用域与模板中的 <slot> 绑定一一对应。
 */
const slots = defineSlots<{
  cell?: (props: { row: ProTableRow; column: ProColumn; value: unknown }) => unknown;
  "row-actions"?: (props: { row: ProTableRow; select: (row: ProTableRow) => void }) => unknown;
  filters?: (props: Record<string, never>) => unknown;
  actions?: (props: Record<string, never>) => unknown;
  toolbar?: (props: Record<string, never>) => unknown;
  loading?: (props: Record<string, never>) => unknown;
  empty?: (props: { retry: () => Promise<void> }) => unknown;
  error?: (props: { retry: () => Promise<void>; message: string }) => unknown;
  pager?: (props: {
    page: number;
    pages: number;
    busy: boolean;
    hasMore: boolean;
    hasPrevious: boolean;
    refresh: () => Promise<void>;
  }) => unknown;
}>();
const emit = defineEmits<{
  batch: [keys: string[]];
  select: [key: string];
  rowClick: [row: ProTableRow, key: string];
  sort: [sort: ProTableSort];
  "update:activeKey": [key: string];
  "update:selectedKey": [key: string];
}>();

const task = useTask(),
  page = ref(1),
  total = ref(0),
  rows = ref<ProTableRow[]>([]),
  selected = ref<string[]>([]),
  busy = ref(false),
  error = ref(false),
  query = ref(""),
  applied = ref(""),
  verifying = ref(false),
  verifyNotice = ref(""),
  cursor = ref(""),
  cursorStack = ref<string[]>([]),
  nextCursor = ref(""),
  hasMore = ref(false);
const root = ref<unknown>(null);
const searchBox = ref<unknown>(null);
let loadId = 0;
let disposed = false;
onBeforeUnmount(() => {
  disposed = true;
});

const cursorMode = computed(() => props.mode === "cursor" || props.cursored === true);
const showSearch = computed(() => props.searchable !== false && props.hideSearch !== true);
const showBatch = computed(() => props.showBatch !== false && props.hideBatch !== true);
const customError = computed(
  () => props.retryLabel !== undefined || props.errorText !== "请求失败，重试",
);
const errorMessage = computed(() => props.errorText || "请求失败，重试");
const retryText = computed(() => props.retryLabel ?? "重试");
const pages = computed(() => pageCount(total.value, props.pageSize || 10));
/** 游标状态区（aria-live）文案：页码为游标栈序号，不代表服务端页码。 */
const cursorStatus = computed(() => {
  const ordinal = cursorStack.value.length + 1;
  if (busy.value) return "第 " + ordinal + " 页 · " + props.loadingText;
  if (error.value) return "第 " + ordinal + " 页 · 读取失败";
  return "第 " + ordinal + " 页 · " + (hasMore.value ? "还有更多" : "已到末尾");
});

/**
 * 已确认的非空当前页行 id，按「页码/游标|已应用查询」记录。刷新成功后只剔除「上次确认在当前页、
 * 这次已消失」的已选项；其他页的选择不受影响，跨页批量保持可用。
 */
const confirmedPage = new Map<string, string[]>();
const viewOf = () =>
  `${cursorMode.value ? "c" : "p"}:${cursorMode.value ? cursor.value : page.value}|${applied.value}`;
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
function rowId(row: ProTableRow) {
  const key = props.rowKey || "id";
  const value = row[key];
  return value === null || value === undefined ? "" : String(value);
}
function sourceKey() {
  return props.dataSourceKey !== undefined ? props.dataSourceKey : props.request;
}
function input(e: Event) {
  query.value = inputText(e);
}
function change(keys: string[]) {
  verifyNotice.value = "";
  selected.value = [
    ...new Set([...selected.value.filter((k) => !rows.value.some((x) => rowId(x) === k)), ...keys]),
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
  // 点击查询时 uni H5 的最后一个 input 可能仍在 100ms 节流窗口里：以搜索框内当前文本为准，
  // 避免外部筛选插槽里的输入框排在前/后影响查询值。
  const values = readInputValues(searchBox.value ?? root.value);
  if (values && typeof values[0] === "string") query.value = values[0];
  applied.value = query.value;
  selected.value = [];
  page.value = 1;
  cursor.value = "";
  cursorStack.value = [];
  nextCursor.value = "";
  hasMore.value = false;
  verifyNotice.value = "";
  confirmedPage.clear();
  void load();
}
// 数据源/页容量/分页模式变化：先立即作废请求、选择集、行和页码；加载成功前批量入口保持禁用。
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
  cursor.value = "";
  cursorStack.value = [];
  nextCursor.value = "";
  hasMore.value = false;
  confirmedPage.clear();
}
/** 同一查询/游标下的成功结果：剔除可验证的失效选择，其余跨页选择交给宿主/verifyBatch。 */
function reconcileSelection(view: string, totalKnown: boolean) {
  if (!rows.value.length) return;
  const previous = confirmedPage.get(view);
  const present = new Set(rows.value.map((row) => rowId(row)));
  const gone = new Set<string>();
  if (previous) for (const id of previous) if (!present.has(id)) gone.add(id);
  // total 已知且不超过本页行数时，本页已覆盖全部结果，不在本页的已选项同样判定失效；
  // 游标模式 total 缺省（未知）时不能据此判定，只按当前页已确认项剔除。
  if (totalKnown && total.value <= rows.value.length) {
    for (const id of selected.value) if (!present.has(id)) gone.add(id);
  }
  if (gone.size && selected.value.length)
    selected.value = selected.value.filter((id) => !gone.has(id));
  confirmedPage.set(view, rows.value.map((row) => rowId(row)));
}
async function load() {
  const token = ++loadId;
  const view = viewOf();
  busy.value = true;
  error.value = false;
  verifyNotice.value = "";
  const size = props.pageSize || 10;
  const params: ProTableParams = cursorMode.value
    ? { page: cursorStack.value.length + 1, size, query: applied.value, cursor: cursor.value }
    : { page: page.value, size, query: applied.value };
  const result = await task.run((cancel) => props.request(params, cancel));
  if (result.status === "cancelled" || token !== loadId) return;
  if (result.status !== "success") {
    busy.value = false;
    error.value = true;
    return;
  }
  error.value = false;
  rows.value = result.value.rows;
  if (cursorMode.value) {
    const value = result.value;
    const next = typeof value.nextCursor === "string" ? value.nextCursor : "";
    nextCursor.value = next;
    // hasMore=true 必须同时提供 nextCursor 才能继续；只给 nextCursor 时视为还有下一页。
    hasMore.value = next !== "" && (value.hasMore === true || value.hasMore === undefined);
    const totalKnown = typeof value.total === "number";
    total.value = totalKnown ? (value.total as number) : 0;
    reconcileSelection(view, totalKnown);
    busy.value = false;
    return;
  }
  total.value = typeof result.value.total === "number" ? result.value.total : rows.value.length;
  // 成功响应把总页数缩小到当前页之外：先修正页码并重新载入该页，期间保持 busy。
  const current = pageNumber(page.value, pageCount(total.value, props.pageSize || 10));
  if (current !== page.value) {
    page.value = current;
    await load();
    return;
  }
  reconcileSelection(view, true);
  busy.value = false;
}
/** 刷新当前页（游标模式为当前游标）；需要重新拉数据又不想重建 key 时由宿主调用。 */
function refresh() {
  return load();
}
defineExpose({ refresh });
function cursorNext() {
  if (busy.value || error.value || !hasMore.value || !nextCursor.value) return;
  cursorStack.value = [...cursorStack.value, cursor.value];
  cursor.value = nextCursor.value;
  void load();
}
function cursorPrev() {
  if (busy.value || error.value || !cursorStack.value.length) return;
  const stack = cursorStack.value;
  cursor.value = stack[stack.length - 1] ?? "";
  cursorStack.value = stack.slice(0, -1);
  void load();
}
function rowClick(row: ProTableRow, key: string) {
  emit("rowClick", row, key);
}
function displayValue(value: unknown): string | number {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number") return value;
  return String(value);
}
function cellText(row: ProTableRow, column: ProColumn, value: ProTableValue): string | number {
  if (column.cell) return displayValue(column.cell({ row, column, value }));
  return displayValue(value);
}
/** 与 HnTable 默认操作一致的可访问名：查看详情：{首列文本}（{行键}）。 */
function viewLabel(row: ProTableRow): string {
  const first = props.columns.find((col) => col.hidden !== true)?.key;
  const raw = first ? row[first] : "";
  const name = raw === null || raw === undefined ? "" : String(raw);
  const key = rowId(row);
  return "查看详情：" + (name ? name + "（" + key + "）" : key);
}
watch(
  () => [sourceKey(), props.pageSize, cursorMode.value],
  () => {
    invalidate();
    void load();
  },
);
onMounted(load);
</script>
