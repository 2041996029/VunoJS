<template>
  <view
    v-if="modelValue"
    class="hx-shade hx-drawer"
    :class="'hx-drawer-' + (side || 'right')"
    @click="dismiss"
    ><view
      ref="pane"
      class="hx-drawer-sheet"
      :class="[sizeClass, { 'hx-has-footer': $slots && $slots.footer }]"
      :style="sheetStyle"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      tabindex="-1"
      @click.stop
      ><view class="hx-line hx-drawer-head"
        ><text class="hx-heading">{{ title }}</text
        ><button class="hx-inline hx-dismiss" :aria-label="closeLabel || '关闭抽屉'" @click="dismiss">
          <text class="hx-dismiss-stroke"></text><text class="hx-dismiss-stroke"></text></button></view
      ><view class="hx-drawer-body"><slot /></view
      ><view v-if="$slots && $slots.footer" class="hx-drawer-footer"><slot name="footer" /></view></view
  ></view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
import { useModal } from "./overlay";
type DrawerSize = "sm" | "md" | "lg" | "full";
const props = defineProps<{
  modelValue: boolean;
  title: string;
  side?: "left" | "right" | "bottom";
  /** 宽度预设：sm 320 / md 420（默认，保持旧宽度）/ lg 560 / full 100vw；数字按 px 处理。 */
  size?: DrawerSize | number;
  /** 显式宽度覆盖（优先于 size）：数字按 px，字符串按 CSS 长度（如 "28rem"）。 */
  width?: number | string;
  /** 右上角关闭按钮的可访问名称，默认「关闭抽屉」。 */
  closeLabel?: string;
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean]; cancel: [] }>();
const effectiveWidth = computed(() => {
  const raw = props.width;
  if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return raw + "px";
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  if (typeof props.size === "number" && Number.isFinite(props.size) && props.size > 0)
    return props.size + "px";
  return "";
});
const sizeClass = computed(() => {
  if (effectiveWidth.value) return "";
  const value = props.size;
  return typeof value === "string" && ["sm", "md", "lg", "full"].includes(value)
    ? "hx-drawer-" + value
    : "";
});
// 尺寸经 CSS 自定义属性下发：预设类与显式宽度共用同一条规则，移动端再统一覆盖为全宽/全高。
const sheetStyle = computed(() =>
  effectiveWidth.value ? { "--hx-drawer-w": effectiveWidth.value } : undefined,
);
const { pane, dismiss } = useModal(
  () => props.modelValue,
  () => {
    emit("update:modelValue", false);
    emit("cancel");
  },
);
</script>
