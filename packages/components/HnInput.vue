<template>
  <view ref="root" class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view class="hx-input-wrap" :class="{ 'hx-input-wrap-password': isPassword }">
      <input
        class="hx-control"
        :type="inputType"
        :name="name"
        :id="id"
        :autocomplete="autocomplete"
        :inputmode="inputmode"
        :autofocus="autofocus ? true : undefined"
        :readonly="readonly"
        :password="isPassword ? !revealed : undefined"
        :aria-label="description"
        :aria-describedby="describedBy || undefined"
        :aria-invalid="!!message"
        :aria-required="required ? 'true' : undefined"
        :class="{ 'hx-invalid': message }"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :maxlength="maxLength"
        @input="update"
        @focus="focus"
        @blur="leave"
        @confirm="sync"
        @keydown.enter="sync"
      />
      <button
        v-if="isPassword"
        type="button"
        class="hx-eye"
        :disabled="disabled"
        :aria-label="revealed ? '隐藏密码' : '显示密码'"
        :aria-pressed="revealed"
        @mousedown.prevent="holdFocus"
        @click="toggle"
      >
        {{ revealed ? "隐藏" : "显示" }}
      </button>
    </view>
    <text v-if="message" :id="describedBy" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" :id="describedBy" class="hx-hint">{{ hint }}</text>
    <!-- 失焦与下一控件的按下、松开可能交错，预留必填校验行避免点击目标位移。 -->
    <text v-else-if="required && !disabled" class="hx-hint" aria-hidden="true">&#160;</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onMounted, ref, watch } from "vue";
import { useField } from "./field";
import { useInputBoundary } from "./input-boundary";
import { inputText } from "./platform";

type InputType = "text" | "password" | "email" | "url" | "search" | "tel" | "number";
type InputMode = "none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: string;
    disabled?: boolean;
    required?: boolean;
    resetKey?: string | number;
    error?: string;
    hint?: string;
    placeholder?: string;
    /** 最大长度；不传表示不限制（不再默认 64 截断）。 */
    limit?: number;
    /** 原生输入类型；`password` 会自动带显示/隐藏切换（默认隐藏）。 */
    type?: InputType;
    name?: string;
    id?: string;
    autocomplete?: string;
    inputmode?: InputMode;
    autofocus?: boolean;
    readonly?: boolean;
  }>(),
  { type: "text" },
);
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const { message, description, touch, describedBy } = useField(props);
const root = ref<unknown>(null);
const boundary = useInputBoundary({ root: () => root.value, value: () => props.modelValue });
const revealed = ref(false);
const isPassword = computed(() => props.type === "password");
// 切换显示时只改渲染类型，值始终来自 modelValue / 当前 DOM，不进入日志或错误消息。
const inputType = computed(() => (isPassword.value && revealed.value ? "text" : props.type));
/**
 * 普通 Vue 省略 maxlength 即不限制；uni H5/微信的 input 默认 140，不显式传 -1 会继续截断长 Token。
 * 只有运行在 uni 环境（全局 uni 存在）时才回退 -1，Vue 端不设置该属性。
 */
const maxLength = computed(() => {
  if (props.limit != null) return props.limit;
  return typeof (globalThis as { uni?: unknown }).uni !== "undefined" ? -1 : undefined;
});

// 类型切到 password 或表单重置时回到隐藏态，避免沿用上一次的显示状态。
watch(
  () => [props.type, props.resetKey] as const,
  () => {
    revealed.value = false;
  },
);

/** H5 上从根节点找到真正的原生 input（uni H5 的 <input> 是包裹原生控件的 uni-input）。 */
function nativeInput(): HTMLInputElement | null {
  // #ifdef H5
  const node = root.value as { $el?: unknown } | null;
  const host = node && typeof node === "object" && "$el" in node ? node.$el : node;
  if (typeof Element !== "undefined" && host instanceof Element) {
    return host instanceof HTMLInputElement ? host : host.querySelector("input");
  }
  // #endif
  return null;
}
/**
 * uni H5 的 uni-input 只把部分属性传给内部原生输入：autocomplete 只认 off/one-time-code，
 * id/name/readonly 停在包装节点或丢失，email/url/search 类型被降级为 text。这里把这些显式
 * props 补到原生 input（普通 Vue 端模板已直接绑定，重复写入等价且无副作用；微信端走编译期模板）。
 */
function syncNative() {
  // #ifdef H5
  if (typeof Element === "undefined") return;
  const el = nativeInput();
  if (!el) return;
  const shell = el.closest("uni-input");
  if (props.id) {
    if (shell && shell.getAttribute("id") === props.id) shell.removeAttribute("id");
    if (el.id !== props.id) el.id = props.id;
  } else {
    el.removeAttribute("id");
  }
  if (props.name) el.setAttribute("name", props.name);
  else el.removeAttribute("name");
  if (props.autocomplete) el.setAttribute("autocomplete", props.autocomplete);
  else el.removeAttribute("autocomplete");
  if (props.readonly != null) {
    if (props.readonly) el.setAttribute("readonly", "");
    else el.removeAttribute("readonly");
  }
  // email/url/search 在 uni H5 会降级为 text；统一按期望类型回写，切回 text 时也能还原。
  const desired = inputType.value;
  if (el.type !== desired) el.type = desired;
  // #endif
}
watch(
  () => [props.id, props.name, props.autocomplete, props.readonly, props.type, revealed.value] as const,
  syncNative,
  { flush: "post" },
);
onMounted(() => {
  syncNative();
  // #ifdef H5
  if (props.autofocus) nativeInput()?.focus();
  // #endif
});

/** mousedown 已 prevent：鼠标点切换时输入框不失焦；键盘激活仍停在按钮上。 */
function holdFocus() {
  /* 空实现：修饰符 .prevent 负责阻止默认的焦点转移。 */
}
function toggle() {
  if (props.disabled) return;
  // 普通 Vue 每次键入都会回写 modelValue；uni H5 的 input 事件 100ms 才派发。切换类型可能重绘
  // 内部控件，先读取当前原生文本补进 model，保证刚键入的密码不因切换显示而丢失。
  const current = boundary.domValue();
  if (current !== undefined && current !== props.modelValue) emit("update:modelValue", current);
  revealed.value = !revealed.value;
}
function update(event: Parameters<typeof inputText>[0]) {
  if (props.disabled) return;
  const value = inputText(event);
  if (boundary.late(value)) return;
  emit("update:modelValue", value);
}
function sync(event: Event) {
  if (props.disabled) return;
  const value = boundary.readValue(event);
  if (value !== props.modelValue) emit("update:modelValue", value);
}
function focus() {
  boundary.unmute();
}
function leave(event: Event) {
  sync(event);
  boundary.mute();
  touch();
}
</script>
