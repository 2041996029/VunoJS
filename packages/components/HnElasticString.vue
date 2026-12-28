<template>
  <view class="hx-elastic-string" :class="{ 'hx-elastic-string-disabled': disabled }">
    <view class="hx-elastic-string-head">
      <text class="hx-elastic-string-label">{{ label }}</text>
      <text class="hx-elastic-string-state">{{ stateText }}</text>
    </view>
    <view
      ref="stage"
      class="hx-elastic-string-stage"
      :class="{ 'hx-elastic-string-stage-dragging': dragging }"
      role="group"
      :tabindex="disabled ? -1 : 0"
      :aria-label="ariaLabel"
      :aria-disabled="disabled"
      @pointerdown="templatePointerDown"
      @touchstart="touchStart"
      @touchmove="touchMove"
      @touchend="touchEnd"
      @touchcancel="touchCancel"
      @keydown="templateKeydown"
    >
      <view class="hx-elastic-string-anchor hx-elastic-string-anchor-l" aria-hidden="true" />
      <view class="hx-elastic-string-anchor hx-elastic-string-anchor-r" aria-hidden="true" />
      <view class="hx-elastic-string-wire" aria-hidden="true">
        <view
          v-for="(transform, i) in nodes"
          :key="i"
          class="hx-elastic-string-node"
          :class="{ 'hx-elastic-string-node-pick': i === pick }"
          :style="{ transform: transform }"
        />
      </view>
    </view>
    <view class="hx-elastic-string-foot">
      <text class="hx-elastic-string-hint">{{ hintText }}</text>
      <button
        type="button"
        class="hx-elastic-string-reset"
        :disabled="disabled"
        @click="reset"
      >
        复位
      </button>
    </view>
    <text class="hx-elastic-string-live" role="status" aria-live="polite">{{ announcement }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(defineProps<{ label?: string; disabled?: boolean }>(), {
  label: "弹弦",
  disabled: false,
});
const emit = defineEmits<{ pluck: [index: number, amplitude: number] }>();

/** 弦由 21 个短线段组成，首尾两点始终固定在水平基准线上。 */
const NODES = 21;
const PICK_MIN = 1;
const PICK_MAX = NODES - 2;
const PULL = 62;
const PAD = 24;
const DECAY = 2.7;
const FREQ = 14.5;
const SPRING_MS = 2800;
const IMPULSE = 46;

const stage = ref<unknown>(null);
const pick = ref(10);
const amplitude = ref(0);
const dragging = ref(false);
const vibrating = ref(false);
const announcement = ref("");
const span = ref(300);

let mode: "" | "pointer" | "touch" = "";
let activePointer = -1;
let startX = 0;
let startY = 0;
let baseAmp = 0;
let frameId = 0;
let timerId: ReturnType<typeof setTimeout> | undefined;
let run = 0;
let originAmp = 0;
let startedAt = 0;
let direction = -1;
let stageEl: HTMLElement | undefined;
// uni-h5-vue 会把内置组件模板上的 @pointerdown/@keydown 包装成标准化事件（丢失 clientX/pointerId）；
// H5 的原生监听在 onMounted 里挂到真实 DOM 上，这两个开关让模板兜底只在非 H5 生效。
let nativePointer = false;
let nativeKeys = false;

/** 兼容 uni 标准化事件可能没有 preventDefault 的情况。 */
function stop(e: { preventDefault?: unknown }) {
  if (e && typeof e.preventDefault === "function") (e.preventDefault as () => void).call(e);
}

function elOf(node: unknown): HTMLElement | null {
  let target: unknown = node;
  // #ifdef H5
  if (target && typeof target === "object" && "$el" in target) {
    target = (target as { $el?: unknown }).$el;
  }
  // #endif
  return typeof HTMLElement !== "undefined" && target instanceof HTMLElement ? target : null;
}

function prefersReduced(): boolean {
  // #ifdef H5
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  // #endif
  return false;
}

function measure() {
  // #ifdef H5
  const el = stageEl ?? elOf(stage.value);
  if (el) {
    const width = el.getBoundingClientRect().width;
    if (width > 0) span.value = width;
  }
  // #endif
}

/** 仅 H5 有真实几何；非 H5 的触控路径用估算宽度退化，键盘与复位始终可用。 */
function geometry(): { left: number; width: number } {
  // #ifdef H5
  const el = stageEl ?? elOf(stage.value);
  if (el) {
    const r = el.getBoundingClientRect();
    if (r.width > 0) return { left: r.left, width: r.width };
  }
  // #endif
  return { left: 16, width: 300 };
}

/** 三角形拨弦形状：拨点处为 1，向两端线性衰减到 0。 */
function shape(i: number, p: number) {
  if (i <= p) return p <= 0 ? 0 : i / p;
  return p >= NODES - 1 ? 0 : (NODES - 1 - i) / (NODES - 1 - p);
}

const nodes = computed(() => {
  const amp = amplitude.value;
  const p = pick.value;
  const gap = Math.max(6, (span.value - PAD * 2) / (NODES - 1));
  const out: string[] = [];
  for (let i = 0; i < NODES; i++) {
    const y = amp * shape(i, p);
    const prev = shape(i > 0 ? i - 1 : i, p);
    const next = shape(i < NODES - 1 ? i + 1 : i, p);
    const slope = (next - prev) / (i > 0 && i < NODES - 1 ? 2 : 1);
    const deg = Math.max(-52, Math.min(52, (Math.atan2(slope * amp, gap) * 180) / Math.PI));
    out.push("translateY(" + y.toFixed(2) + "px) rotate(" + deg.toFixed(1) + "deg)");
  }
  return out;
});

function pickIndexAt(x: number, g: { left: number; width: number }): number {
  const usable = Math.max(1, g.width - PAD * 2);
  const ratio = Math.min(1, Math.max(0, (x - g.left - PAD) / usable));
  return Math.max(PICK_MIN, Math.min(PICK_MAX, Math.round(ratio * (NODES - 1))));
}

function clearFrame() {
  if (frameId) {
    if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(frameId);
    frameId = 0;
  }
  if (timerId !== undefined) {
    clearTimeout(timerId);
    timerId = undefined;
  }
}

function stopSpring() {
  run++;
  clearFrame();
  vibrating.value = false;
  originAmp = 0;
}

function schedule() {
  const token = run;
  if (typeof requestAnimationFrame === "function") {
    frameId = requestAnimationFrame(() => step(token));
  } else {
    timerId = setTimeout(() => step(token), 16);
  }
}

/** 阻尼振动：振幅按 e^(−DECAY·t) 衰减，cos(FREQ·t) 换向；包络足够小即停。 */
function step(token: number) {
  if (token !== run) return;
  frameId = 0;
  timerId = undefined;
  const t = (Date.now() - startedAt) / 1000;
  const envelope = Math.abs(originAmp) * Math.exp(-DECAY * t);
  if (envelope < 0.25 || t >= SPRING_MS / 1000) {
    amplitude.value = 0;
    vibrating.value = false;
    originAmp = 0;
    announcement.value = "弦已静止";
    return;
  }
  amplitude.value = originAmp * Math.exp(-DECAY * t) * Math.cos(FREQ * t);
  schedule();
}

function startSpring(initial: number) {
  stopSpring();
  run++;
  originAmp = initial;
  startedAt = Date.now();
  vibrating.value = true;
  announcement.value = "已拨动，弦正在振动";
  schedule();
}

function reset() {
  endPointer();
  dragging.value = false;
  stopSpring();
  amplitude.value = 0;
  pick.value = Math.round((NODES - 1) / 2);
  announcement.value = "已复位";
}

function begin(x: number, y: number): boolean {
  if (props.disabled || mode) return false;
  stopSpring();
  const g = geometry();
  span.value = g.width;
  startX = x;
  startY = y;
  pick.value = pickIndexAt(x, g);
  baseAmp = amplitude.value;
  dragging.value = true;
  announcement.value = "";
  return true;
}

function move(x: number, y: number) {
  if (!dragging.value) return;
  const g = geometry();
  span.value = g.width;
  pick.value = pickIndexAt(x, g);
  const next = baseAmp + (y - startY);
  amplitude.value = Math.max(-PULL, Math.min(PULL, next));
}

function finish(x?: number, y?: number) {
  if (!dragging.value) return;
  if (typeof x === "number" && typeof y === "number") move(x, y);
  dragging.value = false;
  const amp = amplitude.value;
  if (Math.abs(amp) < 2) {
    amplitude.value = 0;
    vibrating.value = false;
    return;
  }
  emit("pluck", pick.value, Math.round(amp));
  if (prefersReduced()) {
    amplitude.value = 0;
    vibrating.value = false;
    announcement.value = "已拨动，弦保持静止";
    return;
  }
  startSpring(amp);
}

function cancelDrag() {
  if (!dragging.value) return;
  dragging.value = false;
  amplitude.value = 0;
  stopSpring();
  announcement.value = "已取消，弦已回弹";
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

/** 模板兜底：Vue 原生事件或 uni 标准化事件；H5 已挂原生监听时忽略，避免重复处理。 */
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
  if (!begin(e.clientX, e.clientY)) return;
  mode = "pointer";
  activePointer = e.pointerId;
  if (typeof e.preventDefault === "function") stop(e);
  // #ifdef H5
  const el = stageEl ?? elOf(stage.value);
  if (el) el.focus({ preventScroll: true });
  if (typeof window !== "undefined") {
    window.addEventListener("pointermove", windowMove);
    window.addEventListener("pointerup", windowUp);
    window.addEventListener("pointercancel", windowCancel);
  }
  // #endif
}

function windowMove(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  move(e.clientX, e.clientY);
}

function windowUp(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  finish(e.clientX, e.clientY);
  endPointer();
}

function windowCancel(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  cancelDrag();
  endPointer();
}

function touchPoint(e: TouchEvent, ended: boolean): { x: number; y: number } | null {
  const list = ended ? e.changedTouches : e.touches;
  const t = list && list[0];
  return t ? { x: t.clientX, y: t.clientY } : null;
}

function touchStart(e: TouchEvent) {
  if (nativePointer) return;
  if (mode) return;
  const p = touchPoint(e, false);
  if (!p) return;
  if (!begin(p.x, p.y)) return;
  mode = "touch";
}

function touchMove(e: TouchEvent) {
  if (nativePointer) return;
  if (mode !== "touch") return;
  const p = touchPoint(e, false);
  if (p) move(p.x, p.y);
}

function touchEnd(e: TouchEvent) {
  if (nativePointer) return;
  if (mode !== "touch") return;
  const p = touchPoint(e, true);
  mode = "";
  finish(p ? p.x : undefined, p ? p.y : undefined);
}

function touchCancel() {
  if (nativePointer) return;
  if (mode !== "touch") return;
  mode = "";
  cancelDrag();
}

function pickMessage() {
  return "拨弦点位于 " + Math.round((pick.value / (NODES - 1)) * 100) + "%";
}

function pluckAtPick() {
  direction = -direction;
  const amp = direction * IMPULSE;
  emit("pluck", pick.value, amp);
  if (prefersReduced()) {
    stopSpring();
    amplitude.value = 0;
    vibrating.value = false;
    announcement.value = "已拨动，弦保持静止";
    return;
  }
  startSpring(amp);
}

function keydown(e: KeyboardEvent) {
  if (!e || typeof e.key !== "string" || props.disabled) return;
  const key = e.key;
  if (key === "ArrowLeft" || key === "ArrowDown") {
    stop(e);
    stopSpring();
    amplitude.value = 0;
    pick.value = Math.max(PICK_MIN, pick.value - 1);
    announcement.value = pickMessage();
  } else if (key === "ArrowRight" || key === "ArrowUp") {
    stop(e);
    stopSpring();
    amplitude.value = 0;
    pick.value = Math.min(PICK_MAX, pick.value + 1);
    announcement.value = pickMessage();
  } else if (key === "Home") {
    stop(e);
    stopSpring();
    amplitude.value = 0;
    pick.value = PICK_MIN;
    announcement.value = pickMessage();
  } else if (key === "End") {
    stop(e);
    stopSpring();
    amplitude.value = 0;
    pick.value = PICK_MAX;
    announcement.value = pickMessage();
  } else if (key === " " || key === "Spacebar" || key === "Enter") {
    stop(e);
    pluckAtPick();
  }
}

const stateText = computed(() => {
  if (props.disabled) return "已停用";
  if (dragging.value) return "拉动中";
  if (vibrating.value) return "振动中";
  return "静止";
});

const hintText = computed(() =>
  props.disabled
    ? "已停用：暂不可拨弦"
    : "拖住弦上任意一点上下拉动；聚焦后 ← → 选点，空格 / 回车拨弦",
);

const ariaLabel = computed(
  () =>
    props.label +
    "：弹弦互动，拖动弦线任意一点，或按左右方向键选点、空格拨弦" +
    (props.disabled ? "，已停用" : ""),
);

watch(
  () => props.disabled,
  (value) => {
    if (!value) return;
    endPointer();
    dragging.value = false;
    stopSpring();
    amplitude.value = 0;
    announcement.value = "已停用";
  },
);

onMounted(() => {
  measure();
  // #ifdef H5
  const node = stage.value;
  const raw: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (typeof HTMLElement !== "undefined" && raw instanceof HTMLElement) {
    stageEl = raw;
    if (typeof window !== "undefined" && typeof window.PointerEvent !== "undefined") {
      raw.addEventListener("pointerdown", pointerDown);
      nativePointer = true;
    }
    raw.addEventListener("keydown", keydown);
    nativeKeys = true;
  }
  if (typeof window !== "undefined") window.addEventListener("resize", measure);
  // #endif
});

onBeforeUnmount(() => {
  // #ifdef H5
  if (stageEl) {
    stageEl.removeEventListener("pointerdown", pointerDown);
    stageEl.removeEventListener("keydown", keydown);
  }
  if (typeof window !== "undefined") window.removeEventListener("resize", measure);
  // #endif
  endPointer();
  stopSpring();
  clearFrame();
  nativePointer = false;
  nativeKeys = false;
  stageEl = undefined;
});
</script>
