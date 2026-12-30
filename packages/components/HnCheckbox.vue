<template>
  <view
    class="hx-field"
    :class="{ 'hx-check-single-field': single }"
    :role="single ? undefined : 'group'"
    :aria-label="single ? undefined : description"
    :aria-describedby="single ? undefined : describedBy || undefined"
    :aria-invalid="single ? undefined : !!message"
  >
    <template v-if="single">
      <!-- 单个布尔复选框：label 即复选框文案；indeterminate 仅影响视觉与 aria-checked="mixed"。 -->
      <button
        class="hx-choice hx-checkbox hx-check-single"
        :class="{ 'hx-checked': singleChecked, 'hx-indeterminate': indeterminate }"
        role="checkbox"
        :aria-checked="singleAriaChecked"
        :aria-label="description"
        :aria-describedby="describedBy || undefined"
        :aria-invalid="!!message"
        :disabled="disabled"
        @click="toggleSingle"
      >
        <text class="hx-mark" aria-hidden="true">{{
          indeterminate ? "–" : singleChecked ? "✓" : ""
        }}</text
        ><text class="hx-choice-label"
          >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
        >
      </button>
    </template>
    <template v-else>
      <text class="hx-label"
        >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
      >
      <view ref="group" class="hx-options">
        <button
          v-if="checkAll"
          class="hx-choice hx-checkbox hx-check-all"
          :class="{ 'hx-checked': allState === 'true', 'hx-indeterminate': allState === 'mixed' }"
          role="checkbox"
          :aria-checked="allState"
          :tabindex="allDisabled ? -1 : 0"
          :disabled="allDisabled"
          @click="toggleAll"
          @keydown="key($event, null)"
        >
          <text class="hx-mark" aria-hidden="true">{{
            allState === "true" ? "✓" : allState === "mixed" ? "–" : ""
          }}</text
          ><text class="hx-choice-label">{{ checkAllLabel || "全选" }}</text>
        </button>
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
              class="hx-choice hx-checkbox"
              role="checkbox"
              :aria-checked="checked(item)"
              :tabindex="same(item.value, tabValue) ? 0 : -1"
              :class="{ 'hx-checked': checked(item) }"
              :disabled="blocked(item)"
              @click="choose(item)"
              @focus="current = item.value"
              @keydown="key($event, item)"
            >
              <text class="hx-mark" aria-hidden="true">{{ checked(item) ? "✓" : "" }}</text>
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
            class="hx-choice hx-checkbox"
            role="checkbox"
            :aria-checked="checked(item)"
            :tabindex="same(item.value, tabValue) ? 0 : -1"
            :class="{ 'hx-checked': checked(item) }"
            :disabled="blocked(item)"
            @click="choose(item)"
            @focus="current = item.value"
            @keydown="key($event, item)"
          >
            <text class="hx-mark" aria-hidden="true">{{ checked(item) ? "✓" : "" }}</text>
            <view class="hx-choice-text">
              <text class="hx-choice-label">{{ item.label }}</text>
              <text v-if="item.description" class="hx-choice-desc">{{ item.description }}</text>
            </view>
          </button>
        </template>
      </view>
    </template>
    <text v-if="message" :id="describedBy" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" :id="describedBy" class="hx-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
import { computed, ref } from "vue";
type ChoiceValue = string | number | boolean;
type CheckOption = {
  value: ChoiceValue;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
};
type NormalizedOption = {
  key: string;
  value: ChoiceValue;
  label: string;
  description: string;
  disabled: boolean;
  group: string;
};
const props = defineProps<{
  label: string;
  modelValue: boolean | string[] | ChoiceValue[];
  options?: (string | CheckOption)[];
  disabledOptions?: ChoiceValue[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  /** single：单个布尔复选框；缺省时无 options 视为 single，否则为多选组。 */
  mode?: "group" | "single";
  /** 单布尔模式的半选视觉与 aria-checked="mixed"；点击后回写 true（全选语义由宿主决定）。 */
  indeterminate?: boolean;
  /** 多选组顶部渲染「全选」原语，三态随可用选项计算。 */
  checkAll?: boolean;
  checkAllLabel?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean | ChoiceValue[]] }>();
const { message, description, touch, describedBy } = useField(props);
// 值比较一律用 Object.is，避免 "1" / 1 之间的隐式转换。
const same = (a: unknown, b: unknown) => Object.is(a, b);
const single = computed(
  () => props.mode === "single" || (props.mode === undefined && props.options === undefined),
);
const singleChecked = computed(() => props.modelValue === true);
const singleAriaChecked = computed(() =>
  props.indeterminate ? "mixed" : singleChecked.value ? "true" : "false",
);
function toggleSingle() {
  if (props.disabled) return;
  touch();
  // 半选点击按「全选」语义回写 true；其余为普通切换。
  emit("update:modelValue", props.indeterminate ? true : !singleChecked.value);
}
const list = computed<NormalizedOption[]>(() =>
  (props.options || []).map((item, index) => {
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
const picked = computed<ChoiceValue[]>(() =>
  Array.isArray(props.modelValue)
    ? props.modelValue.filter(
        (value): value is ChoiceValue =>
          typeof value === "string" || typeof value === "number" || typeof value === "boolean",
      )
    : [],
);
const checked = (item: NormalizedOption) => picked.value.some((value) => same(value, item.value));
const blocked = (item: NormalizedOption) =>
  !!props.disabled ||
  item.disabled ||
  !!props.disabledOptions?.some((value) => same(value, item.value));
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
// 全选三态只统计当前可用选项；禁用项即使已选也不参与全选状态。
const enabled = computed(() => list.value.filter((item) => !blocked(item)));
const allState = computed<"mixed" | "true" | "false">(() => {
  const total = enabled.value.length;
  if (!total) return "false";
  const count = enabled.value.filter((item) => checked(item)).length;
  return count === 0 ? "false" : count === total ? "true" : "mixed";
});
const allDisabled = computed(() => !!props.disabled || enabled.value.length === 0);
function toggleAll() {
  if (allDisabled.value) return;
  touch();
  const prev = Array.isArray(props.modelValue) ? props.modelValue.slice() : [];
  if (allState.value === "true") {
    emit(
      "update:modelValue",
      prev.filter((value) => !enabled.value.some((item) => same(item.value, value))),
    );
    return;
  }
  const additions = enabled.value
    .map((item) => item.value)
    .filter((value) => !prev.some((item) => same(item, value)));
  emit("update:modelValue", [...prev, ...additions]);
}
const current = ref<ChoiceValue | undefined>(undefined);
// 复选组只保留一个 Tab 停靠点；焦点在组内时方向键移动，不改变勾选（空格/回车由按钮激活）。
const tabValue = computed<ChoiceValue | undefined>(() => {
  const active = current.value;
  if (active !== undefined && enabled.value.some((item) => same(item.value, active))) return active;
  return (
    enabled.value.find((item) => checked(item))?.value ?? enabled.value[0]?.value ?? undefined
  );
});
function choose(item: NormalizedOption) {
  if (blocked(item) || !props.options) return;
  touch();
  emit(
    "update:modelValue",
    checked(item)
      ? picked.value.filter((value) => !same(value, item.value))
      : [...picked.value, item.value],
  );
}
const group = ref<unknown>(null);
function focusOption(index: number) {
  // #ifdef H5
  const node = group.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (el instanceof HTMLElement) {
    el.querySelectorAll<HTMLElement>('[role="checkbox"]:not(.hx-check-all)')[index]?.focus();
  }
  // #endif
}
function key(e: KeyboardEvent, item: NormalizedOption | null) {
  const options = enabled.value;
  if (!options.length) return;
  if (item === null) {
    // 全选入口沿用 Tab 停靠点：向下的方向键进入当前停靠选项。
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const target = options.find((option) => same(option.value, tabValue.value)) ?? options[0];
      current.value = target.value;
      focusOption(list.value.findIndex((option) => same(option.value, target.value)));
    }
    return;
  }
  const index = options.findIndex((option) => same(option.value, item.value));
  if (index < 0) return;
  let next: number;
  if (e.key === "Home") next = 0;
  else if (e.key === "End") next = options.length - 1;
  else if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % options.length;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
    next = (index - 1 + options.length) % options.length;
  else return;
  e.preventDefault();
  const target = options[next];
  current.value = target.value;
  focusOption(list.value.findIndex((option) => same(option.value, target.value)));
}
</script>
