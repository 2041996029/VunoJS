<template>
  <view class="hx-steptrack" :class="{ 'hx-steptrack-disabled': disabled }">
    <view class="hx-steptrack-head">
      <text class="hx-steptrack-label">{{ title }}</text>
      <text class="hx-steptrack-count" role="status" aria-live="polite">{{
        count ? "第 " + (current + 1) + " / " + count + " 步" : "暂无步骤"
      }}</text>
    </view>
    <view v-if="count" class="hx-steptrack-canvas">
      <view
        class="hx-steptrack-rail"
        role="progressbar"
        :aria-label="title + '进度'"
        :aria-valuemin="count > 1 ? 1 : 0"
        :aria-valuemax="count"
        :aria-valuenow="current + 1"
        :aria-valuetext="'第 ' + (current + 1) + ' 步，共 ' + count + ' 步：' + list[current]"
        :style="railStyle"
      >
        <view class="hx-steptrack-fill" :style="{ width: fillPct + '%' }" />
      </view>
      <view class="hx-steptrack-nodes" role="list" :aria-label="title + '步骤'">
        <view v-for="(name, i) in list" :key="i" class="hx-steptrack-slot" role="listitem">
          <button
            class="hx-steptrack-node"
            :class="{ 'hx-steptrack-done': i < current, 'hx-steptrack-current': i === current }"
            :aria-current="i === current ? 'step' : undefined"
            :disabled="disabled"
            @click="go(i)"
          >
            <view
              class="hx-steptrack-dot"
              :class="{ 'hx-steptrack-dot-pop': pop === i }"
              aria-hidden="true"
            >
              <text v-if="i < current" class="hx-steptrack-mark">✓</text>
              <text v-else class="hx-steptrack-num">{{ i + 1 }}</text>
            </view>
            <text class="hx-steptrack-name">{{ name }}</text>
            <text class="hx-steptrack-sr"
              >第 {{ i + 1 }} 步，共 {{ count }} 步{{ i === current ? "，当前步骤" : "" }}</text
            >
          </button>
        </view>
      </view>
    </view>
    <text v-else class="hx-steptrack-empty">暂无步骤，请传入 steps。</text>
    <view class="hx-steptrack-nav">
      <button
        class="hx-steptrack-btn hx-steptrack-prev"
        :disabled="disabled || current <= 0"
        :aria-label="prevLabel"
        @click="go(current - 1)"
      >
        上一步
      </button>
      <button
        class="hx-steptrack-btn hx-steptrack-next"
        :disabled="disabled || current >= count - 1"
        :aria-label="nextLabel"
        @click="go(current + 1)"
      >
        下一步
      </button>
    </view>
    <text class="hx-steptrack-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, ref, watch } from "vue";

const props = defineProps<{
  label?: string;
  steps: string[];
  modelValue: number;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: number] }>();

const title = computed(() => props.label || "步骤");
const list = computed(() =>
  (Array.isArray(props.steps) ? props.steps : []).map((step, index) => {
    const text = String(step ?? "").trim();
    return text || "步骤 " + (index + 1);
  }),
);
const count = computed(() => list.value.length);
/** modelValue 为从 0 起的步骤下标；越界或非数字按 clamp 后的值展示。 */
const current = computed(() => {
  if (!count.value) return 0;
  const n = Math.round(Number(props.modelValue));
  if (!Number.isFinite(n)) return 0;
  return Math.min(count.value - 1, Math.max(0, n));
});

const railStyle = computed(() => {
  const n = count.value;
  if (n < 2) return { left: "50%", width: "0%" };
  return { left: 50 / n + "%", width: (100 * (n - 1)) / n + "%" };
});
const fillPct = computed(() => {
  const n = count.value;
  if (n < 2) return 100;
  return (current.value / (n - 1)) * 100;
});

const prevLabel = computed(() =>
  current.value > 0 ? "上一步：" + list.value[current.value - 1] : "上一步",
);
const nextLabel = computed(() =>
  current.value < count.value - 1 ? "下一步：" + list.value[current.value + 1] : "下一步",
);
const hint = computed(() =>
  count.value
    ? "点击节点或用按钮切换；当前：" + list.value[current.value] + "。"
    : "传入至少一个步骤后可用。",
);

const pop = ref<number | null>(null);
let popTimer: ReturnType<typeof setTimeout> | undefined;

watch(current, (value) => {
  if (popTimer !== undefined) {
    clearTimeout(popTimer);
    popTimer = undefined;
  }
  pop.value = value;
  popTimer = setTimeout(() => {
    popTimer = undefined;
    pop.value = null;
  }, 480);
});

function go(target: number) {
  if (props.disabled || !count.value) return;
  const next = Math.min(count.value - 1, Math.max(0, Math.round(Number(target))));
  if (!Number.isFinite(next) || next === current.value) return;
  emit("update:modelValue", next);
}

onBeforeUnmount(() => {
  if (popTimer !== undefined) {
    clearTimeout(popTimer);
    popTimer = undefined;
  }
});
</script>
