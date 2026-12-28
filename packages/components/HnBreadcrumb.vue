<template>
  <view class="hx-space" role="navigation" aria-label="面包屑"
    ><view v-for="entry in shown" :key="entry.index" class="hx-space"
      ><button
        v-if="entry.more"
        class="hx-inline"
        aria-expanded="false"
        @click="expanded = true"
      >
        更多层级</button
      ><button
        v-else-if="entry.index < items.length - 1"
        class="hx-inline"
        @click="emit('select', entry.index)"
      >
        {{ entry.label }}</button
      ><text
        v-if="entry.index === items.length - 1"
        class="hx-breadcrumb-current"
        aria-current="page"
        >{{ entry.label }}</text
      ><text v-else class="hx-breadcrumb-sep" aria-hidden="true">/</text></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ items: string[]; max?: number }>();
const emit = defineEmits<{ select: [index: number] }>();
import { computed, ref, watch } from "vue";
const expanded = ref(false),
  limit = computed(() => Math.max(3, props.max || 5)),
  compact = computed(() => !expanded.value && props.items.length > limit.value);
// 只渲染可见层级：折叠时不再保留隐藏层的空包装，避免 flex gap 被撑大。
const shown = computed(() => {
  const all = props.items.map((label, index) => ({ index, label, more: false }));
  if (!compact.value) return all;
  const tail = props.items.length - limit.value + 2;
  return [all[0], { index: 1, label: "", more: true }, ...all.slice(tail)];
});
// 路径内容或折叠上限变化时恢复折叠；仅引用变化（同内容）不打断用户已展开的状态。
const trail = computed(() => props.items.join("\u0001"));
watch(
  () => trail.value + "\u0002" + props.items.length + "\u0002" + (props.max ?? ""),
  () => {
    expanded.value = false;
  },
);
</script>
