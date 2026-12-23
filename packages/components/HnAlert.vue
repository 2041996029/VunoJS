<template>
  <view v-if="!hidden" class="hx-alert" :role="kind === 'error' ? 'alert' : 'status'"
    ><text class="hx-heading"
      >{{ kind === "error" ? "错误" : kind === "success" ? "成功" : "提示" }} · {{ title }}</text
    ><view>{{ message }}</view
    ><slot /><button
      v-if="closable"
      class="hx-inline"
      @click="
        hidden = true;
        emit('close');
      "
    >
      关闭
    </button></view
  >
</template>
<script setup lang="ts">
defineProps<{
  title: string;
  message?: string;
  kind?: "error" | "success" | "info";
  closable?: boolean;
}>();
const emit = defineEmits<{ close: [] }>();
import { ref } from "vue";
const hidden = ref(false);
</script>
