<template>
  <view class="hx-root lab" :class="{ 'hn-dark': dark, 'hx-dark': dark }">
    <view class="lab-page" role="main">
      <view class="hx-line">
        <view
          ><view class="lab-brand">Vuno JS 工作区</view>
          <view class="lab-title" role="heading" aria-level="1">项目管理</view>
          <view class="lab-auth" aria-live="polite">
            <text v-if="session">已登录：{{ session.name }} · {{ session.role }}</text>
            <button v-if="session" class="hx-inline lab-signout" type="button" @click="signOut">退出登录</button>
            <text v-else>未登录 · 演示模式（本地模拟）</text>
          </view></view
        >
        <view class="lab-navigation" role="navigation" aria-label="主导航">
          <!-- catalog-link -->
          <HnButton class="theme" :label="dark ? '浅色模式' : '深色模式'" @click="dark = !dark" />
        </view>
      </view>
      <view class="hx-card">
        <view class="hx-heading">筛选项目</view>
        <view class="lab-fields">
          <HnInput class="filter-name" v-model="keyword" label="项目名称" placeholder="搜索项目" />
          <HnSelect
            class="filter-state"
            v-model="status"
            label="项目状态"
            :options="states"
            searchable
          />
          <HnDatePicker
            class="filter-period"
            v-model="period"
            label="更新日期"
            range
            min="2028-02-01"
            max="2028-03-31"
          />
        </view>
        <view class="hx-line">
          <text class="lab-summary">共 {{ visible.length }} 个项目</text>
          <HnButton class="reset" label="重置筛选" :disabled="!changed" @click="reset" />
        </view>
      </view>
      <view
        class="hx-root hx-card lab-list"
        :class="{ 'hx-dark': listDark === null ? dark : listDark }"
      >
        <view class="hx-line lab-list-head">
          <text class="hx-heading">项目列表</text>
          <HnButton
            class="list-theme"
            :label="listDark === null ? (dark ? '列表浅色' : '列表深色') : '跟随页面'"
            @click="toggleList"
          />
        </view>
        <view class="lab-tools" v-if="phase === 'ready' && (visible.length || result)">
          <HnTag class="selection-count" :label="'已选 ' + selectedCount + ' 项'" />
          <template v-if="selectedCount">
            <HnButton class="clear-selection" label="取消选择" @click="selectIds([])" />
            <HnButton
              v-if="failedIds.length"
              class="batch-retry"
              label="重试失败项"
              primary
              @click="retry"
            />
            <HnButton v-else class="batch-complete" label="标为完成" primary @click="complete()" />
            <HnButton class="batch-delete" label="删除" @click="deleting = true" />
            <HnButton
              v-if="selectedCount > 1"
              class="batch-simulate"
              label="模拟部分失败"
              @click="complete(true)"
            />
          </template>
          <HnButton
            v-else-if="visible.length"
            class="load-error"
            label="模拟加载失败"
            @click="reload(true)"
          />
        </view>
        <view v-if="result" class="batch-result" role="status">{{ result }}</view>
        <HnSkeleton
          v-if="phase === 'loading'"
          class="list-loading"
          :rows="3"
          label="正在加载项目"
        />
        <HnEmpty
          v-else-if="phase === 'error'"
          class="list-error"
          label="加载失败，请重试"
          error
          action="重新加载"
          @action="reload()"
        />
        <HnEmpty
          v-else-if="!visible.length"
          class="list-empty"
          :label="rows.length ? '没有匹配的项目' : '暂无项目'"
          :action="changed ? '重置筛选' : ''"
          @action="reset"
        />
        <HnTable
          v-else
          class="projects"
          label="项目列表"
          :columns="columns"
          :rows="items"
          selectable
          :checked-ids="checkedIds"
          @update:checked-ids="selectIds"
          @select="inspect"
        />
        <HnPagination
          v-if="phase === 'ready' && visible.length"
          class="pager"
          v-model="page"
          v-model:page-size="pageSize"
          :sizes="[1, 2, 5]"
          :total="visible.length"
        />
        <HnDialog class="delete-dialog" v-model="deleting" title="删除所选项目" @confirm="remove">
          将删除选中的 {{ selectedCount }} 个本地项目，包含其他页的选择。
        </HnDialog>
        <HnDialog class="details" v-model="dialog" title="项目详情" @confirm="acknowledge">
          <HnTag
            class="project-status"
            :label="selected.state"
            :kind="selected.state === '已完成' ? 'success' : 'info'"
          />
          <view class="lab-detail"
            >{{ selected.name }} · {{ selected.state }} · {{ selected.date }}</view
          >
          <view class="lab-meta"
            >{{ selected.priority }}优先级 · {{ selected.tags.join("、") || "无标签" }} ·
            {{ selected.remind ? "提醒已开启" : "提醒已关闭" }}</view
          >
          <HnButton class="edit-project" label="编辑项目" @click="edit" />
        </HnDialog>
      </view>
      <text class="lab-notice" v-if="notice">{{ notice }}</text>
      <view class="hx-line">
        <text class="lab-summary-note">本地示例，刷新后重置</text>
        <HnButton class="create" label="新建项目" @click="start" />
      </view>
      <HnDialog
        class="editor"
        v-model="editing"
        :title="title"
        :locked="busy"
        custom-actions
        @cancel="cancel"
      >
        <HnForm
          class="project-form"
          :label="title"
          :invalid="!valid"
          :busy="busy"
          cancelable
          :submit-label="failed ? '重试' : '确认'"
          @reset="resetDraft"
          @cancel="cancel"
          @submit="save"
        >
          <view class="lab-form">
            <HnInput
              class="draft-name"
              :reset-key="revision"
              v-model="draft.name"
              label="项目名称"
              placeholder="请输入唯一名称"
              required
              :error="draft.name.trim() ? errors.name : ''"
              hint="最多 32 个字符"
              :limit="32"
            />
            <HnSelect
              class="draft-state"
              :reset-key="revision"
              v-model="draft.state"
              label="项目状态"
              :options="choices"
              required
            />
            <HnDatePicker
              class="draft-date"
              :reset-key="revision"
              required
              v-model="draft.date"
              label="更新日期"
              min="2028-02-01"
              max="2028-03-31"
            />
            <HnRadio
              class="draft-priority"
              :reset-key="revision"
              label="优先级"
              v-model="draft.priority"
              :options="priorities"
              required
            />
            <HnCheckbox
              class="draft-tags"
              :reset-key="revision"
              label="项目标签"
              v-model="draft.tags"
              :options="tags"
              :disabled-options="['归档']"
            />
            <view class="hx-line lab-save-controls">
              <HnSwitch class="draft-remind" label="更新提醒" v-model="draft.remind" />
              <HnButton
                class="simulation"
                :label="mode === '正常保存' ? '保存演示' : mode"
                :disabled="busy"
                @click="optionsOpen = true"
              />
            </view>
          </view>
        </HnForm>
        <HnPopup class="scenario" v-model="optionsOpen" title="保存演示" position="bottom">
          <view class="lab-options">
            <text class="hx-label">仅影响下一次本地保存。失败或超时后可直接重试。</text>
            <HnButton
              class="mode-normal"
              label="正常保存"
              :primary="mode === '正常保存'"
              @click="setMode('正常保存')"
            />
            <HnButton
              class="mode-error"
              label="模拟失败"
              :primary="mode === '模拟失败'"
              @click="setMode('模拟失败')"
            />
            <HnButton
              class="mode-timeout"
              label="模拟超时"
              :primary="mode === '模拟超时'"
              @click="setMode('模拟超时')"
            />
          </view>
        </HnPopup>
        <HnLoading class="saving" :active="busy" mask label="正在保存项目…" />
      </HnDialog>
      <HnToast class="feedback" v-model="toast" :kind="failed ? 'error' : 'success'" />
    </view>
  </view>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { useProjectList } from "./list";
/* account-imports */
/* imports */
const states = ["全部状态", "进行中", "已完成"];
const columns = [
  { key: "name", label: "项目名称" },
  { key: "state", label: "项目状态" },
  { key: "date", label: "更新日期" },
];
const choices = states.slice(1);
const priorities = ["低", "中", "高"];
const tags = ["设计", "开发", "归档"];
function defaults() {
  return {
    id: "",
    name: "",
    state: choices[0],
    date: "",
    priority: "中",
    tags: [] as string[],
    remind: false,
  };
}
const rows = ref(
  [
    { id: "1", name: "春日手账", state: "进行中", date: "2028-03-09" },
    { id: "2", name: "山间相册", state: "已完成", date: "2028-02-29" },
    { id: "3", name: "拾光日历", state: "进行中", date: "2028-02-18" },
    { id: "4", name: "海岸图集", state: "已完成", date: "2028-02-03" },
  ].map((row) => ({ ...defaults(), ...row })),
);
const keyword = ref(""),
  status = ref(states[0]),
  period = ref<string[]>([]);
const dark = ref(false),
  dialog = ref(false),
  selected = ref(rows.value[0]),
  notice = ref("");
const listDark = ref<boolean | null>(null);
function toggleList() {
  listDark.value = listDark.value === null ? !dark.value : null;
}
const changed = computed(() =>
  Boolean(keyword.value || status.value !== states[0] || period.value.length),
);
const visible = computed(() =>
  rows.value
    .filter(
      (row) =>
        row.name.includes(keyword.value.trim()) &&
        (status.value === states[0] || row.state === status.value) &&
        (!period.value.length || (row.date >= period.value[0] && row.date <= period.value[1])),
    )
    .map(({ id, name, state, date }) => ({ id, name, state, date })),
);
const { page, pageSize, items } = usePagination(visible, 5);
const {
  checkedIds,
  selectedCount,
  selectIds,
  resetList,
  deleting,
  remove,
  complete,
  failedIds,
  retry,
  result,
  phase,
  reload,
  nextId,
} = useProjectList(
  rows,
  page,
  computed(() => JSON.stringify([keyword.value, status.value, period.value])),
);
function reset() {
  resetList();
  toast.value = "";
  keyword.value = "";
  status.value = states[0];
  period.value = [];
  notice.value = "";
}
function inspect(id: string) {
  toast.value = "";
  const row = rows.value.find((row) => row.id === id);
  if (!row) return;
  notice.value = "";
  selected.value = row;
  dialog.value = true;
}
function acknowledge() {
  notice.value = "已查看 " + selected.value.name;
}
const editing = ref(false);
const {
  values: draft,
  errors,
  valid,
  busy,
  revision,
  begin,
  reset: restore,
  submit,
} = useForm(defaults(), (data) => {
  const name = data.name.trim();
  const duplicate = rows.value.some((row) => row.id !== data.id && row.name === name);
  return {
    name: !name ? "项目名称不能为空" : duplicate ? "项目名称已存在" : "",
    date:
      isValidDate(data.date) && data.date >= "2028-02-01" && data.date <= "2028-03-31"
        ? ""
        : "请选择有效日期",
    priority: priorities.includes(data.priority) ? "" : "请选择优先级",
    state: choices.includes(data.state) ? "" : "请选择项目状态",
  };
});
const title = computed(() => (draft.value.id ? "编辑项目" : "新建项目"));
const toast = ref("");
const failed = ref(false);
const optionsOpen = ref(false);
type SaveMode = "正常保存" | "模拟失败" | "模拟超时";
const mode = ref<SaveMode>("正常保存");
const task = useTask();
function setMode(value: SaveMode) {
  mode.value = value;
  optionsOpen.value = false;
  failed.value = false;
  toast.value = "";
}
function resetDraft() {
  setMode("正常保存");
  restore();
}
function start() {
  setMode("正常保存");
  begin(defaults());
  editing.value = true;
}
function edit() {
  setMode("正常保存");
  dialog.value = false;
  begin(selected.value);
  editing.value = true;
}
function cancel() {
  if (busy.value) return;
  editing.value = false;
  resetDraft();
}
function save() {
  if (!editing.value || optionsOpen.value) return;
  return submit(async (data) => {
    const scenario = mode.value;
    setMode("正常保存");
    const result = await task.run<void>(
      (register) =>
        new Promise((resolve, reject) => {
          const timer = setTimeout(
            () => {
              if (scenario === "模拟失败") reject(new Error("模拟失败"));
              else resolve();
            },
            scenario === "模拟超时" ? 3000 : 850,
          );
          register(() => clearTimeout(timer));
        }),
      1500,
    );
    if (result.status === "cancelled") return;
    if (result.status !== "success") {
      failed.value = true;
      toast.value = result.status === "timeout" ? "保存超时，请重试" : "保存失败，请重试";
      return;
    }
    data.name = data.name.trim();
    if (data.id) {
      const index = rows.value.findIndex((row) => row.id === data.id);
      if (index < 0) throw new Error("项目不存在");
      rows.value[index] = data;
    } else {
      rows.value.unshift({ ...data, id: nextId() });
    }
    editing.value = false;
    reset();
    toast.value = (data.id ? "已更新 " : "已创建 ") + data.name;
  });
}
</script>
<style>
.lab {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 32px;
}
.lab-navigation {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.lab-navigation .hx-btn {
  text-decoration: none;
  color: var(--hn-accent);
}
@media (max-width: 440px) {
  .lab-navigation {
    max-width: 178px;
    gap: 4px;
  }
}
.lab-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 1000px;
  margin: auto;
}
.lab-brand,
.lab-summary-note,
.lab-summary {
  color: var(--hn-muted);
  font-size: 13px;
}
.lab-meta {
  color: var(--hn-muted);
  margin: 8px 0 16px;
  font-size: 13px;
}
.lab-options,
.lab-form {
  display: grid;
  gap: 10px;
}
.lab-options .hx-btn {
  width: 100%;
}
.lab-save-controls {
  flex-wrap: wrap;
}
@media (max-height: 780px) {
  .lab-form {
    gap: 6px;
  }
}
.lab-notice {
  overflow-wrap: anywhere;
}
.lab-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -1px;
  margin-top: 6px;
}
.lab-auth {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
  color: var(--hn-muted);
  font-size: 13px;
}
.lab-auth .lab-signout {
  min-height: 30px;
  color: var(--hn-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.lab-fields {
  display: grid;
  grid-template-columns: 1fr 1fr 1.4fr;
  gap: 16px;
  margin: 20px 0;
}
.lab-tools {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  flex-wrap: wrap;
}
.lab-tools .selection-count {
  margin-right: auto;
}
.batch-result {
  margin-top: 8px;
  color: var(--hn-muted);
}
.lab-list-head {
  flex-wrap: wrap;
}
.lab-notice {
  background: var(--hn-mint);
  color: var(--hn-success);
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 13px;
}
.lab .hx-table {
  margin-top: 12px;
}
@media (max-width: 759px) {
  .lab {
    padding: 16px;
  }
  .lab-title {
    font-size: 22px;
  }
  .lab-fields {
    grid-template-columns: minmax(0, 1fr);
    margin: 14px 0;
  }
  .lab-page {
    gap: 16px;
  }
}
</style>
