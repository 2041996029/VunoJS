<template>
  <view class="hx-schema"
    ><HnDynamicForm
      ref="form"
      :fields="fields"
      v-model="values"
      :disabled="busy || loading || !ready"
      :show-errors="submitted"
    /><slot /><text v-if="message" role="status">{{ message }}</text
    ><button v-if="!ready" class="hx-btn" :disabled="loading" @click="load">
      {{ loading ? "读取中" : "重新读取" }}</button
    ><view v-else class="hx-space"
      ><button class="hx-btn hx-primary" :disabled="busy" @click="send">
        {{ busy ? "保存中" : "保存" }}</button
      ><button class="hx-btn" :disabled="busy" @click="reset">重置</button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  fields: FieldSpec[];
  read: () => Promise<RecordValues>;
  save: (data: RecordValues) => Promise<void>;
  validate?: (data: RecordValues) => Promise<string>;
  /** 记录身份；变化时作废进行中的读取/校验/保存并重新载入。 */
  recordKey?: string | number;
}>();
import HnDynamicForm from "./HnDynamicForm.vue";
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import { useForm } from "./form";
import { problems, shown, type RecordValues, type FieldSpec } from "./schema";
import { useTask } from "./task";
const task = useTask();
const { values, busy, begin, reset: resetValues, submit } = useForm<RecordValues>({}, (v) =>
  problems(props.fields, v),
);
const loading = ref(false),
  ready = ref(false),
  message = ref(""),
  submitted = ref(false),
  form = ref<{ flush?: () => void } | null>(null);
const SAVE_TIMEOUT_MESSAGE = "保存超时，结果待确认；草稿已保留";
const RULES_CHANGED_INVALID = "校验规则已更新，草稿已保留，请补全后重试";
const RULES_CHANGED_VALID = "校验规则已更新，草稿已保留，请重新保存";
const RECHECK_INVALID = "保存前校验未通过，草稿已保留，请补全后重试";
type Context = {
  key: string | number | undefined;
  read: () => Promise<RecordValues>;
  validate?: (data: RecordValues) => Promise<string>;
  save: (data: RecordValues) => Promise<void>;
};
type RuleField = {
  key: string;
  label: string;
  group: string;
  required: boolean;
  when: readonly [string, string] | null;
  validate: FieldSpec["validate"] | null;
};
type RuleSnapshot = RuleField[];
// 只记录当前真正显示的字段及其校验规则；隐藏的条件字段不参与本次操作代次。
function ruleSnapshot(fields: FieldSpec[], data: RecordValues): RuleSnapshot {
  return shown(fields, data).map((field) => ({
    key: field.key,
    label: field.label,
    group: field.group ?? "",
    required: !!field.required,
    when: field.when ? ([field.when.field, field.when.equals] as const) : null,
    validate: field.validate ?? null,
  }));
}
function validateText(fn: FieldSpec["validate"] | null) {
  if (!fn) return "";
  try {
    return Function.prototype.toString.call(fn);
  } catch {
    return "";
  }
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
      (field.when === other.when ||
        (field.when !== null &&
          other.when !== null &&
          field.when[0] === other.when[0] &&
          field.when[1] === other.when[1])) &&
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
let revision = 0;
let disposed = false;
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
  submitted.value = false;
  if (message.value !== SAVE_TIMEOUT_MESSAGE) message.value = "";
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
    begin(result.value);
    ready.value = true;
    message.value = "";
    submitted.value = false;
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
  const token = ++revision;
  const context = currentContext();
  const ok = await submit(async (data) => {
    // 操作开始时取样有效字段与规则签名；异步校验完成后、save 前按当前规则复核。
    const rules = ruleSnapshot(props.fields, data);
    const result = await task.run(async () => {
      const issue = await context.validate?.(data);
      if (!stillActive(token, context)) return "";
      const rulesChanged = !sameRules(rules, ruleSnapshot(props.fields, data));
      if (rulesChanged) {
        if (hasProblems(props.fields, data)) return RULES_CHANGED_INVALID;
        if (!issue) return RULES_CHANGED_VALID;
        return issue;
      }
      if (issue) return issue;
      // 校验函数可能只改了闭包状态而源码未变：即使签名相同，save 前仍按当前规则复核一次。
      if (hasProblems(props.fields, data)) return RECHECK_INVALID;
      if (!stillActive(token, context)) return "";
      await context.save(data);
      return "";
    });
    if (!stillActive(token, context)) return;
    if (result.status === "success") {
      message.value = result.value;
      return;
    }
    if (result.status === "timeout") {
      // 令仍挂起的校验在恢复后失效；此时写请求可能已经发出，必须由宿主幂等/版本校验。
      revision++;
      message.value = SAVE_TIMEOUT_MESSAGE;
      return;
    }
    if (result.status === "failure") {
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
    begin(result.value);
    ready.value = true;
    message.value = "已保存并回读";
    submitted.value = false;
  } else if (result.status === "timeout") {
    message.value = "读取超时，请重试";
  } else if (result.status === "failure") {
    message.value = "读取失败，请重试";
  }
}
// 同一显式 recordKey 下需要主动重读时使用；未指定 recordKey 的旧调用方仍可按回调身份变化触发。
defineExpose({ refresh: () => load(), reload: () => load() });
</script>
