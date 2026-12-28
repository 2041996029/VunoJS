<template>
  <view class="hx-field" role="group" :aria-label="description">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view ref="group" class="hx-options">
      <button
        v-for="item in options"
        :key="item"
        class="hx-choice hx-checkbox"
        role="checkbox"
        :aria-checked="checked(item)"
        :tabindex="item === tabValue ? 0 : -1"
        :class="{ 'hx-checked': checked(item) }"
        :disabled="blocked(item)"
        @click="choose(item)"
        @focus="current = item"
        @keydown="key($event, item)"
      >
        <text class="hx-mark" aria-hidden="true">{{ checked(item) ? "✓" : "" }}</text
        ><text>{{ item }}</text>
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
  modelValue: string[];
  options: string[];
  disabledOptions?: string[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();
const { message, description, touch } = useField(props);
const checked = (item: string) => props.modelValue.includes(item);
const blocked = (item: string) => !!props.disabled || !!props.disabledOptions?.includes(item);
const current = ref("");
// 复选组只保留一个 Tab 停靠点；焦点在组内时方向键移动，不改变勾选（空格/回车由按钮激活）。
const tabValue = computed(() => {
  const enabled = props.options.filter((item) => !blocked(item));
  if (enabled.includes(current.value)) return current.value;
  return enabled.find((item) => checked(item)) || enabled[0] || "";
});
function choose(item: string) {
  if (blocked(item) || !props.options.includes(item)) return;
  touch();
  emit(
    "update:modelValue",
    checked(item)
      ? props.modelValue.filter((value) => value !== item)
      : [...props.modelValue, item],
  );
}
const group = ref<unknown>(null);
function focusOption(index: number) {
  // #ifdef H5
  const node = group.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (el instanceof HTMLElement) {
    el.querySelectorAll<HTMLElement>('[role="checkbox"]')[index]?.focus();
  }
  // #endif
}
function key(e: KeyboardEvent, item: string) {
  const enabled = props.options.filter((option) => !blocked(option));
  const index = enabled.indexOf(item);
  if (index < 0) return;
  let next: number;
  if (e.key === "Home") next = 0;
  else if (e.key === "End") next = enabled.length - 1;
  else if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % enabled.length;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
    next = (index - 1 + enabled.length) % enabled.length;
  else return;
  e.preventDefault();
  const target = enabled[next];
  current.value = target;
  focusOption(props.options.indexOf(target));
}
</script>
