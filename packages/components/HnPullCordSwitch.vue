<template>
  <button
    ref="root"
    class="hx-cord"
    :class="{
      'hx-cord-on': modelValue,
      'hx-cord-disabled': disabled,
      'hx-cord-dragging': dragging,
    }"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    :aria-disabled="disabled ? 'true' : undefined"
    :disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="click"
    @keydown="keys"
  >
    <view class="hx-cord-stage" aria-hidden="true">
      <view class="hx-cord-beam" />
      <view class="hx-cord-cap" />
      <view class="hx-cord-shade" />
      <view class="hx-cord-bulb" />
      <view class="hx-cord-rope" :style="{ transform: 'translateY(' + pull + 'px)' }">
        <view class="hx-cord-line" />
        <view class="hx-cord-bead" />
      </view>
    </view>
    <view class="hx-cord-copy">
      <text class="hx-cord-label">{{ label }}</text>
      <text class="hx-cord-state">{{ stateText }}</text>
      <!-- #ifdef H5 --><text class="hx-cord-tip">点按，或向下拉绳</text><!-- #endif -->
    </view>
  </button>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  label: string;
  modelValue: boolean;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();

// 指针下拉的边界：最多拉 20px，达到 12px 才视为“拉到底”，松手后回弹并切换。
const PULL_MAX = 20;
const PULL_TRIGGER = 12;

const root = ref<unknown>(null);
let rootEl: HTMLElement | null = null;
let nativeKeys = false;

const pull = ref(0);
const dragging = ref(false);
let activePointerId: number | null = null;
let startY = 0;
let moved = 0;
let suppressClick = false;
let suppressTimer: ReturnType<typeof setTimeout> | undefined;

const stateText = computed(() => (props.modelValue ? "已开启 · 灯光亮起" : "已关闭 · 灯光熄灭"));

function toggle() {
  if (props.disabled) return;
  emit("update:modelValue", !props.modelValue);
}

function clearSuppress() {
  if (suppressTimer) {
    clearTimeout(suppressTimer);
    suppressTimer = undefined;
  }
  suppressClick = false;
}

// uni H5 会把内置组件上的模板事件包装成普通对象（没有 clientY / pointerId / 原生 currentTarget），
// 所以 H5 的原生 pointerdown 在 onMounted 里挂在根 DOM 上；move/up/cancel 挂 window，
// 指针移出按钮后仍能跟手、回弹。微信端没有指针事件，保留 click + 键盘路径。
function pointerDown(event: PointerEvent) {
  if (props.disabled || dragging.value) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  clearSuppress();
  dragging.value = true;
  activePointerId = event.pointerId;
  startY = event.clientY;
  moved = 0;
  pull.value = 0;
}

function pointerMove(event: PointerEvent) {
  if (!dragging.value || props.disabled) return;
  if (activePointerId !== null && event.pointerId !== activePointerId) return;
  const next = Math.min(PULL_MAX, Math.max(0, event.clientY - startY));
  moved = next;
  pull.value = next;
  if (next > 4 && event.cancelable !== false && typeof event.preventDefault === "function") {
    event.preventDefault();
  }
}

function pointerUp(event: PointerEvent) {
  if (!dragging.value) return;
  if (activePointerId !== null && event.pointerId !== activePointerId) return;
  activePointerId = null;
  dragging.value = false;
  const shouldToggle = !props.disabled && moved >= PULL_TRIGGER;
  pull.value = 0;
  moved = 0;
  if (!shouldToggle) return;
  // 拉绳松手后浏览器通常还会补发一次 click；在 80ms 窗口内抑制它，避免一次拉动切换两次。
  suppressClick = true;
  toggle();
  if (suppressTimer) clearTimeout(suppressTimer);
  suppressTimer = setTimeout(clearSuppress, 80);
}

function pointerCancel(_event?: Event) {
  activePointerId = null;
  dragging.value = false;
  pull.value = 0;
  moved = 0;
}

function click() {
  if (props.disabled) return;
  if (suppressClick) {
    clearSuppress();
    return;
  }
  toggle();
}

// H5 的键盘用 onMounted 挂上的原生 keydown（有 repeat 与原生 preventDefault）；
// 模板事件在 uni H5 是包装对象，只在非 H5 或挂载失败时兜底。
function handleKey(event: KeyboardEvent) {
  if (props.disabled) return;
  if (event.key !== " " && event.key !== "Enter" && event.key !== "Spacebar") return;
  if (typeof event.preventDefault === "function") event.preventDefault();
  if (event.repeat) return;
  clearSuppress();
  toggle();
}
function keys(event: KeyboardEvent) {
  if (nativeKeys) return;
  handleKey(event);
}

watch(
  () => props.disabled,
  (off) => {
    if (!off) return;
    pointerCancel();
    clearSuppress();
  },
);

onMounted(() => {
  // #ifdef H5
  const node = root.value as unknown;
  const el = node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (!(el instanceof HTMLElement)) return;
  rootEl = el;
  el.addEventListener("keydown", handleKey);
  el.addEventListener("pointerdown", pointerDown);
  window.addEventListener("pointermove", pointerMove, { passive: false });
  window.addEventListener("pointerup", pointerUp);
  window.addEventListener("pointercancel", pointerCancel);
  window.addEventListener("blur", pointerCancel);
  nativeKeys = true;
  // #endif
});

onBeforeUnmount(() => {
  // #ifdef H5
  if (rootEl) {
    rootEl.removeEventListener("keydown", handleKey);
    rootEl.removeEventListener("pointerdown", pointerDown);
    window.removeEventListener("pointermove", pointerMove);
    window.removeEventListener("pointerup", pointerUp);
    window.removeEventListener("pointercancel", pointerCancel);
    window.removeEventListener("blur", pointerCancel);
    rootEl = null;
  }
  // #endif
  nativeKeys = false;
  pointerCancel();
  clearSuppress();
});
</script>
