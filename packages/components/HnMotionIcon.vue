<template>
  <view
    ref="root"
    class="hx-motion"
    :class="['hx-motion-' + name, { 'hx-motion-paused': paused || offscreen }]"
    :style="{ fontSize: px + 'px', color: color || undefined }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="!label"
  >
    <template v-if="name === 'pixel-snake'">
      <view
        v-for="i in 25"
        :key="i"
        class="hx-motion-part hx-mp-tile"
        :style="{ animationDelay: (i - 1) * 46 + 'ms' }"
      />
    </template>
    <template v-else-if="name === 'dot-field'">
      <view
        v-for="i in 16"
        :key="i"
        class="hx-motion-part hx-mp-dot"
        :style="{
          animationDelay:
            (Math.abs(((i - 1) % 4) - 1.5) + Math.abs(Math.floor((i - 1) / 4) - 1.5)) * 120 + 'ms',
        }"
      />
    </template>
    <template v-else-if="name === 'rising-words'">
      <text
        v-for="(ch, i) in letters"
        :key="i"
        class="hx-motion-letter"
        :style="{ animationDelay: i * 100 + 'ms' }"
        >{{ ch }}</text
      >
    </template>
    <template v-else-if="name === 'pendulum'">
      <view class="hx-motion-part hx-mp-pivot" />
      <view class="hx-motion-part hx-mp-arm"><view class="hx-mp-bob" /></view>
    </template>
    <template v-else>
      <view
        v-for="part in parts"
        :key="part"
        class="hx-motion-part"
        :class="'hx-mp-' + part"
      />
    </template>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { motionIconParts, type MotionIconName } from "./motion-icons";
// UI-53：把 UI Moments 的加载动效概念独立重实现为 HnMotionIcon。
// 使用 em 相对尺寸 + currentColor，全部为 view/text 与 CSS 动画，无图片、无运行时依赖。
// 与静态 HnIcon 分开：HnIcon 负责 210 个线性图标，HnMotionIcon 只负责 18 个循环动效。
const props = defineProps<{
  name: MotionIconName;
  size?: number;
  color?: string;
  label?: string;
  paused?: boolean;
}>();
const root = ref<unknown>(null);
const offscreen = ref(false);
let observer: IntersectionObserver | undefined;
const px = computed(() => Math.min(160, Math.max(24, Number(props.size) || 64)));
const parts = computed(() => motionIconParts[props.name] || []);
const letters = "Loading".split("");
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
    { rootMargin: "64px" },
  );
  observer.observe(el);
  // #endif
});
onBeforeUnmount(() => observer?.disconnect());
</script>
