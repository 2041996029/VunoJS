<template>
  <view
    class="hx-stroke"
    :class="{ 'hx-stroke-disabled': disabled }"
    role="group"
    :aria-label="label"
  >
    <view class="hx-stroke-head">
      <view class="hx-stroke-headline">
        <text class="hx-stroke-title">{{ label }}</text>
        <text class="hx-stroke-count" aria-hidden="true">{{ doneCount }} / {{ total }} 已完成</text>
      </view>
      <view class="hx-stroke-progress" aria-hidden="true">
        <view class="hx-stroke-progress-fill" :style="{ width: progress + '%' }" />
      </view>
    </view>
    <view v-if="rows.length" class="hx-stroke-list">
      <view
        v-for="item in rows"
        :key="item.key"
        class="hx-stroke-row"
        :class="{ 'hx-stroke-done': checked(item.key) }"
        role="checkbox"
        :aria-checked="checked(item.key)"
        :aria-label="label + '：' + item.label"
        :aria-disabled="disabled ? 'true' : undefined"
        :tabindex="disabled ? -1 : 0"
        @click="toggle(item.key)"
        @keydown="onKeydown($event, item.key)"
      >
        <view class="hx-stroke-box" aria-hidden="true">
          <view class="hx-stroke-tick" />
        </view>
        <view class="hx-stroke-body">
          <text class="hx-stroke-text">{{ item.label }}</text>
          <view class="hx-stroke-line" aria-hidden="true" />
        </view>
      </view>
    </view>
    <text v-else class="hx-stroke-empty">暂无可勾选事项</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";

const props = defineProps<{
  label: string;
  modelValue: string[];
  items: { key: string; label: string }[];
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();

const rows = computed(() => (Array.isArray(props.items) ? props.items : []));
const total = computed(() => rows.value.length);
const picked = computed(() => {
  const keys = Array.isArray(props.modelValue) ? props.modelValue : [];
  return new Set(keys.filter((key) => rows.value.some((item) => item.key === key)));
});
const doneCount = computed(() => rows.value.filter((item) => picked.value.has(item.key)).length);
const progress = computed(() =>
  total.value ? Math.round((doneCount.value / total.value) * 100) : 0,
);
function checked(key: string) {
  return picked.value.has(key);
}
function toggle(key: string) {
  if (props.disabled) return;
  const next = new Set(Array.isArray(props.modelValue) ? props.modelValue : []);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  // 始终回传新数组，宿主可直接替换 v-model，不共享可变引用。
  emit("update:modelValue", Array.from(next));
}
function onKeydown(e: KeyboardEvent, key: string) {
  if (props.disabled || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
  e.preventDefault();
  if (e.repeat) return;
  toggle(key);
}
</script>
