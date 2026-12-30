<template>
  <view class="hx-repeatable" :class="{ 'hx-repeatable-disabled': disabled }">
    <view v-if="title" class="hx-repeatable-head">
      <text class="hx-heading">{{ title }}</text>
      <text class="hx-muted hx-repeatable-count">{{ rows.length }} 行</text>
    </view>
    <view v-if="!entries.length" class="hx-repeatable-empty">
      <text class="hx-muted">{{ emptyText }}</text>
    </view>
    <view
      v-for="entry in entries"
      :key="entry.key"
      class="hx-repeatable-row"
      :class="{ 'hx-form-item-invalid': !!rowError(entry.index) }"
    >
      <view class="hx-repeatable-row-head">
        <view class="hx-repeatable-title-wrap">
          <text class="hx-repeatable-index" aria-hidden="true">{{ entry.index + 1 }}</text>
          <text class="hx-repeatable-title">{{ titleOf(entry.row, entry.index) }}</text>
        </view>
        <button
          class="hx-inline hx-repeatable-remove"
          :disabled="!canRemove"
          :aria-label="removeLabel(entry.index)"
          @click="remove(entry.index)"
        >
          删除
        </button>
      </view>
      <text v-if="rowError(entry.index)" class="hx-error" role="alert">{{
        rowError(entry.index)
      }}</text>
      <slot
        name="row"
        :row="entry.row"
        :index="entry.index"
        :errors="rowErrors(entry.index)"
        :disabled="disabled"
        :title="titleOf(entry.row, entry.index)"
        :set-value="rowSetter(entry.index)"
        :remove="rowRemover(entry.index)"
      >
        <HnDynamicForm
          :fields="fields || []"
          :model-value="entry.row"
          :errors="rowErrors(entry.index)"
          :show-errors="showErrors"
          :disabled="disabled"
          :columns="columns"
          :groups="groups"
          @update:model-value="updateRow(entry.index, $event)"
        />
      </slot>
    </view>
    <text v-if="minError" class="hx-error hx-repeatable-limit-error" role="alert">{{
      minError
    }}</text>
    <text v-if="maxError" class="hx-error hx-repeatable-limit-error" role="alert">{{
      maxError
    }}</text>
    <view v-if="maxLimit > 0" class="hx-repeatable-actions">
      <button
        class="hx-inline hx-repeatable-add"
        :disabled="!canAdd"
        :aria-label="addLabel"
        @click="add"
      >
        {{ addLabel }}
      </button>
      <text v-if="maxLimit !== Infinity" class="hx-muted hx-repeatable-limit"
        >{{ rows.length }} / {{ maxLimit }}</text
      >
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import HnDynamicForm from "./HnDynamicForm.vue";
import { computed, ref, watch } from "vue";
import {
  cloneRecord,
  defaultRecord,
  type FieldSpec,
  type FormGroupSpec,
  type RecordValues,
} from "./schema";

const props = withDefaults(
  defineProps<{
    /** 行数组；每行是 RecordValues。组件不修改传入数组，始终 emit 新数组。 */
    modelValue: RecordValues[];
    /** 每行字段配置（复用 HnDynamicForm 渲染）；使用 row 插槽自定义行时可省略。 */
    fields?: FieldSpec[];
    /** 最少行数，默认 0（允许删空）；低于 min 时删除按钮禁用，showErrors 时提示。 */
    min?: number;
    /** 最多行数，默认不限；达到 max 时添加按钮禁用。 */
    max?: number;
    addLabel?: string;
    emptyText?: string;
    title?: string;
    /** 行标题：字符串作为前缀并追加序号（"条件" → "条件 1"）；函数返回完整标题。默认 "第 N 行"。 */
    rowTitle?: string | ((row: RecordValues, index: number) => string);
    disabled?: boolean;
    showErrors?: boolean;
    /** 外部行/字段错误，按当前行下标索引；保留键 "_row"（或 ""）显示为行级错误。 */
    errors?: Record<number, Record<string, string>>;
    /** 行级校验（同步）；showErrors 时显示返回的字段错误，键 "_row" 显示为行级错误。 */
    validate?: (row: RecordValues, index: number, rows: RecordValues[]) => Record<string, string>;
    columns?: number;
    groups?: FormGroupSpec[];
    /** 新行工厂；不传时按 fields 的 defaultValue/类型空值生成完整新行。 */
    defaultRow?: () => RecordValues;
  }>(),
  {
    min: 0,
    max: Infinity,
    addLabel: "添加一行",
    emptyText: "暂无内容",
    disabled: false,
    showErrors: false,
    columns: 1,
  },
);
const emit = defineEmits<{
  "update:modelValue": [rows: RecordValues[]];
  add: [index: number, row: RecordValues];
  remove: [index: number, row: RecordValues];
}>();

const rows = computed<RecordValues[]>(() => (Array.isArray(props.modelValue) ? props.modelValue : []));
const minLimit = computed(() => {
  const value = Math.trunc(Number(props.min));
  return Number.isFinite(value) && value > 0 ? value : 0;
});
const maxLimit = computed(() => {
  const value = Math.trunc(Number(props.max));
  return Number.isFinite(value) ? Math.max(0, value) : Infinity;
});
const canAdd = computed(() => !props.disabled && rows.value.length < maxLimit.value);
const canRemove = computed(() => !props.disabled && rows.value.length > minLimit.value);
const minError = computed(() =>
  props.showErrors && rows.value.length < minLimit.value ? "至少需要 " + minLimit.value + " 行" : "",
);
const maxError = computed(() =>
  props.showErrors && rows.value.length > maxLimit.value ? "最多允许 " + maxLimit.value + " 行" : "",
);

// 内部行键：有合法 id（非空字符串或有限数字）时用 id；否则用不随其它行增删变化的内部键。
// 删除中间行时同步 splice 键数组，其余行键保持稳定，避免索引作为唯一 key 造成整行重建。
const rowKeys = ref<string[]>([]);
let sequence = 0;
function newKey() {
  sequence++;
  return "row-" + sequence;
}
function syncKeys(length: number) {
  const current = rowKeys.value;
  if (current.length === length) return;
  const next = current.slice(0, length);
  while (next.length < length) next.push(newKey());
  rowKeys.value = next;
}
syncKeys(rows.value.length);
watch(
  () => rows.value.length,
  (length) => syncKeys(length),
  { flush: "sync" },
);
function keyBase(row: RecordValues | undefined, index: number) {
  if (row && Object.hasOwn(row, "id")) {
    const id = row.id;
    if (typeof id === "string" && id !== "") return "id:" + id;
    if (typeof id === "number" && Number.isFinite(id)) return "id:" + id;
  }
  return rowKeys.value[index] || "row-index-" + index;
}
const entries = computed(() => {
  const seen = new Map<string, number>();
  return rows.value.map((row, index) => {
    const base = keyBase(row, index);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return { row, index, key: count ? base + "#" + count : base };
  });
});

// 逐行错误：行级 validate（showErrors 时）与外部 errors 合并；外部错误优先。
const rowErrorMap = computed<Record<number, Record<string, string>>>(() => {
  const out: Record<number, Record<string, string>> = {};
  rows.value.forEach((row, index) => {
    const map: Record<string, string> = {};
    if (props.showErrors && props.validate) {
      try {
        const result = props.validate(row, index, rows.value);
        if (result && typeof result === "object") {
          for (const [key, value] of Object.entries(result)) {
            if (typeof value === "string" && value) map[key] = value;
          }
        }
      } catch {
        map._row = "校验失败，请稍后重试";
      }
    }
    const external = props.errors && Object.hasOwn(props.errors, index) ? props.errors[index] : undefined;
    if (external && typeof external === "object") {
      for (const [key, value] of Object.entries(external)) {
        if (typeof value === "string" && value) map[key] = value;
      }
    }
    out[index] = map;
  });
  return out;
});
function rowErrors(index: number): Record<string, string> {
  return rowErrorMap.value[index] || {};
}
function rowError(index: number): string {
  const map = rowErrorMap.value[index];
  if (!map) return "";
  return map._row || map[""] || "";
}
function titleOf(row: RecordValues, index: number) {
  const custom = props.rowTitle;
  if (typeof custom === "function") {
    const text = custom(row, index);
    if (text) return String(text);
  } else if (typeof custom === "string" && custom) {
    return custom + " " + (index + 1);
  }
  return "第 " + (index + 1) + " 行";
}
function removeLabel(index: number) {
  return "删除第 " + (index + 1) + " 行";
}
function updateRow(index: number, value: RecordValues) {
  if (props.disabled) return;
  if (index < 0 || index >= rows.value.length) return;
  const next = rows.value.slice();
  next[index] = value;
  emit("update:modelValue", next);
}
function rowSetter(index: number) {
  return (value: RecordValues) => updateRow(index, value);
}
function rowRemover(index: number) {
  return () => remove(index);
}
function add() {
  if (!canAdd.value) return;
  const created = props.defaultRow ? props.defaultRow() : defaultRecord(props.fields || []);
  const row = cloneRecord(created || {});
  const next = rows.value.slice();
  next.push(row);
  syncKeys(next.length);
  emit("update:modelValue", next);
  emit("add", next.length - 1, cloneRecord(row));
}
function remove(index: number) {
  if (!canRemove.value) return;
  if (index < 0 || index >= rows.value.length) return;
  const next = rows.value.slice();
  const [removed] = next.splice(index, 1);
  const keys = rowKeys.value.slice();
  keys.splice(index, 1);
  rowKeys.value = keys;
  emit("update:modelValue", next);
  emit("remove", index, cloneRecord(removed || {}));
}
</script>
