<template>
  <button class="hx-btn hx-top" v-if="(scrollTop ?? height) >= (threshold ?? 320)" @click="go">
    回到顶部
  </button>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  threshold?: number;
  target?: string;
  scrollTop?: number;
  instant?: boolean;
}>();
const emit = defineEmits<{ back: [] }>();
import { ref } from "vue";
import { observeScroll, scrollHome } from "./nav";
const height = ref(0);
observeScroll(
  (y) => (height.value = y),
  () => props.target,
);
function go() {
  scrollHome(props.target, !!props.instant);
  emit("back");
}
</script>
