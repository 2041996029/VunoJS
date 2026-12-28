<template>
  <view class="hx-odo" :class="{ 'hx-odo-disabled': disabled }">
    <view class="hx-odo-head">
      <text class="hx-odo-label">{{ label }}</text>
      <text class="hx-odo-meta" aria-hidden="true"
        >范围 {{ lowValue }} 至 {{ highValue }} · 步进 {{ strideText }}</text
      >
    </view>
    <view class="hx-odo-row">
      <button
        ref="decRef"
        type="button"
        role="button"
        class="hx-odo-btn hx-odo-dec"
        :class="{
          'hx-odo-btn-pressing': pressing === -1,
          'hx-odo-btn-edge': atMin,
          'hx-odo-btn-off': disabled,
        }"
        :disabled="disabled"
        :tabindex="disabled ? -1 : 0"
        :aria-disabled="disabled ? 'true' : undefined"
        :aria-label="label + ' 减少'"
        @click="onClickFallback(-1)"
        @keydown="onStepKeyFallback(-1, $event)"
        @touchstart="onTouchStartFallback(-1)"
        @touchend="onTouchEndFallback(-1)"
        @touchcancel="onTouchCancelFallback(-1)"
        @contextmenu="onContextMenuFallback"
      >
        −
      </button>
      <view
        ref="reelRef"
        class="hx-odo-reel"
        role="spinbutton"
        :tabindex="disabled ? -1 : 0"
        :aria-label="label"
        :aria-valuemin="lowValue"
        :aria-valuemax="highValue"
        :aria-valuenow="currentValue"
        :aria-valuetext="valueText"
        :aria-disabled="disabled ? 'true' : undefined"
        @keydown="onKeydownFallback"
      >
        <view :key="nudgeKey" class="hx-odo-roll" :class="nudgeClass" aria-hidden="true">
          <text v-if="currentValue < 0" class="hx-odo-sign">−</text>
          <view v-for="(col, index) in cols" :key="index" class="hx-odo-col">
            <view
              class="hx-odo-strip"
              :class="{ 'hx-odo-strip-snap': col.snap }"
              :style="{ transform: stripStyle(col) }"
              @transitionend="settle(col)"
            >
              <text v-for="(cell, ci) in cells" :key="ci" class="hx-odo-cell">{{ cell }}</text>
            </view>
          </view>
        </view>
        <view class="hx-odo-fade hx-odo-fade-top" aria-hidden="true" />
        <view class="hx-odo-fade hx-odo-fade-bottom" aria-hidden="true" />
      </view>
      <button
        ref="incRef"
        type="button"
        role="button"
        class="hx-odo-btn hx-odo-inc"
        :class="{
          'hx-odo-btn-pressing': pressing === 1,
          'hx-odo-btn-edge': atMax,
          'hx-odo-btn-off': disabled,
        }"
        :disabled="disabled"
        :tabindex="disabled ? -1 : 0"
        :aria-disabled="disabled ? 'true' : undefined"
        :aria-label="label + ' 增加'"
        @click="onClickFallback(1)"
        @keydown="onStepKeyFallback(1, $event)"
        @touchstart="onTouchStartFallback(1)"
        @touchend="onTouchEndFallback(1)"
        @touchcancel="onTouchCancelFallback(1)"
        @contextmenu="onContextMenuFallback"
      >
        +
      </button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
  }>(),
  { min: 0, max: 99, step: 1 },
);
const emit = defineEmits<{ "update:modelValue": [value: number] }>();

// uni H5 会把内置组件上的模板事件包装成普通对象；H5 的长按、键盘与滚轮交互
// 通过 onMounted 里绑定到真实 DOM 的原生监听实现，模板事件只用于非 H5 降级。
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

// 每位数字是一条纵向长带（59 格，中心 0–9）：位置 -19…39 让进位/退位与连续按压都有余量。
// CSS 里 .hx-odo-cell 的高度必须与 CELL 保持一致。
const CELL = 54;
const OFFSET = 19;
const CELL_COUNT = 59;
const MIN_POS = -OFFSET;
const MAX_POS = CELL_COUNT - OFFSET - 1;
const cells = Array.from({ length: CELL_COUNT }, (_, i) =>
  String(((((i - OFFSET) % 10) + 10) % 10)),
);

type Col = { digit: number; pos: number; snap: boolean };

// 整数计数器：min/max/step 四舍五入后至少为 1；任何范围都保留 max 作为最后一档。
const grid = computed(() => {
  const rawMin = Number(props.min);
  const rawMax = Number(props.max);
  const rawStep = Number(props.step);
  let low = Number.isFinite(rawMin) ? Math.round(rawMin) : 0;
  let high = Number.isFinite(rawMax) ? Math.round(rawMax) : 99;
  if (high < low) {
    const swap = low;
    low = high;
    high = swap;
  }
  const span = high - low;
  let stride = Number.isFinite(rawStep) ? Math.round(rawStep) : 1;
  if (stride < 1) stride = 1;
  if (span > 0 && stride > span) stride = span;
  let count = span <= 0 ? 1 : Math.floor(span / stride) + 1;
  if (count > 1000) {
    stride = Math.ceil(span / 999);
    count = Math.floor(span / stride) + 1;
  }
  const stops: number[] = [];
  for (let i = 0; i < count; i++) stops.push(low + i * stride);
  if (span > 0 && stops[stops.length - 1] !== high) stops.push(high);
  return { stride, stops };
});
const stops = computed(() => grid.value.stops);
const lowValue = computed(() => stops.value[0] ?? 0);
const highValue = computed(() => stops.value[stops.value.length - 1] ?? 0);
const strideText = computed(() => grid.value.stride);
const pageJump = computed(() => {
  const last = stops.value.length - 1;
  return Math.max(1, Math.min(Math.max(0, last), Math.max(2, Math.round(last / 10))));
});

// 外部值落点吸附到最近档；受控优先，父级暂未回写时用 draft 保持即时反馈。
const rawIndex = computed(() => {
  const list = stops.value;
  const raw = Number(props.modelValue);
  if (list.length === 0 || !Number.isFinite(raw)) return 0;
  let best = 0;
  let gap = Infinity;
  for (let i = 0; i < list.length; i++) {
    const distance = Math.abs(list[i] - raw);
    if (distance < gap) {
      gap = distance;
      best = i;
    }
  }
  return best;
});
const draftIndex = ref<number | null>(null);
const activeIndex = computed(() => {
  const last = stops.value.length - 1;
  return Math.min(Math.max(0, last), Math.max(0, draftIndex.value ?? rawIndex.value));
});
const currentValue = computed(() => stops.value[activeIndex.value] ?? 0);
const valueText = computed(() => String(currentValue.value));
const atMin = computed(() => activeIndex.value <= 0);
const atMax = computed(() => activeIndex.value >= stops.value.length - 1);
const width = computed(() =>
  Math.max(
    2,
    String(Math.abs(highValue.value)).length,
    String(Math.abs(lowValue.value)).length,
  ),
);
const digits = computed(() => {
  const text = String(Math.abs(currentValue.value)).padStart(width.value, "0");
  return text.split("").map(Number);
});

function buildCols(nums: number[]): Col[] {
  return nums.map((digit) => ({ digit, pos: digit, snap: false }));
}
const cols = ref<Col[]>(buildCols(digits.value));

function stripStyle(col: Col) {
  return "translateY(" + -(col.pos + OFFSET) * CELL + "px)";
}
// 一次滚动结束后把长带无声复位到 0–9：位置 10 与 0 显示同一数字，所以视觉不跳。
// snap 类在同一帧关闭 transition，下一帧再恢复，避免复位过程被动画出来。
// 不比较 event.target / currentTarget：uni H5 会把内置组件上的模板事件包装成普通对象，
// 其中 target 并非 DOM 引用；每条长带只过渡 transform，子节点没有过渡，因此直接结算即可。
function settle(col: Col) {
  if (col.pos === col.digit) return;
  col.snap = true;
  col.pos = col.digit;
  nextTick(() => {
    col.snap = false;
  });
}

let prevValue = currentValue.value;
watch([currentValue, width], ([next, nextWidth]) => {
  // 数字带展示的是绝对值；负值区间按绝对值增减决定滚动方向，符号单独显示。
  const rising = Math.abs(next) > Math.abs(prevValue);
  const nextDigits = String(Math.abs(next))
    .padStart(nextWidth, "0")
    .split("")
    .map(Number);
  if (cols.value.length !== nextDigits.length) {
    cols.value = buildCols(nextDigits);
  } else {
    for (let i = 0; i < nextDigits.length; i++) {
      const col = cols.value[i];
      const target = nextDigits[i];
      const baseDigit = ((col.pos % 10) + 10) % 10;
      if (target === baseDigit) continue;
      // 递增时向上滚、递减时向下滚；跨 9→0 / 0→9 时继续同向进位或退位。
      let to = rising
        ? col.pos + ((target - baseDigit + 10) % 10)
        : col.pos - ((baseDigit - target + 10) % 10);
      if (to > MAX_POS || to < MIN_POS) {
        to = rising
          ? target + (target < baseDigit ? 10 : 0)
          : target - (target > baseDigit ? 10 : 0);
      }
      col.pos = to;
      col.digit = target;
    }
  }
  prevValue = next;
});

const nudgeKey = ref(0);
const nudgeDir = ref<0 | 1 | -1>(0);
const nudgeClass = computed(() =>
  nudgeDir.value > 0 ? "hx-odo-nudge-inc" : nudgeDir.value < 0 ? "hx-odo-nudge-dec" : "",
);
function nudge(dir: number) {
  nudgeDir.value = dir > 0 ? 1 : -1;
  nudgeKey.value += 1;
}
function goTo(index: number, bias = 0) {
  if (props.disabled) return;
  const last = stops.value.length - 1;
  const next = Math.min(last, Math.max(0, Math.round(index)));
  if (next === activeIndex.value) {
    if (bias !== 0) nudge(bias);
    return;
  }
  draftIndex.value = next;
  emit("update:modelValue", stops.value[next]);
}
function stepBy(dir: number) {
  goTo(activeIndex.value + dir, dir);
}

const reelRef = ref<unknown>(null);
const decRef = ref<unknown>(null);
const incRef = ref<unknown>(null);
let nativeBound = false;
let reelEl: HTMLElement | null = null;
let decEl: HTMLElement | null = null;
let incEl: HTMLElement | null = null;

function handleKeydown(e: KeyboardEvent) {
  if (props.disabled) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const last = stops.value.length - 1;
  let next: number;
  let bias: number;
  if (e.key === "ArrowUp" || e.key === "ArrowRight") {
    next = activeIndex.value + 1;
    bias = 1;
  } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
    next = activeIndex.value - 1;
    bias = -1;
  } else if (e.key === "PageUp") {
    next = activeIndex.value + pageJump.value;
    bias = 1;
  } else if (e.key === "PageDown") {
    next = activeIndex.value - pageJump.value;
    bias = -1;
  } else if (e.key === "Home") {
    next = 0;
    bias = -1;
  } else if (e.key === "End") {
    next = last;
    bias = 1;
  } else return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  goTo(next, bias);
}
function onKeydownFallback(e: KeyboardEvent) {
  if (nativeBound) return;
  handleKeydown(e);
}

// 长按加速：pointerdown 后约 360ms 开始连续步进，间隔逐次缩短；轻点仍由 click 提交一步。
// 重复步进后紧跟的 click 会被 suppress 吞掉，避免松手时多走一步。
const pressing = ref<0 | 1 | -1>(0);
const suppress: Record<number, boolean> = { 1: false, [-1]: false };
const suppressTimer: Record<number, ReturnType<typeof setTimeout> | undefined> = {
  1: undefined,
  [-1]: undefined,
};
let holdDelay: ReturnType<typeof setTimeout> | undefined;
let holdRepeat: ReturnType<typeof setTimeout> | undefined;

function clearSuppress(dir: 1 | -1) {
  const timer = suppressTimer[dir];
  if (timer !== undefined) {
    clearTimeout(timer);
    suppressTimer[dir] = undefined;
  }
}
function markSuppress(dir: 1 | -1) {
  suppress[dir] = true;
  clearSuppress(dir);
  suppressTimer[dir] = setTimeout(() => {
    suppressTimer[dir] = undefined;
    suppress[dir] = false;
  }, 450);
}
function stopRepeat() {
  if (holdDelay !== undefined) {
    clearTimeout(holdDelay);
    holdDelay = undefined;
  }
  if (holdRepeat !== undefined) {
    clearTimeout(holdRepeat);
    holdRepeat = undefined;
  }
}
function pressStart(dir: 1 | -1) {
  if (props.disabled) return;
  stopRepeat();
  pressing.value = dir;
  suppress[dir] = false;
  clearSuppress(dir);
  let interval = 150;
  holdDelay = setTimeout(() => {
    holdDelay = undefined;
    if (props.disabled || pressing.value !== dir) return;
    const repeat = () => {
      if (props.disabled || pressing.value !== dir) {
        stopRepeat();
        return;
      }
      markSuppress(dir);
      stepBy(dir);
      interval = Math.max(55, Math.round(interval * 0.82));
      holdRepeat = setTimeout(repeat, interval);
    };
    markSuppress(dir);
    stepBy(dir);
    holdRepeat = setTimeout(repeat, interval);
  }, 360);
}
function pressEnd(dir: 1 | -1) {
  if (pressing.value === dir) {
    stopRepeat();
    pressing.value = 0;
  }
}
function pressCancel(dir: 1 | -1) {
  if (pressing.value === dir) {
    stopRepeat();
    pressing.value = 0;
  }
  suppress[dir] = false;
  clearSuppress(dir);
}
function onClick(dir: 1 | -1) {
  if (props.disabled) return;
  if (suppress[dir]) {
    suppress[dir] = false;
    clearSuppress(dir);
    return;
  }
  stepBy(dir);
}
function onContextMenu(e: Event) {
  e.preventDefault();
}
function dropPresses() {
  stopRepeat();
  pressing.value = 0;
}
function onWindowBlur() {
  dropPresses();
}
function onVisibility() {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") dropPresses();
}

// ---- 原生 H5 指针 / 键盘包装（按方向绑定到真实 DOM） ----
function stepPointerDown(dir: 1 | -1, e: PointerEvent) {
  if (props.disabled) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (e.isPrimary === false) return;
  pressStart(dir);
}
function onStepKey(dir: 1 | -1, e: KeyboardEvent) {
  if (props.disabled) return;
  if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar" && e.key !== "Space") return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  stepBy(dir);
}
const onDecDown = (e: PointerEvent) => stepPointerDown(-1, e);
const onIncDown = (e: PointerEvent) => stepPointerDown(1, e);
const onDecUp = () => pressEnd(-1);
const onIncUp = () => pressEnd(1);
const onDecCancel = () => pressCancel(-1);
const onIncCancel = () => pressCancel(1);
const onDecClick = () => onClick(-1);
const onIncClick = () => onClick(1);
const onDecKey = (e: KeyboardEvent) => onStepKey(-1, e);
const onIncKey = (e: KeyboardEvent) => onStepKey(1, e);

// ---- 模板降级：仅当原生监听未绑定（微信小程序等非 H5 环境）时生效 ----
function onClickFallback(dir: 1 | -1) {
  if (nativeBound) return;
  onClick(dir);
}
function onStepKeyFallback(dir: 1 | -1, e: KeyboardEvent) {
  if (nativeBound) return;
  onStepKey(dir, e);
}
function onTouchStartFallback(dir: 1 | -1) {
  if (nativeBound || props.disabled) return;
  pressStart(dir);
}
function onTouchEndFallback(dir: 1 | -1) {
  if (nativeBound) return;
  pressEnd(dir);
}
function onTouchCancelFallback(dir: 1 | -1) {
  if (nativeBound) return;
  pressCancel(dir);
}
function onContextMenuFallback(e: Event) {
  if (nativeBound) return;
  onContextMenu(e);
}

watch([() => props.modelValue, () => props.min, () => props.max, () => props.step], () => {
  draftIndex.value = null;
});
watch(
  () => props.disabled,
  (value) => {
    if (!value) return;
    dropPresses();
    suppress[1] = false;
    suppress[-1] = false;
    clearSuppress(1);
    clearSuppress(-1);
  },
);
onMounted(() => {
  // #ifdef H5
  const reel = asElement(reelRef.value);
  const dec = asElement(decRef.value);
  const inc = asElement(incRef.value);
  if (reel && dec && inc) {
    reelEl = reel;
    decEl = dec;
    incEl = inc;
    reel.addEventListener("keydown", handleKeydown);
    dec.addEventListener("pointerdown", onDecDown);
    dec.addEventListener("pointerup", onDecUp);
    dec.addEventListener("pointercancel", onDecCancel);
    dec.addEventListener("pointerleave", onDecCancel);
    dec.addEventListener("click", onDecClick);
    dec.addEventListener("keydown", onDecKey);
    dec.addEventListener("contextmenu", onContextMenu);
    inc.addEventListener("pointerdown", onIncDown);
    inc.addEventListener("pointerup", onIncUp);
    inc.addEventListener("pointercancel", onIncCancel);
    inc.addEventListener("pointerleave", onIncCancel);
    inc.addEventListener("click", onIncClick);
    inc.addEventListener("keydown", onIncKey);
    inc.addEventListener("contextmenu", onContextMenu);
    nativeBound = true;
  }
  window.addEventListener("blur", onWindowBlur);
  document.addEventListener("visibilitychange", onVisibility);
  // #endif
});
onBeforeUnmount(() => {
  // #ifdef H5
  if (reelEl) reelEl.removeEventListener("keydown", handleKeydown);
  if (decEl) {
    decEl.removeEventListener("pointerdown", onDecDown);
    decEl.removeEventListener("pointerup", onDecUp);
    decEl.removeEventListener("pointercancel", onDecCancel);
    decEl.removeEventListener("pointerleave", onDecCancel);
    decEl.removeEventListener("click", onDecClick);
    decEl.removeEventListener("keydown", onDecKey);
    decEl.removeEventListener("contextmenu", onContextMenu);
  }
  if (incEl) {
    incEl.removeEventListener("pointerdown", onIncDown);
    incEl.removeEventListener("pointerup", onIncUp);
    incEl.removeEventListener("pointercancel", onIncCancel);
    incEl.removeEventListener("pointerleave", onIncCancel);
    incEl.removeEventListener("click", onIncClick);
    incEl.removeEventListener("keydown", onIncKey);
    incEl.removeEventListener("contextmenu", onContextMenu);
  }
  window.removeEventListener("blur", onWindowBlur);
  document.removeEventListener("visibilitychange", onVisibility);
  // #endif
  stopRepeat();
  clearSuppress(1);
  clearSuppress(-1);
  pressing.value = 0;
  reelEl = null;
  decEl = null;
  incEl = null;
  nativeBound = false;
});
</script>
