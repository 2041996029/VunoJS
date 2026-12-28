<template>
  <view class="hx-plan" :class="{ 'hx-plan-disabled': disabled }">
    <view class="hx-plan-head">
      <text class="hx-plan-title">{{ label }}</text>
      <text class="hx-plan-current" aria-hidden="true">{{
        selected ? "已选 " + selected.label : list.length ? "请选择方案" : ""
      }}</text>
    </view>
    <view
      v-if="list.length"
      ref="group"
      class="hx-plan-list"
      role="radiogroup"
      :aria-label="label"
      :aria-disabled="disabled ? 'true' : undefined"
    >
      <view
        v-for="(option, index) in list"
        :key="option.value"
        class="hx-plan-card"
        :class="{ 'hx-plan-on': isOn(option.value) }"
        role="radio"
        :aria-checked="isOn(option.value)"
        :aria-label="ariaFor(option)"
        :aria-disabled="disabled ? 'true' : undefined"
        :tabindex="tabIndexFor(option.value)"
        @click="choose(option, index)"
        @keydown="onKeydown($event, index)"
      >
        <view class="hx-plan-top">
          <view class="hx-plan-name">
            <text class="hx-plan-label">{{ option.label }}</text>
            <text v-if="option.badge" class="hx-plan-badge">{{ option.badge }}</text>
          </view>
          <view class="hx-plan-check" aria-hidden="true">
            <view class="hx-plan-tick" />
          </view>
        </view>
        <text v-if="option.description" class="hx-plan-desc">{{ option.description }}</text>
        <text v-if="option.price" class="hx-plan-price">{{ option.price }}</text>
      </view>
    </view>
    <text v-else class="hx-plan-empty">暂无可选方案</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, ref } from "vue";

type PlanOption = {
  value: string;
  label: string;
  description?: string;
  price?: string;
  badge?: string;
};

const props = defineProps<{
  label: string;
  modelValue: string;
  options: { value: string; label: string; description?: string; price?: string; badge?: string }[];
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();

const group = ref<unknown>(null);
const list = computed<PlanOption[]>(() => (Array.isArray(props.options) ? props.options : []));
const selected = computed(() => list.value.find((option) => option.value === props.modelValue));
// roving tabindex：已选项（没有已选项时取第一项）是组内唯一 Tab 停靠点。
const tabValue = computed(() => {
  if (props.disabled || !list.value.length) return "";
  return selected.value ? selected.value.value : list.value[0].value;
});
function tabIndexFor(value: string) {
  return props.disabled || value !== tabValue.value ? -1 : 0;
}
function isOn(value: string) {
  return value === props.modelValue;
}
function ariaFor(option: PlanOption) {
  const parts = [option.label];
  if (option.price) parts.push(option.price);
  if (option.badge) parts.push(option.badge);
  if (option.description) parts.push(option.description);
  return parts.join("，");
}
function focusOption(index: number) {
  // #ifdef H5
  const node = group.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (typeof Element !== "undefined" && el instanceof Element) {
    const radios = el.querySelectorAll('[role="radio"]');
    const target = radios[index] as HTMLElement | undefined;
    if (target) target.focus();
  }
  // #endif
}
function choose(option: PlanOption | undefined, index: number) {
  if (props.disabled || !option) return;
  focusOption(index);
  if (option.value !== props.modelValue) emit("update:modelValue", option.value);
}
function onKeydown(e: KeyboardEvent, index: number) {
  if (props.disabled || e.altKey || e.ctrlKey || e.metaKey) return;
  const all = list.value;
  if (!all.length) return;
  const last = all.length - 1;
  const key = e.key;
  if (key === "Enter" || key === " " || key === "Spacebar") {
    e.preventDefault();
    if (!e.repeat) choose(all[index], index);
    return;
  }
  let next = index;
  if (key === "ArrowRight" || key === "ArrowDown") next = index >= last ? 0 : index + 1;
  else if (key === "ArrowLeft" || key === "ArrowUp") next = index <= 0 ? last : index - 1;
  else if (key === "Home") next = 0;
  else if (key === "End") next = last;
  else return;
  e.preventDefault();
  // 单选组遵循 ARIA：方向键同时移动焦点并选中目标项。
  choose(all[next], next);
}
</script>
