<template>
  <view
    ref="root"
    class="hx-space hx-progress"
    :class="[
      'hx-progress-' + sizeName,
      'hx-progress-tone-' + resolvedTone,
      {
        'hx-progress-tide': variant === 'tide',
        'hx-tide-offscreen': offscreen,
        'hx-progress-busy': n == null,
      },
    ]"
    role="progressbar"
    :aria-label="label"
    :aria-valuemin="0"
    :aria-valuemax="100"
    :aria-valuenow="n"
    :aria-valuetext="valueText"
    :aria-busy="n == null ? 'true' : undefined"
  >
    <view
      v-if="circle"
      class="hx-ring"
      :style="{
        background:
          'conic-gradient(var(--hx-progress-color, var(--hn-accent)) ' +
          (n ?? 25) +
          '%,var(--hx-progress-track, var(--hn-line)) 0)',
      }"
    /><view v-else class="hx-meter" :class="{ 'hx-meter-tide': variant === 'tide' }"
      ><view
        class="hx-fill"
        :class="{ 'hx-busy-fill': n == null }"
        :style="{ width: (n ?? 33) + '%' }"
        ><view
          v-if="variant === 'tide' && n != null && n > 0 && n < 100"
          class="hx-tide-crest"
          aria-hidden="true"
          ><view class="hx-tide-wave hx-tide-wave-a" /><view
            class="hx-tide-wave hx-tide-wave-b"
        /></view></view></view
    ><text class="hx-progress-text"
      >{{ label }} · {{ n == null ? "处理中" : n + "%"
      }}{{ met ? " · 已达标" : "" }}</text
    >
  </view>
</template>
<script setup lang="ts">
// 进度条（VUNO-11）：保留线性/环形、variant="tide"、threshold 文案与 H5 离屏暂停。
// 新增 size（sm/md）与 tone（auto/accent/success/warning/danger）：tone 默认 auto，
// 达标时转 success，未达标保持 accent；显式 tone 优先，用于 CPU/配额等阈值场景。
// aria：progressbar + label；确定值给 valuenow/valuetext（「75%，已达标」）；
// 忙碌（value 缺失或非有限）不给 valuenow，aria-valuetext「处理中」且 aria-busy=true。
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
const props = defineProps<{
  value?: number;
  label: string;
  circle?: boolean;
  threshold?: number;
  variant?: "tide";
  size?: "sm" | "md";
  tone?: "auto" | "accent" | "success" | "warning" | "danger";
}>();
const root = ref<unknown>(null);
const offscreen = ref(false);
let observer: IntersectionObserver | undefined;
onMounted(() => {
  // #ifdef H5
  const node = root.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (!(el instanceof Element) || typeof IntersectionObserver === "undefined") return;
  observer = new IntersectionObserver(
    (entries) => {
      offscreen.value = !entries[0]?.isIntersecting;
    },
    { rootMargin: "48px" },
  );
  observer.observe(el);
  // #endif
});
onBeforeUnmount(() => observer?.disconnect());
// 非有限数字按不确定（忙碌）处理：不输出 aria-valuenow，也不显示 NaN%。
const n = computed(() => {
  if (props.value == null || !Number.isFinite(props.value)) return undefined;
  return Math.max(0, Math.min(100, props.value));
});
// 与旧实现同一比较：n/threshold 缺失或 NaN 时不算达标。
const met = computed(() => n.value != null && props.threshold != null && n.value >= props.threshold);
const resolvedTone = computed<"accent" | "success" | "warning" | "danger">(() => {
  const explicit = props.tone;
  if (explicit === "accent" || explicit === "success" || explicit === "warning" || explicit === "danger")
    return explicit;
  return met.value ? "success" : "accent";
});
const sizeName = computed(() => (props.size === "sm" ? "sm" : "md"));
const valueText = computed(() => {
  if (n.value == null) return "处理中";
  return n.value + "%" + (met.value ? "，已达标" : "");
});
</script>
