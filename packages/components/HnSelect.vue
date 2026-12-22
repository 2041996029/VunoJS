<template>
  <view class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <button
      class="hx-control hx-trigger"
      :aria-label="description + ' ' + modelValue"
      :aria-invalid="!!message"
      :class="{ 'hx-invalid': message }"
      :aria-expanded="open"
      :disabled="disabled"
      @click="open = !open"
    >
      <text class="hx-value">{{ modelValue || "请选择" }}</text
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
          :class="{ 'hx-selected': modelValue === item }"
          :aria-pressed="modelValue === item"
          @click="choose(item)"
        >
          <text>{{ item }}</text
          ><text v-if="modelValue === item">✓</text>
        </button>
        <text v-if="!filtered.length" class="hx-label hx-no-results" role="status">{{
          options.length ? "没有匹配的选项" : "暂无选项"
        }}</text>
        <button class="hx-btn hx-cancel" @click="close">取消</button>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { useField } from "./field";
import { computed, ref, watch } from "vue";
import { inputText } from "./platform";
import { useOverlay } from "./overlay";
const props = defineProps<{
  label: string;
  modelValue: string;
  options: string[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  searchable?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const { message, description, touch } = useField(props);
const open = ref(false);
const query = ref("");
const filtered = computed(() => {
  const key = query.value.trim().toLowerCase();
  return key && props.searchable
    ? props.options.filter((item) => item.toLowerCase().includes(key))
    : props.options;
});
function search(event: Parameters<typeof inputText>[0]) {
  query.value = inputText(event);
}
function close() {
  if (open.value) touch();
  query.value = "";
  open.value = false;
}
watch(() => props.disabled, close);
const pane = useOverlay("select", () => open.value, close);
function choose(value: string) {
  if (!props.disabled) emit("update:modelValue", value);
  close();
}
</script>
