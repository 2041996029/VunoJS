<template>
  <view class="hx-copy">
    <button
      class="hx-btn hx-copy-btn"
      :class="{ 'hx-copy-done': copied }"
      :disabled="disabled || busy"
      :aria-busy="busy ? 'true' : undefined"
      @click="press"
    >
      {{ shownLabel }}
    </button>
    <text class="hx-copy-live" role="status" aria-live="polite">{{ live }}</text>
    <text v-if="error" class="hx-error hx-copy-error" role="alert">{{ error }}</text>
    <view v-if="showManual" class="hx-copy-manual">
      <text class="hx-copy-manual-hint">{{ manualHint }}</text>
      <textarea
        ref="manualRef"
        class="hx-control hx-copy-area"
        :value="text"
        readonly
        aria-label="待手动复制的文本"
        @focus="selectManual"
        @click="selectManual"
      ></textarea>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";

// VUNO-18 · 剪贴板约定：
// - 只在用户点击后调用 navigator.clipboard.writeText(text)；resolve 后才显示 copiedLabel 并发出 copied。
// - 剪贴板 API 不存在或写入被拒绝时不伪造成功：显示可读错误并发出 failed("unsupported" | "denied")；
//   manualFallback 开启时展开一个只读受控文本框（H5 自动聚焦并全选），引导手动复制。
// - 微信/无剪贴板 API 环境只显示手动复制提示，不访问 document；不调用已废弃的 execCommand。
// - 内容不写入日志、不持久化、不拼进 URL/HTML；敏感文本仅在用户显式点击且开启降级时才展示。
// - 成功提示 2 秒后复位；计时器在卸载、文本变化与重复点击时清理，迟到的异步结果不会覆盖新状态。
type WriteOutcome = "copied" | "unsupported" | "denied";
type FailReason = "unsupported" | "denied";

const props = withDefaults(
  defineProps<{
    text: string;
    label?: string;
    copiedLabel?: string;
    disabled?: boolean;
    manualFallback?: boolean;
  }>(),
  { label: "复制", copiedLabel: "已复制", manualFallback: false },
);
const emit = defineEmits<{ copied: [text: string]; failed: [reason: FailReason] }>();

const copied = ref(false);
const busy = ref(false);
const error = ref("");
const live = ref("");
const showManual = ref(false);
const manualRef = ref<unknown>(null);
const manualHint = "自动复制不可用，请选中下方文本后手动复制（Ctrl/⌘ + C）。";
const shownLabel = computed(() => {
  if (copied.value) return props.copiedLabel || "已复制";
  return props.label || "复制";
});

let timer: ReturnType<typeof setTimeout> | undefined;
let attempt = 0;
let disposed = false;

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
}
function resetFeedback() {
  clearTimer();
  copied.value = false;
  error.value = "";
  live.value = "";
  showManual.value = false;
}

/** H5 选区：普通 Vue 的 ref 是原生 textarea；uni H5 下从组件宿主里找内部原生 textarea。 */
function manualElement(): HTMLTextAreaElement | null {
  // #ifdef H5
  if (typeof HTMLTextAreaElement === "undefined" || typeof Element === "undefined") return null;
  const raw: unknown = manualRef.value;
  const host = raw && typeof raw === "object" && "$el" in raw ? (raw as { $el?: unknown }).$el : raw;
  if (host instanceof HTMLTextAreaElement) return host;
  if (host instanceof Element) {
    const inner = host.querySelector("textarea");
    if (inner instanceof HTMLTextAreaElement) return inner;
  }
  // #endif
  return null;
}
function selectManual() {
  // #ifdef H5
  const el = manualElement();
  if (!el) return;
  try {
    // uni H5 的内置 textarea 不会把模板上的 readonly 透传到内部原生控件；这里在 H5 兜底锁定只读。
    el.readOnly = true;
    // 已在焦点内时不再重复 focus，避免 focus 事件递归触发本函数。
    if (document.activeElement !== el) el.focus({ preventScroll: true });
    el.select();
    el.setSelectionRange(0, el.value.length);
  } catch {
    /* 选区不可用时保留只读文本框，用户仍可手动选择 */
  }
  // #endif
}

async function writeClipboard(text: string): Promise<WriteOutcome> {
  // #ifdef H5
  const clip = typeof navigator !== "undefined" ? navigator.clipboard : undefined;
  if (!clip || typeof clip.writeText !== "function") return "unsupported";
  try {
    await clip.writeText(text);
    return "copied";
  } catch {
    return "denied";
  }
  // #endif
  // #ifdef MP-WEIXIN
  return "unsupported";
  // #endif
}

function fail(reason: FailReason) {
  copied.value = false;
  live.value = "";
  error.value =
    reason === "unsupported"
      ? "当前环境不支持自动复制，请手动复制"
      : "复制失败，请检查剪贴板权限或手动复制";
  showManual.value = props.manualFallback;
  emit("failed", reason);
  if (showManual.value) nextTick(() => selectManual());
}

async function press() {
  if (props.disabled || busy.value) return;
  const text = typeof props.text === "string" ? props.text : String(props.text ?? "");
  const mine = ++attempt;
  resetFeedback();
  busy.value = true;
  try {
    const outcome = await writeClipboard(text);
    if (disposed || mine !== attempt) return;
    if (outcome === "copied") {
      copied.value = true;
      error.value = "";
      showManual.value = false;
      live.value = props.copiedLabel || "已复制";
      emit("copied", text);
      timer = setTimeout(() => {
        timer = undefined;
        if (disposed || mine !== attempt) return;
        copied.value = false;
        live.value = "";
      }, 2000);
    } else {
      fail(outcome);
    }
  } finally {
    if (mine === attempt) busy.value = false;
  }
}

watch(
  () => props.text,
  () => {
    attempt++;
    busy.value = false;
    resetFeedback();
  },
);
onBeforeUnmount(() => {
  disposed = true;
  attempt++;
  clearTimer();
});
</script>
