<template>
  <view class="hx-desc" :style="gridStyle">
    <view v-if="!rows.length" class="hx-desc-empty" role="status">
      <slot name="empty">{{ emptyText || "暂无信息" }}</slot>
    </view>
    <view
      v-for="item in rows"
      :key="item.uid"
      class="hx-desc-item"
      :style="{ gridColumn: 'span ' + item.span }"
    >
      <view class="hx-type-muted hx-desc-label">{{ item.label }}</view>
      <view
        class="hx-desc-value"
        :class="[
          item.mono ? 'hx-desc-mono' : '',
          item.tone !== 'default' ? 'hx-desc-tone-' + item.tone : '',
        ]"
      >
        <slot name="value" :item="item" :value="item.value" :index="item.index" :slot-name="item.slot">
          <text v-if="item.value == null || item.value === ''">{{ placeholder || "—" }}</text>
          <text v-else>{{ item.value }}</text>
        </slot>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
// 描述列表（VUNO-20）：兼容旧 items（{label,value?,span?}[]，另接受 string[] 作为仅标签项）、
// columns、placeholder 与窄屏单列；新增对象项 key/slot/mono/tone、空态（emptyText 与 empty 插槽）
// 以及静态 value 作用域插槽（{ item, value, index, slotName }，宿主按 item.key/item.slot 分支渲染）。
// 微信不支持动态插槽名，因此不按项生成具名插槽；所有值定制走同一个 value 插槽。
import "./brand-console";
import { computed } from "vue";
import { useNarrow } from "./layout";
type DescriptionTone =
  | "default"
  | "muted"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "violet";
interface DescriptionItem {
  key?: string;
  label: string;
  value?: string | number | null;
  span?: number;
  slot?: string;
  mono?: boolean;
  tone?: DescriptionTone;
}
const props = defineProps<{
  items: (DescriptionItem | string)[];
  columns?: number;
  placeholder?: string;
  emptyText?: string;
}>();
const narrow = useNarrow();
const cols = computed(() => (narrow.value ? 1 : Math.min(6, Math.max(1, Math.floor(props.columns || 2)))));
const gridStyle = computed(() => ({
  gridTemplateColumns: "repeat(" + cols.value + ",minmax(0,1fr))",
}));
// 旧实现用 label 作 key，重名会冲突；这里用 key/label + 下标归一，展示与插槽仍拿原始 key。
const rows = computed(() => {
  const source = Array.isArray(props.items) ? props.items : [];
  return source.map((raw, index) => {
    const item: DescriptionItem = typeof raw === "string" ? { label: raw } : raw;
    const spanRaw = Number(item.span);
    const span = Math.min(cols.value, Math.max(1, Number.isFinite(spanRaw) ? Math.floor(spanRaw) : 1));
    return {
      uid: (item.key || item.label || "item") + ":" + index,
      key: item.key,
      label: item.label,
      value: item.value,
      slot: item.slot,
      mono: !!item.mono,
      tone: item.tone || "default",
      span,
      index,
    };
  });
});
</script>
