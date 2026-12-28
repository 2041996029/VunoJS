<template>
  <view
    ref="root"
    class="hx-swipe-confirm"
    :class="{
      'hx-swipe-confirm-active': dragging,
      'hx-swipe-confirm-done': done,
      'hx-swipe-confirm-disabled': disabled,
    }"
  >
    <view class="hx-swipe-confirm-track" aria-hidden="true">
      <view class="hx-swipe-confirm-fill" :style="{ width: Math.round(progress * 100) + '%' }" />
      <text class="hx-swipe-confirm-text">{{ done ? confirmedLabel : label }}</text>
      <view v-if="!done" class="hx-swipe-confirm-chevrons">
        <view class="hx-swipe-confirm-chev hx-swipe-confirm-chev-a" />
        <view class="hx-swipe-confirm-chev hx-swipe-confirm-chev-b" />
        <view class="hx-swipe-confirm-chev hx-swipe-confirm-chev-c" />
      </view>
    </view>
    <view
      ref="handleRef"
      class="hx-swipe-confirm-handle"
      :class="{ 'hx-swipe-confirm-handle-dragging': dragging }"
      role="slider"
      :tabindex="disabled ? -1 : 0"
      :aria-label="label"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="Math.round(progress * 100)"
      :aria-valuetext="valueText"
      :aria-disabled="disabled"
      :style="handleStyle"
      @pointerdown="templatePointerDown"
      @touchstart="touchStart"
      @touchmove="touchMove"
      @touchend="touchEnd"
      @touchcancel="touchCancel"
      @keydown="templateKeydown"
    >
      <view v-if="done" class="hx-swipe-confirm-check" aria-hidden="true" />
      <view v-else class="hx-swipe-confirm-arrow" aria-hidden="true">
        <view class="hx-swipe-confirm-arrow-line" />
        <view class="hx-swipe-confirm-arrow-tip" />
      </view>
    </view>
    <text class="hx-swipe-confirm-hint">{{ hintText }}</text>
    <text class="hx-swipe-confirm-live" role="status" aria-live="polite">{{ announcement }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    confirmedLabel?: string;
    hint?: string;
    resetDelay?: number;
    disabled?: boolean;
  }>(),
  {
    label: "滑动确认",
    confirmedLabel: "已确认",
    hint: "按住滑块拖到最右端，或按 End / Enter 确认",
    resetDelay: 1500,
    disabled: false,
  },
);
const emit = defineEmits<{ confirm: [] }>();

const root = ref<unknown>(null);
const handleRef = ref<unknown>(null);
const progress = ref(0);
const done = ref(false);
const dragging = ref(false);
const announcement = ref("");

const CONFIRM_AT = 0.97;
const KEY_STEP = 10;
const HANDLE = 48;
const INSET = 4;

let mode: "" | "pointer" | "touch" = "";
let activePointer = -1;
let startX = 0;
let baseProgress = 0;
let travel = 1;
let resetTimer: ReturnType<typeof setTimeout> | undefined;
let rootEl: HTMLElement | undefined;
let handleEl: HTMLElement | undefined;
// H5 下模板上的 @pointerdown/@keydown 会被 uni-h5-vue 包装成失去坐标的标准化事件，
// 因此原生监听挂在 onMounted 里；这两个开关让模板兜底只在非 H5 / 未绑定时生效。
let nativePointer = false;
let nativeKeys = false;

/** 兼容 uni 标准化事件可能没有 preventDefault 的情况。 */
function stop(e: { preventDefault?: unknown }) {
  if (e && typeof e.preventDefault === "function") (e.preventDefault as () => void).call(e);
}

/** 兼容 Vue 原生元素引用与 uni H5 组件实例（$el）。非 H5 返回 null。 */
function elOf(node: unknown): HTMLElement | null {
  let target: unknown = node;
  // #ifdef H5
  if (target && typeof target === "object" && "$el" in target) {
    target = (target as { $el?: unknown }).$el;
  }
  // #endif
  return typeof HTMLElement !== "undefined" && target instanceof HTMLElement ? target : null;
}

function viewportWidth(): number {
  // #ifdef H5
  if (typeof window !== "undefined" && window.innerWidth > 0) return window.innerWidth;
  // #endif
  return 375;
}

/** 滑块可用行程 = 根宽 - 两侧留白 - 手柄宽；H5 实测，非 H5 用保守估算。 */
function measureTravel(): number {
  // #ifdef H5
  const el = rootEl ?? elOf(root.value);
  if (el) {
    const width = el.getBoundingClientRect().width;
    if (width > 0) return Math.max(60, width - INSET * 2 - HANDLE);
  }
  // #endif
  return Math.max(120, Math.min(420, viewportWidth() - 32) - INSET * 2 - HANDLE);
}

const delayMs = computed(() => {
  const n = Number(props.resetDelay);
  return Number.isFinite(n) && n > 0 ? Math.min(60000, n) : 0;
});

/** 手柄位置：left = 4px + p × (100% − 56px)，用 calc 表达以适配任意 320px+ 宽度。 */
const handleStyle = computed(() => {
  const p = progress.value;
  return {
    left:
      "calc(" + (p * 100).toFixed(2) + "% + " + (INSET - p * (INSET * 2 + HANDLE)).toFixed(2) + "px)",
  };
});

const valueText = computed(() => {
  if (done.value) return props.confirmedLabel;
  return "已滑过 " + Math.round(progress.value * 100) + "%，拖到最右端或按 End 确认";
});

const hintText = computed(() => {
  if (props.disabled) return "当前已停用";
  if (done.value) {
    return delayMs.value > 0 ? props.confirmedLabel + "，稍后自动复位" : props.confirmedLabel;
  }
  if (dragging.value) return "继续拖到最右端松手";
  return props.hint;
});

function clearTimer() {
  if (resetTimer !== undefined) {
    clearTimeout(resetTimer);
    resetTimer = undefined;
  }
}

function removeWindow() {
  // #ifdef H5
  if (typeof window !== "undefined") {
    window.removeEventListener("pointermove", windowMove);
    window.removeEventListener("pointerup", windowUp);
    window.removeEventListener("pointercancel", windowCancel);
  }
  // #endif
}

function endPointer() {
  removeWindow();
  mode = "";
  activePointer = -1;
}

function startDrag(x: number): boolean {
  if (props.disabled || done.value || mode) return false;
  clearTimer();
  startX = x;
  baseProgress = progress.value;
  travel = measureTravel();
  dragging.value = true;
  announcement.value = "";
  return true;
}

function moveDrag(x: number) {
  if (!dragging.value) return;
  const next = baseProgress + (x - startX) / travel;
  progress.value = Math.min(1, Math.max(0, next));
}

function resetState(message = "") {
  clearTimer();
  dragging.value = false;
  done.value = false;
  progress.value = 0;
  announcement.value = message;
}

function confirmNow() {
  if (props.disabled || done.value) return;
  progress.value = 1;
  dragging.value = false;
  done.value = true;
  clearTimer();
  announcement.value = props.confirmedLabel;
  emit("confirm");
  if (delayMs.value > 0) {
    resetTimer = setTimeout(() => {
      resetTimer = undefined;
      resetState("已复位");
    }, delayMs.value);
  }
}

function finishDrag(x?: number) {
  if (!dragging.value) return;
  if (typeof x === "number") moveDrag(x);
  dragging.value = false;
  if (progress.value >= CONFIRM_AT) {
    confirmNow();
    return;
  }
  progress.value = 0;
  announcement.value = "未到终点，滑块已弹回";
}

function cancelDrag(message = "已取消，滑块已弹回") {
  if (!dragging.value) return;
  dragging.value = false;
  progress.value = 0;
  announcement.value = message;
}

function focusHandle() {
  // #ifdef H5
  const el = handleEl ?? elOf(handleRef.value);
  if (el) el.focus({ preventScroll: true });
  // #endif
}

/** 模板兜底：Vue 原生事件或 uni 标准化事件；H5 已挂原生监听时直接忽略，避免重复处理。 */
function templatePointerDown(e: PointerEvent) {
  if (nativePointer) return;
  pointerDown(e);
}

function templateKeydown(e: KeyboardEvent) {
  if (nativeKeys) return;
  keydown(e);
}

/** 拖动入口：H5 由原生 pointerdown 调用；非 H5 由模板事件兜底调用。 */
function pointerDown(e: PointerEvent) {
  if (!e || !Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (!startDrag(e.clientX)) return;
  mode = "pointer";
  activePointer = e.pointerId;
  if (typeof e.preventDefault === "function") stop(e);
  focusHandle();
  // #ifdef H5
  if (typeof window !== "undefined") {
    window.addEventListener("pointermove", windowMove);
    window.addEventListener("pointerup", windowUp);
    window.addEventListener("pointercancel", windowCancel);
  }
  // #endif
}

function windowMove(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  moveDrag(e.clientX);
}

function windowUp(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  finishDrag(e.clientX);
  endPointer();
}

function windowCancel(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  cancelDrag();
  endPointer();
}

function touchX(e: TouchEvent, ended: boolean): number | undefined {
  const list = ended ? e.changedTouches : e.touches;
  const t = list && list[0];
  return t ? t.clientX : undefined;
}

function touchStart(e: TouchEvent) {
  if (nativePointer) return;
  if (mode) return;
  const x = touchX(e, false);
  if (x === undefined) return;
  if (!startDrag(x)) return;
  mode = "touch";
}

function touchMove(e: TouchEvent) {
  if (nativePointer) return;
  if (mode !== "touch") return;
  const x = touchX(e, false);
  if (x !== undefined) moveDrag(x);
}

function touchEnd(e: TouchEvent) {
  if (nativePointer) return;
  if (mode !== "touch") return;
  const x = touchX(e, true);
  mode = "";
  finishDrag(x);
}

function touchCancel() {
  if (nativePointer) return;
  if (mode !== "touch") return;
  mode = "";
  cancelDrag();
}

function keydown(e: KeyboardEvent) {
  if (!e || typeof e.key !== "string" || props.disabled) return;
  const key = e.key;
  if (key === "Escape") {
    stop(e);
    if (dragging.value || progress.value > 0 || done.value) {
      endPointer();
      resetState("已复位");
    }
    return;
  }
  if (done.value) {
    if (
      key === "ArrowRight" ||
      key === "ArrowUp" ||
      key === "ArrowLeft" ||
      key === "ArrowDown" ||
      key === "Home" ||
      key === "End" ||
      key === "Enter" ||
      key === " "
    ) {
      stop(e);
    }
    return;
  }
  if (key === "ArrowRight" || key === "ArrowUp") {
    stop(e);
    if (dragging.value) return;
    const next = Math.min(100, Math.round(progress.value * 100) + KEY_STEP);
    if (next >= 100) confirmNow();
    else {
      progress.value = next / 100;
      announcement.value = "";
    }
  } else if (key === "ArrowLeft" || key === "ArrowDown") {
    stop(e);
    if (dragging.value) return;
    progress.value = Math.max(0, Math.round(progress.value * 100) - KEY_STEP) / 100;
  } else if (key === "Home") {
    stop(e);
    if (dragging.value) return;
    progress.value = 0;
  } else if (key === "End" || key === "Enter" || key === " ") {
    stop(e);
    if (dragging.value) return;
    confirmNow();
  }
}

/** 立即回到起点并取消“已确认”状态；宿主可在 resetDelay=0 时主动调用。 */
function reset() {
  endPointer();
  resetState("");
}

onMounted(() => {
  // #ifdef H5
  const node = handleRef.value;
  const raw: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (typeof HTMLElement === "undefined" || !(raw instanceof HTMLElement)) return;
  handleEl = raw;
  const rootNode = root.value;
  const rootRaw: unknown =
    rootNode && typeof rootNode === "object" && "$el" in rootNode
      ? (rootNode as { $el?: unknown }).$el
      : rootNode;
  if (typeof HTMLElement !== "undefined" && rootRaw instanceof HTMLElement) rootEl = rootRaw;
  if (typeof window !== "undefined" && typeof window.PointerEvent !== "undefined") {
    raw.addEventListener("pointerdown", pointerDown);
    nativePointer = true;
  }
  raw.addEventListener("keydown", keydown);
  nativeKeys = true;
  // #endif
});

watch(
  () => props.disabled,
  (value) => {
    if (!value) return;
    endPointer();
    resetState("");
  },
);

onBeforeUnmount(() => {
  // #ifdef H5
  if (handleEl) {
    handleEl.removeEventListener("pointerdown", pointerDown);
    handleEl.removeEventListener("keydown", keydown);
  }
  // #endif
  endPointer();
  clearTimer();
  nativePointer = false;
  nativeKeys = false;
  handleEl = undefined;
  rootEl = undefined;
});

defineExpose({ reset });
</script>
