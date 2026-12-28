<template>
  <view class="hx-field" role="radiogroup" :aria-label="description">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view ref="group" class="hx-options">
      <button
        v-for="item in options"
        :key="item"
        class="hx-choice hx-radio"
        role="radio"
        :aria-checked="checked(item)"
        :tabindex="item === tabValue ? 0 : -1"
        :class="{ 'hx-checked': checked(item) }"
        :disabled="blocked(item)"
        @click="choose(item)"
        @keydown="key($event, item)"
      >
        <text class="hx-mark" aria-hidden="true"></text><text>{{ item }}</text>
      </button>
    </view>
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
import { computed, ref } from "vue";
const props = defineProps<{
  label: string;
  modelValue: string;
  options: string[];
  disabledOptions?: string[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const { message, description, touch } = useField(props);
const checked = (item: string) => props.modelValue === item;
const blocked = (item: string) => !!props.disabled || !!props.disabledOptions?.includes(item);
// 单选组只保留一个 Tab 停靠点：已选项优先，没有已选项时取第一个可用项。
const tabValue = computed(
  () =>
    props.options.find((item) => checked(item) && !blocked(item)) ||
    props.options.find((item) => !blocked(item)) ||
    "",
);
function choose(item: string) {
  if (blocked(item) || !props.options.includes(item) || checked(item)) return;
  touch();
  emit("update:modelValue", item);
}
const group = ref<unknown>(null);
function focusOption(index: number) {
  // #ifdef H5
  const node = group.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (el instanceof HTMLElement) {
    el.querySelectorAll<HTMLElement>('[role="radio"]')[index]?.focus();
  }
  // #endif
}
function key(e: KeyboardEvent, item: string) {
  const enabled = props.options.filter((option) => !blocked(option));
  const current = enabled.indexOf(item);
  if (current < 0) return;
  let next: number;
  if (e.key === "Home") next = 0;
  else if (e.key === "End") next = enabled.length - 1;
  else if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % enabled.length;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
    next = (current - 1 + enabled.length) % enabled.length;
  else return;
  e.preventDefault();
  const target = enabled[next];
  if (!checked(target)) choose(target);
  focusOption(props.options.indexOf(target));
}
</script>
