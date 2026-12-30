<template>
  <view class="hx-space" role="navigation" :aria-label="label || '面包屑'"
    ><view v-for="entry in shown" :key="entry.index" class="hx-space"
      ><button
        v-if="entry.more"
        class="hx-inline"
        aria-expanded="false"
        @click="expanded = true"
      >
        更多层级</button
      ><text
        v-else-if="entry.index === currentIndex"
        class="hx-breadcrumb-current"
        aria-current="page"
        >{{ entry.label }}</text
      ><text
        v-else-if="entry.disabled"
        class="hx-breadcrumb-disabled"
        aria-disabled="true"
        >{{ entry.label }}</text
      ><button v-else class="hx-inline" @click="pick(entry.index)">{{ entry.label }}</button
      ><text
        v-if="entry.index < items.length - 1"
        class="hx-breadcrumb-sep"
        aria-hidden="true"
        >/</text
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
type CrumbObject = { label: string; href?: string; disabled?: boolean; current?: boolean };
type Crumb = string | CrumbObject;
type Entry = {
  index: number;
  raw: Crumb;
  label: string;
  href: string;
  disabled: boolean;
  current?: boolean;
  more: boolean;
};
const props = defineProps<{
  items: Crumb[];
  max?: number;
  /** navigation 地标名称；同一页多个面包屑时给出互不相同的文案（默认「面包屑」）。 */
  label?: string;
}>();
const emit = defineEmits<{
  select: [index: number, item: Crumb];
  /** href 项只发事件，不做 window / location 跳转；由宿主按自身路由与安全策略处理。 */
  navigate: [item: CrumbObject, index: number];
}>();
import { computed, ref, watch } from "vue";
const expanded = ref(false),
  limit = computed(() => Math.max(3, props.max || 5));
const list = computed<Entry[]>(() =>
  props.items.map((raw, index) => {
    if (typeof raw === "string")
      return { index, raw, label: raw, href: "", disabled: false, more: false };
    return {
      index,
      raw,
      label: raw.label || "",
      href: typeof raw.href === "string" ? raw.href : "",
      disabled: !!raw.disabled,
      current: raw.current === true ? true : raw.current === false ? false : undefined,
      more: false,
    };
  }),
);
const compact = computed(() => !expanded.value && props.items.length > limit.value);
// 当前项：显式 current: true 优先；否则末项默认当前（显式 current: false 可让末项保持可点击）。
const currentIndex = computed(() => {
  const marked = list.value.findIndex((entry) => entry.current === true);
  if (marked >= 0) return marked;
  const last = list.value[list.value.length - 1];
  if (!last || last.current === false) return -1;
  return last.index;
});
// 只渲染可见层级：折叠时不再保留隐藏层的空包装，避免 flex gap 被撑大。
const shown = computed<Entry[]>(() => {
  if (!compact.value) return list.value;
  const tail = props.items.length - limit.value + 2;
  return [
    list.value[0],
    { index: 1, raw: "", label: "", href: "", disabled: false, more: true },
    ...list.value.slice(tail),
  ];
});
// 路径内容或折叠上限变化时恢复折叠；仅引用变化（同内容）不打断用户已展开的状态。
const trail = computed(() =>
  props.items
    .map((item) =>
      typeof item === "string"
        ? "s:" + item
        : [
            "o:",
            item.label || "",
            item.href || "",
            item.disabled ? "1" : "0",
            item.current === undefined ? "" : item.current ? "c" : "n",
          ].join("\u0003"),
    )
    .join("\u0001"),
);
watch(
  () => trail.value + "\u0002" + props.items.length + "\u0002" + (props.max ?? ""),
  () => {
    expanded.value = false;
  },
);
function pick(index: number) {
  const entry = list.value[index];
  if (!entry || entry.disabled) return;
  emit("select", index, entry.raw);
  if (entry.href && typeof entry.raw !== "string") emit("navigate", entry.raw, index);
}
</script>
