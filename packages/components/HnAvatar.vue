<template>
  <view class="hx-avatar" :class="{ 'hx-avatar-stack': stacked }" :style="style" :aria-label="name"
    ><image
      v-if="src && !failed"
      class="hx-photo"
      :src="src"
      :alt="name"
      mode="aspectFill"
      @error="failed = true"
    /><slot v-else>{{ Array.from(name)[0] || "?" }}</slot></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  src?: string;
  name: string;
  size?: number;
  square?: boolean;
  stacked?: boolean;
}>();
import { computed, ref, watch } from "vue";
const failed = ref(false);
watch(
  () => props.src,
  () => (failed.value = false),
);
const style = computed(() => ({
  width: (props.size || 40) + "px",
  height: (props.size || 40) + "px",
  borderRadius: props.square ? "20%" : "50%",
}));
</script>
