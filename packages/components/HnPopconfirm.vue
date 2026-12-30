<template>
  <view ref="root" class="hx-anchor"
    ><button
      class="hx-btn hx-popconfirm-trigger"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
      >{{ label }}</button
    ><view
      v-if="open"
      ref="panel"
      class="hx-float hx-popconfirm"
      :class="{ 'hx-popconfirm-danger': danger }"
      role="dialog"
      aria-modal="false"
      :aria-label="title || label"
    >
      <view v-if="title" class="hx-popconfirm-head">
        <text class="hx-popconfirm-indicator" aria-hidden="true">{{ danger ? "!" : "?" }}</text>
        <text class="hx-heading">{{ title }}</text>
      </view>
      <text v-if="message" class="hx-popconfirm-message">{{ message }}</text>
      <text v-if="description" class="hx-popconfirm-desc">{{ description }}</text>
      <view v-if="$slots && $slots.default" class="hx-popconfirm-content"><slot /></view>
      <view v-if="nodes && nodes.length" class="hx-popconfirm-nodes">
        <view v-for="(node, index) in nodes" :key="index" class="hx-popconfirm-node">
          <text class="hx-popconfirm-node-label">{{ node.label }}</text>
          <text v-if="node.detail" class="hx-popconfirm-node-detail">{{ node.detail }}</text>
        </view>
      </view>
      <view
        v-if="impact || danger"
        class="hx-popconfirm-impact"
        :class="{ 'hx-popconfirm-impact-danger': danger }"
        role="note"
      >
        <text class="hx-popconfirm-impact-title">{{ danger ? "影响说明" : "说明" }}</text>
        <text class="hx-popconfirm-impact-text">{{ impact || "请确认影响范围后再继续。" }}</text>
      </view>
      <text v-if="error" class="hx-error hx-popconfirm-error" role="alert">{{ error }}</text>
      <view class="hx-actions hx-popconfirm-actions">
        <button class="hx-btn hx-popconfirm-cancel" :disabled="busy" @click="close">
          {{ cancelLabel || "取消" }}
        </button>
        <button
          class="hx-btn hx-popconfirm-confirm"
          :class="danger ? 'hx-destructive' : 'hx-primary'"
          :disabled="busy || confirmDisabled"
          @click="accept"
        >
          {{ busy ? "处理中" : confirmLabel || "确认" }}
        </button>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { ref, watch } from "vue";
import { useFloat } from "./floating";
import { useTask } from "./task";
type PopconfirmNode = { label: string; detail?: string };
const props = defineProps<{
  label: string;
  /** 旧用法正文；富内容时可省略，改用 title/description/默认插槽/nodes/impact。 */
  message?: string;
  danger?: boolean;
  /** 确认动作（异步或同步）。抛错、超时都会保留面板并显示可读错误，不触发 confirmed。 */
  confirm?: () => Promise<void> | void;
  title?: string;
  description?: string;
  /** 影响对象列表：每项 label 必填，detail 为补充说明。 */
  nodes?: PopconfirmNode[];
  /** 明确影响说明；danger 且未传时给出通用提示，保证危险操作有可见的影响描述。 */
  impact?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmDisabled?: boolean;
  /**
   * 确认前守卫：返回 true 才调用 confirm；返回 false/抛错都保持打开并显示可读提示。
   * 异步等待期间与 confirm 共用忙碌态（禁用重复提交与关闭）。
   */
  beforeConfirm?: () => boolean | Promise<boolean>;
  /** 覆盖内部错误文案（如统一显示「操作失败，请重试」而不暴露服务端详情）。 */
  errorMessage?: string;
}>();
const emit = defineEmits<{ confirmed: [] }>();
const open = ref(false);
const busy = ref(false);
const error = ref("");
const task = useTask();
const { root, panel } = useFloat(open, close);

function toggle() {
  if (busy.value) return;
  open.value = !open.value;
}
function close() {
  if (busy.value) return;
  open.value = false;
}
watch(open, (visible) => {
  if (!visible) error.value = "";
});
function errorText(cause: unknown, fallback: string) {
  if (props.errorMessage) return props.errorMessage;
  const detail = cause instanceof Error ? cause.message : typeof cause === "string" ? cause : "";
  return (detail.trim() || fallback).slice(0, 200);
}
async function accept() {
  if (busy.value || props.confirmDisabled) return;
  busy.value = true;
  error.value = "";
  // useTask 统一处理异步、超时（10s）与卸载取消；非成功结果不触发 confirmed。
  const result = await task.run(async () => {
    if (props.beforeConfirm) {
      const allowed = await props.beforeConfirm();
      if (allowed !== true) return false;
    }
    await props.confirm?.();
    return true;
  });
  busy.value = false;
  if (result.status === "success" && result.value === true) {
    error.value = "";
    emit("confirmed");
    // 成功后关闭面板；useFloat 解除绑定并把焦点归还触发按钮。
    open.value = false;
    return;
  }
  if (result.status === "success") {
    error.value = props.errorMessage || "操作未完成，请检查后重试";
    return;
  }
  if (result.status === "failure") {
    error.value = errorText(result.error, "操作失败，请重试");
    return;
  }
  if (result.status === "timeout") {
    error.value = errorText("", "操作超时，请重试");
    return;
  }
  // cancelled：作用域销毁或任务被替换，忽略迟到结果，不补发 confirmed。
}
</script>
