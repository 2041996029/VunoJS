<template>
  <view ref="root" class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <button
      class="hx-control hx-trigger"
      :aria-label="description + ' ' + (display || '请选择')"
      :aria-invalid="!!message"
      :class="{ 'hx-invalid': message }"
      :aria-expanded="open"
      :disabled="disabled"
      @click="open = !open"
    >
      <text class="hx-value">{{ display || "请选择" }}</text
      ><text class="hx-chevron" aria-hidden="true"></text>
    </button>
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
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
        <button
          v-for="item in filtered"
          :key="item"
          class="hx-option"
          :class="{ 'hx-selected': selected(item) }"
          :aria-pressed="selected(item)"
          @click="choose(item)"
        >
          <text>{{ item }}</text
          ><text v-if="selected(item)">✓</text>
        </button>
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
const props = defineProps<{
  label: string;
  modelValue: string | string[];
  multiple?: boolean;
  options: string[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  searchable?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string | string[]] }>();
const { message, description, touch } = useField(props);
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
const filtered = computed(() => {
  const key = query.value.trim().toLowerCase();
  return key && props.searchable
    ? props.options.filter((item) => item.toLowerCase().includes(key))
    : props.options;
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
const display = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue.join("、") : props.modelValue,
);
function selected(item: string) {
  return props.multiple && Array.isArray(props.modelValue)
    ? props.modelValue.includes(item)
    : props.modelValue === item;
}
function choose(value: string) {
  if (props.multiple && !props.disabled) {
    const prev = Array.isArray(props.modelValue) ? props.modelValue : [];
    emit(
      "update:modelValue",
      prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value],
    );
    return;
  }
  if (!props.disabled) emit("update:modelValue", value);
  close();
}
</script>
