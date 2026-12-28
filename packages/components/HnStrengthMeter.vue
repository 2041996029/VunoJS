<template>
  <view
    ref="root"
    class="hx-field hx-strength"
    :class="['hx-strength-' + tone, { 'hx-strength-disabled': disabled }]"
  >
    <text class="hx-label hx-strength-label">{{ label }}</text>
    <view class="hx-strength-wrap">
      <input
        class="hx-strength-input"
        :type="visible ? 'text' : 'password'"
        :password="!visible"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-label="label"
        autocomplete="new-password"
        autocapitalize="off"
        autocorrect="off"
        spellcheck="false"
        @input="onInput"
      />
      <button
        type="button"
        class="hx-strength-eye"
        :class="{
          'hx-strength-eye-on': visible,
          'hx-strength-eye-off': !visible,
          'hx-strength-eye-blink': blink,
        }"
        :disabled="disabled"
        :aria-label="visible ? '隐藏密码' : '显示密码'"
        :aria-pressed="visible"
        @mousedown.prevent="holdFocus"
        @click="toggle"
      >
        <view class="hx-strength-eye-glyph" aria-hidden="true">
          <view class="hx-strength-eye-oval">
            <view class="hx-strength-eye-pupil" />
          </view>
          <view class="hx-strength-eye-slash" />
        </view>
      </button>
    </view>
    <view
      class="hx-strength-meter"
      role="meter"
      :aria-label="label + ' 强度'"
      :aria-valuemin="0"
      :aria-valuemax="4"
      :aria-valuenow="level"
      :aria-valuetext="'强度：' + levelText"
    >
      <view class="hx-strength-bars" aria-hidden="true">
        <view
          v-for="n in 4"
          :key="n"
          class="hx-strength-seg"
          :class="{ 'hx-strength-on': n <= level }"
        />
      </view>
    </view>
    <view class="hx-strength-meta">
      <text class="hx-strength-level" role="status" aria-live="polite">强度：{{ levelText }}</text>
      <text class="hx-strength-count">{{ modelValue.length }} 位</text>
    </view>
    <text class="hx-hint hx-strength-hint"
      >按长度与字符类别（小写、大写、数字、符号）估算，仅用于输入提示，不用于安全审计。</text
    >
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { inputText } from "./platform";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: string;
    placeholder?: string;
    disabled?: boolean;
  }>(),
  { placeholder: "输入密码以查看强度" },
);
const emit = defineEmits<{
  "update:modelValue": [value: string];
  /** 0=未输入，1=弱，2=一般，3=良好，4=强；宿主可据此决定提交按钮等状态。 */
  strength: [level: number];
}>();

const LEVELS = ["未输入", "弱", "一般", "良好", "强"];
const TONES = ["empty", "weak", "fair", "good", "strong"];

const visible = ref(false);
const blink = ref(false);
const root = ref<unknown>(null);
let blinkTimer: ReturnType<typeof setTimeout> | undefined;
let alive = true;

/**
 * 仅按长度与字符类别做启发式估算：不查泄露库、不评估字典词、不做熵计算，不能用于安全审计。
 * 长度达到 8/12 位、且包含 3 类及以上（小写/大写/数字/符号）时逐级提升。
 */
function strengthOf(text: string): number {
  if (!text) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9\s]/].reduce(
    (total, pattern) => total + (pattern.test(text) ? 1 : 0),
    0,
  );
  let level = 1;
  if (text.length >= 8) level += 1;
  if (text.length >= 12 && kinds >= 2) level += 1;
  if (kinds >= 3 && text.length >= 8) level += 1;
  return Math.min(4, level);
}
const level = computed(() => strengthOf(String(props.modelValue ?? "")));
const levelText = computed(() => LEVELS[level.value] ?? "弱");
const tone = computed(() => TONES[level.value] ?? "empty");

watch(level, (next) => emit("strength", next));
onMounted(() => {
  emit("strength", level.value);
  // #ifdef H5
  // uni H5 的 input 只支持 off / one-time-code 两种 textContentType，不认识 new-password；
  // 这里在挂载后把原生 input 的 autocomplete 显式设为 new-password，普通 Vue 端等价且无副作用。
  const node = root.value;
  const host =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  const el =
    host instanceof HTMLInputElement
      ? host
      : host instanceof Element
        ? host.querySelector("input")
        : null;
  if (el) el.setAttribute("autocomplete", "new-password");
  // #endif
});

function onInput(event: Event) {
  if (props.disabled) return;
  emit("update:modelValue", inputText(event as Parameters<typeof inputText>[0]));
}

function triggerBlink() {
  if (blinkTimer) {
    clearTimeout(blinkTimer);
    blinkTimer = undefined;
  }
  blink.value = false;
  nextTick(() => {
    if (!alive) return;
    blink.value = true;
    blinkTimer = setTimeout(() => {
      blink.value = false;
      blinkTimer = undefined;
    }, 320);
  });
}
/** mousedown 上已 preventDefault：点眼睛时输入框不失焦，键盘触发则仍停在按钮上。 */
function holdFocus() {
  /* 空实现：修饰符 .prevent 负责阻止默认的焦点转移。 */
}
function toggle() {
  if (props.disabled) return;
  visible.value = !visible.value;
  triggerBlink();
}

onBeforeUnmount(() => {
  alive = false;
  if (blinkTimer) clearTimeout(blinkTimer);
  blinkTimer = undefined;
});
</script>
