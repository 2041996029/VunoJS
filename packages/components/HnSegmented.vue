<template>
  <view
    ref="root"
    class="hx-segments"
    :class="{ 'hx-segments-sm': size === 'sm' }"
    role="group"
    :aria-label="label"
    ><button
      v-for="item in list"
      :key="item.key"
      class="hx-btn hx-seg"
      :class="{ 'hx-primary': active(item), 'hx-seg-sm': size === 'sm' }"
      :disabled="blocked(item)"
      :aria-pressed="active(item)"
      :aria-label="ariaName(item) || undefined"
      :title="item.description || undefined"
      @click="choose(item)"
      @keydown="key($event, item)"
    >
      <text
        v-if="item.icon"
        class="hx-seg-icon"
        :style="iconStyle(item.icon)"
        aria-hidden="true"
      ></text
      ><text class="hx-seg-label">{{ item.label }}</text
      ><text v-if="badgeOf(item)" class="hx-seg-badge">{{ badgeOf(item) }}</text>
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import { iconAliases, iconBodies, type IconName } from "./icons";
import { computed, ref } from "vue";
type SegValue = string | number | boolean;
type SegOption = {
  value: SegValue;
  label: string;
  badge?: string | number;
  icon?: IconName;
  disabled?: boolean;
  description?: string;
};
type NormalizedOption = {
  key: string;
  value: SegValue;
  label: string;
  badge: string;
  icon?: IconName;
  disabled: boolean;
  description: string;
};
const props = defineProps<{
  modelValue: string | number | boolean;
  options: (string | SegOption)[];
  disabled?: SegValue[];
  label: string;
  size?: "sm" | "md";
}>();
const emit = defineEmits<{ "update:modelValue": [item: string | number | boolean] }>();
const root = ref<unknown>(null);
// 值比较一律用 Object.is，避免 "1" / 1 / true 之间的隐式转换。
const same = (a: unknown, b: unknown) => Object.is(a, b);
const list = computed<NormalizedOption[]>(() =>
  props.options.map((item, index) => {
    if (typeof item === "string")
      return {
        key: "s" + index + ":" + item,
        value: item,
        label: item,
        badge: "",
        disabled: false,
        description: "",
      };
    return {
      key: typeof item.value + ":" + String(item.value),
      value: item.value,
      label: item.label,
      badge:
        item.badge === undefined || item.badge === null || item.badge === ""
          ? ""
          : String(item.badge),
      icon: item.icon,
      disabled: !!item.disabled,
      description: item.description || "",
    };
  }),
);
const active = (item: NormalizedOption) => same(props.modelValue, item.value);
const blocked = (item: NormalizedOption) =>
  !!item.disabled || !!props.disabled?.some((value) => same(value, item.value));
// badge 与 description 进入可访问名，保证计数不只靠视觉呈现。
const ariaName = (item: NormalizedOption) =>
  [item.label, item.badge, item.description].filter(Boolean).join("，");
const badgeOf = (item: NormalizedOption) => item.badge;
function iconStyle(name: IconName) {
  const body = iconBodies[iconAliases[name] || name];
  if (!body) return undefined;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const image = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return {
    backgroundColor: "currentColor",
    WebkitMaskImage: image,
    maskImage: image,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskSize: "contain",
    maskSize: "contain",
  };
}
function choose(item: NormalizedOption) {
  if (!blocked(item)) emit("update:modelValue", item.value);
}
function focusChoice(index: number) {
  // #ifdef H5
  const node = root.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (el instanceof HTMLElement) {
    const buttons = Array.from(el.querySelectorAll<HTMLElement>(".hx-seg")).filter(
      (button) => !button.hasAttribute("disabled"),
    );
    buttons[index]?.focus();
  }
  // #endif
}
function key(e: KeyboardEvent, item: NormalizedOption) {
  if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
  const options = list.value.filter((option) => !blocked(option));
  if (!options.length) return;
  const current = options.findIndex((option) => same(option.value, item.value));
  if (current < 0) return;
  e.preventDefault();
  const next =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? options.length - 1
        : (current + (e.key === "ArrowRight" ? 1 : -1) + options.length) % options.length;
  choose(options[next]);
  focusChoice(next);
}
</script>
