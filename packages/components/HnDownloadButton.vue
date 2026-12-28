<template>
  <view class="hx-dl">
    <button
      class="hx-dl-btn"
      :class="['hx-dl-' + mode, { 'hx-dl-disabled': disabled }]"
      :disabled="disabled"
      :aria-disabled="disabled || mode === 'running' ? 'true' : undefined"
      :aria-busy="mode === 'running' ? 'true' : undefined"
      :aria-label="ariaLabel"
      @click="press"
    >
      <view class="hx-dl-ring" :style="ringStyle" aria-hidden="true">
        <view class="hx-dl-core">
          <text v-if="mode === 'running'" class="hx-dl-pct">{{ pct }}%</text>
          <view v-else-if="mode === 'done'" class="hx-dl-check" />
          <text v-else-if="mode === 'error'" class="hx-dl-bang">!</text>
          <view v-else class="hx-dl-arrow"><view class="hx-dl-tray" /></view>
        </view>
      </view>
      <text class="hx-dl-label">{{ shownLabel }}</text>
    </button>
    <text class="hx-dl-live" role="status" aria-live="polite">{{ live }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    value?: number;
    state?: "idle" | "running" | "done" | "error";
    disabled?: boolean;
    runningLabel?: string;
    doneLabel?: string;
    errorLabel?: string;
  }>(),
  {
    label: "下载",
    value: 0,
    state: "idle",
    runningLabel: "下载中",
    doneLabel: "已完成",
    errorLabel: "下载失败，点击重试",
  },
);
const emit = defineEmits<{ click: [] }>();

// 进度与结果全部来自宿主：组件不下载、不推进、不假定完成。
// running 时点击不触发，idle / done / error 时 emit click 交给宿主决定重试或重下。
const states = ["idle", "running", "done", "error"] as const;
const mode = computed<"idle" | "running" | "done" | "error">(() =>
  states.includes(props.state) ? props.state : "idle",
);
const pct = computed(() => {
  const n = Number(props.value);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 0;
});
const shownLabel = computed(() => {
  if (mode.value === "running") return props.runningLabel;
  if (mode.value === "done") return props.doneLabel;
  if (mode.value === "error") return props.errorLabel;
  return props.label;
});
const ariaLabel = computed(() =>
  mode.value === "running" ? props.runningLabel + "，" + pct.value + "%" : shownLabel.value,
);
const ringStyle = computed(() => {
  const color =
    mode.value === "done"
      ? "var(--hn-success)"
      : mode.value === "error"
        ? "var(--hn-danger)"
        : "var(--hn-accent)";
  const stop = mode.value === "done" || mode.value === "error" ? 100 : mode.value === "running" ? pct.value : 0;
  return { background: "conic-gradient(" + color + " " + stop + "%, var(--hn-line) 0)" };
});

const live = ref("");
watch(mode, (now, was) => {
  if (now === "running") live.value = props.runningLabel;
  else if (now === "done") live.value = props.doneLabel;
  else if (now === "error") live.value = props.errorLabel;
  else if (was) live.value = "";
});

function press() {
  if (props.disabled || mode.value === "running") return;
  emit("click");
}
</script>
