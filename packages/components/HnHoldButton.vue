<template>
  <view class="hx-hold-wrap" :class="{ 'hx-hold-wrap-disabled': disabled }">
    <button
      ref="btnRef"
      type="button"
      role="button"
      class="hx-hold"
      :class="{
        'hx-hold-danger': danger,
        'hx-hold-active': phase === 'holding',
        'hx-hold-done': phase === 'done',
        'hx-hold-off': disabled,
      }"
      :disabled="disabled"
      :tabindex="disabled ? -1 : 0"
      :aria-disabled="disabled ? 'true' : undefined"
      :aria-label="label"
      :aria-describedby="hintId"
      :data-state="phase"
      @keydown="onKeydownFallback"
      @keyup="onKeyupFallback"
      @click="onClickFallback"
      @touchstart="onTouchStartFallback"
      @touchend="onTouchEndFallback"
      @touchcancel="onTouchCancelFallback"
      @contextmenu="onContextMenuFallback"
    >
      <view
        class="hx-hold-fill"
        aria-hidden="true"
        :style="{ transform: 'scaleX(' + progress + ')' }"
      />
      <view class="hx-hold-content">
        <view class="hx-hold-mark" aria-hidden="true">
          <view class="hx-hold-mark-dot" />
          <view class="hx-hold-check" />
        </view>
        <text class="hx-hold-text">{{ displayLabel }}</text>
      </view>
      <view class="hx-hold-rail" aria-hidden="true">
        <view
          class="hx-hold-rail-fill"
          :style="{ width: Math.round(progress * 100) + '%' }"
        />
      </view>
    </button>
    <text
      :id="hintId"
      class="hx-hold-hint"
      :class="{
        'hx-hold-hint-warn': hintTone === 'warn',
        'hx-hold-hint-done': hintTone === 'done',
      }"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      >{{ hintText }}</text
    >
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, getCurrentInstance, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    holdLabel?: string;
    holdMs?: number;
    disabled?: boolean;
    danger?: boolean;
  }>(),
  { holdMs: 900 },
);
const emit = defineEmits<{ confirm: [] }>();

// 完成态保留一小段时间再复位；状态文本用实例 uid 生成唯一 id，供 aria-describedby 关联。
const DONE_MS = 1400;
const TAP_HINT_MS = 1500;
const hintId =
  "hx-hold-hint-" + (getCurrentInstance()?.uid ?? Math.random().toString(36).slice(2, 8));

// uni H5 会把 button 上的模板事件包装成普通对象（没有指针坐标、repeat 等原生字段）；
// 因此 H5 的按住/键盘/取消改走 onMounted 里绑定的原生监听，模板事件只留给非 H5 降级。
function asElement(value: unknown): HTMLElement | null {
  let node: unknown = value;
  for (let depth = 0; depth < 3 && node; depth++) {
    if (Array.isArray(node)) {
      node = node[0];
      continue;
    }
    if (typeof HTMLElement !== "undefined" && node instanceof HTMLElement) return node;
    if (typeof node === "object" && node !== null) {
      const record = node as { nodeType?: unknown; $el?: unknown };
      if (record.nodeType === 1) return node as HTMLElement;
      if ("$el" in record) {
        node = record.$el;
        continue;
      }
    }
    break;
  }
  return null;
}

type Phase = "idle" | "holding" | "done";
const phase = ref<Phase>("idle");
const progress = ref(0);
const note = ref<"" | "tap" | "cancel">("");

const btnRef = ref<unknown>(null);
let nativeBound = false;
let boundEl: HTMLElement | null = null;

let source: "pointer" | "key" | null = null;
let startedAt = 0;
let ticker: ReturnType<typeof setInterval> | undefined;
let hintTimer: ReturnType<typeof setTimeout> | undefined;
let doneTimer: ReturnType<typeof setTimeout> | undefined;
let bounds: { left: number; top: number; right: number; bottom: number } | null = null;
let captureEl: HTMLElement | null = null;
let captureId: number | null = null;
let lastPointerAt = 0;
let lastKeyAt = 0;

const duration = computed(() => {
  const raw = Number(props.holdMs);
  const value = Number.isFinite(raw) && raw > 0 ? raw : 900;
  return Math.max(150, Math.min(60000, Math.round(value)));
});
const secondsText = computed(() => Number((duration.value / 1000).toFixed(1)));
const displayLabel = computed(() => {
  if (phase.value === "done") return "已确认";
  if (phase.value === "holding") return props.holdLabel || props.label;
  return props.label;
});
const hintText = computed(() => {
  if (props.disabled) return "当前不可用";
  if (phase.value === "holding") return "正在确认，请继续按住";
  if (phase.value === "done") return "已确认";
  if (note.value === "tap") return "请长按确认";
  if (note.value === "cancel") return "已取消，进度已复位";
  return "按住约 " + secondsText.value + " 秒确认";
});
const hintTone = computed(() => {
  if (phase.value === "done") return "done";
  if (note.value === "tap" && !props.disabled && phase.value === "idle") return "warn";
  return "";
});

function clearTicker() {
  if (ticker !== undefined) {
    clearInterval(ticker);
    ticker = undefined;
  }
}
function clearHintTimer() {
  if (hintTimer !== undefined) {
    clearTimeout(hintTimer);
    hintTimer = undefined;
  }
}
function clearDoneTimer() {
  if (doneTimer !== undefined) {
    clearTimeout(doneTimer);
    doneTimer = undefined;
  }
}
function dropCapture() {
  // #ifdef H5
  if (captureEl && captureId !== null) {
    try {
      if (
        typeof captureEl.hasPointerCapture !== "function" ||
        captureEl.hasPointerCapture(captureId)
      ) {
        captureEl.releasePointerCapture(captureId);
      }
    } catch {
      /* 指针或节点可能已释放 */
    }
  }
  // #endif
  captureEl = null;
  captureId = null;
}
function showNote(next: "tap" | "cancel") {
  note.value = next;
  clearHintTimer();
  hintTimer = setTimeout(() => {
    hintTimer = undefined;
    note.value = "";
  }, TAP_HINT_MS);
}

function startHold() {
  if (props.disabled || phase.value !== "idle") return false;
  clearHintTimer();
  note.value = "";
  clearDoneTimer();
  clearTicker();
  startedAt = Date.now();
  progress.value = 0;
  phase.value = "holding";
  ticker = setInterval(tick, 28);
  return true;
}
function tick() {
  if (phase.value !== "holding") {
    clearTicker();
    return;
  }
  const elapsed = Date.now() - startedAt;
  const next = Math.min(1, elapsed / duration.value);
  progress.value = next;
  if (next >= 1) finish();
}
function finish() {
  if (phase.value !== "holding") return;
  clearTicker();
  progress.value = 1;
  phase.value = "done";
  source = null;
  bounds = null;
  dropCapture();
  emit("confirm");
  clearDoneTimer();
  doneTimer = setTimeout(() => {
    doneTimer = undefined;
    if (phase.value === "done") {
      phase.value = "idle";
      progress.value = 0;
    }
  }, DONE_MS);
}
function releaseHold() {
  if (phase.value !== "holding") {
    dropCapture();
    if (source === "pointer") source = null;
    return;
  }
  clearTicker();
  const elapsed = Date.now() - startedAt;
  const tapLimit = Math.min(260, duration.value * 0.35);
  phase.value = "idle";
  progress.value = 0;
  source = null;
  bounds = null;
  dropCapture();
  showNote(elapsed < tapLimit ? "tap" : "cancel");
}
function cancelHold() {
  if (phase.value !== "holding") {
    if (source === "pointer") source = null;
    dropCapture();
    return;
  }
  clearTicker();
  phase.value = "idle";
  progress.value = 0;
  source = null;
  bounds = null;
  dropCapture();
  showNote("cancel");
}

// ---- 原生 H5 指针 / 键盘（真实 DOM 监听） ----
function onPointerDown(e: PointerEvent) {
  if (props.disabled || phase.value !== "idle") return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (e.isPrimary === false) return;
  lastPointerAt = Date.now();
  const el = boundEl;
  if (!startHold()) return;
  source = "pointer";
  bounds = null;
  if (el && typeof el.getBoundingClientRect === "function") {
    const rect = el.getBoundingClientRect();
    bounds = { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
    if (typeof el.setPointerCapture === "function") {
      try {
        el.setPointerCapture(e.pointerId);
        captureEl = el;
        captureId = e.pointerId;
      } catch {
        captureEl = null;
        captureId = null;
      }
    }
  }
}
function onPointerMove(e: PointerEvent) {
  if (phase.value !== "holding" || source !== "pointer" || !bounds) return;
  const x = Number(e.clientX);
  const y = Number(e.clientY);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) cancelHold();
}
function onPointerUp() {
  lastPointerAt = Date.now();
  if (source === "pointer") releaseHold();
  else dropCapture();
}
function onPointerCancel() {
  lastPointerAt = Date.now();
  if (source === "pointer") cancelHold();
  else dropCapture();
}
function onPointerLeave() {
  if (source === "pointer" && phase.value === "holding") cancelHold();
}
function isHoldKey(e: KeyboardEvent) {
  return e.key === "Enter" || e.key === " " || e.key === "Spacebar" || e.key === "Space";
}
function handleKeydown(e: KeyboardEvent) {
  if (!isHoldKey(e)) return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  lastKeyAt = Date.now();
  if (props.disabled || e.repeat) return;
  if (phase.value !== "idle") return;
  if (startHold()) {
    source = "key";
    bounds = null;
  }
}
function handleKeyup(e: KeyboardEvent) {
  if (!isHoldKey(e)) return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  lastKeyAt = Date.now();
  if (source === "key") releaseHold();
}
function onBlur() {
  if (phase.value === "holding") cancelHold();
}
// 指针/键盘已走过的点击不再重复提示；读屏或脚本触发的 click（无近期指针/按键）给出轻点提示。
function onClick() {
  if (props.disabled || phase.value !== "idle") return;
  if (Date.now() - lastPointerAt < 600 || Date.now() - lastKeyAt < 300) return;
  showNote("tap");
}
function onContextMenu(e: Event) {
  e.preventDefault();
}
function onWindowBlur() {
  if (phase.value === "holding") cancelHold();
}
function onVisibility() {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") onWindowBlur();
}

// ---- 模板降级：仅当原生监听未绑定（微信小程序等非 H5 环境）时生效 ----
function onKeydownFallback(e: KeyboardEvent) {
  if (nativeBound) return;
  handleKeydown(e);
}
function onKeyupFallback(e: KeyboardEvent) {
  if (nativeBound) return;
  handleKeyup(e);
}
function onClickFallback() {
  if (nativeBound) return;
  onClick();
}
function onContextMenuFallback(e: Event) {
  if (nativeBound) return;
  onContextMenu(e);
}
function onTouchStartFallback() {
  if (nativeBound || props.disabled || phase.value !== "idle") return;
  lastPointerAt = Date.now();
  if (!startHold()) return;
  source = "pointer";
  bounds = null;
}
function onTouchEndFallback() {
  if (nativeBound) return;
  lastPointerAt = Date.now();
  if (source === "pointer") releaseHold();
}
function onTouchCancelFallback() {
  if (nativeBound) return;
  lastPointerAt = Date.now();
  if (source === "pointer") cancelHold();
}

watch(
  () => props.disabled,
  (value) => {
    // #ifdef H5
    if (boundEl) boundEl.setAttribute("tabindex", value ? "-1" : "0");
    // #endif
    if (!value) return;
    clearTicker();
    clearDoneTimer();
    clearHintTimer();
    note.value = "";
    if (phase.value !== "idle") {
      phase.value = "idle";
      progress.value = 0;
    }
    source = null;
    bounds = null;
    dropCapture();
  },
);
onMounted(() => {
  // #ifdef H5
  const el = asElement(btnRef.value);
  if (el) {
    boundEl = el;
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerCancel);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("keydown", handleKeydown);
    el.addEventListener("keyup", handleKeyup);
    el.addEventListener("blur", onBlur);
    el.addEventListener("click", onClick);
    el.addEventListener("contextmenu", onContextMenu);
    // tabindex 通常已由模板写入；这里为 uni 自定义元素兜底，保证可 Tab 聚焦。
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", props.disabled ? "-1" : "0");
    nativeBound = true;
  }
  window.addEventListener("blur", onWindowBlur);
  document.addEventListener("visibilitychange", onVisibility);
  // #endif
});
onBeforeUnmount(() => {
  // #ifdef H5
  const el = boundEl;
  if (el) {
    el.removeEventListener("pointerdown", onPointerDown);
    el.removeEventListener("pointermove", onPointerMove);
    el.removeEventListener("pointerup", onPointerUp);
    el.removeEventListener("pointercancel", onPointerCancel);
    el.removeEventListener("pointerleave", onPointerLeave);
    el.removeEventListener("keydown", handleKeydown);
    el.removeEventListener("keyup", handleKeyup);
    el.removeEventListener("blur", onBlur);
    el.removeEventListener("click", onClick);
    el.removeEventListener("contextmenu", onContextMenu);
  }
  window.removeEventListener("blur", onWindowBlur);
  document.removeEventListener("visibilitychange", onVisibility);
  // #endif
  clearTicker();
  clearHintTimer();
  clearDoneTimer();
  dropCapture();
  source = null;
  bounds = null;
  boundEl = null;
  nativeBound = false;
});
</script>
