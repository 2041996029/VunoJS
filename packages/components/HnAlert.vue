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
import "./brand-console";
const props = defineProps<{
  title: string;
  message?: string;
  kind?: "error" | "success" | "info";
  closable?: boolean;
}>();
const emit = defineEmits<{ close: [] }>();
import { ref, watch } from "vue";
const hidden = ref(false);
// 关闭只隐藏当前这条提示；父级换成新文案后重新显示，不必用 key 重建实例。
watch([() => props.title, () => props.message], () => {
  hidden.value = false;
});
</script>
