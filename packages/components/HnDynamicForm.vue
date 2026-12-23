<template>
  <view class="hx-schema"
    ><view v-for="f in visible" :key="f.key"
      ><view v-if="f.group" class="hx-heading">{{ f.group }}</view
      ><text class="hx-label">{{ f.label }}</text
      ><input
        class="hx-control"
        :disabled="disabled"
        :aria-label="f.label"
        :value="modelValue[f.key] || ''"
        @input="input(f.key, $event)"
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
import { computed } from "vue";
import { shown, problems, type RecordValues, type FieldSpec } from "./schema";
import { inputText } from "./platform";
const visible = computed(() => shown(props.fields, props.modelValue));
const errors = computed(() => problems(props.fields, props.modelValue));
function input(k: string, e: Event) {
  if (!props.disabled) emit("update:modelValue", { ...props.modelValue, [k]: inputText(e) });
}
function edit(k: string, move: boolean) {
  const items = props.fields.slice();
  const i = items.findIndex((f) => f.key === k);
  if (i < 0 || (move && !i)) return;
  const [f] = items.splice(i, 1);
  if (move) items.splice(i - 1, 0, f);
  emit("update:fields", items);
}
</script>
