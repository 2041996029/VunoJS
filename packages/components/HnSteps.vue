<template>
  <view class="hx-steps" :class="{ 'hx-steps-vertical': vertical }">
    <button
      v-for="(label, i) in items"
      :key="i"
      class="hx-step"
      :class="{
        'hx-step-current': current === i,
        'hx-step-error': current === i && error,
        'hx-step-done': i < current,
      }"
      :aria-current="current === i ? 'step' : undefined"
      :disabled="!clickable || i > current"
      @click="clickable && i <= current && emit('select', i)"
    >
      <text class="hx-step-number" aria-hidden="true">{{ i + 1 }}</text>
      <text
        >{{ label }} ·
        {{ i < current ? "完成" : i === current ? (error ? "错误" : "当前") : "待办" }}</text
      >
    </button>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{
  items: string[];
  current: number;
  error?: boolean;
  vertical?: boolean;
  clickable?: boolean;
}>();
const emit = defineEmits<{ select: [index: number] }>();
</script>
