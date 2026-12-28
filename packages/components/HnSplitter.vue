<template>
  <view class="hx-split"
    ><view class="hx-space"
      ><button class="hx-btn" @click="set(modelValue ? 0 : last)">
        {{ modelValue ? "折叠" : "展开" }}</button
      ><button class="hx-btn" @click="set(initial ?? 50)">复位</button></view
    ><view ref="root" class="hx-split-row"
      ><view v-show="ratio" class="hx-split-pane" :style="{ flex: ratio + ' 1 0%' }"
        ><slot name="first" /></view
      ><view
        class="hx-split-grip"
        role="separator"
        tabindex="0"
        aria-orientation="vertical"
        aria-label="调整面板比例"
        :aria-valuenow="ratio"
        :aria-valuemin="ariaMin"
        :aria-valuemax="high"
        :aria-valuetext="collapsed ? '已折叠' : ratio + '%'"
        @keydown="key" /><view class="hx-split-pane" :style="{ flex: 100 - ratio + ' 1 0%' }"
        ><slot /></view></view
  ></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ modelValue: number; initial?: number; min?: number; max?: number }>();
const emit = defineEmits<{ "update:modelValue": [value: number] }>();
import { computed, ref } from "vue";
import { dragRatio } from "./layout";
const root = ref<unknown>();
const last = ref(50);
const low = computed(() => Math.max(1, Math.min(99, props.min ?? 15)));
const high = computed(() => Math.min(99, Math.max(low.value, props.max ?? 85)));
function clamp(n: number) {
  return Math.min(high.value, Math.max(low.value, n));
}
const ratio = computed(() => (props.modelValue === 0 ? 0 : clamp(props.modelValue)));
const collapsed = computed(() => ratio.value === 0);
// 折叠时 ratio 为 0：最小值同步放宽到 0，保证 aria-valuenow 落在 [min, max] 内。
const ariaMin = computed(() => (collapsed.value ? 0 : low.value));
function set(n: number) {
  if (!n && ratio.value) last.value = ratio.value;
  emit("update:modelValue", n === 0 ? 0 : clamp(n));
}
function key(e: KeyboardEvent) {
  let next: number | undefined;
  if (e.key === "ArrowLeft") next = collapsed.value ? 0 : clamp(ratio.value - 5);
  else if (e.key === "ArrowRight") next = collapsed.value ? low.value : clamp(ratio.value + 5);
  else if (e.key === "Home") next = collapsed.value ? 0 : low.value;
  else if (e.key === "End") next = high.value;
  if (next === undefined) return;
  e.preventDefault();
  set(next);
}
dragRatio(root, (n) => set(clamp(n)));
</script>
