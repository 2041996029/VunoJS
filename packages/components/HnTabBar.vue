<template>
  <view class="hx-tabbar" :class="{ 'hx-docked': !inline }" role="navigation"
    ><button
      v-for="x in items"
      :key="x.key"
      class="hx-inline"
      :aria-current="modelValue === x.key ? 'page' : undefined"
      @click="emit('update:modelValue', x.key)"
    >
      {{ x.label }}<text class="hx-badge" v-if="x.badge">{{ x.badge }}</text>
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{
  items: { key: string; label: string; badge?: number }[];
  modelValue: string;
  inline?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [key: string] }>();
</script>
