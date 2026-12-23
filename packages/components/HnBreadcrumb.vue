<template>
  <view class="hx-space" role="navigation" aria-label="面包屑"
    ><view v-for="(label, i) in items" :key="i" class="hx-space"
      ><button v-if="i === 1 && compact" class="hx-inline" @click="expanded = true">更多层级</button
      ><button
        v-else-if="i < items.length - 1 && (!compact || i === 0 || i >= items.length - limit + 2)"
        class="hx-inline"
        @click="emit('select', i)"
      >
        {{ label }}</button
      ><text v-if="i === items.length - 1" aria-current="page">{{ label }}</text
      ><text v-else-if="!compact || i < 2 || i >= items.length - limit + 2" aria-hidden="true"
        >/</text
      ></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{ items: string[]; max?: number }>();
const emit = defineEmits<{ select: [index: number] }>();
import { computed, ref } from "vue";
const expanded = ref(false),
  limit = computed(() => Math.max(3, props.max || 5)),
  compact = computed(() => !expanded.value && props.items.length > limit.value);
</script>
