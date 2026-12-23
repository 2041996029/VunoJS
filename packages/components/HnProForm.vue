<template>
  <view class="hx-schema"
    ><HnDynamicForm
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
const props = defineProps<{
  fields: FieldSpec[];
  read: () => Promise<RecordValues>;
  save: (data: RecordValues) => Promise<void>;
  validate?: (data: RecordValues) => Promise<string>;
}>();
import HnDynamicForm from "./HnDynamicForm.vue";
import { ref, onMounted } from "vue";
import { useForm } from "./form";
import { problems, type RecordValues, type FieldSpec } from "./schema";
import { useTask } from "./task";
const task = useTask();
const { values, busy, begin, reset, submit } = useForm<RecordValues>({}, (v) =>
  problems(props.fields, v),
);
const loading = ref(false),
  ready = ref(false),
  message = ref(""),
  submitted = ref(false);
async function load() {
  loading.value = true;
  const r = await task.run(() => props.read());
  loading.value = false;
  ready.value = r.status === "success";
  if (r.status === "success") {
    begin(r.value);
    message.value = "";
    submitted.value = false;
  } else message.value = "读取失败，请重试";
}
onMounted(load);
async function send() {
  if (busy.value || !ready.value) return;
  submitted.value = true;
  message.value = "";
  const ok = await submit(async (data) => {
    const r = await task.run(async () => {
      const issue = await props.validate?.(data);
      if (issue) return issue;
      await props.save(data);
      return "";
    });
    if (r.status !== "success") message.value = "保存失败，草稿已保留";
    else message.value = r.value;
  });
  if (ok && !message.value) {
    ready.value = false;
    await load();
    if (ready.value) message.value = "已保存并回读";
  }
}
</script>
