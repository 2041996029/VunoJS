<template>
  <view :id="id" class="hx-tabs" :class="{ 'hx-tabs-leaf': variant === 'leaf' }"
    ><view class="hx-segments" role="tablist" :aria-label="label || undefined"
      ><view v-for="x in items" :key="x.key" class="hx-space"
        ><button
          role="tab"
          class="hx-btn hx-tab-btn"
          :id="id + '-tab-' + x.key"
          :aria-controls="id + '-panel-' + x.key"
          :aria-selected="modelValue === x.key"
          :aria-label="x.ariaLabel || undefined"
          :tabindex="x.key === focusKey ? 0 : -1"
          :disabled="x.disabled"
          :class="{ 'hx-primary': modelValue === x.key }"
          @keydown="key($event, x.key)"
          @click="pick(x.key, x.disabled)"
        >
          <slot name="label" :item="x" :active="modelValue === x.key"
            ><HnIcon v-if="x.icon" class="hx-tab-icon" :name="x.icon" :size="16" /><text
              class="hx-tab-text"
              >{{ x.label }}</text
            ><text v-if="badgeText(x)" class="hx-tab-badge">{{ badgeText(x) }}</text></slot
          ><view
            v-if="variant === 'leaf' && modelValue === x.key"
            class="hx-leaf-flip"
            aria-hidden="true"
        /></button></view
      ></view
    ><!-- 关闭按钮不能位于 role=tablist 内（ARIA 只允许 tab 子角色），故放在标签条之后；
         Delete 键与 close 事件保持原语义。 -->
    <view v-if="closableItems.length" class="hx-tab-closers"
      ><button
        v-for="x in closableItems"
        :key="x.key"
        class="hx-inline hx-tab-close"
        :aria-label="'关闭' + x.label"
        @click="emit('close', x.key)"
      >
        关闭
      </button></view
    ><view v-for="x in items" :key="x.key"
      ><view
        role="tabpanel"
        class="hx-tab-content"
        v-if="x.key === modelValue || (keep && visited.includes(x.key))"
        v-show="x.key === modelValue"
        :id="id + '-panel-' + x.key"
        :aria-labelledby="id + '-tab-' + x.key"
        ><slot :item="x">{{ x.label }}</slot></view
      ></view
    >
  </view>
</template>
<script setup lang="ts">
// 标签页（VUNO-20）：items 保留 key/label（必需），新增 badge/count/icon/disabled/ariaLabel；
// 静态具名 label 插槽只作用于标签按钮（{ item, active }），默认插槽仍是面板内容（{ item }）。
// 计数/徽标渲染为可见文本（aria 名称由按钮内容给出）；键盘保留方向键/Home/End/Delete，
// 方向键跳过 disabled 项；keep、visited、closable 与 variant="leaf" 行为不变。
// 根节点 .hx-tabs 仅补充布局约束，.hx-segments 负责 390 横向滚动。
import "./brand-console";
import HnIcon from "./HnIcon.vue";
import type { IconName } from "./icons";
import { computed, ref, watch } from "vue";
import { arrows } from "./nav";
interface TabItem {
  key: string;
  label: string;
  badge?: string | number;
  count?: number;
  icon?: IconName;
  disabled?: boolean;
  closable?: boolean;
  ariaLabel?: string;
}
const props = defineProps<{
  modelValue: string;
  items: TabItem[];
  keep?: boolean;
  id: string;
  variant?: "leaf";
  label?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [key: string]; close: [key: string] }>();
const visited = ref<string[]>([]);
const enabledItems = computed(() => props.items.filter((x) => !x.disabled));
const closableItems = computed(() => props.items.filter((x) => x.closable));
const activeIndex = computed(() => props.items.findIndex((x) => x.key === props.modelValue));
// modelValue 无匹配项或指向禁用项时，保留一个可 Tab 进入的标签（首个可用项）；不自动改值，受控语义不变。
const focusKey = computed(() => {
  const active = activeIndex.value >= 0 ? props.items[activeIndex.value] : undefined;
  if (active && !active.disabled) return active.key;
  return enabledItems.value[0]?.key;
});
watch(
  () => props.modelValue,
  (k) => {
    if (!visited.value.includes(k)) visited.value.push(k);
  },
  { immediate: true },
);
// count 优先按有限非负计数展示（含 0），否则展示 badge 文本；两者都必须产生可读文本，不只靠颜色。
function badgeText(x: TabItem) {
  if (typeof x.count === "number" && Number.isFinite(x.count) && x.count >= 0)
    return String(Math.trunc(x.count));
  if (x.badge != null && x.badge !== "") return String(x.badge);
  return "";
}
function pick(k: string, disabled?: boolean) {
  if (disabled) return;
  emit("update:modelValue", k);
}
function key(e: KeyboardEvent, k: string) {
  // 只在本 tablist 的可用标签间移动：禁用项不参与 roving tabindex 与方向键。
  const index = arrows(e, "[role=tab]:not([disabled])");
  if (index != null) {
    const next = enabledItems.value[index];
    if (next && next.key !== props.modelValue) emit("update:modelValue", next.key);
  }
  if (e.key === "Delete" && props.items.some((x) => x.key === k && x.closable && !x.disabled))
    emit("close", k);
}
</script>
