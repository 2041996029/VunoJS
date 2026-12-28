<template>
  <view class="hx-skeleton" role="status" aria-busy="true" :aria-label="label || '加载中'">
    <view v-for="n in count" :key="n" class="hx-placeholder" aria-hidden="true"></view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
const props = defineProps<{ rows?: number; label?: string }>();
const count = computed(() =>
  props.rows && Number.isSafeInteger(props.rows) && props.rows > 0 ? Math.min(props.rows, 20) : 3,
);
</script>
