<template>
  <button class="hx-inline" :disabled="status === 'loading' || status === 'end'" @click="load">
    {{ labels[status] }}
  </button>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ status: "ready" | "loading" | "end" | "error" }>();
const emit = defineEmits<{ load: [] }>();
const labels = {
  ready: "加载更多",
  loading: "加载中…",
  end: "没有更多了",
  error: "加载失败，重试",
};
function load() {
  if (props.status === "ready" || props.status === "error") emit("load");
}
</script>
