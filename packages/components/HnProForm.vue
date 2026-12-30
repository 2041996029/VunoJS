<template>
  <view class="hx-schema hx-pro-form">
    <HnDynamicForm
      ref="form"
      v-model="values"
      :fields="fields"
      :disabled="busy || loading || !ready"
      :show-errors="submitted"
      :groups="groups"
      :columns="columns"
      :errors="fieldErrors"
    >
      <template #field="scope">
        <slot
          name="field"
          :field="scope.field"
          :value="scope.value"
          :error="scope.error"
          :set-value="scope.setValue"
          :flush="scope.flush"
          :disabled="scope.disabled"
          :readonly="scope.readonly"
        >
          <input
            class="hx-control"
            :value="slotText(scope.value)"
            :disabled="!!scope.disabled || !!scope.readonly"
            :readonly="!!scope.readonly"
            :aria-label="scope.field.label"
            @input="onSlotInput(scope, $event)"
          />
        </slot>
      </template>
    </HnDynamicForm>
    <slot />
    <slot name="summary" />
    <text
      v-if="message"
      class="hx-form-message"
      :class="{ 'hx-form-message-error': messageIsError }"
      role="status"
      >{{ message }}</text
    >
    <button v-if="!ready" class="hx-btn" :disabled="loading" @click="load">{{
      loading ? loadingLabel : readLabel
    }}</button>
    <view v-else class="hx-space hx-form-actions">
      <button class="hx-btn hx-primary" :disabled="busy" @click="send">{{
        busy ? savingLabel : submitLabel
      }}</button>
      <button v-if="!hideReset" class="hx-btn" :disabled="busy" @click="reset">{{
        resetLabel
      }}</button>
      <button
        v-if="showCancelButton"
        class="hx-btn hx-form-cancel"
        :disabled="busy || loading"
        @click="cancel"
        >{{ cancelLabel }}</button
      >
      <slot
        name="actions"
        :busy="busy"
        :loading="loading"
        :ready="ready"
        :submit="send"
        :reset="reset"
        :reload="load"
        :cancel="cancel"
      />
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import HnDynamicForm from "./HnDynamicForm.vue";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useForm } from "./form";
import { useTask } from "./task";
import { inputText } from "./platform";
import {
  cloneRecord,
  materializeDefaults,
  problems,
  sameFieldValue,
  shown,
  type FieldSpec,
  type FieldValue,
  type FormGroupSpec,
  type ProFormSave,
  type RecordValues,
  type ValidationResult,
} from "./schema";

const props = withDefaults(
  defineProps<{
    fields: FieldSpec[];
    read: () => Promise<RecordValues>;
    save: ProFormSave;
    /** 表单级异步校验；返回字符串（旧）或 `{ message?, fields? }` 回填字段错误。 */
    validate?: (data: RecordValues) => Promise<ValidationResult> | ValidationResult;
    /** 记录身份；变化时作废进行中的读取/校验/保存并重新载入。 */
    recordKey?: string | number;
    groups?: FormGroupSpec[];
    columns?: number;
    /** 宿主提供的字段级错误（如服务端校验）；用户修改对应字段后自动清除该字段提示。 */
    serverErrors?: Record<string, string>;
    submitLabel?: string;
    savingLabel?: string;
    resetLabel?: string;
    loadingLabel?: string;
    readLabel?: string;
    cancelLabel?: string;
    hideReset?: boolean;
    /** 显示取消按钮并发出 cancel 事件（不修改草稿，由宿主决定后续动作）。 */
    cancelable?: boolean;
    /** cancelable 的别名。 */
    showCancel?: boolean;
  }>(),
  {
    submitLabel: "保存",
    savingLabel: "保存中",
    resetLabel: "重置",
    loadingLabel: "读取中",
    readLabel: "重新读取",
    cancelLabel: "取消",
    hideReset: false,
    cancelable: false,
    showCancel: false,
    columns: 1,
  },
);
const emit = defineEmits<{ cancel: [] }>();

type SlotScope = {
  field: FieldSpec;
  value: FieldValue;
  error: string;
  setValue: (value: FieldValue) => void;
  flush: () => void;
  disabled: boolean;
  readonly: boolean;
};
type Issue = { message: string; fields: Record<string, string> };

const task = useTask();
const { values, busy, begin, reset: resetValues, submit } = useForm<RecordValues>({}, (v) =>
  problems(props.fields, v),
);
const loading = ref(false),
  ready = ref(false),
  message = ref(""),
  submitted = ref(false),
  form = ref<{ flush?: () => void } | null>(null);
// 服务端错误分两层：serverErrors 是宿主回填；internalErrors 来自 validate 返回值或 save 抛出的结构化错误。
// 用户修改字段后按字段清除；重置/重读时重新同步宿主错误并清空内部错误。
const externalErrors = ref<Record<string, string>>({});
const internalErrors = ref<Record<string, string>>({});
const fieldErrors = computed<Record<string, string>>(() => ({
  ...externalErrors.value,
  ...internalErrors.value,
}));
const showCancelButton = computed(() => !!(props.cancelable || props.showCancel));
const messageIsError = computed(() => !!message.value && message.value !== "已保存并回读");
const SAVE_TIMEOUT_MESSAGE = "保存超时，结果待确认；草稿已保留";
const RULES_CHANGED_INVALID = "校验规则已更新，草稿已保留，请补全后重试";
const RULES_CHANGED_VALID = "校验规则已更新，草稿已保留，请重新保存";
const RECHECK_INVALID = "保存前校验未通过，草稿已保留，请补全后重试";
const DEFAULT_FIELD_MESSAGE = "请检查标出的字段";

type Context = {
  key: string | number | undefined;
  read: () => Promise<RecordValues>;
  validate?: (data: RecordValues) => Promise<ValidationResult> | ValidationResult;
  save: ProFormSave;
};
type RuleField = {
  key: string;
  label: string;
  group: string;
  required: boolean;
  type: string;
  when: string | null;
  validate: FieldSpec["validate"] | null;
};
type RuleSnapshot = RuleField[];

function validateText(fn: unknown) {
  if (typeof fn !== "function") return "";
  try {
    return Function.prototype.toString.call(fn);
  } catch {
    return "";
  }
}
// when 快照：对象用字段+值序列化，谓词用函数源码；等价重建（新对象/新函数但内容相同）不算规则变化。
function whenKey(field: FieldSpec): string | null {
  const when = field.when;
  if (!when) return null;
  if (typeof when === "function") return "fn:" + validateText(when);
  const equals = Array.isArray(when.equals) ? [...when.equals] : when.equals;
  return "eq:" + when.field + ":" + JSON.stringify(equals);
}
// 只记录当前真正显示的字段及其校验规则；隐藏的条件字段不参与本次操作代次。
function ruleSnapshot(fields: FieldSpec[], data: RecordValues): RuleSnapshot {
  return shown(fields, data).map((field) => ({
    key: field.key,
    label: field.label,
    group: field.group ?? "",
    required: !!field.required,
    type: field.type ?? "text",
    when: whenKey(field),
    validate: field.validate ?? null,
  }));
}
// 语义比较：父组件重建等价的 fields 数组（新对象、新数组，甚至内容相同的新校验函数）不算规则变化。
function sameRules(a: RuleSnapshot, b: RuleSnapshot) {
  if (a.length !== b.length) return false;
  return a.every((field, index) => {
    const other = b[index];
    return (
      field.key === other.key &&
      field.label === other.label &&
      field.group === other.group &&
      field.required === other.required &&
      field.type === other.type &&
      field.when === other.when &&
      (field.validate === other.validate ||
        (field.validate !== null &&
          other.validate !== null &&
          validateText(field.validate) === validateText(other.validate)))
    );
  });
}
function hasProblems(fields: FieldSpec[], data: RecordValues) {
  return Object.values(problems(fields, data)).some(Boolean);
}
function parseValidation(raw: unknown): Issue {
  if (typeof raw === "string") return { message: raw, fields: {} };
  if (raw && typeof raw === "object") {
    const value = raw as { message?: unknown; fields?: unknown };
    const fields: Record<string, string> = {};
    if (value.fields && typeof value.fields === "object") {
      for (const [key, item] of Object.entries(value.fields as Record<string, unknown>)) {
        if (typeof item === "string" && item) fields[key] = item;
      }
    }
    const text = typeof value.message === "string" ? value.message : "";
    if (text || Object.keys(fields).length) {
      return { message: text || DEFAULT_FIELD_MESSAGE, fields };
    }
  }
  return { message: "", fields: {} };
}
// save 抛出 `{ fields }` 时回填字段错误；普通 Error 保持旧文案与行为。
function failureFields(error: unknown): Record<string, string> | null {
  if (!error || typeof error !== "object") return null;
  const value = (error as { fields?: unknown }).fields;
  if (!value || typeof value !== "object") return null;
  const fields: Record<string, string> = {};
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    if (typeof item === "string" && item) fields[key] = item;
  }
  return Object.keys(fields).length ? fields : null;
}
let revision = 0;
let disposed = false;
// 最近一次已知字段值：用于识别“用户改了哪个字段”，只清除该字段的服务端/回填错误。
let lastValues: RecordValues = cloneRecord(values.value);
function applyBaseline(data: RecordValues) {
  begin(data);
  lastValues = cloneRecord(values.value);
}
watch(
  () => values.value,
  (next) => {
    const previous = lastValues;
    lastValues = cloneRecord(next);
    for (const key of Object.keys({ ...previous, ...next })) {
      if (sameFieldValue(previous[key], next[key])) continue;
      if (Object.hasOwn(externalErrors.value, key)) delete externalErrors.value[key];
      if (Object.hasOwn(internalErrors.value, key)) delete internalErrors.value[key];
    }
  },
  { deep: true },
);
watch(
  () => props.serverErrors,
  (next) => {
    externalErrors.value = { ...(next || {}) };
  },
  { deep: true, immediate: true },
);
function currentContext(): Context {
  return { key: props.recordKey, read: props.read, validate: props.validate, save: props.save };
}
function sameContext(a: Context, b: Context) {
  return (
    a.key === b.key &&
    a.read === b.read &&
    a.validate === b.validate &&
    a.save === b.save
  );
}
// 每次 await 后都必须确认记录/操作编号/回调上下文仍与开始时一致，才允许继续写状态或调用 save。
function stillActive(token: number, context: Context) {
  return !disposed && token === revision && sameContext(context, currentContext());
}
function waitIdle() {
  if (!busy.value) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const stop = watch(busy, (value) => {
      if (value) return;
      stop();
      resolve();
    });
  });
}
// 空闲时恢复初值并清空提交标记：普通失败提示一并清除；保存超时代表写入结果未确认，
// 警告必须保留，避免用户误以为未确认的写入已被放弃。
function reset() {
  if (busy.value || loading.value) return;
  resetValues();
  lastValues = cloneRecord(values.value);
  submitted.value = false;
  internalErrors.value = {};
  externalErrors.value = { ...(props.serverErrors || {}) };
  if (message.value !== SAVE_TIMEOUT_MESSAGE) message.value = "";
}
function cancel() {
  if (busy.value || loading.value) return;
  emit("cancel");
}
function slotText(value: unknown) {
  if (value == null) return "";
  if (Array.isArray(value)) return value.join(",");
  return String(value);
}
function onSlotInput(scope: SlotScope, event: Event) {
  if (!scope || scope.disabled || scope.readonly) return;
  scope.setValue(inputText(event));
}
onBeforeUnmount(() => {
  disposed = true;
  revision++;
  task.cancel();
});
// 显式 recordKey：只有切换记录才重读；同键更换回调只作废旧校验并保留草稿（父级内联函数不应洗掉草稿）。
// 未提供 recordKey：沿用回调身份变化即重读的兼容行为，供按操作集切换记录的旧调用方使用。
watch(
  () => [props.recordKey, props.read, props.validate, props.save],
  (next, previous) => {
    if (disposed) return;
    const keyChanged = next[0] !== previous[0];
    const callbacksChanged =
      next[1] !== previous[1] || next[2] !== previous[2] || next[3] !== previous[3];
    if (!keyChanged && !callbacksChanged) return;
    const reload = keyChanged || props.recordKey === undefined;
    revision++;
    task.cancel();
    if (reload) {
      message.value = "";
      submitted.value = false;
      void load();
    } else if (loading.value) {
      // 同记录回调替换发生在读取中：旧结果按代次丢弃，用新 read 再读。
      void load();
    }
  },
  { flush: "post" },
);
async function load() {
  const token = ++revision;
  const context = currentContext();
  loading.value = true;
  ready.value = false;
  const result = await task.run(() => context.read());
  if (!stillActive(token, context)) {
    if (token === revision) loading.value = false;
    return;
  }
  loading.value = false;
  if (result.status === "success") {
    // 切换记录时旧提交的 busy 可能还没释放；等它落定后再应用新记录，仍按原操作编号校验。
    if (busy.value) await waitIdle();
    if (!stillActive(token, context)) {
      if (token === revision) loading.value = false;
      return;
    }
    applyBaseline(materializeDefaults(props.fields, result.value));
    ready.value = true;
    message.value = "";
    submitted.value = false;
    internalErrors.value = {};
    externalErrors.value = { ...(props.serverErrors || {}) };
  } else if (result.status === "timeout") {
    message.value = "读取超时，请重试";
  } else if (result.status === "failure") {
    message.value = "读取失败，请重试";
  }
}
onMounted(load);
async function send() {
  if (busy.value || !ready.value) return;
  // 点击保存前先把 H5 输入框的最终文本同步进模型；uni H5 的 input 事件有 100ms 节流。
  form.value?.flush?.();
  submitted.value = true;
  message.value = "";
  internalErrors.value = {};
  const token = ++revision;
  const context = currentContext();
  const ok = await submit(async (snapshot) => {
    const data = materializeDefaults(props.fields, snapshot);
    // 操作开始时取样有效字段与规则签名；异步校验完成后、save 前按当前规则复核。
    const rules = ruleSnapshot(props.fields, data);
    const result = await task.run(async () => {
      const raw = await context.validate?.(data);
      if (!stillActive(token, context)) return { message: "", fields: {} };
      const issue = parseValidation(raw);
      const rulesChanged = !sameRules(rules, ruleSnapshot(props.fields, data));
      if (rulesChanged) {
        if (hasProblems(props.fields, data)) return { message: RULES_CHANGED_INVALID, fields: {} };
        if (!issue.message && !Object.keys(issue.fields).length) {
          return { message: RULES_CHANGED_VALID, fields: {} };
        }
        return issue;
      }
      if (issue.message || Object.keys(issue.fields).length) return issue;
      // 校验函数可能只改了闭包状态而源码未变：即使签名相同，save 前仍按当前规则复核一次。
      if (hasProblems(props.fields, data)) return { message: RECHECK_INVALID, fields: {} };
      if (!stillActive(token, context)) return { message: "", fields: {} };
      await context.save(data);
      return { message: "", fields: {} };
    });
    if (!stillActive(token, context)) return;
    if (result.status === "success") {
      internalErrors.value = { ...result.value.fields };
      message.value = result.value.message;
      return;
    }
    if (result.status === "timeout") {
      // 令仍挂起的校验在恢复后失效；此时写请求可能已经发出，必须由宿主幂等/版本校验。
      revision++;
      internalErrors.value = {};
      message.value = SAVE_TIMEOUT_MESSAGE;
      return;
    }
    if (result.status === "failure") {
      const fields = failureFields(result.error);
      if (fields) internalErrors.value = fields;
      message.value = "保存失败，草稿已保留";
      return;
    }
    // cancelled 由宿主切换/卸载造成，不写入提交后的提示。
  });
  if (!stillActive(token, context)) return;
  if (ok && !message.value) {
    ready.value = false;
    await readBack(token, context);
  }
}
// 保存成功后的回读继续使用同一操作编号与同一 read 上下文；若记录已切换则交回新 load。
async function readBack(token: number, context: Context) {
  loading.value = true;
  const result = await task.run(() => context.read());
  if (!stillActive(token, context)) {
    if (token === revision) loading.value = false;
    return;
  }
  loading.value = false;
  if (result.status === "success") {
    applyBaseline(materializeDefaults(props.fields, result.value));
    ready.value = true;
    message.value = "已保存并回读";
    submitted.value = false;
    internalErrors.value = {};
    externalErrors.value = { ...(props.serverErrors || {}) };
  } else if (result.status === "timeout") {
    message.value = "读取超时，请重试";
  } else if (result.status === "failure") {
    message.value = "读取失败，请重试";
  }
}
// 同一显式 recordKey 下需要主动重读时使用；未指定 recordKey 的旧调用方仍可按回调身份变化触发。
defineExpose({ refresh: () => load(), reload: () => load() });
</script>
