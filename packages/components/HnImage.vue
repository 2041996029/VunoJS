<template>
  <view ref="root" class="hx-picture" :style="{ aspectRatio: String(ratio || 1.5) }"
    ><!-- #ifndef MP-WEIXIN --><image
      v-if="src && !failed"
      class="hx-photo"
      :src="src"
      :alt="alt"
      mode="aspectFill"
      :loading="lazy ? 'lazy' : 'eager'"
      @load="ready = true"
      @error="failed = true"
    /><!-- #endif --><!-- #ifdef MP-WEIXIN --><image
      v-if="src && !failed"
      class="hx-photo"
      :src="src"
      :alt="alt"
      mode="aspectFill"
      :lazy-load="lazy"
      @load="ready = true"
      @error="failed = true"
    /><!-- #endif --><view v-if="!ready" class="hx-image-placeholder"
      ><slot name="placeholder">{{ failed || !src ? "图片不可用" : "加载中…" }}</slot></view
    ><button v-if="preview && ready" class="hx-btn hx-zoom" @click="emit('preview', src)">
      预览
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  src: string;
  alt: string;
  ratio?: number;
  preview?: boolean;
  lazy?: boolean;
}>();
const emit = defineEmits<{ preview: [src: string] }>();
import { nextTick, onMounted, ref, watch } from "vue";
import { syncImageAlt } from "./platform";
const failed = ref(false),
  ready = ref(false);
const root = ref<unknown>(null);
function applyAlt() {
  void nextTick(() => syncImageAlt(root.value, props.alt));
}
onMounted(applyAlt);
watch(() => [props.src, props.alt, ready.value, failed.value], applyAlt);
watch(
  () => props.src,
  () => {
    failed.value = ready.value = false;
  },
);
</script>
