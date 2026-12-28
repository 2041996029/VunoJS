<template>
  <view ref="root" class="hx-schema"
    ><view v-for="f in visible" :key="f.key"
      ><view v-if="f.group" class="hx-heading">{{ f.group }}</view
      ><text class="hx-label">{{ f.label }}</text
      ><input
        class="hx-control"
        :disabled="disabled"
        :aria-label="f.label"
        :value="fieldValue(f.key)"
        @input="input(f.key, $event)"
        @focus="focus(f.key)"
        @blur="blur(f.key, $event)"
        @confirm="sync(f.key, $event)"
        @keydown.enter="sync(f.key, $event)"
        @compositionstart="composeStart(f.key)"
        @compositionend="composeEnd(f.key)"
      /><text class="hx-error" v-if="showErrors && errors[f.key]">{{ errors[f.key] }}</text
      ><view class="hx-space" v-if="editable"
        ><button class="hx-inline" :disabled="disabled" @click="edit(f.key, true)">上移</button
        ><button class="hx-inline" :disabled="disabled" @click="edit(f.key, false)">
          移除
        </button></view
      ></view
    ><button v-if="editable" class="hx-btn" :disabled="disabled" @click="emit('add')">
      添加字段
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  fields: FieldSpec[];
  modelValue: RecordValues;
  editable?: boolean;
  disabled?: boolean;
  showErrors?: boolean;
}>();
const emit = defineEmits<{
  "update:modelValue": [data: RecordValues];
  "update:fields": [fields: FieldSpec[]];
  add: [];
}>();
import { computed, ref, watch } from "vue";
import { shown, problems, type RecordValues, type FieldSpec } from "./schema";
import { inputText, readInputValues, writeInputValue } from "./platform";
const visible = computed(() => shown(props.fields, props.modelValue));
const errors = computed(() => problems(props.fields, props.modelValue));
const root = ref<unknown>(null);
// uni H5 的 input 事件最多每 100ms 同步一次；blur/confirm/提交边界直接读最终值。
// muted 字段在失焦后忽略迟到的节流 input，直到重新 focus；composing 字段不参加 flush。
const muted = new Set<string>();
const composing = new Set<string>();
const pending = new Map<string, string>();
// 父级 v-model 回写后清空临时值；窗口期内用 pending 合并多个字段的边界同步。
watch(
  () => props.modelValue,
  () => pending.clear(),
  { deep: true },
);
function fieldValue(key: string) {
  const value = Object.hasOwn(props.modelValue, key) ? props.modelValue[key] : "";
  return typeof value === "string" ? value : "";
}
function emitValues(changes: Record<string, string>) {
  if (props.disabled) return;
  let dirty = false;
  for (const [key, value] of Object.entries(changes)) {
    if (typeof value !== "string") continue;
    const baseline = pending.has(key) ? pending.get(key) : fieldValue(key);
    if (baseline === value) continue;
    pending.set(key, value);
    dirty = true;
  }
  if (!dirty) return;
  const next = { ...props.modelValue };
  for (const [key, value] of pending) next[key] = value;
  emit("update:modelValue", next);
}
function input(k: string, e: Event) {
  if (props.disabled) return;
  if (muted.has(k)) {
    // 失焦/重置后 uni 的节流尾部事件仍会晚到；不能让它写回旧草稿，同时要把 DOM 拉回模型值。
    const expected = fieldValue(k);
    if (inputText(e) !== expected)
      writeInputValue(root.value, visible.value.findIndex((field) => field.key === k), expected);
    return;
  }
  emitValues({ [k]: inputText(e) });
}
function sync(k: string, e: Event) {
  if (props.disabled) return;
  emitValues({ [k]: inputText(e) });
}
function focus(k: string) {
  muted.delete(k);
}
function blur(k: string, e: Event) {
  if (props.disabled) return;
  sync(k, e);
  muted.add(k);
}
function composeStart(k: string) {
  composing.add(k);
}
function composeEnd(k: string) {
  composing.delete(k);
}
/** 提交 / 查询边界：读取 H5 当前真实 DOM 文本并同步进模型（组合输入中的字段跳过）。 */
function flush() {
  if (props.disabled) return;
  const values = readInputValues(root.value);
  if (!values) return;
  const changes: Record<string, string> = {};
  const fields = visible.value;
  for (let i = 0; i < fields.length && i < values.length; i++) {
    const key = fields[i].key;
    if (composing.has(key)) continue;
    changes[key] = values[i];
  }
  emitValues(changes);
}
function edit(k: string, move: boolean) {
  const items = props.fields.slice();
  const i = items.findIndex((f) => f.key === k);
  if (i < 0 || (move && !i)) return;
  const [f] = items.splice(i, 1);
  if (move) items.splice(i - 1, 0, f);
  emit("update:fields", items);
}
defineExpose({ flush });
</script>
