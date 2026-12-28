<template>
  <view ref="root"
    ><button class="hx-btn" @click="start">{{ label }} · {{ modelValue.join(" / ") }}</button
    ><HnPopup :model-value="open" position="bottom" :title="label" @cancel="open = false"
      ><view class="hx-line"
        ><view v-for="(col, i) in columns" :key="i" class="hx-wheel"
          ><button class="hx-inline" @click="move(i, -1)">上一项</button
          ><button
            v-for="x in col"
            :key="x.label"
            class="hx-btn"
            :class="{ 'hx-primary': draft[i] === x.label, 'hx-selected': draft[i] === x.label }"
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
import "./brand-console";
const props = defineProps<{
  modelValue: string[];
  label: string;
  columns: { label: string; disabled?: boolean }[][];
  step?: number;
}>();
const emit = defineEmits<{ "update:modelValue": [values: string[]] }>();
import { computed, nextTick, ref, watch } from "vue";
import HnPopup from "./HnPopup.vue";
const open = ref(false),
  draft = ref<string[]>([]);
const root = ref<unknown>(null);
function start() {
  draft.value = props.columns.map(
    (col, i) => props.modelValue[i] || col.find((x) => !x.disabled)?.label || "",
  );
  open.value = true;
  nextTick(reveal);
}
// 打开或步进后把每列当前项滚到滚轮中间（H5 的列是原生滚动容器；小程序无 DOM）。
function reveal() {
  // #ifdef H5
  const node = root.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (!(el instanceof HTMLElement)) return;
  for (const wheel of el.querySelectorAll<HTMLElement>(".hx-wheel")) {
    const selected = wheel.querySelector<HTMLElement>(".hx-selected");
    if (!selected) continue;
    const box = wheel.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    wheel.scrollTop += item.top - box.top - (wheel.clientHeight - item.height) / 2;
  }
  // #endif
}
const valid = computed(
  () =>
    props.columns.length > 0 &&
    draft.value.length === props.columns.length &&
    props.columns.every((col, i) => col.some((x) => !x.disabled && x.label === draft.value[i])),
);
// 打开期间列结构变化（如联动减少一列）：按新列重建草稿，丢弃旧列残留值。
watch(
  () => props.columns,
  (cols) => {
    if (!open.value || valid.value) return;
    draft.value = cols.map((col, i) => {
      const current = draft.value[i];
      if (current !== undefined && col.some((x) => !x.disabled && x.label === current))
        return current;
      return col.find((x) => !x.disabled)?.label || "";
    });
    nextTick(reveal);
  },
  { deep: true },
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
  nextTick(reveal);
}
</script>
