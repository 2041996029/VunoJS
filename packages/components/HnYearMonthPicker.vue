<template>
  <view
    ><view class="hx-line"
      ><button class="hx-btn" :disabled="disabled || year <= lowYear" @click="stepYear(-1)"
        >上年</button
      ><text>{{ year }} 年</text
      ><button class="hx-btn" :disabled="disabled || year >= highYear" @click="stepYear(1)">
        下年
      </button></view
    ><view class="hx-month-grid"
      ><button
        v-for="m in months"
        :key="m"
        class="hx-btn"
        :class="{ 'hx-primary': modelValue === m }"
        :aria-pressed="modelValue === m"
        :disabled="disabled || m < low || m > high"
        @click="pick(m)"
      >
        {{ m.slice(5) }}月
      </button></view
    ><button class="hx-inline" :disabled="disabled || now < low || now > high" @click="pick(now)">
      本月
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ modelValue: string; min?: string; max?: string; disabled?: boolean }>();
const emit = defineEmits<{ "update:modelValue": [month: string] }>();
import { ref, computed, watch } from "vue";
import { parseYearMonth, today, yearMonthKey, yearMonthOf } from "./dates";
const now = today().slice(0, 7);
// 边界统一经 parseYearMonth 严格校验：格式非法的 min/max 回退到默认边界；两端合法但逆序时按端点排序，
// 让两个合法端点仍可选，避免整组月份被锁死。非法/空的 modelValue 只以当前年月作为展示锚点，不回写。
const bounds = computed(() => {
  const a = yearMonthOf(props.min, "1000-01");
  const b = yearMonthOf(props.max, "9999-12");
  return a.key <= b.key ? { low: a, high: b } : { low: b, high: a };
});
const low = computed(() => bounds.value.low.key);
const high = computed(() => bounds.value.high.key);
const lowYear = computed(() => bounds.value.low.year);
const highYear = computed(() => bounds.value.high.year);
const anchor = computed(() => yearMonthOf(props.modelValue, now));
const year = ref(anchor.value.year);
function clampYear(value: number) {
  return Math.min(highYear.value, Math.max(lowYear.value, value));
}
watch(
  [() => props.modelValue, low, high],
  () => {
    year.value = clampYear(anchor.value.year);
  },
  { immediate: true },
);
const months = computed(() =>
  Array.from({ length: 12 }, (_, i) => yearMonthKey(year.value, i + 1)),
);
function stepYear(delta: number) {
  if (props.disabled) return;
  year.value = clampYear(year.value + delta);
}
function pick(v: string) {
  if (!props.disabled && v >= low.value && v <= high.value) {
    const parsed = parseYearMonth(v);
    if (!parsed) return;
    year.value = parsed.year;
    emit("update:modelValue", v);
  }
}
</script>
