<template>
  <view
    class="hx-result"
    :class="['hx-result-' + status, { 'hx-result-compact': compact }]"
    :role="status === 'error' ? 'alert' : 'status'"
    :aria-busy="status === 'loading' ? 'true' : undefined"
  >
    <view v-if="icon || ($slots && $slots.icon)" class="hx-result-icon">
      <slot name="icon"><HnIcon v-if="icon" :name="icon" :size="28" /></slot>
    </view>
    <text class="hx-type-muted hx-result-status" :class="'hx-result-status-' + status">{{
      statusText
    }}</text>
    <view class="hx-heading hx-result-title" role="heading" aria-level="2">{{ title }}</view>
    <view v-if="description || ($slots && $slots.description)" class="hx-result-description">
      <slot name="description">{{ description }}</slot>
    </view>
    <view v-if="details || ($slots && $slots.details)" class="hx-result-details">
      <slot name="details">{{ details }}</slot>
    </view>
    <view
      v-if="action || secondary || ($slots && ($slots.default || $slots.actions))"
      class="hx-result-actions"
    >
      <button v-if="action" class="hx-btn hx-primary" @click="emit('action')">{{ action }}</button>
      <button v-if="secondary" class="hx-btn" @click="emit('secondary')">{{ secondary }}</button>
      <slot />
      <slot name="actions" />
    </view>
  </view>
</template>
<script setup lang="ts">
// 结果页（VUNO-11）：保留 status/title/description/action/secondary 旧契约（action/secondary 改为可选），
// 新增 warning/loading/info 状态、details（错误详情/权限说明）、icon、compact 与
// description/details/actions/icon 具名插槽；默认插槽与 actions 都渲染在操作区。
// role：error=alert，其余=status；loading 额外 aria-busy=true。标题为 level 2 标题。
import "./brand-console";
import { computed } from "vue";
import HnIcon from "./HnIcon.vue";
import type { IconName } from "./icons";
type ResultStatus = "success" | "error" | "forbidden" | "warning" | "loading" | "info";
const props = defineProps<{
  title: string;
  description?: string;
  status?: ResultStatus;
  action?: string;
  secondary?: string;
  details?: string;
  icon?: IconName;
  compact?: boolean;
}>();
const emit = defineEmits<{ action: []; secondary: [] }>();
const labels: Record<ResultStatus, string> = {
  success: "已完成",
  error: "操作失败",
  forbidden: "无权限",
  warning: "需要注意",
  loading: "处理中",
  info: "提示",
};
const status = computed<ResultStatus>(() => props.status ?? "info");
const statusText = computed(() => labels[status.value] ?? labels.info);
</script>
