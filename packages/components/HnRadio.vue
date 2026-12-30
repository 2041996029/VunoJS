<template>
  <view
    class="hx-field"
    role="radiogroup"
    :aria-label="description"
    :aria-describedby="describedBy || undefined"
    :aria-invalid="!!message"
  >
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view ref="group" class="hx-options">
      <template v-if="hasGroups">
        <view
          v-for="group in groups"
          :key="group.key"
          class="hx-choice-group"
          :role="group.title ? 'group' : undefined"
          :aria-label="group.title || undefined"
        >
          <text v-if="group.title" class="hx-option-heading">{{ group.title }}</text>
          <button
            v-for="item in group.items"
            :key="item.key"
            class="hx-choice hx-radio"
            role="radio"
            :aria-checked="checked(item)"
            :tabindex="same(item.value, tabValue) ? 0 : -1"
            :class="{ 'hx-checked': checked(item) }"
            :disabled="blocked(item)"
            @click="choose(item)"
            @keydown="key($event, item)"
          >
            <text class="hx-mark" aria-hidden="true"></text>
            <view class="hx-choice-text">
              <text class="hx-choice-label">{{ item.label }}</text>
              <text v-if="item.description" class="hx-choice-desc">{{ item.description }}</text>
            </view>
          </button>
        </view>
      </template>
      <template v-else>
        <button
          v-for="item in list"
          :key="item.key"
          class="hx-choice hx-radio"
          role="radio"
          :aria-checked="checked(item)"
          :tabindex="same(item.value, tabValue) ? 0 : -1"
          :class="{ 'hx-checked': checked(item) }"
          :disabled="blocked(item)"
          @click="choose(item)"
          @keydown="key($event, item)"
        >
          <text class="hx-mark" aria-hidden="true"></text>
          <view class="hx-choice-text">
            <text class="hx-choice-label">{{ item.label }}</text>
            <text v-if="item.description" class="hx-choice-desc">{{ item.description }}</text>
          </view>
        </button>
      </template>
    </view>
    <text v-if="message" :id="describedBy" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" :id="describedBy" class="hx-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
import { computed, ref } from "vue";
type RadioValue = string | number | boolean;
type RadioOption = {
  value: RadioValue;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
};
type NormalizedOption = {
  key: string;
  value: RadioValue;
  label: string;
  description: string;
  disabled: boolean;
  group: string;
};
const props = defineProps<{
  label: string;
  modelValue: string | number | boolean;
  options: (string | RadioOption)[];
  disabledOptions?: RadioValue[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string | number | boolean] }>();
const { message, description, touch, describedBy } = useField(props);
// 值比较一律用 Object.is，避免 "1" / 1 / true 之间的隐式转换。
const same = (a: unknown, b: unknown) => Object.is(a, b);
const list = computed<NormalizedOption[]>(() =>
  props.options.map((item, index) => {
    if (typeof item === "string")
      return {
        key: "s" + index + ":" + item,
        value: item,
        label: item,
        description: "",
        disabled: false,
        group: "",
      };
    return {
      key: typeof item.value + ":" + String(item.value),
      value: item.value,
      label: item.label,
      description: item.description || "",
      disabled: !!item.disabled,
      group: item.group || "",
    };
  }),
);
const checked = (item: NormalizedOption) => same(props.modelValue, item.value);
const blocked = (item: NormalizedOption) =>
  !!props.disabled ||
  item.disabled ||
  !!props.disabledOptions?.some((value) => same(value, item.value));
const enabled = computed(() => list.value.filter((item) => !blocked(item)));
// 仅当存在 group 字段时才插入分组包裹层；无分组用法保持旧的 .hx-options 直接子按钮结构。
const hasGroups = computed(() => list.value.some((item) => !!item.group));
const groups = computed(() => {
  const out: { key: string; title: string; items: NormalizedOption[] }[] = [];
  for (const item of list.value) {
    let group = out.find((entry) => entry.title === item.group);
    if (!group) {
      group = { key: "g" + out.length, title: item.group, items: [] };
      out.push(group);
    }
    group.items.push(item);
  }
  return out;
});
// 单选组只保留一个 Tab 停靠点：已选项优先，没有已选项时取第一个可用项。
const tabValue = computed<RadioValue | undefined>(
  () =>
    enabled.value.find((item) => checked(item))?.value ?? enabled.value[0]?.value ?? undefined,
);
function choose(item: NormalizedOption) {
  if (blocked(item) || checked(item)) return;
  touch();
  emit("update:modelValue", item.value);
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
function key(e: KeyboardEvent, item: NormalizedOption) {
  const options = enabled.value;
  const current = options.findIndex((option) => same(option.value, item.value));
  if (current < 0) return;
  let next: number;
  if (e.key === "Home") next = 0;
  else if (e.key === "End") next = options.length - 1;
  else if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % options.length;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
    next = (current - 1 + options.length) % options.length;
  else return;
  e.preventDefault();
  const target = options[next];
  if (!checked(target)) choose(target);
  focusOption(list.value.findIndex((option) => same(option.value, target.value)));
}
</script>
