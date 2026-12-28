<template>
  <view class="hx-send">
    <button
      class="hx-send-btn"
      :class="{
        'hx-send-loading': loading && !sent,
        'hx-send-done': sent,
        'hx-send-disabled': disabled,
        'hx-send-busy': loading || sent,
      }"
      :disabled="disabled"
      :aria-disabled="disabled || loading || sent ? 'true' : undefined"
      :aria-busy="loading && !sent ? 'true' : undefined"
      @click="press"
    >
      <view class="hx-send-stage" :class="'hx-send-icon-' + iconState" aria-hidden="true">
        <view :key="iconState + ':' + seq" class="hx-send-glyph">
          <template v-if="iconState === 'done'">
            <view class="hx-send-checkbox"><view class="hx-send-check" /></view>
          </template>
          <template v-else>
            <view v-if="iconState === 'loading'" class="hx-send-trail">
              <view
                v-for="i in 3"
                :key="i"
                class="hx-send-dot"
                :style="{ animationDelay: (i - 1) * 150 + 'ms' }"
              />
            </view>
            <view class="hx-send-plane" />
          </template>
        </view>
      </view>
      <text class="hx-send-label">{{ shownLabel }}</text>
    </button>
    <text class="hx-send-live" role="status" aria-live="polite">{{ live }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    sent?: boolean;
    disabled?: boolean;
    loading?: boolean;
    sentLabel?: string;
    loadingLabel?: string;
  }>(),
  {
    label: "发送",
    sent: false,
    disabled: false,
    loading: false,
    sentLabel: "已发送",
    loadingLabel: "处理中…",
  },
);
const emit = defineEmits<{ send: [] }>();

// 组件只负责点击时的本机飞行动效与展示；sent / loading 始终由宿主控制。
// phase 表示本机动画阶段：fly（后撤→飞出）→ return（从左侧回场），随后回到 idle。
type Phase = "idle" | "fly" | "return";
const phase = ref<Phase>("idle");
const seq = ref(0);
const live = ref("");
let timer: ReturnType<typeof setTimeout> | undefined;

const iconState = computed(() => {
  if (props.sent) return "done";
  if (phase.value === "fly") return "fly";
  if (props.loading) return "loading";
  if (phase.value === "return") return "return";
  return "idle";
});
const shownLabel = computed(() =>
  props.sent ? props.sentLabel : props.loading ? props.loadingLabel : props.label,
);

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
}

function returnLater(delay: number) {
  clearTimer();
  phase.value = "return";
  seq.value += 1;
  timer = setTimeout(() => {
    timer = undefined;
    phase.value = "idle";
    seq.value += 1;
  }, delay);
}

function press() {
  if (props.disabled || props.loading || props.sent) return;
  clearTimer();
  phase.value = "fly";
  seq.value += 1;
  emit("send");
  timer = setTimeout(() => {
    timer = undefined;
    // 宿主已接管为处理中/已发送时交给对应状态；否则纸飞机回场，按钮仍可再次触发。
    if (props.sent || props.loading) {
      phase.value = "idle";
      seq.value += 1;
      return;
    }
    phase.value = "return";
    seq.value += 1;
    timer = setTimeout(() => {
      timer = undefined;
      phase.value = "idle";
      seq.value += 1;
    }, 460);
  }, 560);
}

watch(
  () => [props.sent, props.loading] as const,
  ([sent, loading], previous) => {
    const wasSent = previous ? previous[0] : false;
    const wasLoading = previous ? previous[1] : false;
    if (sent) {
      // 宿主确认发送：立刻定格为对勾；重置 sent 时再让纸飞机回场。
      clearTimer();
      phase.value = "idle";
      seq.value += 1;
      if (!wasSent) live.value = props.sentLabel;
      return;
    }
    if (wasSent) {
      live.value = "";
      returnLater(460);
      return;
    }
    if (loading) {
      if (!wasLoading) live.value = props.loadingLabel;
      return;
    }
    if (wasLoading) {
      // 处理结束但未确认发送：同样回场，允许重试。
      live.value = "";
      returnLater(460);
    }
  },
);

onBeforeUnmount(clearTimer);
</script>
