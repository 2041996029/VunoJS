<template>
  <view
    ref="root"
    class="hx-pullring"
    :class="{
      'hx-pullring-drag': pulling,
      'hx-pullring-armed': armed && !loading,
      'hx-pullring-busy': loading,
    }"
  >
    <view class="hx-pullring-head">
      <view class="hx-pullring-dial" aria-hidden="true">
        <view
          class="hx-pullring-ring"
          :class="{ 'hx-pullring-ring-busy': loading }"
          :style="ringStyle"
        />
        <view class="hx-pullring-inner">
          <text
            class="hx-pullring-arrow"
            :style="{ transform: 'rotate(' + (armed && !loading ? 180 : 0) + 'deg)' }"
            >{{ loading ? "↻" : "↓" }}</text
          >
        </view>
      </view>
      <view class="hx-pullring-copy">
        <text class="hx-pullring-title">{{ title }}</text>
        <text class="hx-pullring-tip">{{ tip }}</text>
      </view>
      <button class="hx-pullring-btn" :disabled="loading" @click="trigger">
        {{ loading ? "刷新中" : "刷新" }}
      </button>
    </view>
    <view
      class="hx-pullring-list"
      :style="{ marginTop: offset + 'px' }"
      @touchstart="touchStart"
      @touchmove="touchMove"
      @touchend="touchEnd"
      @touchcancel="touchCancel"
    >
      <slot />
    </view>
    <text class="hx-pullring-live" role="status" aria-live="polite">{{ live }}</text>
    <text class="hx-pullring-hint"
      >按住列表向下拖动，越过阈值松手刷新；也可点「刷新」或聚焦后按 Enter / Space。</text
    >
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  label?: string;
  threshold?: number;
  loading?: boolean;
}>();
const emit = defineEmits<{ refresh: [] }>();

/** 下拉阻力：手指位移的 60% 映射成列表位移；阈值 72 约需下拉 120px。 */
const RESIST = 0.6;

const root = ref<unknown>(null);
const title = computed(() => props.label || "下拉刷新");
const thresholdPx = computed(() => {
  const n = Math.round(Number(props.threshold));
  return Number.isFinite(n) ? Math.min(180, Math.max(32, n)) : 72;
});
const maxPull = computed(() => Math.round(thresholdPx.value * 1.5));

const offset = ref(0);
const pulling = ref(false);
const notice = ref("");
const armed = computed(() => offset.value >= thresholdPx.value);
const progress = computed(() =>
  Math.min(100, Math.round((offset.value / thresholdPx.value) * 100)),
);

const tip = computed(() => {
  if (props.loading) return "正在刷新…";
  if (pulling.value || offset.value > 0) {
    return armed.value ? "松开即可刷新" : "继续下拉 " + progress.value + "%";
  }
  if (notice.value) return notice.value;
  return "下拉或点按钮";
});
/** 只在有意义的状态切换时更新 live 区域，避免逐像素刷屏。 */
const live = computed(() => {
  if (props.loading) return "正在刷新";
  if (pulling.value) return armed.value ? "松开即可刷新" : "继续下拉";
  if (notice.value) return notice.value;
  return "";
});
const ringStyle = computed(() => {
  if (props.loading) {
    return {
      background:
        "conic-gradient(var(--hn-accent) 0deg, var(--hn-accent) 72deg, var(--hn-line) 72deg 360deg)",
    };
  }
  const deg = Math.min(360, Math.round((offset.value / thresholdPx.value) * 360));
  return {
    background: "conic-gradient(var(--hn-accent) " + deg + "deg, var(--hn-line) " + deg + "deg)",
  };
});

function hostEl(node: unknown): HTMLElement | null {
  // #ifdef H5
  const el =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  return el instanceof HTMLElement ? el : null;
  // #endif
  return null;
}

function interactive(target: EventTarget | null) {
  // #ifdef H5
  if (target instanceof Element) {
    return !!target.closest(
      "button, uni-button, a, input, textarea, select, [role='button'], [role='link']",
    );
  }
  // #endif
  return false;
}

let noticeTimer: ReturnType<typeof setTimeout> | undefined;
function clearNotice() {
  if (noticeTimer !== undefined) {
    clearTimeout(noticeTimer);
    noticeTimer = undefined;
  }
}
function showNotice(text: string) {
  clearNotice();
  notice.value = text;
  noticeTimer = setTimeout(() => {
    noticeTimer = undefined;
    notice.value = "";
  }, 1200);
}

/* 指针（H5 鼠标/笔）与 touch（H5 触屏 + 小程序）共用一套位移状态。 */
let listEl: HTMLElement | null = null;
let trackKind: "" | "pointer" | "touch" = "";
let activePointer: number | undefined;
let touchId: number | undefined;
let startX = 0;
let startY = 0;

function begin(x: number, y: number, kind: "pointer" | "touch", pointerId?: number) {
  if (props.loading || trackKind) return false;
  if (offset.value !== 0) offset.value = 0;
  trackKind = kind;
  activePointer = pointerId;
  startX = x;
  startY = y;
  pulling.value = false;
  return true;
}

function resetTracking() {
  const kind = trackKind;
  const pointer = activePointer;
  trackKind = "";
  activePointer = undefined;
  touchId = undefined;
  pulling.value = false;
  // #ifdef H5
  if (
    kind === "pointer" &&
    pointer !== undefined &&
    listEl &&
    listEl.hasPointerCapture(pointer)
  ) {
    try {
      listEl.releasePointerCapture(pointer);
    } catch {
      /* 已释放 */
    }
  }
  // #endif
}

function move(x: number, y: number) {
  if (!trackKind) return false;
  const dx = x - startX;
  const dy = y - startY;
  if (!pulling.value) {
    if (dy > 4 && Math.abs(dy) >= Math.abs(dx)) {
      pulling.value = true;
    } else if (Math.abs(dx) > 8 || dy < -8) {
      // 横向滑动或向上拖动：交还给页面滚动 / 点击。
      resetTracking();
      return false;
    } else {
      return false;
    }
  }
  const dist = Math.min(maxPull.value, Math.max(0, dy) * RESIST);
  offset.value = Math.round(dist);
  return true;
}

function finish(cancel: boolean) {
  if (!trackKind) return;
  const wasPulling = pulling.value;
  const dist = offset.value;
  resetTracking();
  if (!wasPulling) {
    offset.value = 0;
    return;
  }
  if (!cancel && dist >= thresholdPx.value) {
    offset.value = 0;
    trigger();
    return;
  }
  offset.value = 0;
}

function trigger() {
  if (props.loading) return;
  offset.value = 0;
  pulling.value = false;
  showNotice("已请求刷新");
  emit("refresh");
}

function onPointerDown(e: PointerEvent) {
  // #ifdef H5
  if (e.pointerType === "touch") return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (interactive(e.target)) return;
  begin(e.clientX, e.clientY, "pointer", e.pointerId);
  // #endif
}
function onPointerMove(e: PointerEvent) {
  // #ifdef H5
  if (trackKind !== "pointer" || e.pointerId !== activePointer) return;
  if (move(e.clientX, e.clientY)) {
    e.preventDefault();
    if (listEl && !listEl.hasPointerCapture(e.pointerId)) {
      try {
        listEl.setPointerCapture(e.pointerId);
      } catch {
        /* window 监听兜底 */
      }
    }
  }
  // #endif
}
function onPointerEnd(e: PointerEvent) {
  // #ifdef H5
  if (trackKind !== "pointer" || e.pointerId !== activePointer) return;
  finish(false);
  // #endif
}
function onPointerCancel(e: PointerEvent) {
  // #ifdef H5
  if (trackKind !== "pointer" || e.pointerId !== activePointer) return;
  finish(true);
  // #endif
}
function onLostCapture(e: PointerEvent) {
  // #ifdef H5
  if (trackKind !== "pointer" || e.pointerId !== activePointer) return;
  finish(true);
  // #endif
}

function touchById(list: TouchList | undefined, id: number | undefined) {
  if (!list || id === undefined) return undefined;
  for (let i = 0; i < list.length; i++) {
    if (list[i].identifier === id) return list[i];
  }
  return undefined;
}
function handleTouchStart(e: TouchEvent) {
  if (props.loading || interactive(e.target)) return;
  const touches = e.touches;
  if (!touches || !touches.length) return;
  if (touches.length > 1) {
    if (trackKind === "touch") finish(true);
    return;
  }
  const t = touches[0];
  if (!t) return;
  if (begin(t.clientX, t.clientY, "touch")) touchId = t.identifier;
}
function handleTouchMove(e: TouchEvent) {
  if (trackKind !== "touch") return;
  const t = touchById(e.touches, touchId);
  if (!t) return;
  if (move(t.clientX, t.clientY)) {
    if (e.cancelable !== false && typeof e.preventDefault === "function") e.preventDefault();
  }
}
function handleTouchEnd(e: TouchEvent) {
  if (trackKind !== "touch") return;
  if (touchById(e.touches, touchId)) return;
  finish(false);
}
function handleTouchCancel(e: TouchEvent) {
  if (trackKind !== "touch") return;
  finish(true);
}

// 模板 touch 事件仅用于非 H5（小程序）；H5 统一走 onMounted 里的原生监听，
// 因为 uni H5 会包装内置组件上的模板事件（touches 等原生字段不可靠）。
function touchStart(e: TouchEvent) {
  // #ifdef H5
  return;
  // #endif
  handleTouchStart(e);
}
function touchMove(e: TouchEvent) {
  // #ifdef H5
  return;
  // #endif
  handleTouchMove(e);
}
function touchEnd(e: TouchEvent) {
  // #ifdef H5
  return;
  // #endif
  handleTouchEnd(e);
}
function touchCancel(e: TouchEvent) {
  // #ifdef H5
  return;
  // #endif
  handleTouchCancel(e);
}

watch(
  () => props.loading,
  (value) => {
    if (!value) return;
    clearNotice();
    notice.value = "";
    offset.value = 0;
    resetTracking();
  },
);
watch(thresholdPx, () => {
  if (offset.value > maxPull.value) offset.value = maxPull.value;
});

onMounted(() => {
  // #ifdef H5
  const host = hostEl(root.value);
  listEl = host ? host.querySelector<HTMLElement>(".hx-pullring-list") : null;
  listEl?.addEventListener("pointerdown", onPointerDown);
  listEl?.addEventListener("lostpointercapture", onLostCapture);
  // 触屏：原生 touch 事件；touchmove 用非被动监听才能在越过阈值前阻止页面滚动。
  listEl?.addEventListener("touchstart", handleTouchStart, { passive: true });
  listEl?.addEventListener("touchmove", handleTouchMove, { passive: false });
  listEl?.addEventListener("touchend", handleTouchEnd, { passive: true });
  listEl?.addEventListener("touchcancel", handleTouchCancel, { passive: true });
  if (typeof window !== "undefined") {
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerCancel);
  }
  // #endif
});

onBeforeUnmount(() => {
  clearNotice();
  resetTracking();
  // #ifdef H5
  listEl?.removeEventListener("pointerdown", onPointerDown);
  listEl?.removeEventListener("lostpointercapture", onLostCapture);
  listEl?.removeEventListener("touchstart", handleTouchStart);
  listEl?.removeEventListener("touchmove", handleTouchMove);
  listEl?.removeEventListener("touchend", handleTouchEnd);
  listEl?.removeEventListener("touchcancel", handleTouchCancel);
  if (typeof window !== "undefined") {
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerEnd);
    window.removeEventListener("pointercancel", onPointerCancel);
  }
  // #endif
});
</script>
