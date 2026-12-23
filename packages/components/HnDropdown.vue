<template>
  <view ref="root" class="hx-anchor"
    ><button class="hx-btn" :aria-expanded="open" @click="open = !open">{{ label }}</button
    ><view ref="panel" v-if="open" class="hx-float" role="menu"
      ><button
        v-for="item in items"
        :key="item.key"
        class="hx-inline"
        role="menuitem"
        :disabled="item.disabled"
        :class="{ 'hx-destructive': item.danger }"
        @click="choose(item.key)"
      >
        {{ item.label }}</button
      ><button class="hx-inline" @click="close">取消</button></view
    ></view
  >
</template>
<script setup lang="ts">
defineProps<{
  label: string;
  items: { key: string; label: string; disabled?: boolean; danger?: boolean }[];
}>();
const emit = defineEmits<{ select: [key: string] }>();
import { useFloat } from "./floating";
import { ref } from "vue";
const open = ref(false);
function close() {
  open.value = false;
}
const { root, panel } = useFloat(open, close);
function choose(k: string) {
  emit("select", k);
  close();
}
</script>
