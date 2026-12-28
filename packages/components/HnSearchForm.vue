<template>
  <view class="hx-schema"
    ><HnDynamicForm ref="form" v-model="draft" :fields="open ? fields : fields.slice(0, limit || 2)" /><view
      class="hx-space"
      ><button v-if="fields.length > (limit || 2)" class="hx-inline" @click="open = !open">
        {{ open ? "收起" : "展开" }}</button
      ><button class="hx-btn hx-primary" @click="search">查询</button
      ><button class="hx-btn" @click="reset">重置</button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  fields: FieldSpec[];
  initial?: RecordValues;
  limit?: number;
  serialize?: (data: RecordValues) => RecordValues;
}>();
const emit = defineEmits<{ search: [data: RecordValues]; reset: [data: RecordValues] }>();
import HnDynamicForm from "./HnDynamicForm.vue";
import { computed, ref, watch } from "vue";
import type { RecordValues, FieldSpec } from "./schema";
const draft = ref<RecordValues>({ ...props.initial }),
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
  draft.value = { ...props.initial };
});
function search() {
  form.value?.flush?.();
  const data = { ...draft.value };
  emit("search", props.serialize ? props.serialize(data) : data);
}
function reset() {
  draft.value = { ...props.initial };
  emit("reset", { ...draft.value });
}
</script>
