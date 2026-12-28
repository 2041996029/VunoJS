<template>
  <view
    ref="root"
    class="hx-field hx-codeshake"
    :class="{
      'hx-codeshake-disabled': disabled,
      'hx-codeshake-invalid': invalid,
      'hx-codeshake-focused': focused,
    }"
  >
    <view class="hx-codeshake-head">
      <text class="hx-label hx-codeshake-label">{{ label }}</text>
      <text class="hx-codeshake-count">{{ code.length }} / {{ len }}</text>
    </view>
    <view class="hx-codeshake-field" :class="{ 'hx-codeshake-shaking': shaking }">
      <view class="hx-codeshake-boxes" aria-hidden="true">
        <view
          v-for="(char, i) in chars"
          :key="i"
          class="hx-codeshake-box"
          :class="{
            'hx-codeshake-box-fill': !!char,
            'hx-codeshake-box-active': focused && i === activeIndex,
          }"
        >
          <text v-if="char" class="hx-codeshake-digit">{{ char }}</text>
          <view v-else-if="focused && i === activeIndex" class="hx-codeshake-caret" />
        </view>
      </view>
      <input
        ref="inputRef"
        class="hx-codeshake-input"
        :value="code"
        :disabled="disabled"
        :maxlength="len"
        :inputmode="numeric ? 'numeric' : 'text'"
        autocomplete="one-time-code"
        text-content-type="one-time-code"
        :aria-label="label + '，' + len + ' 位'"
        :aria-invalid="invalid"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />
    </view>
    <text v-if="invalid" class="hx-error hx-codeshake-error" role="alert">{{ notice }}</text>
    <text v-else-if="hint" class="hx-hint hx-codeshake-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { inputText } from "./platform";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: string;
    length?: number;
    numeric?: boolean;
    error?: boolean;
    message?: string;
    disabled?: boolean;
    hint?: string;
  }>(),
  { length: 4, numeric: true },
);
const emit = defineEmits<{
  "update:modelValue": [value: string];
  complete: [value: string];
}>();

const focused = ref(false);
const shaking = ref(false);
const inputRef = ref<unknown>(null);
const root = ref<unknown>(null);
let shakeTimer: ReturnType<typeof setTimeout> | undefined;
let alive = true;

/** 1–8 位；4 位为默认，超过 8 位在 320px 下无法保持可读的触控格子。 */
const len = computed(() => {
  const raw = Math.trunc(Number(props.length));
  if (!Number.isFinite(raw) || raw < 1) return 4;
  return Math.min(8, raw);
});
function allowed(char: string) {
  return props.numeric ? /^[0-9]$/.test(char) : /^[A-Za-z0-9]$/.test(char);
}
function clean(raw: string) {
  return Array.from(String(raw ?? ""))
    .filter(allowed)
    .join("")
    .slice(0, len.value);
}
const code = computed(() => clean(props.modelValue));
const chars = computed(() => Array.from({ length: len.value }, (_, i) => code.value[i] ?? ""));
/** 正在等待输入的那一格；输满后不高亮任何格子。 */
const activeIndex = computed(() => (code.value.length < len.value ? code.value.length : -1));
const invalid = computed(() => !!props.error);
/** 校验是否通过完全由宿主决定，组件只负责展示错误并抖动。 */
const notice = computed(() => props.message || "验证码不正确，请重试");

function nativeInput(): HTMLInputElement | null {
  // #ifdef H5
  const node = inputRef.value;
  const host =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (host instanceof HTMLInputElement) return host;
  if (host instanceof Element) {
    const inner = host.querySelector("input");
    if (inner) return inner;
  }
  // uni H5 的内置 input 用 expose 暴露了内部方法，模板 ref 不一定带有 $el；从根节点兜底查询。
  const base = root.value;
  const baseHost =
    base && typeof base === "object" && "$el" in base ? (base as { $el?: unknown }).$el : base;
  if (baseHost instanceof Element) return baseHost.querySelector("input");
  // #endif
  return null;
}
function readValue(event?: Event): string {
  // #ifdef H5
  const el = nativeInput();
  if (el) return el.value;
  // #endif
  if (event) return inputText(event as Parameters<typeof inputText>[0]);
  return code.value;
}
function focusInput(select: boolean) {
  // #ifdef H5
  const el = nativeInput();
  if (!el || el.disabled) return;
  el.focus({ preventScroll: true });
  if (select) {
    try {
      el.select();
    } catch {
      /* 仅 H5 支持选区；小程序端忽略 */
    }
  }
  // #endif
}
/** 供宿主在「重新输入」等操作后把焦点放回验证码输入框；非 H5 为可调用空实现。 */
function focus() {
  focusInput(false);
}
defineExpose({ focus });

function onInput(event: Event) {
  if (props.disabled) return;
  const raw = readValue(event);
  const next = clean(raw);
  if (next !== raw) {
    // 裁剪非法字符/超长粘贴后，若受控值本身未变化，Vue 不会重绘 value，需要手动写回原生输入框。
    // #ifdef H5
    nextTick(() => {
      if (!alive) return;
      const el = nativeInput();
      if (el && el.value !== next) el.value = next;
    });
    // #endif
  }
  const prev = code.value;
  if (next === prev) return;
  emit("update:modelValue", next);
  if (next.length === len.value) emit("complete", next);
}
function onFocus() {
  focused.value = true;
}
function onBlur() {
  focused.value = false;
}

function triggerShake() {
  if (shakeTimer) {
    clearTimeout(shakeTimer);
    shakeTimer = undefined;
  }
  shaking.value = false;
  nextTick(() => {
    if (!alive) return;
    shaking.value = true;
    shakeTimer = setTimeout(() => {
      shaking.value = false;
      shakeTimer = undefined;
    }, 460);
  });
}

watch(
  () => props.error,
  (bad) => {
    if (!bad || props.disabled) return;
    // 错误时整组抖动并把焦点放回输入框、全选旧值：下一次按键即可整段重输。
    triggerShake();
    nextTick(() => {
      if (alive) focusInput(true);
    });
  },
);
watch(
  () => props.disabled,
  (off) => {
    if (!off) return;
    focused.value = false;
    if (shakeTimer) {
      clearTimeout(shakeTimer);
      shakeTimer = undefined;
    }
    shaking.value = false;
  },
);

onBeforeUnmount(() => {
  alive = false;
  if (shakeTimer) clearTimeout(shakeTimer);
  shakeTimer = undefined;
});
</script>
