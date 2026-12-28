<template>
  <view class="hx-dial" :class="{ 'hx-dial-disabled': disabled, 'hx-dial-dragging': dragging }">
    <view class="hx-dial-head">
      <text class="hx-dial-label">{{ label }}</text>
      <text class="hx-dial-count" aria-hidden="true">{{ activeIndex + 1 }} / {{ stops.length }} 档</text>
    </view>
    <view class="hx-dial-body">
      <view
        ref="plateRef"
        class="hx-dial-plate"
        role="slider"
        :tabindex="disabled ? -1 : 0"
        :aria-label="label"
        :aria-valuemin="stops[0]"
        :aria-valuemax="stops[stops.length - 1]"
        :aria-valuenow="currentValue"
        :aria-valuetext="valueText"
        :aria-disabled="disabled ? 'true' : undefined"
        @keydown="onKeydownFallback"
        @click="onPlateClick"
      >
        <view class="hx-dial-ticks" aria-hidden="true">
          <view
            v-for="(stop, i) in stops"
            :key="i"
            class="hx-dial-arm"
            :class="{
              'hx-dial-arm-major': isMajor(i),
              'hx-dial-arm-on': i <= activeIndex,
              'hx-dial-arm-now': i === activeIndex,
            }"
            :style="{ transform: 'rotate(' + angles[i] + 'deg)' }"
          >
            <view class="hx-dial-notch" />
          </view>
        </view>
        <view
          class="hx-dial-pointer"
          aria-hidden="true"
          :style="{ transform: 'rotate(' + currentAngle + 'deg)' }"
        >
          <view class="hx-dial-hand" />
          <view class="hx-dial-pin" />
        </view>
        <view class="hx-dial-hub" aria-hidden="true">
          <text :key="flipKey" class="hx-dial-value" :class="flipClass">{{ displayValue }}</text>
          <text class="hx-dial-caption">当前档位</text>
        </view>
        <text class="hx-dial-end hx-dial-end-min" aria-hidden="true">{{ displayEnds[0] }}</text>
        <text class="hx-dial-end hx-dial-end-max" aria-hidden="true">{{ displayEnds[1] }}</text>
      </view>
    </view>
    <view class="hx-dial-foot">
      <button
        ref="decRef"
        type="button"
        role="button"
        class="hx-dial-btn hx-dial-dec"
        :class="{ 'hx-dial-btn-off': disabled || activeIndex <= 0 }"
        :disabled="disabled || activeIndex <= 0"
        :tabindex="disabled || activeIndex <= 0 ? -1 : 0"
        :aria-disabled="disabled || activeIndex <= 0 ? 'true' : undefined"
        :aria-label="label + ' 减小'"
        @click="stepBy(-1)"
      >
        −
      </button>
      <text class="hx-dial-hint">沿弧线拖动，或按方向键调节</text>
      <button
        ref="incRef"
        type="button"
        role="button"
        class="hx-dial-btn hx-dial-inc"
        :class="{ 'hx-dial-btn-off': disabled || activeIndex >= stops.length - 1 }"
        :disabled="disabled || activeIndex >= stops.length - 1"
        :tabindex="disabled || activeIndex >= stops.length - 1 ? -1 : 0"
        :aria-disabled="disabled || activeIndex >= stops.length - 1 ? 'true' : undefined"
        :aria-label="label + ' 增大'"
        @click="stepBy(1)"
      >
        +
      </button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
  }>(),
  { min: 0, max: 100, step: 10 },
);
const emit = defineEmits<{ "update:modelValue": [value: number] }>();

// 刻度弧从 -135° 到 +135°（正上方为 0°，底部留出缺口）。
const SWEEP = 270;
const MAX_STOPS = 1000;

// uni H5 会把内置组件（view/button）上的模板事件包装成普通对象；
// 因此 H5 的拖动、键盘与焦点行为改用 onMounted 里绑定的原生监听，模板事件只留给非 H5 降级。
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

function decimalsOf(n: number) {
  if (!Number.isFinite(n)) return 0;
  const text = String(n);
  if (text.includes("e-")) {
    const [mantissa, exponent] = text.split("e-");
    return Math.min(8, (mantissa.split(".")[1]?.length ?? 0) + Number(exponent));
  }
  const dot = text.indexOf(".");
  return dot < 0 ? 0 : Math.min(8, text.length - dot - 1);
}

// 用放大后的整数生成档位，避免 0.1 + 0.2 之类的浮点误差；非整除时会补上 max 作为末档。
const stops = computed<number[]>(() => {
  const rawMin = Number(props.min);
  const rawMax = Number(props.max);
  const rawStep = Number(props.step);
  let low = Number.isFinite(rawMin) ? rawMin : 0;
  let high = Number.isFinite(rawMax) ? rawMax : low + 100;
  if (high < low) high = low;
  const range = high - low;
  let stride =
    Number.isFinite(rawStep) && rawStep > 0 ? rawStep : range > 0 ? range / 10 : 1;
  if (range > 0 && stride > range) stride = range;
  const precision = Math.min(
    8,
    Math.max(decimalsOf(low), decimalsOf(high), decimalsOf(stride)),
  );
  const factor = 10 ** precision;
  const lowUnits = Math.round(low * factor);
  const highUnits = Math.round(high * factor);
  const rangeUnits = highUnits - lowUnits;
  let stepUnits = Math.max(1, Math.round(stride * factor));
  if (rangeUnits > 0 && stepUnits > rangeUnits) stepUnits = rangeUnits;
  let count = rangeUnits <= 0 ? 1 : Math.floor(rangeUnits / stepUnits) + 1;
  // 极小步长会产生不可读的刻度：自动放大步长，档位总数封顶在 MAX_STOPS 附近。
  if (count > MAX_STOPS) {
    stepUnits = Math.max(stepUnits, Math.ceil(rangeUnits / (MAX_STOPS - 1)));
    count = Math.floor(rangeUnits / stepUnits) + 1;
  }
  const list: number[] = [];
  for (let i = 0; i < count; i++) list.push((lowUnits + i * stepUnits) / factor);
  const last = list[list.length - 1] ?? low;
  if (rangeUnits > 0 && Math.round(last * factor) !== highUnits) list.push(highUnits / factor);
  return list;
});
const angles = computed(() => {
  const n = stops.value.length;
  return stops.value.map((_, i) => (n < 2 ? 0 : -SWEEP / 2 + (SWEEP * i) / (n - 1)));
});

// 外部值可以落在两档之间：显示与提交都吸附到最近档，但挂载时不主动回写。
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
// 受控优先：父级暂时没回写时用本地 draft 保持即时反馈，props 变化即让位。
const draftIndex = ref<number | null>(null);
const activeIndex = computed(() => {
  const last = stops.value.length - 1;
  return Math.min(Math.max(0, last), Math.max(0, draftIndex.value ?? rawIndex.value));
});
const currentValue = computed(() => stops.value[activeIndex.value] ?? 0);
const currentAngle = computed(() => angles.value[activeIndex.value] ?? 0);
const displayValue = computed(() => String(currentValue.value));
const displayEnds = computed(() => [
  String(stops.value[0] ?? 0),
  String(stops.value[stops.value.length - 1] ?? 0),
]);
const valueText = computed(
  () => currentValue.value + "，第 " + (activeIndex.value + 1) + " 档，共 " + stops.value.length + " 档",
);
const pageJump = computed(() => {
  const last = stops.value.length - 1;
  return Math.max(1, Math.min(Math.max(0, last), Math.max(2, Math.round(last / 10))));
});

function isMajor(i: number) {
  const n = stops.value.length;
  if (i === 0 || i === n - 1) return true;
  return n > 6 && i % Math.ceil((n - 1) / 4) === 0;
}

// 数值变化方向决定读出翻转方向（CSS 关键帧；减少动效时退化为静态替换）。
const flipKey = ref(0);
const flipUp = ref(false);
const flipClass = computed(() =>
  flipKey.value === 0 ? "" : flipUp.value ? "hx-dial-flip-up" : "hx-dial-flip-down",
);
let lastIndex = activeIndex.value;
watch(activeIndex, (index) => {
  if (index === lastIndex) return;
  flipUp.value = index > lastIndex;
  lastIndex = index;
  flipKey.value += 1;
});
watch([() => props.modelValue, () => props.min, () => props.max, () => props.step], () => {
  draftIndex.value = null;
});

function commit(index: number) {
  if (props.disabled) return;
  const last = stops.value.length - 1;
  const next = Math.min(Math.max(0, last), Math.max(0, Math.round(index)));
  if (next === activeIndex.value) return;
  draftIndex.value = next;
  emit("update:modelValue", stops.value[next]);
}
function stepBy(delta: number) {
  commit(activeIndex.value + delta);
}

const plateRef = ref<unknown>(null);
const decRef = ref<unknown>(null);
const incRef = ref<unknown>(null);
let nativeBound = false;
let plateEl: HTMLElement | null = null;
let decEl: HTMLElement | null = null;
let incEl: HTMLElement | null = null;

function applyKey(e: KeyboardEvent) {
  if (props.disabled) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const last = stops.value.length - 1;
  let next: number;
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = activeIndex.value - 1;
  else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = activeIndex.value + 1;
  else if (e.key === "PageDown") next = activeIndex.value - pageJump.value;
  else if (e.key === "PageUp") next = activeIndex.value + pageJump.value;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = last;
  else return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  commit(Math.min(last, Math.max(0, next)));
}
// 模板 keydown / click 只在拿不到原生监听的平台（微信小程序等）生效。
function onKeydownFallback(e: KeyboardEvent) {
  if (nativeBound) return;
  applyKey(e);
}
function onPlateClick() {
  if (nativeBound || props.disabled) return;
  stepBy(1);
}
// 两端按钮额外保留 Enter / Space 的原生键盘激活（uni-button 是自定义元素，没有原生 click 激活）。
function onButtonKey(e: KeyboardEvent, delta: number) {
  if (props.disabled) return;
  if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar" && e.key !== "Space") return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  stepBy(delta);
}
const onDecKeydown = (e: KeyboardEvent) => onButtonKey(e, -1);
const onIncKeydown = (e: KeyboardEvent) => onButtonKey(e, 1);

// 指针拖动：按指针相对圆心的角度吸附到最近刻度；底部缺口与中心读数区不响应。
const dragging = ref(false);
let dragPointer: number | null = null;
let hasCapture = false;
let captureEl: HTMLElement | null = null;
let centerX = 0;
let centerY = 0;
let radius = 0;

function indexFromPoint(clientX: number, clientY: number): number | null {
  if (radius <= 0) return null;
  const last = stops.value.length - 1;
  if (last < 1) return 0;
  const dx = clientX - centerX;
  const dy = clientY - centerY;
  if (Math.hypot(dx, dy) < radius * 0.62) return null;
  if (dy > 0 && Math.abs(dx) < radius * 0.28) return null;
  let angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
  if (angle > SWEEP / 2 || angle < -SWEEP / 2) angle = dx < 0 ? -SWEEP / 2 : SWEEP / 2;
  const ratio = (angle + SWEEP / 2) / SWEEP;
  return Math.min(last, Math.max(0, Math.round(ratio * last)));
}
function onPointerDown(e: PointerEvent) {
  if (props.disabled || dragPointer !== null) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (e.isPrimary === false) return;
  const el = plateEl;
  if (!el || typeof el.getBoundingClientRect !== "function") return;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0) return;
  centerX = rect.left + rect.width / 2;
  centerY = rect.top + rect.height / 2;
  radius = rect.width / 2;
  dragPointer = e.pointerId;
  dragging.value = true;
  hasCapture = false;
  captureEl = el;
  if (typeof el.setPointerCapture === "function") {
    try {
      el.setPointerCapture(e.pointerId);
      hasCapture = true;
    } catch {
      hasCapture = false;
    }
  }
  if (typeof el.focus === "function") {
    try {
      el.focus({ preventScroll: true });
    } catch {
      el.focus();
    }
  }
  onPointerMove(e);
}
function onPointerMove(e: PointerEvent) {
  if (dragPointer === null || e.pointerId !== dragPointer) return;
  const x = Number(e.clientX);
  const y = Number(e.clientY);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  const index = indexFromPoint(x, y);
  if (index !== null) commit(index);
}
function onPointerUp(e?: PointerEvent) {
  if (dragPointer === null) return;
  if (e && typeof e.pointerId === "number" && e.pointerId !== dragPointer) return;
  const id = dragPointer;
  const el = captureEl;
  dragPointer = null;
  captureEl = null;
  dragging.value = false;
  hasCapture = false;
  radius = 0;
  if (el && typeof el.releasePointerCapture === "function") {
    try {
      if (typeof el.hasPointerCapture !== "function" || el.hasPointerCapture(id)) {
        el.releasePointerCapture(id);
      }
    } catch {
      /* 指针或节点可能已释放 */
    }
  }
}
function onPointerLeave() {
  // 指针捕获成功时移出圆盘仍继续拖动；仅在无法捕获的旧环境里兜底结束。
  if (dragPointer !== null && !hasCapture) onPointerUp();
}
watch(
  () => props.disabled,
  (value) => {
    if (value) onPointerUp();
  },
);
onMounted(() => {
  // #ifdef H5
  // 兼容模板 ref 直接是 DOM、或 uni 内置组件实例的 $el 两种情况。
  const plate = asElement(plateRef.value);
  if (plate) {
    plateEl = plate;
    plate.addEventListener("pointerdown", onPointerDown);
    plate.addEventListener("pointermove", onPointerMove);
    plate.addEventListener("pointerup", onPointerUp);
    plate.addEventListener("pointercancel", onPointerUp);
    plate.addEventListener("lostpointercapture", onPointerUp);
    plate.addEventListener("pointerleave", onPointerLeave);
    plate.addEventListener("keydown", applyKey);
    if (!plate.hasAttribute("tabindex")) plate.setAttribute("tabindex", props.disabled ? "-1" : "0");
    nativeBound = true;
  }
  decEl = asElement(decRef.value);
  incEl = asElement(incRef.value);
  if (decEl) decEl.addEventListener("keydown", onDecKeydown);
  if (incEl) incEl.addEventListener("keydown", onIncKeydown);
  // #endif
});
onBeforeUnmount(() => {
  onPointerUp();
  // #ifdef H5
  const plate = plateEl;
  if (plate) {
    plate.removeEventListener("pointerdown", onPointerDown);
    plate.removeEventListener("pointermove", onPointerMove);
    plate.removeEventListener("pointerup", onPointerUp);
    plate.removeEventListener("pointercancel", onPointerUp);
    plate.removeEventListener("lostpointercapture", onPointerUp);
    plate.removeEventListener("pointerleave", onPointerLeave);
    plate.removeEventListener("keydown", applyKey);
  }
  if (decEl) decEl.removeEventListener("keydown", onDecKeydown);
  if (incEl) incEl.removeEventListener("keydown", onIncKeydown);
  // #endif
  plateEl = null;
  decEl = null;
  incEl = null;
  nativeBound = false;
});
</script>
