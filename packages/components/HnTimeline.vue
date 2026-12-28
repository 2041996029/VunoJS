<template>
  <view
    ><view v-for="item in items" :key="item.key" class="hx-event"
      ><view class="hx-type-muted">{{ item.time }} · {{ item.status || "记录" }}</view
      ><text>{{ item.title }}</text
      ><slot :item="item" /></view
  ></view>
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{ items: { key: string; title: string; time: string; status?: string }[] }>();
</script>
