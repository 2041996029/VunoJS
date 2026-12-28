<template>
  <view class="hx-breath" :class="{ 'hx-breath-paused': !active, 'hx-breath-reduced': reduced }">
    <view class="hx-breath-head">
      <text class="hx-breath-title">{{ title }}</text>
      <text class="hx-breath-phase" role="status" aria-live="polite">{{ phaseText }}</text>
    </view>
    <view class="hx-breath-stage">
      <button
        class="hx-breath-orb"
        :aria-pressed="innerPaused ? 'true' : 'false'"
        :aria-label="ariaLabel"
        @click="toggle"
      >
        <view :key="restartKey" class="hx-breath-field" aria-hidden="true">
          <view class="hx-breath-aura" :style="{ animationDuration: cycle + 's' }" />
          <view class="hx-breath-halo" :style="{ animationDuration: cycle + 's' }" />
          <view class="hx-breath-mid" :style="{ animationDuration: cycle + 's' }" />
          <view class="hx-breath-core" :style="{ animationDuration: cycle + 's' }" />
        </view>
      </button>
    </view>
    <text class="hx-breath-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  paused?: boolean;
  duration?: number;
  label?: string;
}>();
const emit = defineEmits<{
  "update:paused": [value: boolean];
  phase: [value: "inhale" | "exhale" | "paused"];
}>();

const title = computed(() => props.label || "呼吸练习");
/** duration 为整周期秒数（默认 8：4 秒吸气 + 4 秒呼气），限制在 2–30 秒。 */
const cycle = computed(() => {
  const n = Number(props.duration);
  return Number.isFinite(n) ? Math.min(30, Math.max(2, n)) : 8;
});
const halfMs = computed(() => (cycle.value * 1000) / 2);
const halfLabel = computed(() => String(Math.round((cycle.value / 2) * 10) / 10));

const innerPaused = ref(!!props.paused);
const reduced = ref(false);
const phase = ref<"inhale" | "exhale">("inhale");
/** 递增后重建动画层，让 duration 变化时 CSS 动画从 0% 重新开始。 */
const restartKey = ref(0);

const active = computed(() => !innerPaused.value && !reduced.value);
const phaseText = computed(() =>
  active.value ? (phase.value === "inhale" ? "吸气" : "呼气") : "已暂停",
);
const shownPhase = computed<"inhale" | "exhale" | "paused">(() =>
  active.value ? phase.value : "paused",
);
const hint = computed(() => {
  if (reduced.value) return "已按系统偏好减少动效，圆球保持静态并停止计时。";
  if (innerPaused.value) {
    return "已暂停 · 点按圆球继续 " + halfLabel.value + " 秒吸气 / " + halfLabel.value + " 秒呼气。";
  }
  return halfLabel.value + " 秒吸气 · " + halfLabel.value + " 秒呼气 · 点按圆球暂停。";
});
const ariaLabel = computed(() => {
  if (reduced.value) return title.value + "，已按系统偏好静态显示，点击切换暂停状态";
  return (
    title.value + "，" + phaseText.value + "，" + (innerPaused.value ? "点击继续" : "点击暂停")
  );
});

let timer: ReturnType<typeof setTimeout> | undefined;
let remain = halfMs.value;
let startedAt = 0;
let mq: MediaQueryList | undefined;

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
}
function arm(ms: number) {
  clearTimer();
  startedAt = Date.now();
  remain = ms;
  timer = setTimeout(tick, ms);
}
function tick() {
  timer = undefined;
  phase.value = phase.value === "inhale" ? "exhale" : "inhale";
  arm(halfMs.value);
}
function syncTimer() {
  if (!active.value) {
    if (timer !== undefined) clearTimer();
    if (startedAt) {
      remain = Math.max(0, remain - (Date.now() - startedAt));
      startedAt = 0;
    }
    return;
  }
  if (timer !== undefined) return;
  if (remain <= 0) remain = halfMs.value;
  arm(remain);
}
function resetCycle() {
  clearTimer();
  phase.value = "inhale";
  remain = halfMs.value;
  startedAt = 0;
  restartKey.value += 1;
  syncTimer();
}
function toggle() {
  innerPaused.value = !innerPaused.value;
  emit("update:paused", innerPaused.value);
  syncTimer();
}
function onMotionChange() {
  reduced.value = mq ? mq.matches : false;
  resetCycle();
}

watch(
  () => props.paused,
  (value) => {
    const next = !!value;
    if (innerPaused.value === next) return;
    innerPaused.value = next;
    syncTimer();
  },
);
watch(cycle, resetCycle);
watch(shownPhase, (value, old) => {
  if (old !== undefined) emit("phase", value);
});

onMounted(() => {
  // #ifdef H5
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.value = mq.matches;
    if (typeof mq.addEventListener === "function") mq.addEventListener("change", onMotionChange);
  }
  // #endif
  resetCycle();
});

onBeforeUnmount(() => {
  clearTimer();
  // #ifdef H5
  if (mq && typeof mq.removeEventListener === "function") {
    mq.removeEventListener("change", onMotionChange);
  }
  // #endif
});
</script>
