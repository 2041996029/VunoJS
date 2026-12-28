<template>
  <view
    ref="root"
    class="hx-space"
    :class="{ 'hx-progress-tide': variant === 'tide', 'hx-tide-offscreen': offscreen }"
    role="progressbar"
    :aria-label="label"
    :aria-valuenow="n"
    ><view
      v-if="circle"
      class="hx-ring"
      :style="{
        background: 'conic-gradient(var(--hn-accent) ' + (n ?? 25) + '%,var(--hn-line) 0)',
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
        /></view></view
      ></view
    ><text
      >{{ label }} · {{ n == null ? "处理中" : n + "%"
      }}{{ n != null && threshold != null && n >= threshold ? " · 已达标" : "" }}</text
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  value?: number;
  label: string;
  circle?: boolean;
  threshold?: number;
  variant?: "tide";
}>();
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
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
</script>
