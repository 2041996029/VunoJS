<template>
  <view ref="root" class="hx-hue" :class="{ 'hx-hue-disabled': disabled, 'hx-hue-active': dragging }">
    <view class="hx-hue-head">
      <text class="hx-hue-label">{{ labelText }}</text>
      <text class="hx-hue-degree">色相 {{ hue }}°</text>
    </view>
    <view
      class="hx-hue-wheel"
      :tabindex="disabled ? -1 : 0"
      role="slider"
      :aria-label="labelText"
      aria-valuemin="0"
      aria-valuemax="359"
      :aria-valuenow="hue"
      :aria-valuetext="ariaValueText"
      :aria-disabled="disabled ? 'true' : undefined"
      @keydown="templateKey"
      @click="tap"
    >
      <view
        v-for="i in 36"
        :key="i"
        class="hx-hue-seg"
        :style="segStyle(i - 1)"
        aria-hidden="true"
      />
      <view class="hx-hue-knob" :style="knobStyle" aria-hidden="true">
        <view class="hx-hue-knob-face" :style="{ background: shownHex }" />
      </view>
      <view class="hx-hue-core" :style="{ background: shownHex }" aria-hidden="true">
        <view class="hx-hue-core-gloss" />
      </view>
    </view>
    <view class="hx-hue-foot">
      <view class="hx-hue-chip" :style="{ background: shownHex }" aria-hidden="true" />
      <text class="hx-hue-hex">{{ shownHex }}</text>
      <text class="hx-hue-mode">饱和度 {{ SAT_PERCENT }}% · 亮度 {{ LIGHT_PERCENT }}%</text>
    </view>
    <text class="hx-hue-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label: string;
  modelValue: string;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

// 本组件只选择色相：饱和度与亮度固定，保证任意色相都会输出可区分的颜色。
const SAT = 0.7;
const LIGHT = 0.55;
const SAT_PERCENT = 70;
const LIGHT_PERCENT = 55;
const FALLBACK_HUE = 270;

const labelText = computed(() => props.label || "色相");
const hue = ref(FALLBACK_HUE);
const local = ref<string | null>(null);
const dragging = ref(false);
const root = ref<unknown>(null);
let lastEmitted = "";
let h5 = false;
let wheelEl: HTMLElement | null = null;
let dragId: number | null = null;

function normalizeHex(value: string): string | null {
  let s = String(value ?? "").trim().toLowerCase();
  if (!s) return null;
  if (s.charAt(0) !== "#") s = "#" + s;
  if (!/^#[0-9a-f]{3}$/.test(s) && !/^#[0-9a-f]{6}$/.test(s)) return null;
  if (s.length === 4) s = "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
  return s;
}
function hueOf(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d < 0.0001) return FALLBACK_HUE;
  let h: number;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return ((Math.round(h * 60) % 360) + 360) % 360;
}
function hslToHex(h: number, s: number, l: number) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0;
  let g = 0;
  let b = 0;
  if (hp < 1) {
    r = c;
    g = x;
  } else if (hp < 2) {
    r = x;
    g = c;
  } else if (hp < 3) {
    g = c;
    b = x;
  } else if (hp < 4) {
    g = x;
    b = c;
  } else if (hp < 5) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }
  const m = l - c / 2;
  const part = (v: number) =>
    Math.round(Math.min(255, Math.max(0, (v + m) * 255)))
      .toString(16)
      .padStart(2, "0");
  return "#" + part(r) + part(g) + part(b);
}
const shownHex = computed(
  () => local.value ?? normalizeHex(props.modelValue ?? "") ?? hslToHex(hue.value, SAT, LIGHT),
);
const ariaValueText = computed(() => "色相 " + hue.value + " 度，颜色 " + shownHex.value);
const knobStyle = computed(() => ({
  transform: "rotate(" + hue.value + "deg) translateY(-78px)",
}));
const hint = computed(() => {
  if (props.disabled) return "已停用，颜色保持不变。";
  return "在色环上点击或拖动选色；聚焦后用方向键微调（Shift 每次 10°，PageUp/PageDown 15°，Home/End 到两端）。";
});

function sync() {
  const hex = normalizeHex(props.modelValue ?? "");
  if (!hex) return;
  // 自己刚发出的值被父级回写时保留连续拖动产生的精确色相；外部改色则重新定位旋钮。
  if (hex === lastEmitted) return;
  lastEmitted = "";
  local.value = null;
  hue.value = hueOf(hex);
}
watch(() => props.modelValue, sync, { immediate: true });

function setHue(raw: number) {
  if (props.disabled) return;
  if (!Number.isFinite(raw)) return;
  const next = (((Math.round(raw) % 360) + 360) % 360 + 360) % 360;
  hue.value = next;
  const hex = hslToHex(next, SAT, LIGHT);
  local.value = hex;
  const current = normalizeHex(props.modelValue ?? "");
  // 只有实际 hex 变化时才发事件，避免拖动中重复回写。
  if (hex === current || hex === lastEmitted) return;
  lastEmitted = hex;
  emit("update:modelValue", hex);
}
function keys(e: KeyboardEvent) {
  if (props.disabled) return;
  const k = e.key;
  const step = e.shiftKey ? 10 : 1;
  let next: number | undefined;
  if (k === "ArrowRight" || k === "ArrowUp") next = hue.value + step;
  else if (k === "ArrowLeft" || k === "ArrowDown") next = hue.value - step;
  else if (k === "PageUp") next = hue.value + 15;
  else if (k === "PageDown") next = hue.value - 15;
  else if (k === "Home") next = 0;
  else if (k === "End") next = 359;
  if (next === undefined) return;
  e.preventDefault();
  setHue(Math.min(359, Math.max(0, next)));
}
function templateKey(e: KeyboardEvent) {
  // H5 由原生 keydown 监听处理（能拿到 shiftKey 等完整修饰键）；模板事件服务非 H5 端。
  if (!h5) keys(e);
}
function tap() {
  if (props.disabled) return;
  // #ifdef H5
  // H5 的指针与键盘已分别由 pointer / keydown 处理；非 H5 点击每次前进 15°。
  if (h5) return;
  // #endif
  setHue(hue.value + 15);
}
function segStyle(i: number) {
  const deg = i * 10;
  return {
    background: "hsl(" + deg + ", 78%, 56%)",
    transform: "rotate(" + deg + "deg) translateY(-78px)",
  };
}

function pick(ev: { clientX: number; clientY: number }) {
  // #ifdef H5
  if (!wheelEl || props.disabled) return;
  const box = wheelEl.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const dx = ev.clientX - (box.left + box.width / 2);
  const dy = ev.clientY - (box.top + box.height / 2);
  if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
  // 0° 在正上方，顺时针增加，与色环上 0→350 的色块顺序一致。
  setHue((Math.atan2(dx, -dy) * 180) / Math.PI);
  // #endif
}
function down(ev: PointerEvent) {
  // #ifdef H5
  if (props.disabled || !ev.isPrimary || ev.button !== 0 || !wheelEl) return;
  dragId = ev.pointerId;
  dragging.value = true;
  try {
    wheelEl.setPointerCapture(ev.pointerId);
  } catch {
    /* 指针可能已经结束 */
  }
  pick(ev);
  // #endif
}
function move(ev: PointerEvent) {
  // #ifdef H5
  if (dragId === null || ev.pointerId !== dragId) return;
  pick(ev);
  // #endif
}
function up(ev: PointerEvent) {
  if (dragId !== null && ev.pointerId === dragId) {
    dragId = null;
    dragging.value = false;
  }
}

watch(
  () => props.disabled,
  (off) => {
    if (!off) return;
    // #ifdef H5
    if (dragId !== null && wheelEl) {
      try {
        wheelEl.releasePointerCapture(dragId);
      } catch {
        /* 已释放 */
      }
    }
    // #endif
    dragId = null;
    dragging.value = false;
  },
);

onMounted(() => {
  // #ifdef H5
  h5 = true;
  const r: unknown = root.value;
  const host = r && typeof r === "object" && "$el" in r ? (r as { $el?: unknown }).$el : r;
  if (host instanceof HTMLElement) {
    const w = host.querySelector(".hx-hue-wheel");
    if (w instanceof HTMLElement) {
      wheelEl = w;
      w.addEventListener("pointerdown", down);
      w.addEventListener("pointermove", move);
      w.addEventListener("pointerup", up);
      w.addEventListener("pointercancel", up);
      w.addEventListener("lostpointercapture", up);
      w.addEventListener("keydown", keys);
    }
  }
  // #endif
});
onBeforeUnmount(() => {
  // #ifdef H5
  if (wheelEl) {
    if (dragId !== null) {
      try {
        wheelEl.releasePointerCapture(dragId);
      } catch {
        /* 已释放 */
      }
    }
    wheelEl.removeEventListener("pointerdown", down);
    wheelEl.removeEventListener("pointermove", move);
    wheelEl.removeEventListener("pointerup", up);
    wheelEl.removeEventListener("pointercancel", up);
    wheelEl.removeEventListener("lostpointercapture", up);
    wheelEl.removeEventListener("keydown", keys);
    wheelEl = null;
  }
  // #endif
  dragId = null;
  dragging.value = false;
});
</script>
