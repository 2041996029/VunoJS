<template>
  <view ref="root" class="hx-magnet" :class="{ 'hx-magnet-disabled': disabled }">
    <view class="hx-magnet-head">
      <text class="hx-magnet-label">{{ labelText }}</text>
      <text class="hx-magnet-state">{{ stateText }}</text>
    </view>
    <view
      class="hx-magnet-pad"
      :class="{ 'hx-magnet-live': pointer.active && !reduced }"
      :tabindex="disabled ? -1 : 0"
      role="application"
      :aria-label="ariaLabel"
      :aria-disabled="disabled ? 'true' : undefined"
      @keydown="templateKey"
      @blur="blur"
      @click="tap"
    >
      <view class="hx-magnet-grid" :class="'hx-magnet-cols-' + colsSafe" aria-hidden="true">
        <view v-for="d in dots" :key="d.row + '-' + d.col" class="hx-magnet-cell">
          <view class="hx-magnet-dot" :style="dotStyle(d.row, d.col)" />
        </view>
      </view>
      <view v-if="showRing" class="hx-magnet-ring" :style="ringStyle" aria-hidden="true" />
    </view>
    <text class="hx-magnet-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  rows?: number;
  cols?: number;
  label?: string;
  disabled?: boolean;
}>();
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const labelText = computed(() => props.label || "磁吸点阵");
function whole(value: number | undefined, fallback: number) {
  if (value === undefined || value === null) return fallback;
  const n = Math.round(Number(value));
  return Number.isFinite(n) ? Math.min(10, Math.max(2, n)) : fallback;
}
const rowsSafe = computed(() => whole(props.rows, 5));
const colsSafe = computed(() => whole(props.cols, 7));
const dots = computed(() => {
  const list: { row: number; col: number }[] = [];
  for (let row = 0; row < rowsSafe.value; row++) {
    for (let col = 0; col < colsSafe.value; col++) list.push({ row, col });
  }
  return list;
});

const root = ref<unknown>(null);
const reduced = ref(false);
const size = ref({ w: 0, h: 0 });
// 空尺寸时用与 CSS 布局一致的估算值：左右内边距 14，单元格高 26。
const padW = computed(() => size.value.w || 280);
const padH = computed(() => size.value.h || 28 + rowsSafe.value * 26);
const pointer = ref({ x: 0, y: 0, active: false, virtual: false });

let h5 = false;
// H5 模板事件会被 uni-app 包装（detail 变为 {x,y}），用最近一次原生指针时间来区分
// 指针点击与辅助技术合成的 click；原生 pointer/keydown 监听则直接读取真实 DOM 事件。
let lastPointerAt = 0;
let padEl: HTMLElement | null = null;
let mq: MediaQueryList | undefined;
let frame = 0;
let queued: { clientX: number; clientY: number } | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}
function stop() {
  if (frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  queued = null;
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
  if (pointer.value.active) pointer.value = { ...pointer.value, active: false, virtual: false };
}
function pulse(x: number, y: number) {
  if (timer) clearTimeout(timer);
  pointer.value = { x, y, active: true, virtual: true };
  timer = setTimeout(() => {
    timer = undefined;
    pointer.value = { ...pointer.value, active: false, virtual: false };
  }, 900);
}
function dotStyle(row: number, col: number) {
  const p = pointer.value;
  if (!p.active || reduced.value) return {};
  const w = padW.value;
  const cx = 14 + (col + 0.5) * ((w - 28) / colsSafe.value);
  const cy = 27 + row * 26;
  const dx = p.x - cx;
  const dy = p.y - cy;
  const d = Math.sqrt(dx * dx + dy * dy);
  const pull = Math.max(0, 1 - d / 62);
  if (!pull) return {};
  // 平滑衰减：越近位移、放大和亮度越明显。
  const ease = pull * pull * (3 - 2 * pull);
  const k = d > 0.001 ? (ease * 14) / d : 0;
  return {
    transform:
      "translate(" +
      (dx * k).toFixed(2) +
      "px," +
      (dy * k).toFixed(2) +
      "px) scale(" +
      (1 + ease * 1.05).toFixed(3) +
      ")",
    opacity: (0.42 + ease * 0.58).toFixed(3),
  };
}

const showRing = computed(() => pointer.value.active && !reduced.value);
const ringStyle = computed(() => ({
  transform:
    "translate(" + pointer.value.x.toFixed(1) + "px," + pointer.value.y.toFixed(1) + "px)",
}));
const stateText = computed(() => {
  if (props.disabled) return "已停用";
  if (reduced.value) return "已减少动效";
  if (!pointer.value.active) return "点阵归位";
  return pointer.value.virtual ? "虚拟指针已就位" : "磁吸中";
});
const hint = computed(() => {
  if (props.disabled) return "已停用，点阵保持静止。";
  if (reduced.value) return "已减少动效：点阵保持静止，不跟随指针或按键。";
  return "移动指针或点击点阵吸引圆点；聚焦后用方向键移动虚拟指针，Esc 释放，空格从中心波动。";
});
const ariaLabel = computed(
  () => labelText.value + "，跟随指针吸引圆点；方向键移动虚拟指针，Esc 释放",
);

function keys(e: KeyboardEvent) {
  if (props.disabled || reduced.value) return;
  const k = e.key;
  if (k === "Escape") {
    e.preventDefault();
    stop();
    return;
  }
  measure();
  const w = padW.value;
  const h = padH.value;
  if (k === " " || k === "Enter") {
    e.preventDefault();
    pulse(w / 2, h / 2);
    return;
  }
  if (k === "Home") {
    e.preventDefault();
    stop();
    return;
  }
  let dx = 0;
  let dy = 0;
  if (k === "ArrowLeft") dx = -16;
  else if (k === "ArrowRight") dx = 16;
  else if (k === "ArrowUp") dy = -16;
  else if (k === "ArrowDown") dy = 16;
  else return;
  e.preventDefault();
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
  const baseX = pointer.value.active ? pointer.value.x : w / 2;
  const baseY = pointer.value.active ? pointer.value.y : h / 2;
  pointer.value = {
    x: clamp(baseX + dx, 0, w),
    y: clamp(baseY + dy, 0, h),
    active: true,
    virtual: true,
  };
}
function templateKey(e: KeyboardEvent) {
  // H5（Vue 与 uni-app 两端）由原生 keydown 监听处理；模板事件只服务非 H5 端。
  if (!h5) keys(e);
}
function blur() {
  if (pointer.value.virtual) stop();
}
function tap() {
  if (props.disabled || reduced.value) return;
  // 刚发生指针交互时忽略随后的模板 click（uni-app 的 click 事件没有原生 detail 数字）。
  if (h5 && Date.now() - lastPointerAt < 900) return;
  measure();
  pulse(padW.value / 2, padH.value / 2);
}

function measure() {
  // #ifdef H5
  if (padEl && padEl.offsetWidth && padEl.offsetHeight) {
    size.value = { w: padEl.offsetWidth, h: padEl.offsetHeight };
  }
  // #endif
}
function place(ev: { clientX: number; clientY: number }) {
  // #ifdef H5
  if (!padEl || props.disabled || reduced.value) return;
  lastPointerAt = Date.now();
  const box = padEl.getBoundingClientRect();
  if (!box.width || !box.height) return;
  measure();
  const sx = padEl.offsetWidth / box.width;
  const sy = padEl.offsetHeight / box.height;
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
  pointer.value = {
    x: clamp((ev.clientX - box.left) * sx, 0, padEl.offsetWidth),
    y: clamp((ev.clientY - box.top) * sy, 0, padEl.offsetHeight),
    active: true,
    virtual: false,
  };
  // #endif
}
function down(ev: PointerEvent) {
  // #ifdef H5
  if (props.disabled || !ev.isPrimary || ev.button !== 0 || reduced.value) return;
  place(ev);
  // #endif
}
function move(ev: PointerEvent) {
  // #ifdef H5
  if (!ev.isPrimary || props.disabled || reduced.value) return;
  queued = { clientX: ev.clientX, clientY: ev.clientY };
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const q = queued;
    queued = null;
    if (q) place(q);
  });
  // #endif
}
function leave(ev: PointerEvent) {
  // 鼠标离开立即回弹；触屏在抬起后再停留片刻，让点击也看得到聚集。
  lastPointerAt = Date.now();
  if (ev.pointerType === "mouse") stop();
}
function up(ev: PointerEvent) {
  lastPointerAt = Date.now();
  if (ev.pointerType === "mouse" || !pointer.value.active || props.disabled) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = undefined;
    pointer.value = { ...pointer.value, active: false, virtual: false };
  }, 650);
}
function cancel() {
  lastPointerAt = Date.now();
  stop();
}
function motion(e: MediaQueryListEvent) {
  reduced.value = e.matches;
  if (e.matches) stop();
}

watch([rowsSafe, colsSafe], () => {
  stop();
  size.value = { w: 0, h: 0 };
});
watch(
  () => props.disabled,
  (off) => {
    if (off) stop();
  },
);

onMounted(() => {
  // #ifdef H5
  h5 = true;
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.value = mq.matches;
    mq.addEventListener("change", motion);
  }
  const r: unknown = root.value;
  const host = r && typeof r === "object" && "$el" in r ? (r as { $el?: unknown }).$el : r;
  if (host instanceof HTMLElement) {
    const p = host.querySelector(".hx-magnet-pad");
    if (p instanceof HTMLElement) {
      padEl = p;
      p.addEventListener("pointerdown", down);
      p.addEventListener("pointermove", move);
      p.addEventListener("pointerleave", leave);
      p.addEventListener("pointerup", up);
      p.addEventListener("pointercancel", cancel);
      p.addEventListener("keydown", keys);
      measure();
    }
  }
  // #endif
});
onBeforeUnmount(() => {
  stop();
  // #ifdef H5
  if (mq) mq.removeEventListener("change", motion);
  if (padEl) {
    padEl.removeEventListener("pointerdown", down);
    padEl.removeEventListener("pointermove", move);
    padEl.removeEventListener("pointerleave", leave);
    padEl.removeEventListener("pointerup", up);
    padEl.removeEventListener("pointercancel", cancel);
    padEl.removeEventListener("keydown", keys);
    padEl = null;
  }
  // #endif
});
</script>
