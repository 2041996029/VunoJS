<template>
  <view
    ><view class="hx-line"
      ><button class="hx-btn" :disabled="disabled || year <= +low.slice(0, 4)" @click="stepYear(-1)"
        >上年</button
      ><text>{{ year }} 年</text
      ><button class="hx-btn" :disabled="disabled || year >= +high.slice(0, 4)" @click="stepYear(1)">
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
import { ref, computed, watchEffect } from "vue";
import { today } from "./dates";
const now = today().slice(0, 7);
const low = computed(() => props.min || "1000-01"),
  high = computed(() => props.max || "9999-12");
const year = ref(0);
watchEffect(
  () =>
    (year.value = Math.min(
      +high.value.slice(0, 4),
      Math.max(+low.value.slice(0, 4), +(props.modelValue || now).slice(0, 4)),
    )),
);
const months = computed(() =>
  Array.from({ length: 12 }, (_, i) => year.value + "-" + String(i + 1).padStart(2, "0")),
);
function stepYear(delta: number) {
  if (props.disabled) return;
  year.value = Math.min(
    +high.value.slice(0, 4),
    Math.max(+low.value.slice(0, 4), year.value + delta),
  );
}
function pick(v: string) {
  if (!props.disabled && v >= low.value && v <= high.value) {
    year.value = +v.slice(0, 4);
    emit("update:modelValue", v);
  }
}
</script>
