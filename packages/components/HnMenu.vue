<template>
  <view
    role="navigation"
    :aria-label="label || '菜单'"
    :class="horizontal ? 'hx-segments' : 'hx-field'"
    @keydown="arrows"
    ><view v-for="section in sections" :key="section.key"
      ><button
        v-if="section.key"
        class="hx-inline"
        :aria-expanded="!closed.includes(section.key)"
        @click="toggle(section.key)"
      >
        {{ section.key }}</button
      ><view v-if="!closed.includes(section.key)" :class="horizontal ? 'hx-space' : 'hx-field'"
        ><button
          v-for="item in section.items"
          :key="item.key"
          class="hx-btn hx-menu-item"
          :class="{ 'hx-primary': modelValue === item.key }"
          :disabled="item.disabled"
          :aria-current="modelValue === item.key"
          :aria-label="item.label"
          @click="emit('update:modelValue', item.key)"
        >
          <HnIcon v-if="item.icon && !collapsed" :name="item.icon" :size="16" />{{
            collapsed ? item.label.slice(0, 1) : item.label
          }}
        </button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import HnIcon from "./HnIcon.vue";
import type { IconName } from "./icons";
const props = defineProps<{
  modelValue: string;
  items: { key: string; label: string; group?: string; disabled?: boolean; icon?: IconName }[];
  horizontal?: boolean;
  collapsed?: boolean;
  // navigation 地标名称；同一页多个 HnMenu 时由调用方给出互不相同的文案。
  label?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [key: string] }>();
import { computed, ref } from "vue";
import { arrows } from "./nav";
const closed = ref<string[]>([]);
const sections = computed(() =>
  Array.from(new Set(props.items.map((x) => x.group || "")), (key) => ({
    key,
    items: props.items.filter((x) => (x.group || "") === key),
  })),
);
function toggle(k: string) {
  closed.value = closed.value.includes(k)
    ? closed.value.filter((x) => x !== k)
    : [...closed.value, k];
}
</script>
