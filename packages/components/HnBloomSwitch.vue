<template>
  <button
    ref="root"
    class="hx-bloom"
    :class="{ 'hx-bloom-on': modelValue, 'hx-bloom-disabled': disabled }"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    :aria-disabled="disabled ? 'true' : undefined"
    :disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="toggle"
    @keydown="keys"
  >
    <view class="hx-bloom-stage" aria-hidden="true">
      <view class="hx-bloom-halo" />
      <view class="hx-bloom-flower">
        <view
          v-for="i in 6"
          :key="i"
          class="hx-bloom-arm"
          :style="{ transform: 'rotate(' + ((i - 1) * 60) + 'deg)' }"
        >
          <view class="hx-bloom-petal" :style="{ transitionDelay: petalDelay(i) }" />
        </view>
        <view class="hx-bloom-core" />
      </view>
      <view class="hx-bloom-sprout hx-bloom-sprout-a" />
      <view class="hx-bloom-sprout hx-bloom-sprout-b" />
    </view>
    <view class="hx-bloom-copy">
      <text class="hx-bloom-label">{{ label }}</text>
      <text class="hx-bloom-state">{{ stateText }}</text>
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

const stateText = computed(() => (props.modelValue ? "已开启 · 花瓣盛开" : "已关闭 · 花苞合拢"));

// 六片花瓣按序绽放（收拢时倒序），用 inline transition-delay 代替逐个写延时类。
function petalDelay(i: number) {
  const step = props.modelValue ? i - 1 : 6 - i;
  return step * 45 + "ms";
}

function toggle() {
  if (props.disabled) return;
  emit("update:modelValue", !props.modelValue);
}

// H5 的键盘用 onMounted 挂上的原生 keydown（有 repeat 与原生 preventDefault），
// uni H5 的模板事件是包装对象；模板事件保留给非 H5 兜底。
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
