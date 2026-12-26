<template>
  <view class="hx-root records">
    <view class="rec-body" role="main">
      <view class="hx-line" role="navigation" aria-label="页面导航">
        <view
          ><text class="rec-brand">Vuno JS 工作区</text
          ><view class="rec-title" role="heading" aria-level="1">数据管理</view></view
        >
        <HnButton class="rec-back" label="返回项目" @click="back" />
      </view>
      <view class="hx-card">
        <view class="rec-fields">
          <HnInput class="rec-query" label="项目名称" placeholder="搜索项目" v-model="query" />
          <HnDatePicker
            class="rec-period"
            label="项目日期"
            v-model="period"
            range
            min="2028-02-01"
            max="2028-03-31"
          />
        </view>
        <view class="rec-toolbar">
          <HnRadio class="rec-status" label="项目状态" v-model="state" :options="states" />
          <HnButton class="rec-reset" label="重置筛选" @click="reset" />
        </view>
      </view>
      <view class="hx-card">
        <view class="hx-line">
          <view
            ><view class="hx-heading rec-total">共 {{ filtered.length }} 个项目</view
            ><text class="hx-muted">仅本页演示，离开后重置</text></view
          >
          <HnButton class="rec-create" label="新建项目" primary @click="edit()" />
        </view>
        <view v-if="checked.length" class="rec-tools">
          <text class="rec-count">已选 {{ checked.length }} 项</text>
          <HnButton class="rec-enable" label="启用" @click="batch(true)" />
          <HnButton class="rec-pause" label="暂停" @click="batch(false)" />
          <HnButton class="rec-clear" label="取消选择" @click="clearSelection" />
        </view>
        <view class="rec-result" v-if="notice" role="status">{{ notice }}</view>
        <HnEmpty v-if="!filtered.length" label="没有匹配项目" action="重置筛选" @action="reset" />
        <view class="rec-row" v-for="row in items" :key="row.id">
          <button
            class="rec-pick"
            role="checkbox"
            :aria-label="'选择 ' + row.name"
            :aria-checked="checked.includes(row.id)"
            @click="toggle(row.id)"
          >
            <text class="hx-mark">{{ checked.includes(row.id) ? "✓" : "" }}</text
            ><text class="rec-name">{{ row.name }}</text>
          </button>
          <view class="rec-meta"
            ><text>{{ row.kind }} · {{ row.date }}</text
            ><view v-if="row.tags.length">{{ row.tags.join(" · ") }}</view></view
          >
          <view class="rec-actions">
            <HnTag
              :kind="row.active ? 'success' : 'info'"
              :label="row.active ? '已启用' : '已暂停'"
            />
            <HnButton class="rec-edit" label="编辑" @click="edit(row)" />
          </view>
        </view>
        <HnPagination
          v-if="filtered.length"
          class="rec-pager"
          v-model="page"
          :page-size="pageSize"
          :total="filtered.length"
        />
      </view>
    </view>
    <HnDialog
      class="rec-dialog"
      v-model="open"
      :title="values.id ? '编辑项目' : '新建项目'"
      custom-actions
      :locked="busy"
    >
      <HnForm
        class="rec-form"
        label="项目资料"
        submit-label="保存项目"
        :busy="busy"
        :invalid="!valid"
        cancelable
        @cancel="open = false"
        @reset="restore"
        @submit="save"
      >
        <HnInput
          class="rec-input"
          v-model="values.name"
          label="项目名称"
          required
          :limit="48"
          :reset-key="revision"
        />
        <HnSelect class="rec-kind" v-model="values.kind" label="分类" :options="kinds" />
        <HnCheckbox class="rec-tags" v-model="values.tags" label="标签" :options="tags" />
        <HnDatePicker
          class="rec-date"
          v-model="values.date"
          required
          label="项目日期"
          min="2028-02-01"
          max="2028-03-31"
          :reset-key="revision"
        />
      </HnForm>
    </HnDialog>
  </view>
</template>
<script setup lang="ts">
import { computed, ref, watch } from "vue";
/* imports */
import { back } from "./navigation";

const kinds = ["内容", "媒体", "活动"];
const tags = ["设计", "开发", "测试", "运营", "文案", "摄影"];
const states = ["全部", "已启用", "已暂停"];
function blank() {
  return {
    id: "",
    name: "",
    active: true,
    kind: kinds[0],
    tags: [] as string[],
    date: "2028-03-01",
  };
}
type Item = ReturnType<typeof blank>;
const rows = ref(
  Array.from({ length: 13 }, (_, i) => ({
    ...blank(),
    id: String(i + 1),
    name: "工作区项目 " + (i + 1),
    active: i % 3 !== 2,
    kind: kinds[i % 3],
    date: "2028-02-" + (17 + i),
  })),
);
let sequence = rows.value.length;
const query = ref(""),
  state = ref(states[0]),
  period = ref<string[]>([]);
const checked = ref<string[]>([]);
const notice = ref("");
const filtered = computed(() =>
  rows.value.filter(
    (row) =>
      row.name.includes(query.value.trim()) &&
      (state.value === states[0] || row.active === (state.value === states[1])) &&
      (period.value.length !== 2 || (row.date >= period.value[0] && row.date <= period.value[1])),
  ),
);
const { items, page, pageSize } = usePagination(filtered, 5);
function clearSelection() {
  checked.value = [];
  notice.value = "";
}
function clear() {
  page.value = 1;
  clearSelection();
}
watch([query, state, period], clear, { flush: "sync" });
function reset() {
  query.value = "";
  state.value = states[0];
  period.value = [];
  clear();
}
function toggle(id: string) {
  notice.value = "";
  checked.value = checked.value.includes(id)
    ? checked.value.filter((v) => v !== id)
    : [...checked.value, id];
}
function batch(active: boolean) {
  const ids = new Set(checked.value);
  if (!ids.size) return;
  for (const row of rows.value) if (ids.has(row.id)) row.active = active;
  clear();
  notice.value = (active ? "已启用 " : "已暂停 ") + ids.size + " 项";
}
const open = ref(false);
const {
  values,
  busy,
  revision,
  valid,
  begin,
  reset: restore,
  submit,
} = useForm(blank(), (data) => ({
  name: data.name.trim() ? "" : "请填写项目名称",
  date: data.date ? "" : "请选择日期",
}));
function edit(row?: Item) {
  begin(row ?? blank());
  open.value = true;
}
function save() {
  return submit((data) => {
    data.name = data.name.trim();
    if (data.id) {
      const index = rows.value.findIndex((row) => row.id === data.id);
      rows.value[index] = data;
    } else rows.value.unshift({ ...data, id: String(++sequence) });
    open.value = false;
    reset();
    notice.value = "已保存 " + data.name;
  });
}
</script>
<style>
.records {
  min-height: 100vh;
  padding: clamp(12px, 3vw, 40px);
  box-sizing: border-box;
}
.rec-body {
  max-width: 980px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.rec-brand,
.rec-result,
.rec-count {
  color: var(--hn-accent);
  font-weight: 600;
}
.rec-title {
  font-size: 26px;
  font-weight: 700;
}
.rec-fields,
.rec-row {
  display: grid;
  gap: 18px;
  grid-template-columns: 1fr 1fr;
}
.rec-row {
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) auto;
  align-items: center;
  border-top: 1px solid var(--hn-line);
  padding: 14px 0;
}
.rec-toolbar,
.rec-tools,
.rec-actions,
.rec-pick {
  display: flex;
  align-items: center;
  gap: 12px;
}
.rec-actions {
  justify-content: space-between;
}
.rec-toolbar,
.rec-tools,
.rec-result {
  margin-top: 18px;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
}
.rec-toolbar {
  justify-content: space-between;
  align-items: flex-end;
}
.rec-pick {
  margin: 0;
  padding: 0;
  background: none;
  color: inherit;
  font: inherit;
  line-height: 1.5;
  text-align: left;
  border: 0;
  min-height: 44px;
  width: 100%;
  justify-content: flex-start;
}
.rec-pick::after {
  border: 0;
}
.rec-pick .hx-mark {
  flex: none;
  border: 1px solid var(--hn-muted);
  border-radius: 5px;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rec-pick[aria-checked="true"] .hx-mark {
  background: var(--hn-accent);
  color: white;
}
.rec-name {
  font-weight: 600;
  overflow-wrap: anywhere;
  min-width: 0;
}
.rec-meta {
  font-size: 13px;
  color: var(--hn-muted);
}
.records .hx-card > .hx-line {
  margin-bottom: 16px;
}
.records .hx-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
@media (max-width: 759px) {
  .records .hx-card {
    padding: 16px;
  }
  .rec-fields,
  .rec-row {
    grid-template-columns: minmax(0, 1fr);
  }
  .rec-row {
    gap: 6px;
  }
  .rec-meta {
    margin-left: 32px;
  }
  .rec-actions {
    margin-left: 32px;
  }
}
</style>
