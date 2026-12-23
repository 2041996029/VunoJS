<template>
  <view class="hx-alert hx-line" v-if="!closed"
    ><view class="hx-marquee"
      ><view :class="{ 'hx-running': scroll && !pause }">{{ message }}</view></view
    ><button v-if="scroll" class="hx-inline" @click="pause = !pause">
      {{ pause ? "播放" : "暂停" }}</button
    ><button
      v-if="closable"
      class="hx-inline"
      @click="
        closed = true;
        emit('close');
      "
    >
      关闭
    </button></view
  >
</template>
<script setup lang="ts">
defineProps<{ message: string; scroll?: boolean; closable?: boolean }>();
const emit = defineEmits<{ close: [] }>();
import { ref } from "vue";
const pause = ref(false),
  closed = ref(false);
</script>
