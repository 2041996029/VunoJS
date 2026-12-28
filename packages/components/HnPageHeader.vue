<template>
  <view class="hx-page-head"
    ><button v-if="back" class="hx-inline" @click="emit('back')">返回</button
    ><view
      ><view class="hx-heading">{{ title }}</view
      ><text class="hx-type-muted">{{ description }}</text></view
    ><slot name="actions"
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ title: string; description?: string; back?: boolean }>();
const emit = defineEmits<{ back: [] }>();
</script>
