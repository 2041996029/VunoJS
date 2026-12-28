<template>
  <view class="hx-empty" :role="error ? 'alert' : 'status'">
    <view :class="{ 'hx-error': error }">{{ label }}</view>
    <button v-if="action" class="hx-btn hx-recover" @click="$emit('action')">{{ action }}</button>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ label: string; action?: string; error?: boolean }>();
defineEmits<{ action: [] }>();
</script>
