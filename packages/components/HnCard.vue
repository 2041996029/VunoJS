<template>
  <view class="hx-card hx-panel"
    ><view class="hx-line"
      ><view
        ><view v-if="title" class="hx-heading">{{ title }}</view
        ><view v-if="description" class="hx-type-muted">{{ description }}</view></view
      ><slot name="actions" /></view
    ><slot
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ title?: string; description?: string }>();
</script>
