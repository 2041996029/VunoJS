<template>
  <view class="hx-picture" :style="{ aspectRatio: String(ratio || 1.5) }"
    ><image
      v-if="src && !failed"
      class="hx-photo"
      :src="src"
      :alt="alt"
      mode="aspectFill"
      :lazy-load="lazy"
      :loading="lazy ? 'lazy' : 'eager'"
      @load="ready = true"
      @error="failed = true"
    /><view v-if="!ready" class="hx-image-placeholder"
      ><slot name="placeholder">{{ failed || !src ? "图片不可用" : "加载中…" }}</slot></view
    ><button v-if="preview && ready" class="hx-btn hx-zoom" @click="emit('preview', src)">
      预览
    </button></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  src: string;
  alt: string;
  ratio?: number;
  preview?: boolean;
  lazy?: boolean;
}>();
const emit = defineEmits<{ preview: [src: string] }>();
import { ref, watch } from "vue";
const failed = ref(false),
  ready = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = ready.value = false;
  },
);
</script>
