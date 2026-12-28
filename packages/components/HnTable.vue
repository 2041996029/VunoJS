<template>
  <view class="hx-table" role="table" :aria-label="label">
    <view class="hx-tr hx-head" role="row">
      <text v-if="selectable" class="hx-pick-cell" role="columnheader">选择</text>
      <text v-for="col in columns" :key="col.key" class="hx-td" role="columnheader">{{
        col.label
      }}</text>
      <text class="hx-td" role="columnheader">操作</text>
    </view>
    <view
      v-for="row in rows"
      :key="row.id"
      class="hx-tr"
      :class="{ 'hx-picked': selectable && checked(row.id) }"
      role="row"
    >
      <view v-if="selectable" class="hx-td hx-pick-cell" role="cell">
        <text class="hx-mobile-label">选择</text>
        <button
          class="hx-btn hx-pick"
          role="checkbox"
          :aria-label="'选择 ' + row.id"
          :aria-checked="checked(row.id)"
          :class="{ 'hx-checked': checked(row.id) }"
          @click="toggle(row.id)"
        >
          <text class="hx-mark" aria-hidden="true"></text>
        </button>
      </view>
      <view v-for="col in columns" :key="col.key" class="hx-td" role="cell">
        <text class="hx-mobile-label">{{ col.label }}</text
        ><text v-if="!($slots && $slots.cell)">{{ row[col.key] }}</text
        ><slot
          v-if="$slots && $slots.cell"
          name="cell"
          :row="row"
          :column="col"
          :value="row[col.key]"
        />
      </view>
      <view class="hx-td" role="cell">
        <button
          v-if="!($slots && $slots.actions)"
          class="hx-link"
          :aria-label="viewLabel(row)"
          @click="select(row)"
        >
          查看详情
        </button>
        <slot v-if="$slots && $slots.actions" name="actions" :row="row" :select="select" />
      </view>
    </view>
    <view v-if="!rows.length" class="hx-empty">没有匹配的项目</view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  selectable?: boolean;
  checkedIds?: string[];
  label: string;
  columns: { key: string; label: string }[];
  rows: ({ id: string } & Record<string, string>)[];
}>();
const emit = defineEmits<{ select: [id: string]; "update:checkedIds": [ids: string[]] }>();
function checked(id: string) {
  return props.checkedIds?.includes(id) ?? false;
}
// 可访问名必须包含可见文字「查看详情」，再补首列文本 + 行 id，既便于区分也避免同名行重复。
function viewLabel(row: { id: string } & Record<string, string>) {
  const first = props.columns[0]?.key;
  const name = first ? row[first] : "";
  return "查看详情：" + (name ? name + "（" + row.id + "）" : row.id);
}
// 具名作用域插槽保持静态名称，供两端编译；actions 可用 select(row) 复用默认的 select 事件。
function select(row: { id: string } & Record<string, string>) {
  emit("select", row.id);
}
function toggle(id: string) {
  if (!props.selectable) return;
  const ids = props.checkedIds || [];
  emit("update:checkedIds", checked(id) ? ids.filter((value) => value !== id) : [...ids, id]);
}
</script>
