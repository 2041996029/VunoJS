<template>
  <button
    ref="root"
    class="hx-bell"
    :class="{ 'hx-bell-on': modelValue, 'hx-bell-disabled': disabled }"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    :aria-disabled="disabled ? 'true' : undefined"
    :disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="toggle"
    @keydown="keys"
  >
    <view class="hx-bell-stage" aria-hidden="true">
      <view class="hx-bell-swing">
        <view class="hx-bell-cap" />
        <view class="hx-bell-dome">
          <view class="hx-bell-shine" />
        </view>
        <view class="hx-bell-lip" />
        <view class="hx-bell-clapper" />
      </view>
      <view class="hx-bell-ring hx-bell-ring-a" />
      <view class="hx-bell-ring hx-bell-ring-b" />
      <view class="hx-bell-badge"><text class="hx-bell-badge-text">3</text></view>
      <view class="hx-bell-slash" />
    </view>
    <view class="hx-bell-copy">
      <text class="hx-bell-label">{{ label }}</text>
      <text class="hx-bell-state">{{ stateText }}</text>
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

const stateText = computed(() => (props.modelValue ? "已开启 · 铃声响起" : "已关闭 · 保持静音"));

function toggle() {
  if (props.disabled) return;
  emit("update:modelValue", !props.modelValue);
}

// 原生 button 在浏览器里会把 Space/Enter 合成为 click；显式接管并取消默认行为，保证一次只切换一次。
// uni H5 会把内置组件上的模板事件包装成普通对象（没有 repeat / 原生 currentTarget），
// 所以 H5 在 onMounted 里给根元素挂原生 keydown；模板事件只服务非 H5 分支，nativeKeys 防止重复处理。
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
