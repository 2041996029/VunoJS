<template>
  <view class="hx-pagination" role="group" aria-label="分页">
    <view v-if="choices.length" class="hx-page-group">
      <text>每页</text>
      <button
        v-for="n in choices"
        :key="n"
        class="hx-btn hx-size"
        :aria-label="'每页 ' + n + ' 条'"
        :aria-pressed="size === n"
        :class="{ 'hx-current': size === n }"
        :disabled="disabled"
        @click="resize(n)"
      >
        {{ n }}
      </button>
      <text>条</text>
    </view>
    <view class="hx-page-group">
      <button
        class="hx-nav hx-page-prev"
        aria-label="上一页"
        :disabled="disabled || current <= 1"
        @click="move(-1)"
      >
        <text class="hx-chevron" aria-hidden="true"></text>
      </button>
      <text class="hx-page-count" aria-live="polite">第 {{ current }} 页，共 {{ pages }} 页</text>
      <button
        class="hx-nav hx-page-next"
        aria-label="下一页"
        :disabled="disabled || current >= pages"
        @click="move(1)"
      >
        <text class="hx-chevron" aria-hidden="true"></text>
      </button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
import { pageCount, pageNumber, positive } from "./pagination";
const props = defineProps<{
  modelValue: number;
  total: number;
  pageSize: number;
  sizes?: number[];
  disabled?: boolean;
}>();
const emit = defineEmits<{
  "update:modelValue": [page: number];
  "update:pageSize": [size: number];
}>();
const size = computed(() => positive(props.pageSize));
const choices = computed(() => [...new Set((props.sizes || []).filter((n) => positive(n) === n))]);
const pages = computed(() => pageCount(props.total, size.value));
const current = computed(() => pageNumber(props.modelValue, pages.value));
function move(step: number) {
  const next = current.value + step;
  if (!props.disabled && next >= 1 && next <= pages.value) emit("update:modelValue", next);
}
function resize(n: number) {
  if (props.disabled || n === size.value) return;
  emit("update:pageSize", n);
  emit("update:modelValue", 1);
}
</script>
