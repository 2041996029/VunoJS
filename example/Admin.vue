<template>
  <view class="hx-root tmpl-shell va" :class="{ 'hx-dark': dark }">
    <view class="va-shell">
      <HnResponsive class="admin-nav" role="navigation" aria-label="管理导航">
        <template #narrow>
          <HnSidebar title="导航" v-model="mobile" :width="264">
            <view class="va-side-inner">
              <view class="va-brand">
                <view class="va-mark" aria-hidden="true" />
                <view class="va-brand-text">
                  <view class="va-brand-name">Vuno <text class="va-brand-light">Admin</text></view>
                  <view class="va-brand-sub">项目协作 · TEAM</view>
                </view>
              </view>
              <view class="va-workspace">
                <view class="va-ws-mark" aria-hidden="true">华</view>
                <view class="va-ws-text">
                  <view>华年工作室</view>
                  <text class="va-ws-sub">产品与设计组</text>
                </view>
                <HnIcon class="va-ws-caret" name="chevron-down" :size="14" />
              </view>
              <view class="va-nav">
                <view class="va-caption">工作空间</view>
                <HnMenu
                  label="工作空间"
                  :items="links"
                  :model-value="section"
                  @update:model-value="choose"
                />
                <view class="va-caption va-caption-more">更多示例</view>
                <HnMenu
                  label="更多示例"
                  :items="tools"
                  :model-value="section"
                  @update:model-value="choose"
                />
              </view>
              <view class="va-side-foot">
                <view class="va-side-goal">
                  <view class="va-side-goal-line">
                    <text>项目完成率</text><text>{{ completedPercent }}%</text>
                  </view>
                  <view class="va-goal-track">
                    <view class="va-goal-fill" :style="{ width: completedPercent + '%' }" />
                  </view>
                  <text class="va-side-goal-note"
                    >已完成 {{ counts[2] }} / {{ items.length }} 个项目</text
                  >
                </view>
                <view class="va-side-user">
                  <HnAvatar name="林晓" :size="34" />
                  <view>
                    <view class="va-side-user-name">林晓</view>
                    <text class="va-side-user-role">产品负责人</text>
                  </view>
                </view>
                <HnButton class="va-home" label="返回项目首页" @click="back" />
              </view>
            </view>
          </HnSidebar>
        </template>
        <HnSidebar title="导航" v-model="wide" :width="252">
          <view class="va-side-inner">
            <view class="va-brand">
              <view class="va-mark" aria-hidden="true" />
              <view class="va-brand-text">
                <view class="va-brand-name">Vuno <text class="va-brand-light">Admin</text></view>
                <view class="va-brand-sub">项目协作 · TEAM</view>
              </view>
            </view>
            <view class="va-workspace">
              <view class="va-ws-mark" aria-hidden="true">华</view>
              <view class="va-ws-text">
                <view>华年工作室</view>
                <text class="va-ws-sub">产品与设计组</text>
              </view>
              <HnIcon class="va-ws-caret" name="chevron-down" :size="14" />
            </view>
            <view class="va-nav">
              <view class="va-caption">工作空间</view>
              <HnMenu
                label="工作空间"
                :items="links"
                :model-value="section"
                @update:model-value="choose"
              />
              <view class="va-caption va-caption-more">更多示例</view>
              <HnMenu
                label="更多示例"
                :items="tools"
                :model-value="section"
                @update:model-value="choose"
              />
            </view>
            <view class="va-side-foot">
              <view class="va-side-goal">
                <view class="va-side-goal-line">
                  <text>项目完成率</text><text>{{ completedPercent }}%</text>
                </view>
                <view class="va-goal-track">
                  <view class="va-goal-fill" :style="{ width: completedPercent + '%' }" />
                </view>
                <text class="va-side-goal-note"
                  >已完成 {{ counts[2] }} / {{ items.length }} 个项目</text
                >
              </view>
              <view class="va-side-user">
                <HnAvatar name="林晓" :size="34" />
                <view>
                  <view class="va-side-user-name">林晓</view>
                  <text class="va-side-user-role">产品负责人</text>
                </view>
              </view>
              <HnButton class="va-home" label="返回项目首页" @click="back" />
            </view>
          </view>
        </HnSidebar>
      </HnResponsive>

      <view class="va-body">
        <view class="va-top" role="banner">
          <HnPageHeader class="admin-back" title="" back @back="back" />
          <HnBreadcrumb
            class="va-crumb"
            :items="[crumbRoot, heading]"
            @select="choose('dashboard')"
          />
          <view class="va-grow" />
          <button
            class="va-icon-btn va-theme"
            :aria-label="dark ? '切换为浅色模式' : '切换为深色模式'"
            :aria-pressed="dark"
            @click="dark = !dark"
          >
            <HnIcon :name="dark ? 'sun' : 'moon'" :size="16" />
          </button>
          <view class="va-user">
            <HnAvatar name="林晓" :size="32" />
            <text class="va-user-name">林晓</text>
          </view>
        </view>

        <view class="va-main" role="main">
          <view class="va-head">
            <view class="va-head-copy">
              <view class="va-eyebrow">{{ eyebrow }}</view>
              <view class="va-title" role="heading" aria-level="1">{{ heading }}</view>
              <text class="va-sub">{{ subtitle }}</text>
            </view>
            <view class="va-head-actions">
              <HnButton
                v-if="external"
                class="va-dashboard-link"
                label="返回工作台"
                @click="choose('dashboard')"
              />
              <HnButton
                v-else
                class="va-add"
                primary
                label="新建项目"
                @click="edit()"
              />
            </view>
          </view>

          <!-- 独立模板：沿用同一外壳，只说明这是另一个页面 -->
          <view v-if="external" class="va-panel va-external">
            <view class="va-external-glyph">
              <HnIcon :name="externalIcon" :size="26" />
            </view>
            <view class="va-external-copy">
              <view class="va-heading">{{ heading }}</view>
              <text class="va-muted"
                >「{{ heading }}」是独立运行的示例页面，不会读取或修改「华年工作室」的项目数据。</text
              >
            </view>
            <view class="va-external-actions">
              <HnButton
                class="admin-open"
                :label="'打开' + heading"
                primary
                @click="visit(section)"
              />
              <HnButton label="返回工作台" @click="choose('dashboard')" />
            </view>
          </view>

          <!-- 团队成员 -->
          <view v-else-if="section === 'team'" class="va-team">
            <view v-for="person in team" :key="person.name" class="va-panel va-member">
              <view class="va-member-head">
                <HnAvatar :name="person.name" :size="42" />
                <view class="va-member-who">
                  <view class="va-member-name">{{ person.name }}</view>
                  <text class="va-muted">{{ personRoles[person.name] || "成员" }}</text>
                </view>
              </view>
              <view class="va-member-stats">
                <view class="va-member-stat">
                  <text class="va-muted">负责项目</text>
                  <view class="va-member-num">{{ person.total }}</view>
                </view>
                <view class="va-member-stat">
                  <text class="va-muted">进行中</text>
                  <view class="va-member-num">{{ person.active }}</view>
                </view>
              </view>
              <view class="va-member-foot">
                <text class="va-muted">进行中占比 {{ activePercent(person) }}%</text>
                <HnButton
                  class="va-owned"
                  label="查看项目"
                  @click="go('projects', '全部', person.name)"
                />
              </view>
            </view>
          </view>

          <!-- 工作台 -->
          <template v-else>
            <view v-if="section === 'dashboard'" class="va-cards">
              <button
                v-for="(card, i) in cards"
                :key="card.label"
                class="va-panel va-stat"
                :class="'va-stat-' + i"
                @click="go('projects', card.filter)"
              >
                <view class="va-stat-top">
                  <text class="va-stat-label">{{ card.label }}</text>
                  <view class="va-glyph"><HnIcon :name="card.icon" :size="20" /></view>
                </view>
                <view class="va-number">{{ card.value }}</view>
                <text class="va-stat-note">{{ statNotes[i] }}</text>
              </button>
            </view>

            <view v-if="section === 'dashboard'" class="va-charts">
              <view class="va-panel va-panel-chart">
                <view class="va-panel-head">
                  <view>
                    <view class="va-heading">任务完成量</view>
                    <text class="va-muted">按天统计的已完成任务数</text>
                  </view>
                  <HnSegmented
                    class="va-period"
                    label="统计周期"
                    v-model="period"
                    :options="['本周', '上周']"
                  />
                </view>
                <view class="va-chart">
                  <view v-for="(n, i) in volumes" :key="i" class="va-col">
                    <text class="va-col-value">{{ n }}</text>
                    <view class="va-bar-track">
                      <view class="va-bar" :style="{ height: volumeHeight(n) + '%' }" />
                    </view>
                    <text class="va-muted va-col-label">{{ days[i] }}</text>
                  </view>
                </view>
                <view class="va-chart-foot">
                  <text class="va-muted">{{ period === "本周" ? "本周合计" : "上周合计" }}</text>
                  <text class="va-chart-sum">{{ weekTotal }} 项</text>
                </view>
              </view>

              <view class="va-panel va-panel-ring">
                <view class="va-panel-head">
                  <view>
                    <view class="va-heading">项目状态</view>
                    <text class="va-muted">按当前进度分布</text>
                  </view>
                </view>
                <view class="va-split">
                  <view class="va-ring" :style="{ background: ring }" role="img" :aria-label="ringLabel">
                    <view class="va-core">
                      <view class="va-ring-total">{{ items.length }}</view>
                      <text class="va-muted">项目总数</text>
                    </view>
                  </view>
                  <view class="va-key">
                    <view v-for="(label, i) in states" :key="label" class="va-key-row">
                      <view class="va-dot" :class="'va-color-' + i" />
                      <text>{{ label }}</text>
                      <view class="va-grow" />
                      <text class="va-key-num">{{ counts[i] }}</text>
                    </view>
                  </view>
                </view>
              </view>
            </view>

            <view class="va-panel va-table">
              <view class="va-tools">
                <view class="va-tools-title">
                  <view class="va-heading">项目列表</view>
                  <text class="va-count">{{ selected.length }}</text>
                </view>
                <button
                  v-if="section === 'dashboard'"
                  class="va-trend hx-inline admin-open"
                  @click="visit('dashboard')"
                >
                  查看访问趋势<HnIcon name="trending-up" :size="14" />
                </button>
                <HnButton v-else label="返回工作台" @click="choose('dashboard')" />
              </view>

              <view class="va-controls">
                <HnInput
                  class="va-search"
                  label="搜索项目"
                  v-model="query"
                  placeholder="搜索项目名称或负责人"
                />
                <HnSelect
                  class="va-filter"
                  label="项目状态"
                  v-model="filter"
                  :options="filters"
                />
                <HnSelect
                  class="va-filter va-owner"
                  label="负责人"
                  v-model="owner"
                  :options="owners"
                />
                <HnButton
                  class="va-reset"
                  label="重置"
                  :disabled="!filterDirty"
                  @click="go(section)"
                />
              </view>

              <view class="va-row va-labels">
                <text>项目名称</text>
                <text>负责人</text>
                <text>进度</text>
                <text>状态</text>
                <text>操作</text>
              </view>
              <view v-for="p in rows" :key="p.id" class="va-row va-item">
                <view class="va-name">{{ p.name }}</view>
                <view class="va-person">
                  <HnAvatar :name="p.owner" :size="24" />{{ p.owner }}
                </view>
                <view class="va-progress">
                  <view class="va-track">
                    <view class="va-fill" :style="{ width: p.percent + '%' }" />
                  </view>
                  <text class="va-percent">{{ p.percent }}%</text>
                </view>
                <view class="va-pill" :class="'va-status-' + status(p)">
                  {{ states[status(p)] }}
                </view>
                <view class="va-actions">
                  <HnButton
                    v-if="!p.archived"
                    label="编辑"
                    class="va-edit"
                    @click="edit(p)"
                  />
                  <HnButton
                    class="va-archive"
                    :label="p.archived ? '恢复' : '归档'"
                    @click="pending = p"
                  />
                </view>
              </view>
              <view v-if="!rows.length" class="va-empty">
                <view class="va-empty-glyph"><HnIcon name="search" :size="22" /></view>
                <view class="va-empty-title">没有找到匹配的项目</view>
                <text class="va-muted">试试更换关键词，或重置状态与负责人筛选。</text>
                <HnButton label="清空筛选" @click="go(section)" />
              </view>
              <HnPagination
                v-else
                v-model="page"
                :page-size="5"
                :total="selected.length"
              />
            </view>
          </template>

          <view class="va-foot">
            <HnIcon name="info" :size="13" />
            <text>本地模拟数据 · 刷新页面后重置，不会写入服务器或账号。</text>
          </view>
        </view>
      </view>
    </view>

    <HnDialog
      v-model="editing"
      :title="draft.id ? '编辑项目' : '新建项目'"
      :confirm-disabled="!draft.name.trim() || !!error"
      @confirm="save"
    >
      <view class="va-fields">
        <HnInput
          class="va-title-field"
          label="项目名称"
          v-model="draft.name"
          required
          :limit="32"
          :error="error"
          hint="同一工作区内不能重名，最多 32 个字符"
        />
        <HnSelect label="负责人" v-model="draft.owner" :options="people" />
        <HnSlider
          label="完成进度（%）"
          :model-value="draft.percent"
          @update:model-value="updateProgress"
        />
      </view>
    </HnDialog>
    <HnDialog
      :model-value="!!pending"
      :title="pending && pending.archived ? '恢复项目' : '归档项目'"
      @cancel="pending = null"
      @confirm="toggle"
    >
      <view v-if="pending" class="va-confirm">
        <text class="va-confirm-title"
          >确认{{ pending.archived ? "恢复" : "归档" }}「{{ pending.name }}」？</text
        >
        <text class="va-muted">{{
          pending.archived
            ? "恢复后项目会回到原负责人名下，并保留当前进度。"
            : "归档后项目仍可在「已归档」筛选中找到，并可随时恢复。"
        }}</text>
      </view>
    </HnDialog>
    <HnToast v-model="message" kind="success" />
  </view>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
/* imports */
import { back, visit } from "./navigation";
import {
  links,
  tools,
  people,
  states,
  filters,
  status,
  useProjects,
} from "./admin-model";
const {
  items,
  section,
  owner,
  query,
  page,
  filter,
  selected,
  rows,
  counts,
  cards,
  team,
  ring,
  draft,
  editing,
  error,
  pending,
  message,
  go,
  edit,
  save,
  toggle,
} = useProjects();
const owners = ["全部", ...people];
const mobile = ref(false),
  wide = ref(true),
  period = ref("本周"),
  dark = ref(false);
const days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
const volumes = computed(() =>
  period.value === "本周"
    ? [14, 21, 16, 28, 22, 12, 17]
    : [10, 15, 21, 12, 24, 18, 8],
);
const volumeMax = computed(() => Math.max(1, ...volumes.value));
const weekTotal = computed(() => volumes.value.reduce((sum, n) => sum + n, 0));
function volumeHeight(value: number) {
  return Math.max(8, Math.round((value / volumeMax.value) * 100));
}
const external = computed(() => tools.some((x) => x.key === section.value));
const externalTool = computed(() => tools.find((x) => x.key === section.value));
const externalIcon = computed(() => externalTool.value?.icon || "file-text");
const heading = computed(
  () =>
    [...links, ...tools].find((x) => x.key === section.value)?.label ||
    "工作台",
);
const eyebrow = computed(() =>
  external.value
    ? "模板示例 · 独立页面"
    : section.value === "team"
      ? "项目协作 · 团队成员"
      : section.value === "projects"
        ? "项目协作 · 全部项目"
        : "项目协作 · 工作台概览",
);
const crumbRoot = computed(() => (external.value ? "模板示例" : "管理工作台"));
const subtitle = computed(() =>
  external.value
    ? "独立页面模板，不读取或修改当前工作区数据"
    : section.value === "team"
      ? "查看成员与项目分配，了解团队当前的工作负载。"
      : section.value === "projects"
        ? "按负责人、进度与状态筛选，管理全部项目。"
        : "你好，林晓。这里是团队的项目进展概览。",
);
const completedPercent = computed(() =>
  items.value.length
    ? Math.round(((counts.value[2] || 0) / items.value.length) * 100)
    : 0,
);
function percentOf(value: number) {
  return items.value.length ? Math.round((value / items.value.length) * 100) : 0;
}
const statNotes = computed(() => [
  items.value.length ? `含 ${counts.value[3]} 个已归档项目` : "暂无项目",
  `占全部项目 ${percentOf(counts.value[0] || 0)}%`,
  `占全部项目 ${percentOf(counts.value[1] || 0)}%`,
  `占全部项目 ${percentOf(counts.value[2] || 0)}%`,
]);
const filterDirty = computed(
  () => !!query.value.trim() || owner.value !== "全部" || filter.value !== "全部",
);
const ringLabel = computed(
  () =>
    "项目状态分布：" +
    states.map((label, i) => `${label} ${counts.value[i]} 个`).join("，"),
);
const personRoles: Record<string, string> = {
  林晓: "产品负责人",
  陈雨: "内容策略",
  周宁: "视觉设计",
  张远: "前端开发",
  苏青: "用户研究",
};
function activePercent(person: { total: number; active: number }) {
  return person.total ? Math.round((person.active / person.total) * 100) : 0;
}
function choose(key: string) {
  mobile.value = false;
  go(key);
}
function updateProgress(value: number | number[]) {
  if (typeof value === "number") draft.value.percent = value;
}
</script>
<style>
@import "./admin.css";
</style>
