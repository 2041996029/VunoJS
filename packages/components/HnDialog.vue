<template>
  <view v-if="modelValue" class="hx-shade hx-modal" @click="dismiss">
    <view
      ref="pane"
      class="hx-pane hx-dialog-pane"
      :class="'hx-dialog-' + (size || 'md')"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      :aria-busy="busy ? 'true' : undefined"
      tabindex="-1"
      @click.stop
    >
      <view class="hx-dialog-head" :class="{ 'hx-dialog-head-close': showClose }">
        <text class="hx-heading">{{ title }}</text>
        <!-- 关闭按钮放在标题后，但固定 tabindex=-1：既有 overlay 用例约定顶层 Tab 顺序为
             「内容首个控件 → 取消 → 确认」且初始焦点为取消，多一个可 Tab 的按钮会打破该契约；
             键盘关闭统一走 Esc。它仍是真实 button，带可访问名称，locked/busy 时禁用。 -->
        <button
          v-if="showClose"
          class="hx-inline hx-dismiss hx-dialog-close"
          :aria-label="closeLabel || '关闭对话框'"
          :disabled="locked || busy"
          tabindex="-1"
          @click="finish('dismiss')"
        >
          <text class="hx-dismiss-stroke"></text><text class="hx-dismiss-stroke"></text>
        </button>
      </view>
      <view class="hx-message" :class="{ 'hx-custom-actions': customActions }"><slot /></view>
      <text v-if="shownError" class="hx-error hx-dialog-error" role="alert">{{ shownError }}</text>
      <view v-if="$slots && $slots.footer" class="hx-dialog-footer">
        <slot
          name="footer"
          :confirm="confirmAction"
          :cancel="cancelAction"
          :dismiss="dismissAction"
          :busy="busy"
          :disabled="effectiveConfirmDisabled"
          :locked="!!locked"
        />
      </view>
      <view v-else-if="!customActions" class="hx-actions">
        <button class="hx-btn hx-cancel" :disabled="locked || busy" @click="finish('cancel')">
          {{ pendingAction === "cancel" ? busyLabel || "处理中…" : cancelLabel || "取消" }}
        </button>
        <button
          class="hx-btn hx-primary hx-confirm"
          :disabled="effectiveConfirmDisabled"
          @click="finish('confirm')"
        >
          {{ confirmBusy ? busyLabel || "处理中…" : confirmLabel || "确认" }}
        </button>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { useModal } from "./overlay";

type CloseAction = "confirm" | "cancel" | "dismiss";
type DialogSize = "sm" | "md" | "lg" | "wide" | "fullscreen";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    title: string;
    confirmDisabled?: boolean;
    customActions?: boolean;
    locked?: boolean;
    /** 对话框尺寸：sm 320 / md 400（默认，保持旧宽度）/ lg 560 / wide 840 / fullscreen 占满视口。 */
    size?: DialogSize;
    /** 是否显示右上角关闭按钮，默认 true。关闭按钮不进入 Tab 顺序（见模板注释），键盘关闭走 Esc。 */
    showClose?: boolean;
    /** 点击遮罩是否关闭，默认 true。 */
    closeOnBackdrop?: boolean;
    /** 按 Esc 是否关闭，默认 true。 */
    closeOnEsc?: boolean;
    /**
     * 关闭前守卫：confirm（确认按钮）、cancel（取消按钮）、dismiss（Esc、遮罩、右上角关闭）
     * 都先经过它。返回 true 才继续旧的关闭 + emit；返回 false 或抛错则保持打开并显示错误。
     * 异步等待期间禁用全部按钮与 Esc/遮罩，并显示处理中文案。
     */
    beforeClose?: (action: CloseAction) => boolean | Promise<boolean>;
    /** 宿主控制的异步确认中状态：禁用重复提交、显示处理中，并在期间禁止关闭。 */
    confirming?: boolean;
    confirmLabel?: string;
    cancelLabel?: string;
    /** 处理中文案，默认「处理中…」。 */
    busyLabel?: string;
    /** 右上角关闭按钮的可访问名称，默认「关闭对话框」。 */
    closeLabel?: string;
    /** 宿主提供的错误提示（如外部 confirming 失败后回填），与内部 beforeClose 错误一并显示为 role=alert。 */
    error?: string;
  }>(),
  {
    size: "md",
    showClose: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
    confirming: false,
  },
);
const emit = defineEmits<{ "update:modelValue": [value: boolean]; confirm: []; cancel: [] }>();

const internalError = ref("");
const pendingAction = ref<CloseAction | null>(null);
const busy = computed(() => props.confirming || pendingAction.value !== null);
const confirmBusy = computed(() => props.confirming || pendingAction.value === "confirm");
const effectiveConfirmDisabled = computed(
  () => !!props.confirmDisabled || !!props.locked || busy.value,
);
const shownError = computed(() => internalError.value || props.error || "");

// 同一轮渲染内的同步确认只提交一次（旧行为：连点两次只触发一次 confirm）。
let running = false;
// 代次：外部关闭、重新进入或卸载都会递增；迟到的异步 beforeClose 结果直接作废。
let token = 0;
let disposed = false;

function errorText(cause: unknown, fallback: string) {
  const detail = cause instanceof Error ? cause.message : typeof cause === "string" ? cause : "";
  // 守卫抛出的错误是宿主文案，可直接显示；截断避免超长提示撑破弹窗。
  return (detail.trim() || fallback).slice(0, 200);
}

function commit(action: CloseAction) {
  emit("update:modelValue", false);
  if (action === "confirm") emit("confirm");
  else emit("cancel");
}

async function finish(action: CloseAction) {
  if (running || !props.modelValue || props.locked || busy.value) return;
  if (action === "confirm" && props.confirmDisabled) return;
  const guard = props.beforeClose;
  if (typeof guard !== "function") {
    // 旧用法：无守卫时立即自动关闭并 emit，不进入异步/处理中状态。
    running = true;
    const current = ++token;
    nextTick(() => {
      if (current === token) running = false;
    });
    internalError.value = "";
    commit(action);
    return;
  }
  running = true;
  const current = ++token;
  internalError.value = "";
  pendingAction.value = action;
  let allow = false;
  let failure: unknown;
  let threw = false;
  try {
    allow = (await guard(action)) === true;
  } catch (cause) {
    threw = true;
    failure = cause;
  }
  // 等待期间被外部关闭、重新打开或卸载：旧尝试不得再关闭或补发事件。
  if (current !== token || disposed) return;
  pendingAction.value = null;
  running = false;
  if (allow) {
    if (props.modelValue && !props.locked) commit(action);
    return;
  }
  internalError.value = threw
    ? errorText(failure, "操作失败，请重试")
    : errorText("", "操作未完成，请检查后重试");
}

function confirmAction() {
  return finish("confirm");
}
function cancelAction() {
  return finish("cancel");
}
function dismissAction() {
  return finish("dismiss");
}

const { pane, dismiss } = useModal(
  () => props.modelValue,
  () => finish("dismiss"),
  {
    // locked 或异步处理中都不允许 Esc/遮罩关闭；取消按钮由 finish 自身拦截。
    locked: () => !!props.locked || busy.value,
    closeOnEsc: () => props.closeOnEsc,
    closeOnBackdrop: () => props.closeOnBackdrop,
  },
);

watch(
  () => props.modelValue,
  (open) => {
    if (open) return;
    internalError.value = "";
    if (pendingAction.value !== null) {
      // 弹窗被宿主直接关闭：作废仍在等待的 beforeClose，重新打开后不沿用旧的忙碌状态。
      token++;
      pendingAction.value = null;
      running = false;
    }
  },
);
onBeforeUnmount(() => {
  disposed = true;
  token++;
});
</script>
