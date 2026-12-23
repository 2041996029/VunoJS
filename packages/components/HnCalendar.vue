<template>
  <view class="hx-calendar"
    ><view class="hx-line"
      ><button class="hx-btn" :disabled="month <= minMonth" @click="shift(-1)">上月</button
      ><text>{{ month }}</text
      ><button class="hx-btn" :disabled="month >= maxMonth" @click="shift(1)">下月</button></view
    ><view class="hx-calendar-grid"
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
        :aria-label="d.value"
        :aria-pressed="d.value === modelValue"
        :disabled="disabled || d.disabled"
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
const props = defineProps<{
  modelValue: string;
  min?: string;
  max?: string;
  marks?: string[];
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [date: string] }>();
import { computed, ref, watch } from "vue";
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
function shift(n: number) {
  show(monthAt(month.value, n));
}
function pick(v: string) {
  if (!props.disabled && v >= low.value && v <= high.value) {
    show(v);
    emit("update:modelValue", v);
  }
}
</script>
