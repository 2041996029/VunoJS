<template>
  <view
    ref="root"
    class="hx-anchor"
    @mouseenter="hover && (open = true)"
    @mouseleave="hover && close()"
    ><button class="hx-btn" :aria-expanded="open" @click="open = !open">{{ label }}</button
    ><view v-if="open" ref="panel" class="hx-float"
      ><slot /><button class="hx-inline" @click="close">关闭</button></view
    ></view
  >
</template>
<script setup lang="ts">
defineProps<{ label: string; hover?: boolean }>();
import { useFloat } from "./floating";
import { ref } from "vue";
const open = ref(false);
function close() {
  open.value = false;
}
const { root, panel } = useFloat(open, close);
</script>
