<template>
  <view class="hx-like">
    <button
      class="hx-like-btn"
      :class="{
        'hx-like-on': modelValue,
        'hx-like-off': !modelValue,
        'hx-like-disabled': disabled,
        'hx-like-bursting': burst > 0,
      }"
      :disabled="disabled"
      :aria-pressed="modelValue"
      @click="toggle"
    >
      <view class="hx-like-visual" aria-hidden="true">
        <view v-if="burst > 0" :key="'burst-' + burst" class="hx-like-burst">
          <view class="hx-like-ring" />
          <view
            v-for="(deg, i) in sparkAngles"
            :key="i"
            class="hx-like-arm"
            :style="{ transform: 'rotate(' + deg + 'deg)' }"
          >
            <view
              class="hx-like-spark"
              :class="i % 2 ? 'hx-like-spark-near' : 'hx-like-spark-far'"
              :style="{ animationDelay: (i % 3) * 30 + 'ms' }"
            />
          </view>
        </view>
        <view class="hx-like-heart" :class="{ 'hx-like-pop': burst > 0 }" />
      </view>
      <text class="hx-like-text">{{ modelValue ? activeLabel : label }}</text>
      <text class="hx-like-count">{{ displayCount }}</text>
    </button>
    <text class="hx-like-live" role="status" aria-live="polite">{{ live }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    count?: number;
    label?: string;
    activeLabel?: string;
    disabled?: boolean;
  }>(),
  { count: 0, label: "点赞", activeLabel: "已赞" },
);
const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();

// 爆发只在本地点赞时播放；计时器结束或外部状态变更时复位，卸载时清理。
const burst = ref(0);
const live = ref("");
const sparkAngles = [0, 46, 92, 136, 181, 228, 274, 317];
let timer: ReturnType<typeof setTimeout> | undefined;
let pending: boolean | undefined;

// 基础计数只做展示：非有限值与负数都归零；已赞时视觉 +1，不持久化。
const baseCount = computed(() => {
  const n = Number(props.count);
  return Number.isFinite(n) ? Math.max(0, Math.trunc(n)) : 0;
});
const displayCount = computed(() => baseCount.value + (props.modelValue ? 1 : 0));

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
}

function toggle() {
  if (props.disabled) return;
  const next = !props.modelValue;
  pending = next;
  clearTimer();
  if (next) {
    burst.value += 1;
    timer = setTimeout(() => {
      burst.value = 0;
      timer = undefined;
    }, 820);
    live.value = props.activeLabel + "，当前计数 " + (baseCount.value + 1);
  } else {
    burst.value = 0;
    live.value = "已取消" + props.label + "，当前计数 " + baseCount.value;
  }
  emit("update:modelValue", next);
}

// v-model 回写产生的变化不打断本次爆发；只有宿主从外部改了选中态才清掉动画。
watch(
  () => props.modelValue,
  (now) => {
    if (pending !== undefined && now === pending) {
      pending = undefined;
      return;
    }
    pending = undefined;
    clearTimer();
    burst.value = 0;
    live.value = "";
  },
);

onBeforeUnmount(clearTimer);
</script>
