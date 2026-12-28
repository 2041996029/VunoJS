<template>
  <button
    ref="root"
    class="hx-rocker"
    :class="{
      'hx-rocker-on': modelValue,
      'hx-rocker-off': !modelValue,
      'hx-rocker-disabled': disabled,
    }"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    :aria-disabled="disabled ? 'true' : undefined"
    :disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="toggle"
    @keydown="keys"
  >
    <view class="hx-rocker-stage" aria-hidden="true">
      <view class="hx-rocker-paddle">
        <view class="hx-rocker-half hx-rocker-half-on"><text class="hx-rocker-mark">开</text></view>
        <view class="hx-rocker-half hx-rocker-half-off"><text class="hx-rocker-mark">关</text></view>
      </view>
    </view>
    <view class="hx-rocker-copy">
      <text class="hx-rocker-label">{{ label }}</text>
      <text class="hx-rocker-state">{{ stateText }}</text>
    </view>
  </button>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const props = defineProps<{
  label: string;
  modelValue: boolean;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();

const root = ref<unknown>(null);
let rootEl: HTMLElement | null = null;
let nativeKeys = false;

const stateText = computed(() => (props.modelValue ? "已开启 · 电源接通" : "已关闭 · 电源断开"));

function toggle() {
  if (props.disabled) return;
  emit("update:modelValue", !props.modelValue);
}

// 同一套键盘语义：Space / Enter 只切换一次，原生 button 的合成 click 被 preventDefault 取消。
// H5 使用 onMounted 挂上的原生 keydown（uni H5 的模板事件是包装对象，没有 repeat），模板事件只作非 H5 兜底。
function handleKey(event: KeyboardEvent) {
  if (props.disabled) return;
  if (event.key !== " " && event.key !== "Enter" && event.key !== "Spacebar") return;
  if (typeof event.preventDefault === "function") event.preventDefault();
  if (event.repeat) return;
  toggle();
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
  nativeKeys = true;
  // #endif
});

onBeforeUnmount(() => {
  // #ifdef H5
  if (rootEl) {
    rootEl.removeEventListener("keydown", handleKey);
    rootEl = null;
  }
  // #endif
  nativeKeys = false;
});
</script>
