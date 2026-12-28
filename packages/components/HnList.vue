<template>
  <view
    ><view role="list"
      ><view v-for="item in items" :key="item.key" class="hx-entry" role="listitem"
        ><slot :item="item"
          ><text>{{ item.title }}</text
          ><view class="hx-type-muted">{{ item.description }}</view></slot
        ></view
      ></view
    ><view v-if="loading" role="status"><slot name="loading">加载中…</slot></view
    ><view v-else-if="!items.length"><slot name="empty">暂无记录</slot></view
    ><button v-else-if="more" class="hx-inline" @click="emit('more')">
      <slot name="more">加载更多</slot>
    </button></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{
  items: { key: string; title: string; description?: string }[];
  loading?: boolean;
  more?: boolean;
}>();
const emit = defineEmits<{ more: [] }>();
</script>
