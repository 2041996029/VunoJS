<template>
  <view class="hx-schema"
    ><HnDynamicForm v-model="draft" :fields="open ? fields : fields.slice(0, limit || 2)" /><view
      class="hx-space"
      ><button v-if="fields.length > (limit || 2)" class="hx-inline" @click="open = !open">
        {{ open ? "收起" : "展开" }}</button
      ><button class="hx-btn hx-primary" @click="search">查询</button
      ><button class="hx-btn" @click="reset">重置</button></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  fields: FieldSpec[];
  initial?: RecordValues;
  limit?: number;
  serialize?: (data: RecordValues) => RecordValues;
}>();
const emit = defineEmits<{ search: [data: RecordValues]; reset: [data: RecordValues] }>();
import HnDynamicForm from "./HnDynamicForm.vue";
import { ref } from "vue";
import type { RecordValues, FieldSpec } from "./schema";
const draft = ref<RecordValues>({ ...props.initial }),
  open = ref(false);
function search() {
  const data = { ...draft.value };
  emit("search", props.serialize ? props.serialize(data) : data);
}
function reset() {
  draft.value = { ...props.initial };
  emit("reset", { ...draft.value });
}
</script>
