<template>
  <view class="hx-schema hx-search-form"
    ><HnDynamicForm
      ref="form"
      v-model="draft"
      :fields="open ? fields : fields.slice(0, limit || 2)"
      :groups="groups"
      :columns="columns"
    /><view class="hx-space"
      ><button v-if="fields.length > (limit || 2)" class="hx-inline" @click="open = !open">
        {{ open ? "收起" : "展开" }}</button
      ><button class="hx-btn hx-primary" @click="search">查询</button
      ><button class="hx-btn" @click="reset">重置</button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import HnDynamicForm from "./HnDynamicForm.vue";
import { computed, ref, watch } from "vue";
import {
  cloneRecord,
  materializeDefaults,
  type FieldSpec,
  type FormGroupSpec,
  type FormSerialize,
  type RecordValues,
} from "./schema";
const props = withDefaults(
  defineProps<{
    fields: FieldSpec[];
    initial?: RecordValues;
    limit?: number;
    serialize?: FormSerialize;
    groups?: FormGroupSpec[];
    columns?: number;
  }>(),
  { columns: 1 },
);
// 事件载荷沿用宽松兼容类型：旧 demo 的 `ref<Record<string,string>>` 赋值与新代码的
// `(data: RecordValues) => void` 具名处理函数都可接收；运行时值按字段类型给出
// （string / number / boolean / string[]），类型化查询请在处理函数里标注 RecordValues。
const emit = defineEmits<{
  search: [data: Record<string, any>];
  reset: [data: Record<string, any>];
}>();
const draft = ref<RecordValues>(cloneRecord(props.initial || {})),
  open = ref(false),
  form = ref<{ flush?: () => void } | null>(null);
// initial 是可响应的默认值：内容变化时同步草稿，与 reset() 读取的 props.initial 保持同一来源。
const initialKey = computed(() => {
  const initial = props.initial || {};
  return JSON.stringify(
    Object.keys(initial)
      .sort()
      .map((key) => [key, initial[key]]),
  );
});
watch(initialKey, () => {
  draft.value = cloneRecord(props.initial || {});
});
function search() {
  form.value?.flush?.();
  const data = materializeDefaults(props.fields, draft.value);
  emit("search", props.serialize ? props.serialize(data) : data);
}
function reset() {
  draft.value = cloneRecord(props.initial || {});
  emit("reset", materializeDefaults(props.fields, draft.value));
}
</script>
