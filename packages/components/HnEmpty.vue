<template>
  <view
    class="hx-empty"
    :class="{ 'hx-empty-error': error, 'hx-empty-compact': compact }"
    :role="error ? 'alert' : 'status'"
  >
    <view v-if="icon || ($slots && $slots.icon)" class="hx-empty-icon">
      <slot name="icon"><HnIcon v-if="icon" :name="icon" :size="28" /></slot>
    </view>
    <view class="hx-empty-label" :class="{ 'hx-error': error }">{{ label }}</view>
    <view v-if="description || ($slots && $slots.description)" class="hx-empty-description">
      <slot name="description">{{ description }}</slot>
    </view>
    <view v-if="error && $slots && $slots.error" class="hx-empty-error-detail">
      <slot name="error" />
    </view>
    <slot />
    <view
      v-if="action || secondaryAction || ($slots && ($slots.action || $slots.secondary))"
      class="hx-empty-actions"
    >
      <slot name="action">
        <button v-if="action" class="hx-btn hx-recover" @click="emit('action')">{{ action }}</button>
      </slot>
      <slot name="secondary">
        <button v-if="secondaryAction" class="hx-btn hx-empty-secondary" @click="emit('secondary')">
          {{ secondaryAction }}
        </button>
      </slot>
    </view>
  </view>
</template>
<script setup lang="ts">
// 空态/错误态（VUNO-11）：保留 label/action/error；新增 description、icon、次操作、
// 默认插槽与 error/action/secondary 具名插槽。role 随 error 在 alert/status 间切换；
// 内置按钮文案即可访问名称。具名插槽均为静态名称，供 Vue / uni H5 / 微信编译。
import "./brand-console";
import HnIcon from "./HnIcon.vue";
import type { IconName } from "./icons";
defineProps<{
  label: string;
  description?: string;
  action?: string;
  secondaryAction?: string;
  error?: boolean;
  icon?: IconName;
  compact?: boolean;
}>();
const emit = defineEmits<{ action: []; secondary: [] }>();
</script>
