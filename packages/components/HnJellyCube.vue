<template>
  <view ref="root" class="hx-jelly" :class="{ 'hx-jelly-disabled': disabled }">
    <view class="hx-jelly-head">
      <text class="hx-jelly-label">{{ labelText }}</text>
      <text class="hx-jelly-state" role="status">{{ stateText }}</text>
    </view>
    <view
      class="hx-jelly-pad"
      :class="{
        'hx-jelly-dragging': dragging,
        'hx-jelly-settle': settling,
        'hx-jelly-moving': dragging || kicking,
      }"
      :tabindex="disabled ? -1 : 0"
      role="application"
      :aria-label="ariaLabel"
      :aria-disabled="disabled ? 'true' : undefined"
      @keydown="templateKey"
      @click="tap"
    >
      <view class="hx-jelly-cube" :style="cubeStyle" aria-hidden="true">
        <view class="hx-jelly-surface">
          <view class="hx-jelly-gloss" />
        </view>
      </view>
      <text class="hx-jelly-note" aria-hidden="true">{{ note }}</text>
    </view>
    <text class="hx-jelly-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label?: string;
  disabled?: boolean;
}>();
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const labelText = computed(() => props.label || "果冻方块");
const root = ref<unknown>(null);
const pos = ref({ x: 0, y: 0 });
const stretch = ref(0);
const angle = ref(0);
const dragging = ref(false);
const kicking = ref(false);
const settling = ref(false);
const reduced = ref(false);

let h5 = false;
// H5 模板事件会被 uni-app 包装（click.detail 变成 {x,y}）；用原生指针时间区分指针点击与
// 辅助技术合成的 click，H5 的键盘交互统一走原生 keydown。
let lastPointerAt = 0;
let padEl: HTMLElement | null = null;
let cubeEl: HTMLElement | null = null;
let mq: MediaQueryList | undefined;
let drag: {
  id: number;
  sx: number;
  sy: number;
  startX: number;
  startY: number;
  baseX: number;
  baseY: number;
} | null = null;
let kickTimer: ReturnType<typeof setTimeout> | undefined;
let settleTimer: ReturnType<typeof setTimeout> | undefined;
let pushX = 0;
let pushY = 0;

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}
function stretchFor(x: number, y: number) {
  const d = Math.sqrt(x * x + y * y);
  return d < 0.5 ? 0 : Math.min(0.2, d / 240);
}
const cubeStyle = computed(() => {
  const s = reduced.value ? 0 : stretch.value;
  const a = angle.value;
  return {
    // 先转到位移方向，沿方向拉伸、垂直方向压扁，再转回；松手时角度保持不变，避免回位时自转。
    transform:
      "translate(" +
      pos.value.x.toFixed(2) +
      "px," +
      pos.value.y.toFixed(2) +
      "px) rotate(" +
      a.toFixed(2) +
      "deg) scale(" +
      (1 + s).toFixed(3) +
      "," +
      (1 - s * 0.62).toFixed(3) +
      ") rotate(" +
      (-a).toFixed(2) +
      "deg)",
  };
});
const stateText = computed(() => {
  if (props.disabled) return "已停用";
  if (dragging.value) return "拖动中";
  if (kicking.value) return "按键推动中";
  if (settling.value) return "回弹中";
  return reduced.value ? "已减少动效" : "停在中央";
});
const note = computed(() =>
  reduced.value ? "方向键移动 · Home 归位" : "按住拖动 · 松手回弹",
);
const hint = computed(() => {
  if (props.disabled) return "已停用，方块保持不动。";
  if (reduced.value)
    return "已减少动效：拖动直接跟随，松手立即归位；方向键直接移动方块，Home 或回车归位。";
  return "按住方块拖动，或按方向键推动；松手回弹到中央，Home 立即归位，回车或空格向上弹一下。";
});
const ariaLabel = computed(
  () => labelText.value + "，按住拖动或按方向键推动，松手回弹，Home 归位",
);

function padSize() {
  // #ifdef H5
  if (padEl && padEl.offsetWidth && padEl.offsetHeight) {
    return { w: padEl.offsetWidth, h: padEl.offsetHeight };
  }
  // #endif
  return { w: 288, h: 220 };
}
function clearTimers() {
  if (kickTimer) {
    clearTimeout(kickTimer);
    kickTimer = undefined;
  }
  if (settleTimer) {
    clearTimeout(settleTimer);
    settleTimer = undefined;
  }
}
function currentPos() {
  // #ifdef H5
  if (cubeEl && typeof getComputedStyle === "function") {
    const match = /matrix\(([^)]+)\)/.exec(getComputedStyle(cubeEl).transform || "");
    const p = match ? match[1].split(",").map(Number) : [];
    if (p.length === 6 && Number.isFinite(p[4]) && Number.isFinite(p[5])) {
      return { x: p[4], y: p[5] };
    }
  }
  // #endif
  return { x: pos.value.x, y: pos.value.y };
}
function settle() {
  if (reduced.value) return;
  if (settleTimer) {
    clearTimeout(settleTimer);
    settleTimer = undefined;
  }
  // 先移除再在下一拍加回，重复弹动时也能重新播放挤压关键帧。
  settling.value = false;
  settleTimer = setTimeout(() => {
    settling.value = true;
    settleTimer = setTimeout(() => {
      settling.value = false;
      settleTimer = undefined;
    }, 600);
  }, 16);
}
function recenter(snap = false) {
  clearTimers();
  drag = null;
  dragging.value = false;
  kicking.value = false;
  settling.value = false;
  pushX = 0;
  pushY = 0;
  pos.value = { x: 0, y: 0 };
  stretch.value = 0;
  if (!snap && !reduced.value) settle();
}
function kick(dx: number, dy: number) {
  if (props.disabled || dragging.value) return;
  if (reduced.value) {
    // 减少动效：方向键直接移动并停留，不做拉伸与回弹；Home / 回车归位。
    const { w, h } = padSize();
    const limX = Math.max(0, w / 2 - 42);
    const limY = Math.max(0, h / 2 - 42);
    pos.value = {
      x: clamp(pos.value.x + dx * 16, -limX, limX),
      y: clamp(pos.value.y + dy * 16, -limY, limY),
    };
    stretch.value = 0;
    return;
  }
  if (kickTimer) {
    clearTimeout(kickTimer);
    kickTimer = undefined;
  }
  if (settleTimer) {
    clearTimeout(settleTimer);
    settleTimer = undefined;
  }
  settling.value = false;
  kicking.value = true;
  pushX = clamp(pushX + dx * 12, -44, 44);
  pushY = clamp(pushY + dy * 12, -44, 44);
  pos.value = { x: pushX, y: pushY };
  stretch.value = stretchFor(pushX, pushY);
  if (pushX || pushY) angle.value = (Math.atan2(pushY, pushX) * 180) / Math.PI;
  kickTimer = setTimeout(() => {
    kickTimer = undefined;
    kicking.value = false;
    pos.value = { x: 0, y: 0 };
    stretch.value = 0;
    pushX = 0;
    pushY = 0;
    settle();
  }, 120);
}
function keys(e: KeyboardEvent) {
  if (props.disabled) return;
  const k = e.key;
  if (k === "ArrowLeft") {
    e.preventDefault();
    kick(-1, 0);
  } else if (k === "ArrowRight") {
    e.preventDefault();
    kick(1, 0);
  } else if (k === "ArrowUp") {
    e.preventDefault();
    kick(0, -1);
  } else if (k === "ArrowDown") {
    e.preventDefault();
    kick(0, 1);
  } else if (k === "Home" || k === "Escape") {
    e.preventDefault();
    recenter();
  } else if (k === " " || k === "Enter") {
    e.preventDefault();
    if (reduced.value) recenter();
    else kick(0, -1);
  }
}
function templateKey(e: KeyboardEvent) {
  if (!h5) keys(e);
}
function tap() {
  if (props.disabled) return;
  if (h5 && Date.now() - lastPointerAt < 900) return;
  kick(0, -1);
}
function endDrag() {
  lastPointerAt = Date.now();
  drag = null;
  dragging.value = false;
  pos.value = { x: 0, y: 0 };
  stretch.value = 0;
  if (!props.disabled && !reduced.value) settle();
}

function down(ev: PointerEvent) {
  // #ifdef H5
  if (props.disabled || !ev.isPrimary || ev.button !== 0 || !padEl) return;
  lastPointerAt = Date.now();
  clearTimers();
  settling.value = false;
  kicking.value = false;
  pushX = 0;
  pushY = 0;
  const base = currentPos();
  const box = padEl.getBoundingClientRect();
  if (!box.width || !box.height) return;
  drag = {
    id: ev.pointerId,
    sx: padEl.offsetWidth / box.width || 1,
    sy: padEl.offsetHeight / box.height || 1,
    startX: ev.clientX,
    startY: ev.clientY,
    baseX: base.x,
    baseY: base.y,
  };
  pos.value = base;
  angle.value = base.x || base.y ? (Math.atan2(base.y, base.x) * 180) / Math.PI : angle.value;
  dragging.value = true;
  try {
    padEl.setPointerCapture(ev.pointerId);
  } catch {
    /* 指针可能已经结束 */
  }
  // #endif
}
function move(ev: PointerEvent) {
  // #ifdef H5
  if (!drag || ev.pointerId !== drag.id || props.disabled || !padEl) return;
  lastPointerAt = Date.now();
  const dx = (ev.clientX - drag.startX) * drag.sx;
  const dy = (ev.clientY - drag.startY) * drag.sy;
  const limX = Math.max(0, padEl.offsetWidth / 2 - 42);
  const limY = Math.max(0, padEl.offsetHeight / 2 - 42);
  const x = clamp(drag.baseX + dx, -limX, limX);
  const y = clamp(drag.baseY + dy, -limY, limY);
  pos.value = { x, y };
  if (reduced.value) {
    stretch.value = 0;
    return;
  }
  stretch.value = stretchFor(x, y);
  if (x || y) angle.value = (Math.atan2(y, x) * 180) / Math.PI;
  // #endif
}
function up(ev: PointerEvent) {
  // #ifdef H5
  if (!drag || ev.pointerId !== drag.id) return;
  endDrag();
  // #endif
}
function cancel() {
  if (drag) endDrag();
}
function lost() {
  if (drag) endDrag();
}
function motion(e: MediaQueryListEvent) {
  reduced.value = e.matches;
  if (e.matches) recenter(true);
}

watch(
  () => props.disabled,
  (off) => {
    if (off) recenter(true);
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
    const p = host.querySelector(".hx-jelly-pad");
    const c = host.querySelector(".hx-jelly-cube");
    if (p instanceof HTMLElement) {
      padEl = p;
      if (c instanceof HTMLElement) cubeEl = c;
      p.addEventListener("pointerdown", down);
      p.addEventListener("pointermove", move);
      p.addEventListener("pointerup", up);
      p.addEventListener("pointercancel", cancel);
      p.addEventListener("lostpointercapture", lost);
      p.addEventListener("keydown", keys);
    }
  }
  // #endif
});
onBeforeUnmount(() => {
  clearTimers();
  // #ifdef H5
  if (mq) mq.removeEventListener("change", motion);
  if (padEl) {
    if (drag) {
      try {
        padEl.releasePointerCapture(drag.id);
      } catch {
        /* 已释放 */
      }
    }
    padEl.removeEventListener("pointerdown", down);
    padEl.removeEventListener("pointermove", move);
    padEl.removeEventListener("pointerup", up);
    padEl.removeEventListener("pointercancel", cancel);
    padEl.removeEventListener("lostpointercapture", lost);
    padEl.removeEventListener("keydown", keys);
    padEl = null;
  }
  cubeEl = null;
  drag = null;
  // #endif
});
</script>
