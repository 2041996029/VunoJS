<template>
  <view
    ><view
      class="hx-type"
      :class="'hx-type-' + (kind || 'body')"
      :role="kind === 'title' ? 'heading' : undefined"
      :aria-level="kind === 'title' ? 2 : undefined"
      :style="lines && !open ? { display: '-webkit-box', WebkitLineClamp: lines } : {}"
      ><slot /></view
    ><button
      v-if="lines && expandable"
      class="hx-inline"
      :aria-expanded="open"
      @click="open = !open"
    >
      {{ open ? "收起" : "展开全文" }}
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ kind?: "title" | "body" | "muted"; lines?: number; expandable?: boolean }>();
import { ref } from "vue";
const open = ref(false);
</script>
