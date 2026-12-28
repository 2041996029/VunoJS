<template>
  <view ref="root" class="hx-merge" :class="{ 'hx-merge-disabled': disabled }">
    <view class="hx-merge-head">
      <text class="hx-merge-label">{{ labelText }}</text>
      <text class="hx-merge-state" role="status">{{ stateText }}</text>
    </view>
    <view class="hx-merge-pad" role="group" :aria-label="labelText">
      <view
        v-for="n in necks"
        :key="n.key"
        class="hx-merge-neck"
        :style="n.style"
        aria-hidden="true"
      />
      <view
        v-for="(p, i) in pos"
        :key="i"
        class="hx-merge-drop"
        :class="[
          i === 0 ? 'hx-merge-big' : i === 1 ? 'hx-merge-small' : 'hx-merge-tiny',
          {
            'hx-merge-grow-1': i === 0 && mergedCount === 1,
            'hx-merge-grow-2': i === 0 && mergedCount >= 2,
            'hx-merge-gone': i > 0 && merged[i],
            'hx-merge-dragging': dragging === i,
          },
        ]"
        :style="{ left: (p.x * 100).toFixed(2) + '%', top: (p.y * 100).toFixed(2) + '%' }"
        role="button"
        :tabindex="disabled || merged[i] ? -1 : 0"
        :aria-label="dropLabel(i)"
        :aria-hidden="merged[i] ? 'true' : undefined"
        :aria-disabled="disabled ? 'true' : undefined"
        @keydown="templateKey($event, i)"
      >
        <view class="hx-merge-gloss" aria-hidden="true" />
      </view>
    </view>
    <text class="hx-merge-hint">{{ hint }}</text>
    <view class="hx-merge-actions">
      <button type="button" class="hx-btn hx-merge-btn" :disabled="disabled" @click="mergeAll">
        全部融合
      </button>
      <button type="button" class="hx-btn hx-merge-btn" :disabled="disabled" @click="reset">
        还原水滴
      </button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label?: string;
  disabled?: boolean;
}>();
const emit = defineEmits<{ merge: [merged: boolean] }>();
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

type Drop = { x: number; y: number };
const HOME: Drop[] = [
  { x: 0.56, y: 0.58 },
  { x: 0.2, y: 0.28 },
  { x: 0.8, y: 0.24 },
];
// 与样式中的直径（86 / 54 / 44px）一致，用于命中测试与融合距离。
const RADIUS = [43, 27, 22];
const MERGE = [0, 50, 46];
const NAMES = ["大水滴", "小水滴一", "小水滴二"];

const labelText = computed(() => props.label || "融合水滴");
const root = ref<unknown>(null);
const pos = ref<Drop[]>(HOME.map((p) => ({ ...p })));
const merged = ref<boolean[]>([false, false, false]);
const dragging = ref(-1);
const size = ref({ w: 300, h: 228 });
const mergedCount = computed(() => merged.value.filter(Boolean).length);

let h5 = false;
let padEl: HTMLElement | null = null;
let bigEl: HTMLElement | null = null;
let dropEls: HTMLElement[] = [];
let dropKeyHandlers: ((ev: KeyboardEvent) => void)[] = [];
let drag: { i: number; pointerId: number; offX: number; offY: number } | null = null;

const stateText = computed(() => {
  if (props.disabled) return "已停用";
  if (mergedCount.value >= 2) return "已全部融合为一滴";
  if (mergedCount.value === 1) return "已融合 1 / 2 滴";
  return "两滴分立，拖近试试";
});
const hint = computed(() => {
  if (props.disabled) return "已停用，水滴保持当前位置。";
  return "拖动任意水滴；把小水滴拖近大水滴，靠近时先连成水桥再融合。聚焦水滴后也可用方向键移动、回车吸附。";
});
const necks = computed(() => {
  const out: { key: string; style: Record<string, string> }[] = [];
  const w = size.value.w;
  const h = size.value.h;
  const big = pos.value[0];
  for (let i = 1; i < 3; i++) {
    if (merged.value[i]) continue;
    const dx = (pos.value[i].x - big.x) * w;
    const dy = (pos.value[i].y - big.y) * h;
    const d = Math.sqrt(dx * dx + dy * dy);
    const near = MERGE[i] * 1.95;
    if (d >= near || d < 2) continue;
    const t = Math.max(0, Math.min(1, 1 - (d - MERGE[i]) / (near - MERGE[i])));
    out.push({
      key: "neck-" + i,
      style: {
        left: (big.x * 100).toFixed(2) + "%",
        top: (big.y * 100).toFixed(2) + "%",
        width: Math.max(2, d - 16).toFixed(1) + "px",
        transform: "rotate(" + ((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1) + "deg)",
        opacity: (0.18 + t * 0.62).toFixed(2),
      },
    });
  }
  return out;
});

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}
function dropLabel(i: number) {
  if (merged.value[i]) return NAMES[i] + "，已融入大水滴";
  if (i === 0) {
    return (
      "大水滴" +
      (mergedCount.value ? "，已融合 " + mergedCount.value + " 颗小水滴" : "") +
      "，可拖动，方向键移动"
    );
  }
  return NAMES[i] + "，可拖动，方向键移动，回车或空格吸附到大水滴";
}
function measure() {
  // #ifdef H5
  if (padEl) {
    const box = padEl.getBoundingClientRect();
    if (box.width && box.height) size.value = { w: box.width, h: box.height };
  }
  // #endif
}
function focusBig() {
  nextTick(() => {
    // #ifdef H5
    bigEl?.focus();
    // #endif
  });
}
function checkMerge() {
  const before = merged.value.some(Boolean);
  const w = size.value.w;
  const h = size.value.h;
  const big = pos.value[0];
  for (let i = 1; i < 3; i++) {
    if (merged.value[i]) continue;
    const dx = (pos.value[i].x - big.x) * w;
    const dy = (pos.value[i].y - big.y) * h;
    if (Math.sqrt(dx * dx + dy * dy) <= MERGE[i]) merged.value[i] = true;
  }
  if (drag && drag.i > 0 && merged.value[drag.i]) {
    drag = null;
    dragging.value = -1;
  }
  if (merged.value.some(Boolean) !== before) {
    emit("merge", true);
    focusBig();
  }
}
function mergeInto(i: number, moveFirst: boolean) {
  if (props.disabled || i === 0 || merged.value[i]) return;
  const before = merged.value.some(Boolean);
  if (moveFirst) pos.value[i] = { x: pos.value[0].x, y: pos.value[0].y };
  merged.value[i] = true;
  if (merged.value.some(Boolean) !== before) emit("merge", true);
  focusBig();
}
function mergeAll() {
  if (props.disabled) return;
  const before = merged.value.some(Boolean);
  drag = null;
  dragging.value = -1;
  const big = pos.value[0];
  for (let i = 1; i < 3; i++) {
    if (merged.value[i]) continue;
    pos.value[i] = { x: big.x, y: big.y };
    merged.value[i] = true;
  }
  if (merged.value.some(Boolean) !== before) emit("merge", true);
}
function reset() {
  if (props.disabled) return;
  const before = merged.value.some(Boolean);
  drag = null;
  dragging.value = -1;
  pos.value = HOME.map((p) => ({ ...p }));
  merged.value = [false, false, false];
  if (before) emit("merge", false);
}
function keys(e: KeyboardEvent, i: number) {
  if (props.disabled || merged.value[i]) return;
  const k = e.key;
  if (k === "Enter" || k === " ") {
    e.preventDefault();
    if (i > 0) mergeInto(i, true);
    return;
  }
  if (k === "Home") {
    e.preventDefault();
    reset();
    return;
  }
  let dx = 0;
  let dy = 0;
  if (k === "ArrowLeft") dx = -1;
  else if (k === "ArrowRight") dx = 1;
  else if (k === "ArrowUp") dy = -1;
  else if (k === "ArrowDown") dy = 1;
  else return;
  e.preventDefault();
  measure();
  const step = 16;
  const p = pos.value[i];
  pos.value[i] = {
    x: clamp(p.x + (dx * step) / size.value.w, 0.08, 0.92),
    y: clamp(p.y + (dy * step) / size.value.h, 0.1, 0.9),
  };
  checkMerge();
}
function templateKey(e: KeyboardEvent, i: number) {
  // H5 的水滴键盘交互走原生 keydown 监听（真实 KeyboardEvent）；模板事件服务非 H5 端。
  if (!h5) keys(e, i);
}

function local(ev: { clientX: number; clientY: number }) {
  // #ifdef H5
  if (!padEl) return null;
  const box = padEl.getBoundingClientRect();
  if (!box.width || !box.height) return null;
  size.value = { w: box.width, h: box.height };
  return { x: ev.clientX - box.left, y: ev.clientY - box.top, w: box.width, h: box.height };
  // #endif
  return null;
}
function down(ev: PointerEvent) {
  // #ifdef H5
  if (props.disabled || !ev.isPrimary || ev.button !== 0 || !padEl) return;
  const p = local(ev);
  if (!p) return;
  let pick = -1;
  let best = Infinity;
  for (let i = 0; i < 3; i++) {
    if (merged.value[i]) continue;
    const cx = pos.value[i].x * p.w;
    const cy = pos.value[i].y * p.h;
    const dx = p.x - cx;
    const dy = p.y - cy;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d <= RADIUS[i] + 12 && d < best) {
      best = d;
      pick = i;
    }
  }
  if (pick < 0) return;
  drag = {
    i: pick,
    pointerId: ev.pointerId,
    offX: p.x - pos.value[pick].x * p.w,
    offY: p.y - pos.value[pick].y * p.h,
  };
  dragging.value = pick;
  try {
    padEl.setPointerCapture(ev.pointerId);
  } catch {
    /* 指针可能已经结束 */
  }
  // #endif
}
function move(ev: PointerEvent) {
  // #ifdef H5
  if (!drag || ev.pointerId !== drag.pointerId || props.disabled) return;
  const p = local(ev);
  if (!p) return;
  pos.value[drag.i] = {
    x: clamp((p.x - drag.offX) / p.w, 0.08, 0.92),
    y: clamp((p.y - drag.offY) / p.h, 0.1, 0.9),
  };
  checkMerge();
  // #endif
}
function release(ev: PointerEvent) {
  if (drag && drag.pointerId === ev.pointerId) {
    drag = null;
    dragging.value = -1;
  }
}

watch(
  () => props.disabled,
  (off) => {
    if (!off) return;
    // #ifdef H5
    if (drag && padEl) {
      try {
        padEl.releasePointerCapture(drag.pointerId);
      } catch {
        /* 已释放 */
      }
    }
    // #endif
    drag = null;
    dragging.value = -1;
  },
);

onMounted(() => {
  // #ifdef H5
  h5 = true;
  const r: unknown = root.value;
  const host = r && typeof r === "object" && "$el" in r ? (r as { $el?: unknown }).$el : r;
  if (host instanceof HTMLElement) {
    const p = host.querySelector(".hx-merge-pad");
    if (p instanceof HTMLElement) {
      padEl = p;
      dropEls = Array.from(host.querySelectorAll(".hx-merge-drop")).filter(
        (el): el is HTMLElement => el instanceof HTMLElement,
      );
      bigEl = dropEls[0] ?? null;
      dropKeyHandlers = dropEls.map((el, i) => {
        const handler = (ev: KeyboardEvent) => keys(ev, i);
        el.addEventListener("keydown", handler);
        return handler;
      });
      p.addEventListener("pointerdown", down);
      p.addEventListener("pointermove", move);
      p.addEventListener("pointerup", release);
      p.addEventListener("pointercancel", release);
      p.addEventListener("lostpointercapture", release);
      measure();
    }
  }
  // #endif
});
onBeforeUnmount(() => {
  // #ifdef H5
  dropEls.forEach((el, i) => {
    const handler = dropKeyHandlers[i];
    if (handler) el.removeEventListener("keydown", handler);
  });
  dropKeyHandlers = [];
  if (padEl) {
    if (drag) {
      try {
        padEl.releasePointerCapture(drag.pointerId);
      } catch {
        /* 已释放 */
      }
    }
    padEl.removeEventListener("pointerdown", down);
    padEl.removeEventListener("pointermove", move);
    padEl.removeEventListener("pointerup", release);
    padEl.removeEventListener("pointercancel", release);
    padEl.removeEventListener("lostpointercapture", release);
    padEl = null;
  }
  // #endif
  drag = null;
  bigEl = null;
  dropEls = [];
});
</script>
