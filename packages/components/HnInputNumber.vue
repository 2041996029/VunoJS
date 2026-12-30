<template>
  <view ref="root" class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <view class="hx-line"
      ><button
        v-for="d in [-1, 1]"
        :key="d"
        ref="buttons"
        class="hx-btn"
        :style="{ order: d }"
        :disabled="
          disabled || (modelValue != null && (d === 1 ? modelValue >= high : modelValue <= low))
        "
        :aria-label="d === 1 ? '增加' : '减少'"
        @click="clickFallback(d)"
        @pointerdown="holdFallback(d)"
        @pointerup="stopFallback"
        @pointerleave="leaveFallback"
        @pointercancel="cancelFallback"
        @longpress="repeatFallback(d)"
        @touchend="stopFallback"
        @touchcancel="cancelFallback"
      >
        {{ d === 1 ? "＋" : "−" }}</button
      ><input
        class="hx-control hx-num"
        :class="{ 'hx-invalid': message }"
        :aria-label="description"
        :aria-describedby="describedBy || undefined"
        :aria-invalid="!!message"
        :aria-required="required ? 'true' : undefined"
        :placeholder="placeholder"
        :value="raw"
        :disabled="disabled"
        @input="input"
        @focus="focus"
        @blur="leave"
        @confirm="boundaryCommit"
        @keydown.enter="boundaryCommit" /></view
    ><text v-if="message" :id="describedBy" class="hx-error" role="alert">{{ message }}</text
    ><text v-else-if="hint" :id="describedBy" class="hx-hint">{{ hint }}</text
    ><text v-else-if="required && !disabled" class="hx-hint" aria-hidden="true">&#160;</text></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
const props = defineProps<{
  modelValue: number | null;
  label: string;
  step?: number;
  precision?: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  placeholder?: string;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: number | null];
  /** 草稿输入是否可解析为有效数字；用于父级在提交前禁用/提示；detail 为 false 时需阻止提交。 */
  validity: [valid: boolean];
}>();
import { computed, ref, watch, onBeforeUnmount, onMounted } from "vue";
import { useInputBoundary } from "./input-boundary";
import { inputText } from "./platform";
const raw = ref(""),
  parseError = ref("");
const root = ref<unknown>(null);
const boundary = useInputBoundary({ root: () => root.value, value: () => raw.value });
// 内部“请输入有效数字”先于外部业务 error；两者都优先于 hint，统一由 describedBy 关联错误元素。
// 必填空值以草稿 raw 判断：有效草稿在失焦提交前 modelValue 仍是旧值，不应继续显示“不能为空”。
const { message, description, touch, describedBy } = useField(
  props,
  () => parseError.value,
  () => raw.value.trim() === "",
);
const low = computed(() => props.min ?? -Number.MAX_SAFE_INTEGER),
  high = computed(() => props.max ?? Number.MAX_SAFE_INTEGER);
let lastValid = true;
function setValid(valid: boolean) {
  if (lastValid === valid) return;
  lastValid = valid;
  emit("validity", valid);
}
function isNumericDraft(text: string) {
  return !text || (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && Number.isFinite(+text));
}
/** required 时空值不可提交；disabled 时不显示必填错误，也不影响 validity 的旧行为。 */
function missingRequired(text: string) {
  return !!props.required && !props.disabled && !text;
}
function draftValid(text: string) {
  return isNumericDraft(text) && !missingRequired(text);
}
watch(
  () => props.modelValue,
  (v) => {
    raw.value = v == null ? "" : String(v);
    parseError.value = "";
    setValid(draftValid(raw.value.trim()));
  },
  { immediate: true },
);
watch(
  () => props.resetKey,
  () => {
    parseError.value = "";
  },
);
function input(e: Event) {
  const text = inputText(e);
  if (boundary.late(text)) return;
  raw.value = text;
  setValid(draftValid(raw.value.trim()));
}
function save(v: number | null) {
  if (props.disabled) return;
  const n =
    v === null
      ? null
      : Math.min(
          high.value,
          Math.max(low.value, +v.toFixed(Math.min(12, Math.max(0, props.precision ?? 8)))),
  );
  raw.value = n === null ? "" : String(n);
  parseError.value = "";
  setValid(draftValid(raw.value.trim()));
  if (n !== props.modelValue) emit("update:modelValue", n);
}
function commit() {
  const s = raw.value.trim();
  if (!s) return save(null);
  if (!isNumericDraft(s)) {
    parseError.value = "请输入有效数字";
    setValid(false);
    return;
  }
  save(+s);
}
function syncRaw(e: Event) {
  // 失焦 / 确认时 uni H5 的最后一次 input 可能仍在 100ms 节流窗口里；读当前 DOM 草稿再提交。
  const text = boundary.readValue(e);
  raw.value = text;
  setValid(draftValid(text.trim()));
}
function boundaryCommit(e: Event) {
  if (props.disabled) return;
  syncRaw(e);
  commit();
}
function focus() {
  boundary.unmute();
}
function leave(e: Event) {
  if (props.disabled) return;
  syncRaw(e);
  commit();
  boundary.mute();
  touch();
}
/** 提交前校验草稿；不改变已提交的 modelValue，但会显示错误并更新 validity。required 时空值也返回 false。 */
function validate(): boolean {
  const s = raw.value.trim();
  const missing = missingRequired(s);
  const valid = isNumericDraft(s) && !missing;
  parseError.value = valid || missing ? "" : "请输入有效数字";
  setValid(valid);
  if (missing) touch();
  return valid;
}
let timer: ReturnType<typeof setTimeout> | undefined;
let repeated = false;
const buttons = ref<unknown[]>([]);
function step(d: number) {
  save((props.modelValue ?? 0) + d * (props.step || 1));
}
function stop() {
  clearTimeout(timer);
  timer = undefined;
}
// 长按期间 pointerleave / pointercancel 必须回收抑制态：此时不会再有尾 click。
function cancelHold() {
  stop();
  repeated = false;
}
function repeat(d: number) {
  stop();
  if (
    props.disabled ||
    (d > 0 ? (props.modelValue ?? 0) >= high.value : (props.modelValue ?? 0) <= low.value)
  )
    return;
  repeated = true;
  step(d);
  timer = setTimeout(() => repeat(d), 130);
}
function hold(d: number) {
  stop();
  repeated = false;
  timer = setTimeout(() => repeat(d), 500);
}
// 尾部 click 只在同一次按压序列内被抑制；键盘触发的 click（detail === 0）始终独立步进。
function click(d: number, keyboard: boolean) {
  stop();
  if (repeated && !keyboard) {
    repeated = false;
    return;
  }
  repeated = false;
  step(d);
}

// uni H5 会把内置组件上的模板事件包装成普通对象（click.detail 为 {x,y}），无法区分键盘激活与指针尾
// click。H5（Vue 与 uni H5）统一在 onMounted 绑定原生监听，模板事件只用于微信等非 H5 降级。
function asElement(value: unknown): HTMLElement | null {
  let node: unknown = value;
  for (let depth = 0; depth < 3 && node; depth++) {
    if (Array.isArray(node)) {
      node = node[0];
      continue;
    }
    if (typeof HTMLElement !== "undefined" && node instanceof HTMLElement) return node;
    if (typeof node === "object" && node !== null) {
      const record = node as { nodeType?: unknown; $el?: unknown };
      if (record.nodeType === 1) return node as HTMLElement;
      if ("$el" in record) {
        node = record.$el;
        continue;
      }
    }
    break;
  }
  return null;
}
let nativeBound = false;
let incEl: HTMLElement | null = null;
let decEl: HTMLElement | null = null;
function holdFallback(d: number) {
  if (!nativeBound) hold(d);
}
function stopFallback() {
  if (!nativeBound) stop();
}
function leaveFallback() {
  if (!nativeBound) cancelHold();
}
function cancelFallback() {
  if (!nativeBound) cancelHold();
}
function repeatFallback(d: number) {
  if (!nativeBound) repeat(d);
}
function clickFallback(d: number) {
  if (!nativeBound) click(d, false);
}
function onPointerDown(d: number, e: PointerEvent) {
  if (props.disabled) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (e.isPrimary === false) return;
  hold(d);
}
const onDecDown = (e: PointerEvent) => onPointerDown(-1, e);
const onIncDown = (e: PointerEvent) => onPointerDown(1, e);
// 松手（含触摸隐式释放）后在按钮内会紧跟尾部 click：这里只停计时器，把抑制留给 click。
const onUp = () => stop();
// 按住期间移出（buttons 仍为 1）不会产生尾 click，立即回收抑制；释放时的隐式 leave（buttons 为 0）忽略。
const onLeave = (e: PointerEvent) => {
  if (e.buttons !== 0) cancelHold();
};
const onCancel = () => cancelHold();
const onDecClick = (e: MouseEvent) => click(-1, e.detail === 0);
const onIncClick = (e: MouseEvent) => click(1, e.detail === 0);
function bind(el: HTMLElement, down: (e: PointerEvent) => void, onClick: (e: MouseEvent) => void) {
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointerleave", onLeave);
  el.addEventListener("pointercancel", onCancel);
  el.addEventListener("click", onClick);
  el.addEventListener("touchend", onUp);
  el.addEventListener("touchcancel", onCancel);
}
function unbind(el: HTMLElement, down: (e: PointerEvent) => void, onClick: (e: MouseEvent) => void) {
  el.removeEventListener("pointerdown", down);
  el.removeEventListener("pointerup", onUp);
  el.removeEventListener("pointerleave", onLeave);
  el.removeEventListener("pointercancel", onCancel);
  el.removeEventListener("click", onClick);
  el.removeEventListener("touchend", onUp);
  el.removeEventListener("touchcancel", onCancel);
}
onMounted(() => {
  // #ifdef H5
  const nodes = (Array.isArray(buttons.value) ? buttons.value : [buttons.value])
    .map(asElement)
    .filter((el): el is HTMLElement => !!el);
  decEl = nodes.find((el) => el.getAttribute("aria-label") === "减少") ?? nodes[0] ?? null;
  incEl = nodes.find((el) => el.getAttribute("aria-label") === "增加") ?? nodes[1] ?? null;
  if (decEl) bind(decEl, onDecDown, onDecClick);
  if (incEl) bind(incEl, onIncDown, onIncClick);
  nativeBound = !!(decEl || incEl);
  // #endif
});
onBeforeUnmount(() => {
  // #ifdef H5
  if (decEl) unbind(decEl, onDecDown, onDecClick);
  if (incEl) unbind(incEl, onIncDown, onIncClick);
  // #endif
  nativeBound = false;
  decEl = null;
  incEl = null;
  stop();
  repeated = false;
});
defineExpose({ validate });
</script>
