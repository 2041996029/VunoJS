<template>
  <view :class="{ 'hx-nav-placeholder': fixed }"
    ><view class="hx-mobile-head" :class="{ 'hx-fixed': fixed }"
      ><button v-if="back" class="hx-inline" @click="emit('back')">返回</button
      ><text class="hx-heading">{{ title }}</text
      ><slot name="actions" /></view
  ></view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ title: string; fixed?: boolean; back?: boolean }>();
const emit = defineEmits<{ back: [] }>();
</script>
