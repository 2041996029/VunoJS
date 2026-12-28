<template>
  <view
    ref="root"
    class="hx-field hx-chips"
    :class="{ 'hx-chips-disabled': disabled, 'hx-chips-shaking': shaking, 'hx-chips-full': full }"
  >
    <view class="hx-chips-head">
      <text class="hx-label hx-chips-label">{{ label }}</text>
      <text
        class="hx-chips-count"
        :class="{ 'hx-chips-count-full': full }"
        role="status"
        aria-live="polite"
        >{{ items.length }} / {{ cap }}</text
      >
    </view>
    <view class="hx-chips-shell" @click="shellClick">
      <view v-for="(item, i) in items" :key="item" class="hx-chips-chip">
        <text class="hx-chips-text">{{ item }}</text>
        <button
          type="button"
          class="hx-chips-remove"
          :disabled="disabled"
          :aria-label="'移除标签 ' + item"
          @click.stop="removeAt(i)"
        >
          <text class="hx-chips-x" aria-hidden="true">×</text>
        </button>
      </view>
      <input
        ref="inputRef"
        class="hx-chips-input"
        :value="draft"
        :disabled="disabled"
        :placeholder="placeholderText"
        :aria-label="label"
        :confirm-hold="true"
        @input="onInput"
        @keydown="onKeydown"
        @confirm="onConfirm"
        @compositionstart="onComposeStart"
        @compositionend="onComposeEnd"
      />
    </view>
    <text
      v-if="notice"
      class="hx-error hx-chips-notice"
      role="status"
      aria-live="polite"
      >{{ noticeText }}</text
    >
    <text v-else class="hx-hint hx-chips-hint">{{ hintText }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { hasNativeInput, inputText } from "./platform";

const props = withDefaults(
  defineProps<{
    label: string;
    modelValue: string[];
    placeholder?: string;
    max?: number;
    disabled?: boolean;
  }>(),
  { max: 5 },
);
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();

type Notice = "" | "duplicate" | "full";
type Outcome = "empty" | "added" | "duplicate" | "full";

const draft = ref("");
const notice = ref<Notice>("");
const shaking = ref(false);
const composing = ref(false);
const inputRef = ref<unknown>(null);
const root = ref<unknown>(null);
let composeHost: Element | null = null;
let noticeTimer: ReturnType<typeof setTimeout> | undefined;
let shakeTimer: ReturnType<typeof setTimeout> | undefined;
let alive = true;

/** 上限非法（缺失/非数/小于 1）时回到默认 5，避免出现 NaN 计数。 */
const cap = computed(() => {
  const raw = Number(props.max);
  if (!Number.isFinite(raw) || raw < 1) return 5;
  return Math.trunc(raw);
});
/** 展示与提交都按 trim、去重、截断到上限后的列表处理，容忍宿主传入脏数据。 */
const items = computed<string[]>(() => {
  const source = Array.isArray(props.modelValue) ? props.modelValue : [];
  const out: string[] = [];
  for (const value of source) {
    const text = String(value ?? "").trim();
    if (text && !out.includes(text) && out.length < cap.value) out.push(text);
  }
  return out;
});
const full = computed(() => items.value.length >= cap.value);
const placeholderText = computed(() => {
  if (props.disabled) return "";
  if (full.value) return "已达上限";
  return props.placeholder ?? "输入标签后按 Enter 或逗号";
});
const hintText = computed(() => {
  if (props.disabled) return "已禁用，暂不可编辑";
  if (full.value) return "已达上限，移除标签后可继续添加";
  if (!items.value.length) return "输入后按 Enter 或逗号添加，最多 " + cap.value + " 个";
  return (
    "还可添加 " + Math.max(0, cap.value - items.value.length) + " 个；空输入时按退格删除最后一个"
  );
});
const noticeText = computed(() => {
  if (notice.value === "duplicate") return "该标签已存在，未重复添加";
  if (notice.value === "full") return "最多添加 " + cap.value + " 个标签，请先移除一个";
  return "";
});

/** 根节点：普通 Vue 是元素本身，uni H5 的组件 ref 带有 $el。 */
function rootElement(): Element | null {
  // #ifdef H5
  const node = root.value;
  const host =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (host instanceof Element) return host;
  // #endif
  return null;
}
/** 真实原生 input：优先模板 ref，uni H5 的 expose 拿不到 $el 时从根节点兜底查询。 */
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
  const base = rootElement();
  if (base) return base.querySelector("input");
  // #endif
  return null;
}
function readRaw(event?: Event): string {
  // #ifdef H5
  const el = nativeInput();
  if (el) return el.value;
  // #endif
  if (event) return inputText(event as Parameters<typeof inputText>[0]);
  return draft.value;
}
/** uni H5 的 input 事件有 100ms 节流；清空草稿后直接把原生值写回，避免旧事件把输入还原。 */
function syncDom(value: string) {
  // #ifdef H5
  const el = nativeInput();
  if (el && el.value !== value) el.value = value;
  // #endif
}
function flushDraft() {
  const value = draft.value;
  nextTick(() => {
    if (alive) syncDom(value);
  });
}
function focusField() {
  // #ifdef H5
  const el = nativeInput();
  if (!el || el.disabled) return;
  el.focus({ preventScroll: true });
  // #endif
}

function clearNotice() {
  if (noticeTimer) {
    clearTimeout(noticeTimer);
    noticeTimer = undefined;
  }
  notice.value = "";
}
function stopShake() {
  if (shakeTimer) {
    clearTimeout(shakeTimer);
    shakeTimer = undefined;
  }
  shaking.value = false;
}
/** 重复/超限：短抖 + 状态文字，2.4s 后自动收起；不阻塞继续输入。 */
function flag(kind: Exclude<Notice, "">) {
  notice.value = kind;
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.value = "";
    noticeTimer = undefined;
  }, 2400);
  stopShake();
  nextTick(() => {
    if (!alive) return;
    shaking.value = true;
    shakeTimer = setTimeout(() => {
      shaking.value = false;
      shakeTimer = undefined;
    }, 400);
  });
}

function append(
  list: string[],
  raw: string,
): { list: string[]; outcome: Outcome } {
  const text = raw.trim();
  if (!text) return { list, outcome: "empty" };
  if (list.includes(text)) return { list, outcome: "duplicate" };
  if (list.length >= cap.value) return { list, outcome: "full" };
  return { list: list.concat(text), outcome: "added" };
}

/** Enter / 小程序 confirm：提交整段草稿；逗号分隔的多段逐个尝试，超限部分留回草稿。 */
function commit(raw: string) {
  if (props.disabled) return;
  const parts = raw
    .split(/[,，]/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (!parts.length) {
    draft.value = "";
    flushDraft();
    return;
  }
  let working = items.value.slice();
  let added = false;
  let duplicate = false;
  let overflow = false;
  let leftover: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    const result = append(working, parts[i]);
    if (result.outcome === "added") {
      working = result.list;
      added = true;
      continue;
    }
    if (result.outcome === "duplicate") {
      duplicate = true;
      continue;
    }
    if (result.outcome === "full") {
      overflow = true;
      leftover = parts.slice(i);
      break;
    }
  }
  // 只有重复、没有任何新增时保留原文，方便改一改再提交；成功新增或超限时只留未处理的部分。
  draft.value = !added && !overflow && duplicate ? raw.trim() : leftover.join("，");
  if (added) emit("update:modelValue", working);
  if (overflow) flag("full");
  else if (duplicate) flag("duplicate");
  else if (added) clearNotice();
  flushDraft();
}

/** 输入逗号时立即把前面的完整标签收下，逗号后的半截文字留在输入框。 */
function applyCommas(raw: string) {
  const parts = raw.split(/[,，]/);
  const tail = parts.pop() ?? "";
  let working = items.value.slice();
  let added = false;
  let duplicate = false;
  let overflow = false;
  let leftover: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    const result = append(working, parts[i]);
    if (result.outcome === "added") {
      working = result.list;
      added = true;
      continue;
    }
    if (result.outcome === "duplicate") {
      duplicate = true;
      continue;
    }
    if (result.outcome === "full") {
      overflow = true;
      leftover = parts
        .slice(i)
        .map((part) => part.trim())
        .filter(Boolean);
      break;
    }
  }
  if (added) emit("update:modelValue", working);
  const rest = leftover.concat(tail.trim() ? [tail.trim()] : []);
  draft.value = rest.join("，");
  if (overflow) flag("full");
  else if (duplicate) flag("duplicate");
  else if (added) clearNotice();
  flushDraft();
}

function onInput(event: Event) {
  if (props.disabled) return;
  // H5 优先读真实 DOM 值：uni 的 input 事件晚到 100ms，直接用旧 detail 会覆盖刚清空的草稿。
  const raw = readRaw(event);
  if (composing.value || !/[,，]/.test(raw)) {
    draft.value = raw;
    // 用户开始修改重复草稿后，旧提示就不再准确，先收起；上限提示仍然有效。
    if (notice.value === "duplicate") clearNotice();
    return;
  }
  applyCommas(raw);
}
function onComposeStart() {
  composing.value = true;
}
function onComposeEnd() {
  // 只复位标记：plain Vue 与 uni H5 都会在 compositionend 之后补发 input 事件，
  // 由 onInput 统一处理最终文本与逗号，避免同一段文字被处理两次。
  composing.value = false;
}
function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return;
  // 输入法合成中按 Enter 是确认候选词，不能当成提交标签。
  if (composing.value || event.isComposing || event.keyCode === 229) return;
  if (event.key === "Enter") {
    event.preventDefault();
    commit(readRaw(event));
    return;
  }
  if (event.key === "Backspace") {
    const raw = readRaw(event);
    if (raw === "" && items.value.length) {
      event.preventDefault();
      removeAt(items.value.length - 1);
    }
  }
}
function onConfirm(event: Event) {
  if (props.disabled) return;
  // H5（普通 Vue 与 uni H5）的 Enter 已由 keydown 处理；这里只接小程序 confirm。
  if (hasNativeInput()) return;
  commit(inputText(event as Parameters<typeof inputText>[0]));
}
function shellClick() {
  if (props.disabled) return;
  focusField();
}
function removeAt(index: number) {
  if (props.disabled) return;
  const list = items.value.slice();
  if (index < 0 || index >= list.length) return;
  list.splice(index, 1);
  clearNotice();
  stopShake();
  emit("update:modelValue", list);
  nextTick(() => {
    if (alive) focusField();
  });
}

watch(
  () => props.disabled,
  (off) => {
    if (!off) return;
    composing.value = false;
    clearNotice();
    stopShake();
  },
);

onMounted(() => {
  // #ifdef H5
  // uni H5 会把模板 keydown 事件规范化为只含 key/code/repeat 等字段的普通对象，没有
  // isComposing/keyCode；且默认 ignoreCompositionEvent 不会派发模板 composition 事件。
  // 因此在根节点捕获阶段直接监听原生合成事件，作为输入法合成状态的唯一可靠来源。
  const host = rootElement();
  if (host instanceof Element) {
    composeHost = host;
    host.addEventListener("compositionstart", onComposeStart, true);
    host.addEventListener("compositionend", onComposeEnd, true);
  }
  // #endif
});

onBeforeUnmount(() => {
  alive = false;
  // #ifdef H5
  if (composeHost) {
    composeHost.removeEventListener("compositionstart", onComposeStart, true);
    composeHost.removeEventListener("compositionend", onComposeEnd, true);
    composeHost = null;
  }
  // #endif
  if (noticeTimer) clearTimeout(noticeTimer);
  if (shakeTimer) clearTimeout(shakeTimer);
  noticeTimer = undefined;
  shakeTimer = undefined;
});
</script>
