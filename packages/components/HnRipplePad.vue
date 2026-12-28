<template>
  <view ref="root" class="hx-ripple" :class="{ 'hx-ripple-disabled': disabled }">
    <view class="hx-ripple-head">
      <text class="hx-ripple-label">{{ labelText }}</text>
      <text class="hx-ripple-state" role="status">{{ stateText }}</text>
    </view>
    <button
      type="button"
      class="hx-ripple-pad"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @click="tap"
      @keydown="templateKey"
    >
      <view
        v-for="r in rings"
        :key="r.id"
        class="hx-ripple-ring"
        :class="{ 'hx-ripple-quick': r.quick }"
        :style="ringStyle(r)"
        aria-hidden="true"
      />
      <view v-if="seed" class="hx-ripple-seed" :style="seedStyle" aria-hidden="true" />
    </button>
    <view class="hx-ripple-foot">
      <text class="hx-ripple-hint">{{ hint }}</text>
      <button type="button" class="hx-btn hx-ripple-clear" :disabled="disabled" @click="clear">
        清空涟漪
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
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

type Ring = {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  quick: boolean;
};
const MAX_RINGS = 12;

const labelText = computed(() => props.label || "涟漪画板");
const root = ref<unknown>(null);
const rings = ref<Ring[]>([]);
const waves = ref(0);
const cleared = ref(false);
const seed = ref<{ x: number; y: number } | null>(null);
const reduced = ref(false);
const box = ref({ w: 288, h: 224 });

let h5 = false;
// H5 模板事件会被 uni-app 包装（click.detail 变成 {x,y}）；用最近的原生指针时间区分指针点击
// 与辅助技术合成的 click。H5 的键盘交互统一走原生 keydown 监听。
let lastPointerAt = 0;
let padEl: HTMLElement | null = null;
let mq: MediaQueryList | undefined;
let seq = 0;
let hold: { id: number; x: number; y: number; start: number } | null = null;
const timers = new Map<number, ReturnType<typeof setTimeout>>();

const stateText = computed(() => {
  if (props.disabled) return "已停用";
  if (waves.value > 0) return "已落下 " + waves.value + " 道涟漪";
  return cleared.value ? "已清空" : "等待落点";
});
const ariaLabel = computed(() => labelText.value + "，轻点或按住荡开涟漪");
const hint = computed(() => {
  if (props.disabled) return "已停用，画板不接受按压。";
  if (reduced.value) return "已减少动效：轻点后在落点短暂显示一圈静态圆环，随后自动消失。";
  return "轻点或按住画板，松手从落点荡开涟漪；按住越久涟漪越大，可连续点击；聚焦后按空格或回车从中心触发。";
});
const seedStyle = computed(() => ({
  left: (seed.value ? seed.value.x : 0).toFixed(1) + "px",
  top: (seed.value ? seed.value.y : 0).toFixed(1) + "px",
}));

function ringStyle(r: Ring) {
  const half = r.size / 2;
  return {
    left: r.x.toFixed(1) + "px",
    top: r.y.toFixed(1) + "px",
    width: r.size + "px",
    height: r.size + "px",
    marginLeft: (-half).toFixed(1) + "px",
    marginTop: (-half).toFixed(1) + "px",
    animationDelay: r.delay + "ms",
    animationDuration: r.duration + "ms",
  };
}

function dropRing(id: number) {
  const t = timers.get(id);
  if (t !== undefined) {
    clearTimeout(t);
    timers.delete(id);
  }
  const i = rings.value.findIndex((r) => r.id === id);
  if (i >= 0) rings.value.splice(i, 1);
}
function addRing(x: number, y: number, size: number, delay: number, duration: number, quick: boolean) {
  // 同时存在的涟漪环有上限：超过就丢弃最早的一环，避免快速连点时无限堆积。
  while (rings.value.length >= MAX_RINGS) dropRing(rings.value[0].id);
  const id = ++seq;
  rings.value.push({ id, x, y, size: Math.max(8, Math.round(size)), delay, duration, quick });
  timers.set(
    id,
    setTimeout(() => dropRing(id), quick ? 260 : delay + duration + 90),
  );
}
function wave(x: number, y: number, strength: number) {
  if (props.disabled) return;
  cleared.value = false;
  waves.value += 1;
  if (reduced.value) {
    addRing(x, y, 96, 0, 0, true);
    return;
  }
  const base = 70 + Math.max(0, Math.min(1, strength)) * 150;
  addRing(x, y, base, 0, 1080, false);
  addRing(x, y, base * 0.72, 110, 920, false);
  addRing(x, y, base * 0.46, 210, 780, false);
}
function measure() {
  // #ifdef H5
  if (padEl) {
    const r = padEl.getBoundingClientRect();
    if (r.width && r.height) box.value = { w: r.width, h: r.height };
  }
  // #endif
}
function spawnCenter() {
  measure();
  wave(box.value.w / 2, box.value.h / 2, 0.55);
}
function keys(e: KeyboardEvent) {
  if (props.disabled) return;
  if (e.key !== " " && e.key !== "Enter") return;
  e.preventDefault();
  if (e.repeat) return;
  spawnCenter();
}
function templateKey(e: KeyboardEvent) {
  if (!h5) keys(e);
}
function tap() {
  if (props.disabled) return;
  // 刚发生过指针交互时忽略随后的模板 click；辅助技术合成的 click 没有前置指针事件。
  if (h5 && Date.now() - lastPointerAt < 900) return;
  spawnCenter();
}
function clear() {
  if (props.disabled) return;
  timers.forEach((t) => clearTimeout(t));
  timers.clear();
  rings.value = [];
  seed.value = null;
  hold = null;
  waves.value = 0;
  cleared.value = true;
}

function local(ev: { clientX: number; clientY: number }) {
  // #ifdef H5
  if (!padEl) return null;
  const rect = padEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  box.value = { w: rect.width, h: rect.height };
  return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  // #endif
  return null;
}
function down(ev: PointerEvent) {
  // #ifdef H5
  if (props.disabled || !ev.isPrimary || ev.button !== 0 || !padEl) return;
  lastPointerAt = Date.now();
  if (hold) {
    // 上一次按压没有正常结束：丢弃它的蓄力，不补发涟漪。
    hold = null;
    seed.value = null;
  }
  const p = local(ev);
  if (!p) return;
  if (reduced.value) {
    wave(p.x, p.y, 0.4);
    return;
  }
  hold = { id: ev.pointerId, x: p.x, y: p.y, start: Date.now() };
  seed.value = { x: p.x, y: p.y };
  try {
    padEl.setPointerCapture(ev.pointerId);
  } catch {
    /* 指针可能已经结束 */
  }
  // #endif
}
function up(ev: PointerEvent) {
  lastPointerAt = Date.now();
  if (!hold || hold.id !== ev.pointerId) return;
  const h = hold;
  hold = null;
  seed.value = null;
  if (props.disabled) return;
  // 按得越久，强度越高；约 1 秒后达到最大，涟漪随之扩大。
  const strength = Math.min(1, 0.32 + (Date.now() - h.start) / 1500);
  wave(h.x, h.y, strength);
}
function cancel(ev: PointerEvent) {
  lastPointerAt = Date.now();
  if (hold && hold.id === ev.pointerId) {
    hold = null;
    seed.value = null;
  }
}
function motion(e: MediaQueryListEvent) {
  reduced.value = e.matches;
}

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
    const p = host.querySelector(".hx-ripple-pad");
    if (p instanceof HTMLElement) {
      padEl = p;
      p.addEventListener("pointerdown", down);
      p.addEventListener("pointerup", up);
      p.addEventListener("pointercancel", cancel);
      p.addEventListener("lostpointercapture", cancel);
      p.addEventListener("keydown", keys);
      measure();
    }
  }
  // #endif
});
onBeforeUnmount(() => {
  timers.forEach((t) => clearTimeout(t));
  timers.clear();
  // #ifdef H5
  if (mq) mq.removeEventListener("change", motion);
  if (padEl) {
    padEl.removeEventListener("pointerdown", down);
    padEl.removeEventListener("pointerup", up);
    padEl.removeEventListener("pointercancel", cancel);
    padEl.removeEventListener("lostpointercapture", cancel);
    padEl.removeEventListener("keydown", keys);
    padEl = null;
  }
  // #endif
  hold = null;
});
</script>
