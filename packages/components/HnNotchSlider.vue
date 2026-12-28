<template>
  <view
    class="hx-notch"
    :class="{
      'hx-notch-disabled': disabled,
      'hx-notch-dragging': dragging,
      'hx-notch-dense': stops.length > 24,
    }"
  >
    <view class="hx-notch-head">
      <text class="hx-notch-label">{{ label }}</text>
      <text class="hx-notch-readout" aria-hidden="true"
        >当前 {{ value }} · 第 {{ current + 1 }}/{{ stops.length }} 档</text
      >
    </view>
    <view
      ref="rail"
      class="hx-notch-rail"
      role="slider"
      aria-orientation="horizontal"
      :tabindex="disabled ? -1 : 0"
      :aria-label="label"
      :aria-valuemin="low"
      :aria-valuemax="high"
      :aria-valuenow="value"
      :aria-valuetext="valueText"
      :aria-disabled="disabled ? 'true' : undefined"
      @click="onRailClick"
    >
      <view class="hx-notch-scale" aria-hidden="true">
        <view class="hx-notch-groove">
          <view class="hx-notch-fill" :style="{ width: percent + '%' }" />
        </view>
        <view
          v-for="tick in ticks"
          :key="tick.index"
          class="hx-notch-tick"
          :class="{ 'hx-notch-tick-on': tick.active }"
          :style="at(tick.ratio)"
        />
        <view class="hx-notch-thumb" :style="at(activeRatio)">
          <view class="hx-notch-knob" />
        </view>
        <text
          v-for="tick in labels"
          :key="'label-' + tick.index"
          class="hx-notch-ticktext"
          :class="{
            'hx-notch-ticktext-on': tick.active,
            'hx-notch-ticktext-first': tick.index === 0,
            'hx-notch-ticktext-last': stops.length > 1 && tick.index === stops.length - 1,
          }"
          :style="at(tick.ratio)"
          >{{ tick.value }}</text
        >
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
  }>(),
  { min: 0, max: 100, step: 20 },
);
const emit = defineEmits<{ "update:modelValue": [value: number] }>();

// 刻度中心与轨道两端各留出滑块半宽与呼吸位（14px）；CSS 的 .hx-notch-scale 同样内缩 14px。
const EDGE = 14;

const low = computed(() => {
  const n = Number(props.min);
  return Number.isFinite(n) ? n : 0;
});
const high = computed(() => {
  const n = Number(props.max);
  if (Number.isFinite(n)) return Math.max(low.value, n);
  return low.value + 100;
});
const span = computed(() => high.value - low.value);
function tidy(n: number) {
  return Number(n.toFixed(10));
}
// 真实档位：从 min 起按 step 递增，最后补上 max（即使不能整除），保证两端都能到达。
const stops = computed<number[]>(() => {
  const from = low.value;
  const width = span.value;
  if (width <= 0) return [from];
  const rawStep = Math.abs(Number(props.step));
  const size = Number.isFinite(rawStep) && rawStep > 0 ? rawStep : width / 5;
  const count = Math.floor(width / size + 1e-9);
  // 极小步长会产生多到不可读的刻度：退化为 21 个等距档位，避免无界循环。
  if (count > 200) {
    return Array.from({ length: 21 }, (_, i) => tidy(from + (width * i) / 20));
  }
  const list = Array.from({ length: count + 1 }, (_, i) => tidy(from + i * size));
  if (width - (list[list.length - 1] - from) > width * 1e-9) list.push(tidy(high.value));
  return list;
});
// 外部值可以落在档位之间：显示与提交都吸附到最近档位，但不在挂载时主动回写。
const current = computed(() => {
  const raw = Number(props.modelValue);
  const wanted = Number.isFinite(raw) ? Math.min(high.value, Math.max(low.value, raw)) : low.value;
  let best = 0;
  for (let i = 1; i < stops.value.length; i++) {
    if (Math.abs(stops.value[i] - wanted) < Math.abs(stops.value[best] - wanted)) best = i;
  }
  return best;
});
const value = computed(() => stops.value[current.value] ?? low.value);
function ratioOf(n: number) {
  return span.value > 0 ? Math.min(1, Math.max(0, (n - low.value) / span.value)) : 0;
}
const activeRatio = computed(() => ratioOf(value.value));
const percent = computed(() => Number((activeRatio.value * 100).toFixed(3)));
const ticks = computed(() =>
  stops.value.map((n, index) => ({
    value: String(n),
    index,
    ratio: ratioOf(n),
    active: index === current.value,
  })),
);
// 档位过密时抽稀数值标签（首尾与等距抽样，最多约 7 个），避免细粒度步长下文字互相重叠。
const labels = computed(() => {
  const count = stops.value.length;
  const every = count <= 8 ? 1 : Math.ceil((count - 1) / 6);
  return ticks.value.filter(
    (tick) => tick.index === 0 || tick.index === count - 1 || tick.index % every === 0,
  );
});
const valueText = computed(
  () => value.value + "，第 " + (current.value + 1) + " 档，共 " + stops.value.length + " 档",
);
function at(ratio: number) {
  return { left: Number((ratio * 100).toFixed(4)) + "%" };
}
function nearest(raw: number) {
  let best = 0;
  for (let i = 1; i < stops.value.length; i++) {
    if (Math.abs(stops.value[i] - raw) < Math.abs(stops.value[best] - raw)) best = i;
  }
  return stops.value[best];
}
function publish(next: number) {
  if (props.disabled || next === value.value) return;
  emit("update:modelValue", next);
}
function stepBy(delta: number) {
  const last = stops.value.length - 1;
  publish(stops.value[Math.min(last, Math.max(0, current.value + delta))]);
}
function fromClientX(clientX: number) {
  // 由 onMounted 缓存的真实 DOM 节点量取轨道；uni 的标准化事件不携带 DOM currentTarget。
  const el = railEl;
  if (!el || typeof el.getBoundingClientRect !== "function" || !Number.isFinite(clientX)) {
    return undefined;
  }
  const rect = el.getBoundingClientRect();
  const usable = rect.width - EDGE * 2;
  if (usable <= 0) return undefined;
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left - EDGE) / usable));
  return nearest(low.value + ratio * span.value);
}
const rail = ref<unknown>(null);
const dragging = ref(false);
let railEl: HTMLElement | undefined;
let pointerId: number | undefined;

// H5 下用原生指针监听（含 uni H5）：标准化的模板事件会丢掉 clientX / pointerId，
// 无法完成拖动与坐标映射。微信端不执行此分支，点击由模板 click 逐档推进。
function onPointerDown(e: PointerEvent) {
  if (props.disabled || e.button !== 0 || pointerId !== undefined) return;
  const el = railEl;
  if (!el) return;
  const next = fromClientX(e.clientX);
  if (next === undefined) return;
  pointerId = e.pointerId;
  dragging.value = true;
  try {
    el.setPointerCapture(e.pointerId);
  } catch {
    // 捕获失败时不进入拖动，避免指针在轨道外抬起后残留 dragging 状态；本次按下仍会吸附取值。
    pointerId = undefined;
    dragging.value = false;
    publish(next);
    return;
  }
  publish(next);
}
function onPointerMove(e: PointerEvent) {
  if (pointerId === undefined || e.pointerId !== pointerId) return;
  const next = fromClientX(e.clientX);
  if (next !== undefined) publish(next);
}
function onPointerUp(e: PointerEvent) {
  if (pointerId === undefined || e.pointerId !== pointerId) return;
  pointerId = undefined;
  dragging.value = false;
  const el = railEl;
  if (el && typeof el.hasPointerCapture === "function") {
    try {
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    } catch {
      /* 指针已释放或节点已卸载 */
    }
  }
}
// click 兜底：Vue 端拿到原生 MouseEvent（detail 为次数、clientX 为坐标）；
// uni H5 端拿到标准化事件（detail = {x, y}）；微信端 detail 同为 {x, y} 但没有轨道几何，
// 于是逐档推进。键盘/读屏合成的 click 没有坐标（detail 为 0 或 x 为 0），也逐档推进。
function onRailClick(e: MouseEvent) {
  if (props.disabled) return;
  const raw = e as unknown as { detail?: unknown; clientX?: number };
  const info = raw.detail;
  if (Number(info) === 0) {
    stepBy(1);
    return;
  }
  const x = Number(
    raw.clientX ?? (info && typeof info === "object" ? (info as { x?: number }).x : NaN),
  );
  if (!Number.isFinite(x) || x === 0) {
    stepBy(1);
    return;
  }
  const next = fromClientX(x);
  if (next !== undefined) publish(next);
  else stepBy(1);
}
function onKeydown(e: KeyboardEvent) {
  if (props.disabled || e.altKey || e.ctrlKey || e.metaKey) return;
  const last = stops.value.length - 1;
  let next = current.value;
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = current.value - 1;
  else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = current.value + 1;
  else if (e.key === "PageDown") next = current.value - 2;
  else if (e.key === "PageUp") next = current.value + 2;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = last;
  else return;
  e.preventDefault();
  publish(stops.value[Math.min(last, Math.max(0, next))]);
}

// #ifdef H5
onMounted(() => {
  const node = rail.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (typeof HTMLElement === "undefined" || !(el instanceof HTMLElement)) return;
  railEl = el;
  el.addEventListener("pointerdown", onPointerDown);
  el.addEventListener("pointermove", onPointerMove);
  el.addEventListener("pointerup", onPointerUp);
  el.addEventListener("pointercancel", onPointerUp);
  el.addEventListener("lostpointercapture", onPointerUp);
  el.addEventListener("keydown", onKeydown);
});
onBeforeUnmount(() => {
  const el = railEl;
  if (!el) return;
  el.removeEventListener("pointerdown", onPointerDown);
  el.removeEventListener("pointermove", onPointerMove);
  el.removeEventListener("pointerup", onPointerUp);
  el.removeEventListener("pointercancel", onPointerUp);
  el.removeEventListener("lostpointercapture", onPointerUp);
  el.removeEventListener("keydown", onKeydown);
  if (pointerId !== undefined && typeof el.hasPointerCapture === "function") {
    try {
      if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId);
    } catch {
      /* 卸载时节点可能已脱离文档 */
    }
  }
  railEl = undefined;
  pointerId = undefined;
  dragging.value = false;
});
// #endif
</script>
