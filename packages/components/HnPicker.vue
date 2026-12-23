<template>
  <view
    ><button class="hx-btn" @click="start">{{ label }} · {{ modelValue.join(" / ") }}</button
    ><HnPopup :model-value="open" position="bottom" :title="label" @cancel="open = false"
      ><view class="hx-line"
        ><view v-for="(col, i) in columns" :key="i" class="hx-wheel"
          ><button class="hx-inline" @click="move(i, -1)">上一项</button
          ><button
            v-for="x in col"
            :key="x.label"
            class="hx-btn"
            :class="{ 'hx-primary': draft[i] === x.label }"
            :disabled="x.disabled"
            @click="draft[i] = x.label"
          >
            {{ x.label }}</button
          ><button class="hx-inline" @click="move(i, 1)">下一项</button></view
        ></view
      ><button class="hx-btn hx-primary" :disabled="!valid" @click="save">确认</button></HnPopup
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue: string[];
  label: string;
  columns: { label: string; disabled?: boolean }[][];
  step?: number;
}>();
const emit = defineEmits<{ "update:modelValue": [values: string[]] }>();
import { computed, ref } from "vue";
import HnPopup from "./HnPopup.vue";
const open = ref(false),
  draft = ref<string[]>([]);
function start() {
  draft.value = props.columns.map(
    (col, i) => props.modelValue[i] || col.find((x) => !x.disabled)?.label || "",
  );
  open.value = true;
}
const valid = computed(
  () =>
    props.columns.length > 0 &&
    props.columns.every((col, i) => col.some((x) => !x.disabled && x.label === draft.value[i])),
);
function save() {
  if (valid.value) {
    emit("update:modelValue", draft.value.slice());
    open.value = false;
  }
}
function move(i: number, d: number) {
  const values = props.columns[i].filter((x) => !x.disabled).map((x) => x.label);
  if (!values.length) return;
  const index = values.indexOf(draft.value[i]);
  draft.value[i] =
    values[
      Math.max(0, Math.min(values.length - 1, index + d * Math.max(1, Math.floor(props.step || 1))))
    ];
}
</script>
