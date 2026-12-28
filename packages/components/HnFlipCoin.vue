<template>
  <view
    class="hx-coin"
    :class="{
      'hx-coin-flipping': flipping,
      'hx-coin-to-heads': flipping && target === 'heads',
      'hx-coin-to-tails': flipping && target === 'tails',
      'hx-coin-landed': landed,
      'hx-coin-disabled': disabled,
    }"
    @click="cardClick"
  >
    <button
      ref="root"
      class="hx-coin-btn"
      :aria-label="labelText"
      :aria-disabled="disabled ? 'true' : undefined"
      :aria-busy="flipping ? 'true' : undefined"
      :disabled="disabled"
      :tabindex="disabled ? -1 : 0"
      @click.stop="startFlip"
      @keydown="keys"
    >
      <view class="hx-coin-stage" aria-hidden="true">
        <view class="hx-coin-shadow" />
        <view class="hx-coin-toss">
          <view
            class="hx-coin-disc"
            :class="'hx-coin-side-' + side"
            :style="{ transform: 'rotateX(' + (side === 'tails' ? 180 : 0) + 'deg)' }"
          >
            <view class="hx-coin-face hx-coin-face-heads">
              <view class="hx-coin-ring" />
              <view class="hx-coin-sun" />
            </view>
            <view class="hx-coin-face hx-coin-face-tails">
              <view class="hx-coin-ring" />
              <view class="hx-coin-moon" />
            </view>
          </view>
        </view>
      </view>
      <view class="hx-coin-copy">
        <text class="hx-coin-label">{{ labelText }}</text>
      </view>
    </button>
    <view class="hx-coin-foot">
      <text class="hx-coin-hint">点按抛一次</text>
      <text class="hx-coin-result" role="status" aria-live="polite">{{ statusText }}</text>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

type CoinSide = "heads" | "tails";

const props = withDefaults(
  defineProps<{
    label?: string;
    disabled?: boolean;
    headsLabel?: string;
    tailsLabel?: string;
  }>(),
  { label: "抛硬币", headsLabel: "正面", tailsLabel: "反面" },
);
const emit = defineEmits<{ result: [value: "heads" | "tails"] }>();

// 与 _moments-switches.scss 中 hx-coin-toss / hx-coin-spin-* 的 0.9s 动画对应；
// H5 用 onMounted 挂的原生 animationend 落定，同长计时器兜底（CSS 动画被禁用、后台标签页不触发事件等）。
const FLIP_MS = 900;

const root = ref<unknown>(null);
let rootEl: HTMLElement | null = null;
let nativeKeys = false;

const side = ref<CoinSide>("heads");
const target = ref<CoinSide>("heads");
const flipping = ref(false);
const landed = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const labelText = computed(() => props.label || "抛硬币");
const headsText = computed(() => props.headsLabel || "正面");
const tailsText = computed(() => props.tailsLabel || "反面");

const statusText = computed(() => {
  if (flipping.value) return "正在抛掷…";
  if (!landed.value) return "尚未抛掷";
  return "结果：" + (side.value === "heads" ? headsText.value : tailsText.value);
});

function prefersReducedMotion() {
  // #ifdef H5
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  // #endif
  return false;
}

function clearTimer() {
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
}

function settle(value: CoinSide) {
  clearTimer();
  target.value = value;
  side.value = value;
  flipping.value = false;
  landed.value = true;
  emit("result", value);
}

// 点击与 Space / Enter 共用一个入口：flipping 期间直接忽略，动画结束前不会 emit。
function startFlip() {
  if (props.disabled || flipping.value) return;
  const next: CoinSide = Math.random() < 0.5 ? "heads" : "tails";
  if (prefersReducedMotion()) {
    settle(next);
    return;
  }
  clearTimer();
  target.value = next;
  // 动画从“另一面”起转到目标面：to-heads 由 180° 转到 1080°，to-tails 由 0° 转到 900°。
  side.value = next === "heads" ? "tails" : "heads";
  landed.value = false;
  flipping.value = true;
  timer = setTimeout(() => {
    if (flipping.value) settle(target.value);
  }, FLIP_MS);
}

// 原生 animationend（onMounted 挂在根按钮上，捕获冒泡上来的 disc / toss / shadow 动画结束）。
// 第一次落定后 flipping 变 false，后续重复事件与兜底计时器都会直接返回。
function finish() {
  if (flipping.value) settle(target.value);
}

// 整张卡片都是可点区域（按钮 + 底部结果区）；按钮上的 click 用 .stop 防止冒泡后重复触发。
function cardClick() {
  startFlip();
}

// uni H5 的模板 keydown 是包装对象（没有 repeat）；H5 用 onMounted 挂的原生 keydown，模板事件仅非 H5 兜底。
function handleKey(event: KeyboardEvent) {
  if (props.disabled) return;
  if (event.key !== " " && event.key !== "Enter" && event.key !== "Spacebar") return;
  if (typeof event.preventDefault === "function") event.preventDefault();
  if (event.repeat) return;
  startFlip();
}
function keys(event: KeyboardEvent) {
  if (nativeKeys) return;
  handleKey(event);
}

onMounted(() => {
  // #ifdef H5
  const node = root.value as unknown;
  const el = node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (!(el instanceof HTMLElement)) return;
  rootEl = el;
  el.addEventListener("keydown", handleKey);
  el.addEventListener("animationend", finish);
  nativeKeys = true;
  // #endif
});

onBeforeUnmount(() => {
  // #ifdef H5
  if (rootEl) {
    rootEl.removeEventListener("keydown", handleKey);
    rootEl.removeEventListener("animationend", finish);
    rootEl = null;
  }
  // #endif
  nativeKeys = false;
  clearTimer();
});
</script>
