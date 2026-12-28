<template>
  <view class="hx-calendar"
    ><view class="hx-line"
      ><button class="hx-btn" :disabled="disabled || month <= minMonth" @click="shift(-1)">上月</button
      ><text>{{ month }}</text
      ><button class="hx-btn" :disabled="disabled || month >= maxMonth" @click="shift(1)">下月</button></view
    ><view ref="grid" class="hx-calendar-grid"
      ><text v-for="w in weeks" :key="w">{{ w }}</text
      ><button
        v-for="d in days"
        :key="d.value"
        class="hx-inline"
        :class="{
          'hx-marked': marks?.includes(d.value),
          'hx-current': modelValue === d.value,
          'hx-today': d.value === now,
        }"
        :data-date="d.value"
        :aria-label="d.value + ' ' + d.day + '日'"
        :aria-pressed="d.value === modelValue"
        :tabindex="d.value === tabDay ? 0 : -1"
        :disabled="disabled || d.disabled"
        @focus="focused = d.value"
        @keydown="key($event, d.value)"
        @click="pick(d.value)"
      >
        {{ d.day
        }}<slot v-if="marks?.includes(d.value)" name="mark" :date="d.value" /></button></view
    ><button class="hx-inline" :disabled="disabled || now < low || now > high" @click="pick(now)">
      今天
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string;
  min?: string;
  max?: string;
  marks?: string[];
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [date: string] }>();
import { computed, nextTick, ref, watch } from "vue";
import { today, calendar, monthAt, valid } from "./dates";
const now = today(),
  weeks = Array.from("一二三四五六日");
const month = ref(now.slice(0, 7));
const low = computed(() => props.min || "1000-01-01"),
  high = computed(() => props.max || "9998-12-31");
const minMonth = computed(() => low.value.slice(0, 7)),
  maxMonth = computed(() => high.value.slice(0, 7));
function show(s: string) {
  const m = s.slice(0, 7);
  month.value = m < minMonth.value ? minMonth.value : m > maxMonth.value ? maxMonth.value : m;
}
watch(
  () => [props.modelValue, props.min, props.max],
  () => show(valid(props.modelValue) ? props.modelValue : now),
  { immediate: true },
);
const days = computed(() => calendar(month.value, low.value, high.value));
const grid = ref<unknown>(null);
// 网格只保留一个 Tab 停靠点，方向键在其中移动焦点。
const focused = ref(props.modelValue);
const tabDay = computed(() => {
  const hit = (value: string) => days.value.find((d) => d.value === value && !d.disabled);
  return (
    hit(focused.value)?.value ||
    hit(props.modelValue)?.value ||
    days.value.find((d) => !d.disabled && !d.outside)?.value ||
    days.value.find((d) => !d.disabled)?.value ||
    ""
  );
});
watch(
  () => props.modelValue,
  (value) => {
    if (valid(value)) focused.value = value;
  },
);
function shift(n: number) {
  if (props.disabled) return;
  show(monthAt(month.value, n));
}
function offsetDay(value: string, days: number) {
  const date = new Date(value + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
function focusOn(value: string) {
  // #ifdef H5
  const node = grid.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (el instanceof HTMLElement) {
    const button = el.querySelector<HTMLElement>('[data-date="' + value + '"]');
    button?.focus();
  }
  // #endif
}
// 网格方向键：左右 ±1 天、上下 ±7 天；跨出当前月时切换视图并聚焦目标日期。
function key(e: KeyboardEvent, value: string) {
  const step =
    e.key === "ArrowLeft"
      ? -1
      : e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp"
          ? -7
          : e.key === "ArrowDown"
            ? 7
            : 0;
  if (!step) return;
  e.preventDefault();
  const target = offsetDay(value, step);
  if (target < low.value || target > high.value) return;
  focused.value = target;
  show(target);
  nextTick(() => focusOn(target));
}
function pick(v: string) {
  if (!props.disabled && v >= low.value && v <= high.value) {
    focused.value = v;
    show(v);
    emit("update:modelValue", v);
  }
}
</script>
