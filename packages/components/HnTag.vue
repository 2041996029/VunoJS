<template>
  <view class="hx-tag" :class="classes"
    ><text v-if="icon" class="hx-tag-icon" :style="iconStyle" aria-hidden="true"></text
    ><text v-if="dot" class="hx-tag-dot" aria-hidden="true"></text
    ><slot>{{ label }}</slot></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import { iconAliases, iconBodies, type IconName } from "./icons";
import { computed } from "vue";
type TagTone = "neutral" | "info" | "success" | "warning" | "danger" | "violet";
const props = defineProps<{
  label?: string;
  /** 旧版三态；与 tone 同时传入时以 tone 为准。 */
  kind?: "info" | "success" | "error";
  tone?: TagTone;
  /** 圆点只作辅助，状态语义仍由 label / 插槽文字表达。 */
  dot?: boolean;
  size?: "sm" | "md";
  icon?: IconName;
}>();
// kind 兼容映射：error → danger，success / info 同名；未传 kind/tone 时用中性的 neutral。
const resolvedTone = computed<TagTone>(() => {
  if (props.tone) return props.tone;
  if (props.kind === "success") return "success";
  if (props.kind === "error") return "danger";
  if (props.kind === "info") return "info";
  return "neutral";
});
const classes = computed(() => {
  const list = ["hx-tag-" + resolvedTone.value];
  // 保留旧语义类：.hx-tag-success 仍命中成功态；危险态同时保留 .hx-tag-error。
  if (resolvedTone.value === "success") list.push("hx-tag-success");
  if (resolvedTone.value === "danger") list.push("hx-tag-error");
  if (props.size === "sm") list.push("hx-tag-sm");
  return list;
});
const iconStyle = computed(() => {
  const name = props.icon;
  if (!name) return undefined;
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
});
</script>
