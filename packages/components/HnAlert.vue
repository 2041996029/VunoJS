<template>
  <view v-if="!hidden" class="hx-alert" :class="classes" :role="role">
    <view class="hx-alert-main">
      <view v-if="title || ($slots && $slots.title)" class="hx-heading hx-alert-title"
        ><text v-if="!hidePrefix" class="hx-alert-prefix">{{ prefixText }} · </text
        ><slot name="title">{{ title }}</slot></view
      >
      <view v-if="message" class="hx-alert-message">{{ message }}</view>
      <view v-if="$slots && $slots.default" class="hx-alert-content"><slot /></view>
      <view v-if="$slots && $slots.actions" class="hx-alert-actions"><slot name="actions" /></view>
    </view>
    <button v-if="closable" class="hx-inline hx-alert-close" @click="close">关闭</button>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, ref, watch } from "vue";
type AlertTone = "neutral" | "info" | "success" | "warning" | "danger";
const props = defineProps<{
  title?: string;
  message?: string;
  /** 旧版三态；与 tone 同时传入时以 tone 为准。 */
  kind?: "error" | "success" | "info" | "warning" | "neutral";
  tone?: AlertTone;
  /** 省略「错误 · / 提示 ·」前缀；自定义标题插槽时仍保留前缀，除非同时设置 hidePrefix。 */
  hidePrefix?: boolean;
  /** 自定义前缀文案，默认按 tone / kind 取「提示 / 成功 / 注意 / 错误」。 */
  prefix?: string;
  closable?: boolean;
  compact?: boolean;
}>();
const emit = defineEmits<{ close: [] }>();
const hidden = ref(false);
const resolvedTone = computed<AlertTone>(() => {
  if (props.tone) return props.tone;
  if (props.kind === "error") return "danger";
  if (props.kind === "success") return "success";
  if (props.kind === "warning") return "warning";
  if (props.kind === "neutral") return "neutral";
  // 未传 tone/kind 保持旧版默认信息样式。
  return "info";
});
const prefixText = computed(() => {
  if (props.prefix) return props.prefix;
  const map: Record<AlertTone, string> = {
    neutral: "提示",
    info: "提示",
    success: "成功",
    warning: "注意",
    danger: "错误",
  };
  return map[resolvedTone.value];
});
// 危险级别使用 alert（打断式播报），其余使用 status（礼貌播报）；与旧版 error → alert 保持一致。
const role = computed(() => (resolvedTone.value === "danger" ? "alert" : "status"));
const classes = computed(() => {
  const list = ["hx-alert-" + resolvedTone.value];
  if (props.kind === "error" || resolvedTone.value === "danger") list.push("hx-alert-error");
  if (props.compact) list.push("hx-alert-compact");
  return list;
});
function close() {
  hidden.value = true;
  emit("close");
}
// 关闭只隐藏当前这条提示；父级换成新文案/语义后重新显示，不必用 key 重建实例。
watch(
  [() => props.title, () => props.message, () => props.tone, () => props.kind],
  () => {
    hidden.value = false;
  },
);
</script>
