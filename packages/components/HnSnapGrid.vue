<template>
  <view class="hx-snap" :class="{ 'hx-snap-disabled': disabled }">
    <view class="hx-snap-head">
      <text class="hx-snap-title">{{ title }}</text>
      <text class="hx-snap-readout" role="status" aria-live="polite"
        >第 {{ placedRow + 1 }} 行 · 第 {{ placedCol + 1 }} 列</text
      >
    </view>
    <view class="hx-snap-frame">
      <view
        ref="root"
        class="hx-snap-board"
        :style="{ gridTemplateColumns: 'repeat(' + cols + ', minmax(0, 1fr))' }"
      >
        <view
          v-for="i in total"
          :key="i"
          class="hx-snap-cell"
          :class="{ 'hx-snap-cell-hot': i - 1 === hot }"
          :style="{
            gridColumn: String(((i - 1) % cols) + 1),
            gridRow: String(Math.floor((i - 1) / cols) + 1),
          }"
          aria-hidden="true"
        />
        <view
          class="hx-snap-tile"
          :class="{ 'hx-snap-tile-drag': dragging, 'hx-snap-tile-move': animated }"
          :style="{
            gridColumn: String(placedCol + 1),
            gridRow: String(placedRow + 1),
            transform: 'translate(' + offset.x + 'px,' + offset.y + 'px)',
          }"
          role="button"
          :tabindex="disabled ? -1 : 0"
          :aria-disabled="disabled ? 'true' : undefined"
          aria-roledescription="可移动方块"
          :aria-label="tileLabel"
          @keydown="onKey"
        >
          <view class="hx-snap-grip" aria-hidden="true">
            <view v-for="d in 4" :key="d" class="hx-snap-dot" />
          </view>
        </view>
      </view>
    </view>
    <text class="hx-snap-hint">拖动方块或按方向键逐格移动；Home / End 跳到首尾格。</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  modelValue?: number;
  cols?: number;
  rows?: number;
  label?: string;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: number] }>();

/** 与 .hx-snap-board 的 gap 保持一致；用于把位移换算成格子。 */
const GAP = 8;

const root = ref<unknown>(null);
const title = computed(() => props.label || "吸附网格");

function clampInt(value: number | undefined, fallback: number, lo: number, hi: number) {
  const n = Math.trunc(Number(value));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : fallback;
}
const cols = computed(() => clampInt(props.cols, 3, 1, 6));
const rows = computed(() => clampInt(props.rows, 3, 1, 6));
const total = computed(() => cols.value * rows.value);

function clampIndex(value: number) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return 0;
  return Math.min(total.value - 1, Math.max(0, n));
}
const cell = computed(() => clampIndex(Number(props.modelValue ?? 0)));
/** 松手到父级回写之间的临时落点；父级改写 modelValue 或动画结束后清空。 */
const landing = ref<number | null>(null);
const placed = computed(() => (landing.value === null ? cell.value : clampIndex(landing.value)));
const placedCol = computed(() => placed.value % cols.value);
const placedRow = computed(() => Math.floor(placed.value / cols.value));

const dragging = ref(false);
const animated = ref(false);
const hot = ref<number | null>(null);
const offset = ref({ x: 0, y: 0 });

const tileLabel = computed(
  () =>
    title.value +
    "：第 " +
    (placedRow.value + 1) +
    " 行第 " +
    (placedCol.value + 1) +
    " 列，共 " +
    total.value +
    " 格。方向键逐格移动，Home 与 End 跳到首尾。",
);

function motionOK() {
  // #ifdef H5
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  // #endif
  return true;
}

function hostEl(node: unknown): HTMLElement | null {
  // #ifdef H5
  const el =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  return el instanceof HTMLElement ? el : null;
  // #endif
  return null;
}

/** 只在 H5 量测真实格距；微信端没有 DOM 时返回 0，由网格布局直接落位。 */
function pitchPx() {
  // #ifdef H5
  const host = hostEl(root.value);
  const board = host
    ? host.matches(".hx-snap-board")
      ? host
      : host.querySelector(".hx-snap-board")
    : null;
  if (board instanceof HTMLElement) {
    const width = board.getBoundingClientRect().width;
    const pitch = (width - GAP * (cols.value - 1)) / cols.value;
    if (pitch > 0) return pitch;
  }
  // #endif
  return 0;
}

let settleTimer: ReturnType<typeof setTimeout> | undefined;
let stepTimer: ReturnType<typeof setTimeout> | undefined;

function clearTimers() {
  if (stepTimer !== undefined) {
    clearTimeout(stepTimer);
    stepTimer = undefined;
  }
  if (settleTimer !== undefined) {
    clearTimeout(settleTimer);
    settleTimer = undefined;
  }
}

/** 把 tiles 的网格落点改到 next，并让视觉从 (fromX, fromY) 平滑收进新格子。 */
function land(target: number, fromX = 0, fromY = 0) {
  clearTimers();
  const next = clampIndex(target);
  const old = placed.value;
  const oc = old % cols.value;
  const or = Math.floor(old / cols.value);
  const nc = next % cols.value;
  const nr = Math.floor(next / cols.value);
  dragging.value = false;
  hot.value = null;
  landing.value = next;
  const measured = pitchPx();
  const step = measured > 0 ? measured + GAP : 0;
  // 网格换格后，用相对新格子的位移抵消跳变，再过渡回 0。
  const dx = fromX + (oc - nc) * step;
  const dy = fromY + (or - nr) * step;
  if (next !== old) emit("update:modelValue", next);
  if (!motionOK() || step <= 0 || (dx === 0 && dy === 0)) {
    animated.value = false;
    offset.value = { x: 0, y: 0 };
    settleTimer = setTimeout(() => {
      settleTimer = undefined;
      landing.value = null;
    }, 80);
    return;
  }
  animated.value = false;
  offset.value = { x: dx, y: dy };
  stepTimer = setTimeout(() => {
    stepTimer = undefined;
    animated.value = true;
    offset.value = { x: 0, y: 0 };
    settleTimer = setTimeout(() => {
      settleTimer = undefined;
      landing.value = null;
      animated.value = false;
    }, 360);
  }, 30);
}

function handleKey(e: { key?: string; preventDefault?: () => void }) {
  if (props.disabled) return;
  const key = e.key || "";
  const cur = placed.value;
  const c = cur % cols.value;
  const r = Math.floor(cur / cols.value);
  let tc = c;
  let tr = r;
  if (key === "ArrowLeft") tc = c - 1;
  else if (key === "ArrowRight") tc = c + 1;
  else if (key === "ArrowUp") tr = r - 1;
  else if (key === "ArrowDown") tr = r + 1;
  else if (key === "Home") {
    tc = 0;
    tr = 0;
  } else if (key === "End") {
    tc = cols.value - 1;
    tr = rows.value - 1;
  } else return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  tc = Math.min(cols.value - 1, Math.max(0, tc));
  tr = Math.min(rows.value - 1, Math.max(0, tr));
  const target = tr * cols.value + tc;
  if (target === cur) return;
  land(target);
}

// 模板 keydown 仅用于非 H5 降级；H5 一律在 onMounted 里用原生 keydown。
function onKey(e: KeyboardEvent) {
  // #ifdef H5
  return;
  // #endif
  handleKey(e);
}
function onKeyNative(e: KeyboardEvent) {
  handleKey(e);
}

watch(
  () => props.modelValue,
  () => {
    if (!dragging.value) landing.value = null;
  },
);

/* H5 指针拖动：超出网格边界时用软阻尼，松手取最近格。 */
let tileEl: HTMLElement | null = null;
let pointerId: number | undefined;
let startX = 0;
let startY = 0;
let dragPitch = 0;
let baseCell = 0;

function resist(value: number, lo: number, hi: number) {
  if (value < lo) return lo - 20 * (1 - 1 / (1 + (lo - value) / 56));
  if (value > hi) return hi + 20 * (1 - 1 / (1 + (value - hi) / 56));
  return value;
}

function onDown(e: PointerEvent) {
  // #ifdef H5
  if (props.disabled || pointerId !== undefined) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  const pitch = pitchPx();
  if (pitch <= 0) return;
  clearTimers();
  pointerId = e.pointerId;
  baseCell = placed.value;
  landing.value = baseCell;
  dragPitch = pitch;
  startX = e.clientX;
  startY = e.clientY;
  hot.value = baseCell;
  animated.value = false;
  offset.value = { x: 0, y: 0 };
  dragging.value = true;
  try {
    tileEl?.setPointerCapture(e.pointerId);
  } catch {
    /* 指针捕获不可用时仍由 window 监听兜底 */
  }
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onCancel);
  e.preventDefault();
  // #endif
}

function onMove(e: PointerEvent) {
  // #ifdef H5
  if (pointerId !== e.pointerId || !dragging.value) return;
  const c = baseCell % cols.value;
  const r = Math.floor(baseCell / cols.value);
  const step = dragPitch + GAP;
  const x = resist(e.clientX - startX, -c * step, (cols.value - 1 - c) * step);
  const y = resist(e.clientY - startY, -r * step, (rows.value - 1 - r) * step);
  offset.value = { x: Math.round(x), y: Math.round(y) };
  const nc = Math.min(cols.value - 1, Math.max(0, c + Math.round(x / step)));
  const nr = Math.min(rows.value - 1, Math.max(0, r + Math.round(y / step)));
  hot.value = nr * cols.value + nc;
  e.preventDefault();
  // #endif
}

function detachPointer() {
  // #ifdef H5
  if (typeof window !== "undefined") {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onCancel);
  }
  if (pointerId !== undefined && tileEl && tileEl.hasPointerCapture(pointerId)) {
    try {
      tileEl.releasePointerCapture(pointerId);
    } catch {
      /* 已释放 */
    }
  }
  // #endif
  pointerId = undefined;
}

function onUp(e: PointerEvent) {
  // #ifdef H5
  if (pointerId !== e.pointerId) return;
  const c = baseCell % cols.value;
  const r = Math.floor(baseCell / cols.value);
  const step = dragPitch + GAP;
  const off = offset.value;
  const nc = Math.min(cols.value - 1, Math.max(0, c + Math.round(off.x / step)));
  const nr = Math.min(rows.value - 1, Math.max(0, r + Math.round(off.y / step)));
  detachPointer();
  land(nr * cols.value + nc, off.x, off.y);
  // #endif
}

function onCancel(e: PointerEvent) {
  // #ifdef H5
  if (pointerId !== e.pointerId) return;
  const off = offset.value;
  const back = baseCell;
  detachPointer();
  land(back, off.x, off.y);
  // #endif
}

onMounted(() => {
  // #ifdef H5
  const host = hostEl(root.value);
  tileEl = host ? host.querySelector<HTMLElement>(".hx-snap-tile") : null;
  tileEl?.addEventListener("pointerdown", onDown);
  tileEl?.addEventListener("keydown", onKeyNative);
  // #endif
});

onBeforeUnmount(() => {
  // #ifdef H5
  tileEl?.removeEventListener("pointerdown", onDown);
  tileEl?.removeEventListener("keydown", onKeyNative);
  // #endif
  detachPointer();
  clearTimers();
});
</script>
