<template>
  <view
    v-if="shown"
    class="hx-toast"
    :class="['hx-toast-' + (kind || 'info'), 'hx-toast-' + (position || 'top')]"
    :style="shiftStyle"
    :role="isAlert ? 'alert' : 'status'"
    :aria-live="isAlert ? 'assertive' : 'polite'"
    aria-atomic="true"
  >
    <text class="hx-toast-symbol" aria-hidden="true">{{ symbol }}</text>
    <text class="hx-toast-text">{{ shown }}</text>
    <button v-if="actionLabel" class="hx-inline hx-toast-action" @click="runAction">
      {{ actionLabel }}
    </button>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onScopeDispose, ref, watch } from "vue";
type ToastKind = "info" | "success" | "error" | "warning";
type ToastPosition =
  | "top"
  | "bottom"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";
const props = withDefaults(
  defineProps<{
    modelValue: string;
    kind?: ToastKind;
    /** 自动清空毫秒数，默认 2400；0 表示不自动关闭，由宿主清空。非正数/非有限值回退 2400。 */
    duration?: number;
    /** 位置：默认 top（旧行为，顶部居中）；bottom* 不遮挡抽屉顶部标题。 */
    position?: ToastPosition;
    /** 可选操作按钮文案；点击后 emit action，并关闭当前提示（队列模式下展示下一条）。 */
    actionLabel?: string;
    /** 在默认安全距离上额外增加的偏移（px，≥0），用于多实例错开。 */
    offset?: number;
    /**
     * 连续消息策略，默认 false（旧行为：新文案立即替换旧提示并重新计时）。
     * true：逐条排队展示，新消息不覆盖正在展示的提示；当前展示时长结束或点击操作后再展示下一条，
     * 队列清空时才向宿主 emit 空字符串。同值再次赋值不触发变更（与旧行为一致）。
     */
    queue?: boolean;
  }>(),
  { kind: "info", position: "top" },
);
const emit = defineEmits<{ "update:modelValue": [value: string]; action: [] }>();

const queued = ref("");
// 替换模式直接展示受控的 modelValue（保持旧行为）；排队模式展示内部当前条目。
const shown = computed(() => (props.queue ? queued.value : props.modelValue));
const isAlert = computed(() => props.kind === "error");
const symbol = computed(() =>
  props.kind === "success" ? "✓" : props.kind === "error" || props.kind === "warning" ? "!" : "i",
);
const shiftStyle = computed(() => {
  const value = props.offset;
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return undefined;
  return { "--hx-toast-shift": Math.round(value) + "px" };
});

const queue: string[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
}
function lifetime() {
  const value = props.duration;
  return value && value > 0 && Number.isFinite(value) ? value : 2400;
}
function schedule() {
  clearTimer();
  if (!shown.value || props.duration === 0) return;
  timer = setTimeout(onElapsed, lifetime());
}
function onElapsed() {
  timer = undefined;
  if (!shown.value) return;
  if (props.queue && queue.length) {
    // 队列模式：展示下一条并重新计时；宿主 modelValue 仍是最新入队文案，全部展示完才 emit 空字符串。
    queued.value = queue.shift() as string;
    schedule();
    return;
  }
  if (props.queue) queued.value = "";
  emit("update:modelValue", "");
}
function dismiss() {
  clearTimer();
  if (props.queue) {
    if (queue.length) {
      queued.value = queue.shift() as string;
      schedule();
      return;
    }
    queued.value = "";
  }
  emit("update:modelValue", "");
}
function runAction() {
  emit("action");
  dismiss();
}

// onScopeDispose 覆盖组件卸载与 effectScope.stop()（测试直接调用 setup 时也生效），清掉当前计时器。
onScopeDispose(clearTimer);
watch(
  () => [props.modelValue, props.kind, props.duration, props.queue] as const,
  ([value, , , queueMode], previous) => {
    const previousValue = previous ? previous[0] : undefined;
    const previousQueue = previous ? previous[3] : undefined;
    const valueChanged = value !== previousValue;
    if (!queueMode) {
      // 默认替换模式：丢弃队列，展示新文案并按当前 duration 重新计时（旧行为）。
      queue.length = 0;
      queued.value = value;
      schedule();
      return;
    }
    if (previousQueue !== true) {
      // 刚切到队列模式（或首次运行）：以当前文案为第一条。
      queue.length = 0;
      queued.value = value;
      schedule();
      return;
    }
    if (!value) {
      // 宿主主动清空：结束当前提示并清空排队内容。
      queue.length = 0;
      queued.value = "";
      clearTimer();
      return;
    }
    if (!queued.value) {
      queue.length = 0;
      queued.value = value;
      schedule();
      return;
    }
    if (!valueChanged || value === queued.value || value === queue[queue.length - 1]) {
      // 仅 kind/duration 变化：重计当前条目的计时器；不重复入队。
      schedule();
      return;
    }
    // 连续操作：新文案排队，不重启当前提示的计时器，避免关键反馈被后一条覆盖。
    queue.push(value);
  },
  { immediate: true },
);
</script>
