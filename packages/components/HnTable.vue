<template>
  <view class="hx-table hx-grid" :class="tableClass" role="table" :aria-label="label">
    <view class="hx-table-viewport" :style="viewportStyle" role="rowgroup">
      <view class="hx-tr hx-head" role="row">
        <text v-if="selectable" class="hx-pick-cell" role="columnheader">选择</text>
        <view
          v-for="col in headerColumns"
          :key="col.key"
          class="hx-td"
          :class="cellClass(col, true)"
          role="columnheader"
          :aria-sort="col.sortable ? ariaSort(col.key) : undefined"
          :style="cellStyle(col)"
        >
          <button
            v-if="col.sortable"
            class="hx-sort"
            :class="{ 'hx-sort-active': sortKey === col.key }"
            :aria-label="sortLabel(col)"
            @click="toggleSort(col)"
          >
            <text>{{ col.label }}</text>
            <text class="hx-sort-mark" aria-hidden="true">{{ sortMark(col) }}</text>
          </button>
          <text v-else>{{ col.label }}</text>
        </view>
      </view>
      <view
        v-for="row in rows"
        :key="rowId(row)"
        class="hx-tr"
        :class="{
          'hx-picked': selectable && checked(rowId(row)),
          'hx-active': isActive(row),
          'hx-clickable': clickableRows,
        }"
        role="row"
        :tabindex="clickableRows ? 0 : undefined"
        :aria-current="isActive(row) ? 'true' : undefined"
        @click="onRowClick($event, row)"
        @keydown="onRowKey($event, row)"
      >
        <view v-if="selectable" class="hx-td hx-pick-cell" role="cell">
          <text class="hx-mobile-label">选择</text>
          <button
            class="hx-btn hx-pick"
            role="checkbox"
            :aria-label="'选择 ' + rowId(row)"
            :aria-checked="checked(rowId(row))"
            :class="{ 'hx-checked': checked(rowId(row)) }"
            @click="toggle(rowId(row))"
          >
            <text class="hx-mark" aria-hidden="true"></text>
          </button>
        </view>
        <view
          v-for="col in visibleColumns"
          :key="col.key"
          class="hx-td"
          :class="cellClass(col)"
          :style="cellStyle(col)"
          role="cell"
        >
          <text class="hx-mobile-label">{{ col.label }}</text>
          <text v-if="!($slots && $slots.cell)">{{ cellText(row, col) }}</text>
          <slot
            v-if="$slots && $slots.cell"
            name="cell"
            :row="row"
            :column="col"
            :value="row[col.key]"
          />
        </view>
        <!-- v-show 而非 v-if：保持默认「查看详情」的编译字段（row.f 标签 / row.g 处理器 / row.h 插槽名）。 -->
        <view v-show="actionsVisible" class="hx-td hx-actions" role="cell">
          <button
            v-if="!($slots && $slots.actions)"
            class="hx-link"
            :aria-label="viewLabel(row)"
            @click="select(row)"
          >
            查看详情
          </button>
          <slot v-if="$slots && $slots.actions" name="actions" :row="row" :select="select" />
        </view>
      </view>
      <!--
        状态行放在数据行之后、视口之内：保持 role=table > rowgroup > row/cell 语义；
        HnTable 的具名插槽只保留 cell/actions（现有接口断言与微信静态编译均依赖），
        状态文案用 props 覆盖，retry 事件交给宿主重试。
      -->
      <view v-if="loading" class="hx-tr hx-state-row" role="row">
        <view class="hx-td hx-empty hx-state hx-state-loading" role="cell">
          <text role="status" aria-live="polite">{{ loadingText }}</text>
        </view>
      </view>
      <view v-else-if="error" class="hx-tr hx-state-row" role="row">
        <view class="hx-td hx-empty hx-state hx-state-error" role="cell">
          <text role="alert">{{ errorMessage }}</text>
          <button class="hx-inline hx-state-retry" @click="retry">{{ retryLabel }}</button>
        </view>
      </view>
      <view v-else-if="!rows.length" class="hx-tr hx-state-row" role="row">
        <view class="hx-td hx-empty hx-state hx-state-empty" role="cell">
          <text>{{ emptyText }}</text>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, ref } from "vue";

/**
 * 表格类型保留在单文件内（不导出）：导出类型会让 vue-tsc 把插槽类型内联进默认导出、丢失
 * __VLS_Slots 声明（tests/api-methods-table.mjs 依赖该结构）；HnProTable 通过自己的 defineSlots
 * 暴露独立类型，不引用这里的别名。
 */
type TableValue = string | number | boolean | null | undefined;
type TableRow = Record<string, TableValue>;
type TableAlign = "left" | "right" | "center";
type TableSortDirection = "asc" | "desc" | "none";
type CellFormatter = (scope: {
  row: TableRow;
  column: TableColumn;
  value: TableValue;
}) => string | number | null | undefined;
type TableColumn = {
  key: string;
  label: string;
  width?: number | string;
  minWidth?: number | string;
  align?: TableAlign;
  sortable?: boolean;
  /** 单元格格式化器：仅返回文本。需要标签/按钮等富内容时使用 cell 插槽（插槽优先）。 */
  cell?: CellFormatter;
  hidden?: boolean;
  /** 仅 stack 响应式的小屏隐藏该列；scroll 模式仍保留在横向滚动区。 */
  mobileHidden?: boolean;
};
type TableSort = { key: string; direction: TableSortDirection };

/** 表头在数据列末尾追加的伪操作列，避免在表头循环之前引入新的条件绑定（微信编译字段兼容）。 */
type HeadColumn = TableColumn & { actions?: boolean };

const props = withDefaults(
  defineProps<{
    selectable?: boolean;
    checkedIds?: string[];
    label: string;
    columns: TableColumn[];
    rows: TableRow[];
    /** 行身份字段，默认 id；旧调用方无需改动。 */
    rowKey?: string;
    /**
     * 操作列：未传或 true 都显示（未传时保留旧默认：有 actions 插槽用插槽，否则显示「操作/查看详情」）；
     * false 不渲染操作列。默认 true 是显式声明：Vue 对未传的 Boolean prop 会转为 false，
     * 否则无法区分「旧调用方没传」与「显式关闭」。
     */
    showActions?: boolean;
    actionsLabel?: string;
    /** 开启整行点击与 Tab + Enter/Space 激活；嵌套按钮的点击与键盘行为保持独立。 */
    clickableRows?: boolean;
    /** 当前行（高亮）；优先于 selectedKey，二者任一受控即可。 */
    activeKey?: string | null;
    /** activeKey 的兼容别名。 */
    selectedKey?: string | null;
    loading?: boolean;
    /** 布尔或错误文案；字符串非空时作为错误信息显示。 */
    error?: boolean | string;
    loadingText?: string;
    emptyText?: string;
    errorText?: string;
    retryLabel?: string;
    dense?: boolean;
    height?: number | string;
    maxHeight?: number | string;
    /** 默认在设置 height/maxHeight 时启用 sticky 表头；可显式开关。 */
    stickyHeader?: boolean;
    /** stack：760px 以下沿用旧卡片堆叠；scroll：保持表格布局并在内部横向滚动。 */
    responsive?: "stack" | "scroll";
  }>(),
  {
    rowKey: "id",
    showActions: true,
    actionsLabel: "操作",
    loadingText: "加载中…",
    emptyText: "没有匹配的项目",
    errorText: "加载失败",
    retryLabel: "重试",
    responsive: "stack",
    // 显式 undefined 默认：未传时表示自动（设置 height/maxHeight 即 sticky）；false 关闭，true 强制开启。
    stickyHeader: undefined,
  },
);
const emit = defineEmits<{
  select: [id: string];
  "update:checkedIds": [ids: string[]];
  rowClick: [row: TableRow, key: string];
  "update:activeKey": [key: string];
  "update:selectedKey": [key: string];
  sort: [sort: TableSort];
  retry: [];
}>();

const sortKey = ref("");
const sortDir = ref<"asc" | "desc">("asc");

const visibleColumns = computed(() => props.columns.filter((col) => col.hidden !== true));
const actionsVisible = computed(() => props.showActions !== false);
const headerColumns = computed<HeadColumn[]>(() => {
  const list: HeadColumn[] = [...visibleColumns.value];
  if (actionsVisible.value) list.push({ key: "__hn_actions__", label: props.actionsLabel, actions: true });
  return list;
});

function numericValue(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "string") {
    const text = value.trim();
    if (text !== "" && /^[+-]?(\d+\.?\d*|\.\d+)$/.test(text)) {
      const parsed = Number(text);
      return Number.isFinite(parsed) ? parsed : null;
    }
  }
  return null;
}
/** 数值（含数字字符串）按数值比较，其余按字符串码点比较；null/undefined 始终排在末尾。 */
function compareValues(left: unknown, right: unknown): number {
  const a = numericValue(left);
  const b = numericValue(right);
  if (a !== null && b !== null) return a < b ? -1 : a > b ? 1 : 0;
  const sa = String(left);
  const sb = String(right);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}

/**
 * 排序后的行（仍是 props.rows 的全量渲染，不分页/截断）。模板保持 v-for="row in rows"：
 * 本地 computed 遮蔽同名 prop；空态/加载/错误时不渲染数据行。
 */
const rows = computed<TableRow[]>(() => {
  if (props.loading || props.error) return [];
  if (!sortKey.value) return props.rows;
  const column = visibleColumns.value.find((col) => col.key === sortKey.value);
  if (!column) return props.rows;
  const direction = sortDir.value === "desc" ? -1 : 1;
  return props.rows
    .map((row, index) => ({ row, index }))
    .sort((left, right) => {
      const a = left.row[column.key];
      const b = right.row[column.key];
      const aEmpty = a === null || a === undefined;
      const bEmpty = b === null || b === undefined;
      if (aEmpty || bEmpty) {
        if (aEmpty && bEmpty) return left.index - right.index;
        return aEmpty ? 1 : -1;
      }
      return compareValues(a, b) * direction || left.index - right.index;
    })
    .map((item) => item.row);
});

function toggleSort(col: TableColumn) {
  if (!col.sortable) return;
  if (sortKey.value !== col.key) {
    sortKey.value = col.key;
    sortDir.value = "asc";
  } else if (sortDir.value === "asc") {
    sortDir.value = "desc";
  } else {
    sortKey.value = "";
    sortDir.value = "asc";
  }
  emit("sort", { key: col.key, direction: sortKey.value ? sortDir.value : "none" });
}
function ariaSort(key: string): "ascending" | "descending" | "none" {
  if (sortKey.value !== key) return "none";
  return sortDir.value === "asc" ? "ascending" : "descending";
}
function sortMark(col: TableColumn): string {
  if (sortKey.value !== col.key) return "↕";
  return sortDir.value === "asc" ? "↑" : "↓";
}
function sortLabel(col: TableColumn): string {
  return "按" + col.label + "排序";
}

function cssSize(value: number | string | undefined | null): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "number") return Number.isFinite(value) && value > 0 ? value + "px" : undefined;
  const text = value.trim();
  if (!text) return undefined;
  return /^\d+(\.\d+)?$/.test(text) ? text + "px" : text;
}
function numericSize(value: number | string | undefined | null, fallback = 0): number {
  if (typeof value === "number") return Number.isFinite(value) && value > 0 ? value : fallback;
  const text = cssSize(value);
  if (!text || !text.endsWith("px")) return fallback;
  const parsed = Number(text.replace(/px$/, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
/** width 固定列宽；minWidth 作为最小宽度参与弹性分配；两者都给时 width 优先。 */
function cellStyle(col: TableColumn): Record<string, string> {
  const width = cssSize(col.width);
  const minWidth = cssSize(col.minWidth);
  if (width) return { flex: "0 0 " + width, width, minWidth: width, maxWidth: width };
  if (minWidth) return { flex: "1 1 " + minWidth, minWidth };
  return {};
}
function cellClass(col: HeadColumn, header = false): (string | Record<string, boolean>)[] {
  return [
    "hx-align-" + (col.align || (col.actions ? "right" : "left")),
    {
      "hx-actions": col.actions === true,
      "hx-sortable": header && col.sortable === true,
      "hx-mobile-hidden": col.mobileHidden === true && col.actions !== true,
    },
  ];
}

function displayValue(value: unknown): string | number {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number") return value;
  return String(value);
}
function cellText(row: TableRow, col: TableColumn): string | number {
  const value = row[col.key];
  if (col.cell) return displayValue(col.cell({ row, column: col, value }));
  return displayValue(value);
}

function rowId(row: TableRow): string {
  const key = props.rowKey || "id";
  const value = row[key];
  return value === null || value === undefined ? "" : String(value);
}
function checked(id: string) {
  return props.checkedIds?.includes(id) ?? false;
}
function isActive(row: TableRow): boolean {
  const target = props.activeKey !== undefined ? props.activeKey : props.selectedKey;
  if (target === null || target === undefined) return false;
  const text = String(target);
  return text !== "" && rowId(row) === text;
}
/** 可访问名必须包含可见文字「查看详情」，再补首列文本 + 行键，既便于区分也避免同名行重复。 */
function viewLabel(row: TableRow): string {
  const first = props.columns.find((col) => col.hidden !== true)?.key;
  const raw = first ? row[first] : "";
  const name = raw === null || raw === undefined ? "" : String(raw);
  const key = rowId(row);
  return "查看详情：" + (name ? name + "（" + key + "）" : key);
}
// 具名作用域插槽保持静态名称，供两端编译；actions 可用 select(row) 复用默认的 select 事件。
function select(row: TableRow) {
  emit("select", rowId(row));
}
function toggle(id: string) {
  if (!props.selectable) return;
  const ids = props.checkedIds || [];
  emit("update:checkedIds", checked(id) ? ids.filter((value) => value !== id) : [...ids, id]);
}
function retry() {
  emit("retry");
}

function activate(row: TableRow) {
  const key = rowId(row);
  emit("rowClick", row, key);
  emit("update:activeKey", key);
  emit("update:selectedKey", key);
}
const INTERACTIVE_SELECTOR =
  "button, a, input, select, textarea, label, [role='checkbox'], [role='button']";
/**
 * 行点击：嵌套按钮/链接/勾选框自己处理；微信端事件目标没有 closest 时，只有点在行本身才激活。
 */
function onRowClick(event: Event, row: TableRow) {
  if (!props.clickableRows) return;
  const target = event.target as Element | null;
  if (target && typeof target.closest === "function") {
    if (target.closest(INTERACTIVE_SELECTOR)) return;
  } else if (event.target !== event.currentTarget) {
    return;
  }
  activate(row);
}
/** 只有焦点在行本身时响应 Enter/Space；嵌套按钮上的按键留给自己（不 preventDefault、不激活行）。 */
function onRowKey(event: KeyboardEvent, row: TableRow) {
  if (!props.clickableRows) return;
  if (event.target !== event.currentTarget) return;
  const key = event.key;
  if (key !== "Enter" && key !== " " && key !== "Spacebar") return;
  if (typeof event.preventDefault === "function") event.preventDefault();
  activate(row);
}

const errorMessage = computed(() => {
  if (typeof props.error === "string" && props.error.trim() !== "") return props.error;
  return props.errorText || "加载失败";
});
const sticky = computed(() => {
  const sized = cssSize(props.height) !== undefined || cssSize(props.maxHeight) !== undefined;
  return props.stickyHeader === true || (props.stickyHeader === undefined && sized);
});
const minTableWidth = computed(() => {
  const fallback = 120;
  let count = 0;
  let width = 0;
  if (props.selectable) {
    count += 1;
    width += 44;
  }
  for (const col of visibleColumns.value) {
    count += 1;
    width += numericSize(col.width) || numericSize(col.minWidth) || fallback;
  }
  if (actionsVisible.value) {
    count += 1;
    width += 88;
  }
  if (count > 1) width += (count - 1) * 12;
  return width;
});
const viewportStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {};
  const height = cssSize(props.height);
  const maxHeight = cssSize(props.maxHeight);
  if (height) style.height = height;
  if (maxHeight) style.maxHeight = maxHeight;
  if (props.responsive === "scroll") style["--hx-table-min-width"] = minTableWidth.value + "px";
  return style;
});
const tableClass = computed(() => ({
  "hx-table-scroll": props.responsive === "scroll",
  "hx-table-stack": props.responsive !== "scroll",
  "hx-table-dense": props.dense === true,
  "hx-table-sticky": sticky.value,
  "hx-table-clickable": props.clickableRows === true,
  "hx-no-actions": !actionsVisible.value,
}));
</script>
