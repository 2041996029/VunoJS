<template>
  <view class="hx-result"
    ><text class="hx-type-muted">{{
      status === "success" ? "已完成" : status === "error" ? "操作失败" : "无权限"
    }}</text
    ><view class="hx-heading">{{ title }}</view
    ><text>{{ description }}</text
    ><view class="hx-space"
      ><button class="hx-btn hx-primary" @click="emit('action')">{{ action }}</button
      ><button v-if="secondary" class="hx-btn" @click="emit('secondary')">
        {{ secondary }}
      </button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{
  title: string;
  description?: string;
  status: "success" | "error" | "forbidden";
  action: string;
  secondary?: string;
}>();
const emit = defineEmits<{ action: []; secondary: [] }>();
</script>
