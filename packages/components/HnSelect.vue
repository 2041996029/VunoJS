<template>
  <view ref="root" class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view class="hx-trigger-row">
      <button
        class="hx-control hx-trigger"
        :aria-label="accessibleName"
        :aria-describedby="describedBy || undefined"
        :aria-invalid="!!message"
        :class="{ 'hx-invalid': message }"
        :aria-expanded="open"
        :disabled="disabled"
        @click="open = !open"
      >
        <text class="hx-value" :class="{ 'hx-value-placeholder': !display }">{{
          display || placeholderText
        }}</text
        ><text class="hx-chevron" aria-hidden="true"></text>
      </button>
      <button
        v-if="showClear"
        class="hx-inline hx-select-clear"
        :aria-label="(clearLabel || '清除') + ' ' + label"
        @click="clear"
      >
        {{ clearLabel || "清除" }}
      </button>
    </view>
    <text v-if="message" :id="describedBy" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" :id="describedBy" class="hx-hint">{{ hint }}</text>
    <view v-if="open" class="hx-shade hx-drop" @click="close">
      <view ref="pane" class="hx-pane hx-select-pane" role="dialog" :aria-label="label" @click.stop>
        <text class="hx-label">{{ label }}</text>
        <input
          v-if="searchable"
          class="hx-control hx-search"
          :aria-label="'搜索' + label"
          placeholder="搜索选项"
          :value="query"
          @input="search"
        />
        <template v-if="hasGroups">
          <view
            v-for="group in groups"
            :key="group.key"
            class="hx-option-group"
            :role="group.title ? 'group' : undefined"
            :aria-label="group.title || undefined"
          >
            <text v-if="group.title" class="hx-option-heading">{{ group.title }}</text>
            <button
              v-for="item in group.items"
              :key="item.key"
              class="hx-option"
              :class="{ 'hx-selected': selected(item) }"
              :disabled="item.disabled"
              :aria-pressed="selected(item)"
              @click="choose(item)"
            >
              <view class="hx-option-text">
                <text class="hx-option-label">{{ item.label }}</text>
                <text v-if="item.description" class="hx-option-desc">{{ item.description }}</text>
              </view>
              <text v-if="selected(item)" class="hx-option-check" aria-hidden="true"></text>
            </button>
          </view>
        </template>
        <template v-else>
          <button
            v-for="item in filtered"
            :key="item.key"
            class="hx-option"
            :class="{ 'hx-selected': selected(item) }"
            :disabled="item.disabled"
            :aria-pressed="selected(item)"
            @click="choose(item)"
          >
            <view class="hx-option-text">
              <text class="hx-option-label">{{ item.label }}</text>
              <text v-if="item.description" class="hx-option-desc">{{ item.description }}</text>
            </view>
            <text v-if="selected(item)" class="hx-option-check" aria-hidden="true"></text>
          </button>
        </template>
        <text v-if="!filtered.length" class="hx-label hx-no-results" role="status">{{
          options.length ? "没有匹配的选项" : "暂无选项"
        }}</text>
        <button class="hx-btn hx-cancel" @click="close">{{ multiple ? "完成" : "取消" }}</button>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { bindNativeInput, hasNativeInput, inputText } from "./platform";
import { useOverlay } from "./overlay";
type SelectValue = string | number | boolean;
type SelectOption = {
  value: SelectValue;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
};
type NormalizedOption = {
  key: string;
  value: SelectValue;
  label: string;
  description: string;
  disabled: boolean;
  group: string;
};
const props = defineProps<{
  label: string;
  modelValue: string | string[] | number | boolean | SelectValue[];
  multiple?: boolean;
  options: (string | SelectOption)[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  searchable?: boolean;
  placeholder?: string;
  clearable?: boolean;
  clearLabel?: string;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: string | string[] | number | boolean | SelectValue[]];
}>();
const { message, description, touch, describedBy } = useField(props);
const open = ref(false);
const query = ref("");
const root = ref<unknown>(null);
let unbind: (() => void) | undefined;
onMounted(() => {
  unbind = bindNativeInput(root.value, (value) => {
    if (open.value && props.searchable && !props.disabled) query.value = value;
  });
});
onBeforeUnmount(() => unbind?.());
// 值比较一律用 Object.is，避免 "1" / 1 / true 之间的隐式转换导致误选。
const same = (a: unknown, b: unknown) => Object.is(a, b);
const normalized = computed<NormalizedOption[]>(() =>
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
const values = computed<SelectValue[]>(() => {
  const raw = props.modelValue;
  if (Array.isArray(raw))
    return raw.filter(
      (value): value is SelectValue =>
        typeof value === "string" || typeof value === "number" || typeof value === "boolean",
    );
  if (typeof raw === "string") return raw === "" ? [] : [raw];
  if (typeof raw === "number" || typeof raw === "boolean") return [raw];
  return [];
});
const hasValue = computed(() => values.value.length > 0);
const placeholderText = computed(() => props.placeholder || "请选择");
const display = computed(() => {
  if (!values.value.length) return "";
  return values.value
    .map((value) => normalized.value.find((item) => same(item.value, value))?.label ?? String(value))
    .join("、");
});
// 可访问名 = label + 当前展示值/占位文案：只排除必填/hint/错误（它们经 aria-describedby 关联）；
// 保留可见文本可满足 WCAG 2.5.3（Label in Name），否则按钮会因可见文字不在名称内被 axe 判违规。
const accessibleName = computed(() =>
  [description.value, display.value || placeholderText.value].filter(Boolean).join(" "),
);
const showClear = computed(() => !!props.clearable && hasValue.value && !props.disabled);
// 开启搜索后按 label / description 做本地子串匹配，英文忽略大小写；不搜索 value 原文。
const filtered = computed(() => {
  const key = props.searchable ? query.value.trim().toLowerCase() : "";
  return key
    ? normalized.value.filter(
        (item) =>
          item.label.toLowerCase().includes(key) ||
          item.description.toLowerCase().includes(key),
      )
    : normalized.value;
});
// 仅当存在 group 字段时才插入分组包裹层；无分组用法保持 .hx-option 直接子按钮结构，避免宿主 CSS 受影响。
const hasGroups = computed(() => normalized.value.some((item) => !!item.group));
// 分组标题按首次出现顺序排列；无 group 的项归入无标题分组。
const groups = computed(() => {
  const list: { key: string; title: string; items: NormalizedOption[] }[] = [];
  for (const option of filtered.value) {
    let group = list.find((entry) => entry.title === option.group);
    if (!group) {
      group = { key: "g" + list.length, title: option.group, items: [] };
      list.push(group);
    }
    group.items.push(option);
  }
  return list;
});
function search(event: Parameters<typeof inputText>[0]) {
  // H5 由 bindNativeInput 单源处理；uni 的迟到节流事件可能带着更早的空/旧值，不能回写。
  if (hasNativeInput()) return;
  if (!open.value || props.disabled || !props.searchable) return;
  query.value = inputText(event);
}
function close() {
  if (open.value) touch();
  query.value = "";
  open.value = false;
}
watch(() => props.disabled, close);
const pane = useOverlay("select", () => open.value, close);
function selected(option: NormalizedOption) {
  if (props.multiple) return values.value.some((value) => same(value, option.value));
  return values.value.length === 1 && same(values.value[0], option.value);
}
function choose(option: NormalizedOption) {
  if (option.disabled || props.disabled) return;
  // 事件与 v-model 只回写选项的原始 value；label 仅用于展示。
  if (props.multiple) {
    const prev = Array.isArray(props.modelValue) ? props.modelValue.slice() : [];
    emit(
      "update:modelValue",
      prev.some((value) => same(value, option.value))
        ? prev.filter((value) => !same(value, option.value))
        : [...prev, option.value],
    );
    return;
  }
  emit("update:modelValue", option.value);
  close();
}
function clear() {
  if (props.disabled || !hasValue.value) return;
  touch();
  // 单值清空沿用日期控件的空字符串约定；数值/布尔选项清空后由宿主按空值处理。
  emit("update:modelValue", props.multiple ? [] : "");
}
</script>
