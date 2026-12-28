<script lang="ts">
// 同页可能存在多个命令面板，用递增编号避免 aria-controls / aria-activedescendant 引用冲突。
let paletteSeed = 0;
</script>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, ref, watch } from "vue";
import { useModal } from "./overlay";
import { inputText } from "./platform";

type PaletteItem = {
  key: string;
  label: string;
  group?: string;
  hint?: string;
  keywords?: string;
};

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    items: { key: string; label: string; group?: string; hint?: string; keywords?: string }[];
    placeholder?: string;
    emptyText?: string;
  }>(),
  { placeholder: "搜索命令", emptyText: "没有匹配的命令" },
);
const emit = defineEmits<{ "update:modelValue": [value: boolean]; select: [key: string] }>();

const query = ref("");
// 指向过滤后扁平列表的下标；↑↓ 在所有命中的命令之间循环。
const active = ref(0);
const seed = ++paletteSeed;
const listId = "hx-palette-list-" + seed;
// option 的 DOM id 必须随 key 稳定：uni H5 的 uni-button 在 id prop 变化时会调用页面实例，
// 过滤后下标变化会触发其空实例报错。只保留 [A-Za-z0-9-]，其余用 _<码点>_ 转义（含 _ 自身），
// 保证 HTML id / CSS 选择器安全且不同 key 不会撞号。
function optionId(key: string) {
  let encoded = "";
  for (const char of key) {
    encoded += /^[A-Za-z0-9-]$/.test(char)
      ? char
      : "_" + (char.codePointAt(0) as number).toString(16) + "_";
  }
  return "hx-palette-option-" + seed + "-" + encoded;
}

const visible = computed<PaletteItem[]>(() => {
  const word = query.value.trim().toLowerCase();
  if (!word) return props.items;
  return props.items.filter((item) =>
    [item.label, item.hint, item.keywords].some(
      (field) => !!field && field.toLowerCase().includes(word),
    ),
  );
});

// 分组按首次出现的顺序排列；没有 group 的命令归入无标题分组。
// 注意：分组后顺序会变（A、B、A → A 组两条、B 组一条），active / 键盘 / hover 必须使用
// 这里的展示顺序，而不是原始 items 中交错的索引。
const sections = computed(() => {
  const groups = new Map<string, PaletteItem[]>();
  for (const item of visible.value) {
    const name = item.group ?? "";
    const group = groups.get(name);
    if (group) group.push(item);
    else groups.set(name, [item]);
  }
  let index = 0;
  return [...groups.entries()].map(([name, items]) => ({
    name,
    entries: items.map((item) => ({ item, index: index++ })),
  }));
});
// 所有键盘移动、Enter 与 aria-activedescendant 共用的可见顺序。
const ordered = computed(() => sections.value.flatMap((section) => section.entries.map((entry) => entry.item)));

const activeOptionId = computed(() => {
  const item = ordered.value[active.value];
  return item ? optionId(item.key) : undefined;
});

const { pane, dismiss } = useModal(() => props.modelValue, close);

watch(
  () => props.modelValue,
  (open) => {
    query.value = "";
    active.value = 0;
    if (open) focusField();
  },
);

// 过滤或 items 变化后旧下标可能越界，收回最后一项。
watch(ordered, (list) => {
  if (active.value >= list.length) active.value = Math.max(0, list.length - 1);
});

// 键盘循环移动后让活动项保持可见，长列表不会把选中项滚出视口。
watch(active, revealActive);

function paneElement() {
  // #ifdef H5
  // uni H5 的 view 引用是组件实例，普通 Vue 返回元素本身。
  const host = pane.value as { $el?: unknown } | null | undefined;
  return (host && "$el" in host ? host.$el : host) as HTMLElement | null | undefined;
  // #endif
}

function focusField() {
  // #ifdef H5
  nextTick(() => {
    paneElement()?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  });
  // #endif
}

function revealActive() {
  // #ifdef H5
  nextTick(() => {
    const root = paneElement();
    const list = root?.querySelector<HTMLElement>(".hx-palette-list");
    if (!list) return;
    if (active.value === 0) list.scrollTop = 0;
    else list.querySelector<HTMLElement>(".hx-palette-active")?.scrollIntoView({ block: "nearest" });
  });
  // #endif
}

function search(event: Parameters<typeof inputText>[0]) {
  query.value = inputText(event);
  active.value = 0;
}

function move(step: number) {
  const total = ordered.value.length;
  if (!total) return;
  active.value = (active.value + step + total) % total;
}

function keydown(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229) return;
  // uni H5 的 input 事件有 100ms 节流；方向键 / Enter 到来时先对齐当前原生输入框的值，
  // 否则快速键入后会按旧查询的列表移动或选中。焦点在按钮上时没有输入框值，保持原状态。
  const nativeInput = paneElement()?.querySelector<HTMLInputElement>(".hx-palette-input input, input");
  const eventTarget = event.target as { value?: unknown } | null;
  const fieldValue =
    nativeInput?.value ??
    (eventTarget && typeof eventTarget.value === "string" ? eventTarget.value : undefined);
  if (typeof fieldValue === "string" && fieldValue !== query.value) {
    query.value = fieldValue;
    active.value = 0;
  }
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    move(event.key === "ArrowDown" ? 1 : -1);
    return;
  }
  if (event.key !== "Enter") return;
  // 焦点在按钮上时保留原生激活，避免同一次 Enter 触发两次选择。
  const target = event.target as Element | null;
  if (target && typeof target.closest === "function" && target.closest("button,uni-button")) return;
  event.preventDefault();
  const item = ordered.value[active.value];
  if (item) choose(item);
}

function choose(item: PaletteItem) {
  if (!props.modelValue) return;
  emit("select", item.key);
  close();
}

function close() {
  if (!props.modelValue) return;
  query.value = "";
  active.value = 0;
  emit("update:modelValue", false);
}
</script>
<template>
  <view v-if="modelValue" class="hx-shade hx-palette-shade" @click="dismiss">
    <view
      ref="pane"
      class="hx-palette"
      role="dialog"
      aria-modal="true"
      aria-label="命令面板"
      @click.stop
      @keydown="keydown"
    >
      <view class="hx-palette-search">
        <view class="hx-palette-field">
          <view class="hx-palette-glyph" aria-hidden="true"></view>
          <input
            class="hx-palette-input"
            type="text"
            role="combobox"
            aria-autocomplete="list"
            :aria-label="placeholder || '搜索命令'"
            :aria-expanded="modelValue"
            :aria-controls="listId"
            :aria-activedescendant="activeOptionId"
            :placeholder="placeholder || '搜索命令'"
            :value="query"
            @input="search"
          />
        </view>
        <button class="hx-inline hx-palette-close" @click="close">关闭</button>
      </view>
      <!-- 空结果时列表容器里只有 role="status" 的提示，没有 option；此时不能声明 listbox，
           否则 axe aria-required-children 报 critical。容器本身保留，用于布局与 aria-controls。 -->
      <view
        :id="listId"
        class="hx-palette-list"
        :role="visible.length ? 'listbox' : undefined"
        :aria-label="visible.length ? '命令列表' : undefined"
      >
        <view
          v-for="section in sections"
          :key="section.name"
          class="hx-palette-section"
          role="presentation"
        >
          <text v-if="section.name" class="hx-palette-group" role="presentation">{{ section.name }}</text>
          <button
            v-for="entry in section.entries"
            :id="optionId(entry.item.key)"
            :key="entry.item.key"
            class="hx-palette-option"
            :class="{ 'hx-palette-active': entry.index === active }"
            role="option"
            :aria-selected="entry.index === active"
            tabindex="-1"
            @click="choose(entry.item)"
            @mousemove="active = entry.index"
          >
            <text class="hx-palette-label">{{ entry.item.label }}</text>
            <text v-if="entry.item.hint" class="hx-palette-kbd">{{ entry.item.hint }}</text>
          </button>
        </view>
        <view v-if="!visible.length" class="hx-palette-empty" role="status">{{ emptyText || "没有匹配的命令" }}</view>
      </view>
      <view class="hx-palette-foot" aria-hidden="true">
        <text>↑↓ 移动</text>
        <text>Enter 选择</text>
        <text>Esc 关闭</text>
      </view>
    </view>
  </view>
</template>
