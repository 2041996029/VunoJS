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
          :aria-current="modelValue === item.key ? 'page' : undefined"
          :aria-label="collapsed ? menuLabel(item) : undefined"
          @click="choose(item)"
        >
          <HnIcon v-if="item.icon && !collapsed" :name="item.icon" :size="16" /><text
            v-if="collapsed"
            class="hx-menu-short"
            >{{ item.label.slice(0, 1) }}</text
          ><slot v-else name="label" :item="item">{{ item.label }}</slot
          ><text v-if="!collapsed && badgeText(item)" class="hx-menu-badge">{{
            badgeText(item)
          }}</text>
        </button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import HnIcon from "./HnIcon.vue";
import type { IconName } from "./icons";
type MenuItem = {
  key: string;
  label: string;
  group?: string;
  disabled?: boolean;
  icon?: IconName;
  /** 任意短文本徽标（如「新」「3」）；优先于 count。 */
  badge?: string | number;
  /** 数值计数；0 不显示，超过 99 显示 99+。 */
  count?: number;
  /** 路由/链接目标：只随 navigate 事件交给宿主，组件不做任何跳转。 */
  href?: string;
  to?: string;
};
const props = defineProps<{
  modelValue: string;
  items: MenuItem[];
  horizontal?: boolean;
  collapsed?: boolean;
  // navigation 地标名称；同一页多个 HnMenu 时由调用方给出互不相同的文案。
  label?: string;
}>();
const emit = defineEmits<{
  "update:modelValue": [key: string];
  navigate: [item: MenuItem];
}>();
import { computed, ref } from "vue";
import { arrows } from "./nav";
const closed = ref<string[]>([]);
const sections = computed(() =>
  Array.from(new Set(props.items.map((x) => x.group || "")), (key) => ({
    key,
    items: props.items.filter((x) => (x.group || "") === key),
  })),
);
function badgeText(item: MenuItem) {
  if (item.badge !== undefined && item.badge !== null && item.badge !== "")
    return String(item.badge);
  if (typeof item.count === "number" && Number.isFinite(item.count) && item.count > 0)
    return item.count > 99 ? "99+" : String(item.count);
  return "";
}
// 折叠态只显示首字，可访问名补全为完整 label + 徽标/计数；展开态由按钮可见内容提供名称。
function menuLabel(item: MenuItem) {
  return [item.label, badgeText(item)].filter(Boolean).join("，");
}
function choose(item: MenuItem) {
  if (item.disabled) return;
  emit("update:modelValue", item.key);
  const target = item.href || item.to;
  // 不执行 window / location 跳转：由宿主在 navigate 中按自己的路由与安全策略处理。
  if (target) emit("navigate", item);
}
function toggle(k: string) {
  closed.value = closed.value.includes(k)
    ? closed.value.filter((x) => x !== k)
    : [...closed.value, k];
}
</script>
