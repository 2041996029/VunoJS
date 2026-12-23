<template>
<view :class="vertical?'hx-field':'hx-space'"><button v-for="(label,i) in items" :key="i" class="hx-step" :aria-current="current===i?'step':undefined" :disabled="!clickable||i>current" @click="emit('select',i)">{{i+1}} · {{label}} · {{i<current?'完成':i===current?(error?'错误':'当前'):'待办'}}</button></view>
</template>
<script setup lang="ts">
defineProps<{items:string[];current:number;error?:boolean;vertical?:boolean;clickable?:boolean}>();
const emit = defineEmits<{select:[index:number]}>();

</script>
