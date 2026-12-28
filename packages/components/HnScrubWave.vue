<template>
  <view class="hx-scrub-wave" :class="{ 'hx-scrub-wave-disabled': disabled }">
    <view class="hx-scrub-wave-head">
      <text class="hx-scrub-wave-label">{{ label }}</text>
      <text class="hx-scrub-wave-readout"
        ><text class="hx-scrub-wave-time">{{ timeText }}</text
        ><text class="hx-scrub-wave-pct">{{ shown }}%</text></text
      >
    </view>
    <view
      ref="stage"
      class="hx-scrub-wave-stage"
      role="slider"
      :tabindex="disabled ? -1 : 0"
      :aria-label="label"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="shown"
      :aria-valuetext="valueText"
      aria-orientation="horizontal"
      :aria-disabled="disabled"
      @pointerdown="templatePointerDown"
      @touchstart="touchStart"
      @touchmove="touchMove"
      @touchend="touchEnd"
      @touchcancel="touchCancel"
      @keydown="templateKeydown"
    >
      <view ref="plot" class="hx-scrub-wave-plot" aria-hidden="true">
        <view class="hx-scrub-wave-bars">
          <view
            v-for="(h, i) in heights"
            :key="i"
            class="hx-scrub-wave-bar"
            :class="{ 'hx-scrub-wave-bar-lit': lit(i) }"
            :style="{ height: h + '%' }"
          />
        </view>
        <view class="hx-scrub-wave-playhead" :style="{ left: shown + '%' }">
          <view class="hx-scrub-wave-knob" />
        </view>
      </view>
    </view>
    <text class="hx-scrub-wave-hint">{{ hintText }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: number;
    bars?: number;
    duration?: number;
    disabled?: boolean;
  }>(),
  { bars: 32, duration: 30, disabled: false },
);
const emit = defineEmits<{ "update:modelValue": [value: number] }>();

const stage = ref<unknown>(null);
const plot = ref<unknown>(null);
const draft = ref<number | null>(null);

const KEY_STEP = 1;
const PAGE_STEP = 10;

let mode: "" | "pointer" | "touch" = "";
let activePointer = -1;
let lastEmitted = 0;
let stageEl: HTMLElement | undefined;
let plotEl: HTMLElement | undefined;
// H5 下模板上的 @pointerdown/@keydown 会被 uni-h5-vue 包装成标准化事件（丢失 clientX/pointerId）；
// 原生监听在 onMounted 里挂到真实 DOM 上，这两个开关让模板兜底只在非 H5 生效。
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

const count = computed(() => {
  const n = Math.trunc(Number(props.bars));
  return Number.isFinite(n) ? Math.max(8, Math.min(64, n)) : 32;
});

const dur = computed(() => {
  const d = Number(props.duration);
  return Number.isFinite(d) && d > 0 ? Math.min(86400, d) : 30;
});

function normalize(n: number) {
  if (!Number.isFinite(n)) return 0;
  return Math.min(100, Math.max(0, Math.round(n)));
}

const shown = computed(() => draft.value ?? normalize(Number(props.modelValue)));
lastEmitted = shown.value;

/** 固定伪随机 + 两端包络，bars 变化时波形稳定可复现，不使用 Math.random。 */
const heights = computed(() => {
  const n = count.value;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const env = 0.58 + 0.42 * Math.sin(Math.PI * t);
    const a = Math.sin(i * 1.37 + 0.6);
    const b = Math.sin(i * 0.53 + 1.9);
    const raw = 0.5 + 0.5 * (a * 0.62 + b * 0.38);
    const h = 24 + 76 * env * (0.35 + 0.65 * raw);
    out.push(Math.round(Math.min(100, Math.max(18, h))));
  }
  return out;
});

function lit(i: number) {
  return (i + 0.5) * 100 <= shown.value * count.value;
}

function clock(seconds: number) {
  const total = Math.max(0, Math.round(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m + ":" + (s < 10 ? "0" : "") + s;
}

const timeText = computed(() => clock((shown.value / 100) * dur.value) + " / " + clock(dur.value));

const valueText = computed(() => timeText.value + "，" + shown.value + "%");

const hintText = computed(() =>
  props.disabled
    ? "当前已停用"
    : "点击或拖动波形定位；← → 微调 1%，PageUp / PageDown 10%，Home / End 到两端",
);

/** 以波形绘图区（而不是含内边距的整块舞台）为 0–100% 的度量基准。 */
function plotRect(): { left: number; width: number } {
  // #ifdef H5
  const el = plotEl ?? elOf(plot.value);
  if (el) {
    const r = el.getBoundingClientRect();
    if (r.width > 0) return { left: r.left, width: r.width };
  }
  // #endif
  return { left: 26, width: 268 };
}

function applyX(clientX: number) {
  const g = plotRect();
  const ratio = Math.min(1, Math.max(0, (clientX - g.left) / Math.max(1, g.width)));
  const next = Math.round(ratio * 100);
  if (draft.value === next) return;
  const changed = next !== lastEmitted;
  lastEmitted = next;
  draft.value = next;
  if (changed) emit("update:modelValue", next);
}

function finish() {
  mode = "";
  activePointer = -1;
  draft.value = null;
  lastEmitted = normalize(Number(props.modelValue));
}

function beginPointer(x: number): boolean {
  if (props.disabled || mode) return false;
  lastEmitted = shown.value;
  applyX(x);
  return true;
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
  if (!beginPointer(e.clientX)) return;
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
  applyX(e.clientX);
}

function windowUp(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  applyX(e.clientX);
  removeWindow();
  finish();
}

function windowCancel(e: PointerEvent) {
  if (mode !== "pointer" || e.pointerId !== activePointer) return;
  removeWindow();
  finish();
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
  if (!beginPointer(x)) return;
  mode = "touch";
}

function touchMove(e: TouchEvent) {
  if (nativePointer) return;
  if (mode !== "touch") return;
  const x = touchX(e, false);
  if (x !== undefined) applyX(x);
}

function touchEnd(e: TouchEvent) {
  if (nativePointer) return;
  if (mode !== "touch") return;
  const x = touchX(e, true);
  if (x !== undefined) applyX(x);
  finish();
}

function touchCancel() {
  if (nativePointer) return;
  if (mode !== "touch") return;
  finish();
}

function commit(next: number) {
  const v = normalize(next);
  if (v === shown.value) return;
  draft.value = v;
  lastEmitted = v;
  emit("update:modelValue", v);
}

function keydown(e: KeyboardEvent) {
  if (!e || typeof e.key !== "string" || props.disabled) return;
  const key = e.key;
  let next: number | undefined;
  if (key === "ArrowLeft" || key === "ArrowDown") next = shown.value - KEY_STEP;
  else if (key === "ArrowRight" || key === "ArrowUp") next = shown.value + KEY_STEP;
  else if (key === "PageDown") next = shown.value - PAGE_STEP;
  else if (key === "PageUp") next = shown.value + PAGE_STEP;
  else if (key === "Home") next = 0;
  else if (key === "End") next = 100;
  if (next === undefined) return;
  stop(e);
  commit(next);
}

watch(
  () => props.modelValue,
  () => {
    draft.value = null;
    lastEmitted = normalize(Number(props.modelValue));
  },
);

onMounted(() => {
  // #ifdef H5
  const node = stage.value;
  const raw: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (typeof HTMLElement === "undefined" || !(raw instanceof HTMLElement)) return;
  stageEl = raw;
  const plotNode = plot.value;
  const plotRaw: unknown =
    plotNode && typeof plotNode === "object" && "$el" in plotNode
      ? (plotNode as { $el?: unknown }).$el
      : plotNode;
  if (typeof HTMLElement !== "undefined" && plotRaw instanceof HTMLElement) plotEl = plotRaw;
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
    removeWindow();
    mode = "";
    activePointer = -1;
    draft.value = null;
    lastEmitted = normalize(Number(props.modelValue));
  },
);

onBeforeUnmount(() => {
  // #ifdef H5
  if (stageEl) {
    stageEl.removeEventListener("pointerdown", pointerDown);
    stageEl.removeEventListener("keydown", keydown);
  }
  // #endif
  removeWindow();
  mode = "";
  activePointer = -1;
  nativePointer = false;
  nativeKeys = false;
  stageEl = undefined;
  plotEl = undefined;
});
</script>
