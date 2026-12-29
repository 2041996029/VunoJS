<template>
  <view class="hx-root vw dashboard">
    <view class="vw-top" role="banner">
      <view class="vw-topbar">
        <view class="vw-brand">
          <view class="vw-mark" aria-hidden="true"></view>
          <view class="vw-brand-text">
            <text class="dash-brand">Vuno JS 工作区</text>
            <text class="vw-brand-sub">Workspace</text>
          </view>
        </view>
        <view class="vw-nav" role="navigation" aria-label="工作区导航">
          <button
            type="button"
            class="vw-tab vw-tab-on"
            aria-current="page"
            @click="visit('dashboard')"
          >
            <HnIcon name="layout-dashboard" :size="16" /><text>工作台</text>
          </button>
          <button type="button" class="vw-tab" @click="visit('detail')">
            <HnIcon name="folder" :size="16" /><text>项目</text>
          </button>
          <button type="button" class="vw-tab" @click="visit('editor')">
            <HnIcon name="pencil" :size="16" /><text>内容</text>
          </button>
        </view>
        <view class="vw-grow"></view>
        <text class="vw-demo">本地演示 · 离开后重置</text>
        <HnButton class="dash-back vw-back" label="返回项目" @click="back" />
        <HnAvatar class="vw-me" name="林青" :size="32" />
      </view>
    </view>

    <view class="vw-body dash-body" role="main">
      <view class="vw-head">
        <view class="vw-head-main">
          <view class="vw-crumb" role="navigation" aria-label="面包屑">
            <text>工作区</text><text class="vw-sep" aria-hidden="true">/</text
            ><text class="vw-crumb-cur">工作台</text>
          </view>
          <view class="vw-title" role="heading" aria-level="1">工作台</view>
          <text class="vw-desc">欢迎回来，林青。这里是内容、访问与项目的今日概览。</text>
        </view>
        <view class="vw-head-actions">
          <view class="dash-demo" role="group" aria-label="演示场景">
            <text class="dash-demo-label">演示场景</text>
            <text class="dash-demo-short">演示</text>
            <HnButton
              class="dash-empty"
              label="无数据"
              aria-label="模拟无数据"
              :disabled="loading"
              @click="load('empty')"
            />
            <HnButton
              class="dash-fail"
              label="加载失败"
              aria-label="模拟加载失败"
              :disabled="loading"
              @click="load('error')"
            />
          </view>
          <HnButton
            class="dash-refresh"
            label="刷新数据"
            :disabled="loading"
            @click="load()"
          />
        </view>
      </view>

      <view v-if="loading" class="dash-loading" aria-busy="true">
        <view class="vw-card dash-loading-card">
          <view class="dash-loading-head">
            <view class="vw-card-title">正在加载工作台概览</view>
            <text class="hx-muted">正在同步指标、趋势与待办…</text>
          </view>
          <HnSkeleton label="正在加载概览" :rows="6" />
        </view>
      </view>

      <view v-else-if="phase === 'error'" class="vw-card dash-state dash-state-error">
        <view class="dash-state-icon"><HnIcon name="circle-alert" :size="22" /></view>
        <HnEmpty
          class="dash-error"
          label="概览加载失败"
          error
          action="重新加载"
          @action="load()"
        />
        <text class="dash-state-note"
          >数据没有丢失。可以重新加载，或从右上角的演示场景回到正常概览。</text
        >
      </view>

      <view v-else-if="phase === 'empty'" class="vw-card dash-state">
        <view class="dash-state-icon"><HnIcon name="inbox" :size="22" /></view>
        <HnEmpty class="dash-none" label="暂无概览数据" action="恢复示例" @action="load()" />
        <text class="dash-state-note"
          >当前周期还没有可展示的数据。恢复示例后会回到正常概览与趋势。</text
        >
      </view>

      <template v-else>
        <view class="dash-metrics">
          <view class="vw-card dash-metric" v-for="(item, i) in metrics" :key="item.label">
            <view class="dash-metric-head">
              <text class="dash-metric-label">{{ item.label }}</text>
              <view class="dash-glyph" :class="'dash-tone-' + i">
                <HnIcon :name="item.icon" :size="18" />
              </view>
            </view>
            <view class="dash-number-row">
              <view class="dash-number">{{ item.value }}</view>
              <text class="dash-unit">{{ item.unit }}</text>
            </view>
            <text class="dash-metric-note">{{ item.note }}</text>
          </view>
        </view>

        <view class="dash-main">
          <view class="vw-card dash-trend">
            <view class="dash-card-head">
              <view class="dash-card-title">
                <view class="vw-card-title">访问趋势</view>
                <text class="dash-sub">每日访问量 · 单位为百次</text>
              </view>
              <HnRadio
                class="dash-period"
                label="统计周期"
                v-model="period"
                :options="periods"
              />
            </view>
            <view class="dash-chart" role="list" aria-label="每日访问量">
              <view
                class="dash-column"
                v-for="day in days"
                :key="day.label"
                role="listitem"
                :aria-label="day.description"
              >
                <view
                  class="dash-bar"
                  :class="{ 'dash-today': day.today }"
                  :style="{ height: day.value + '%' }"
                >
                  <text class="dash-value">{{ day.value }}</text>
                </view>
              </view>
            </view>
            <view class="hx-line dash-axis hx-muted"
              ><text>{{ days.length - 1 }} 天前</text><text>今天</text></view
            >
            <view class="dash-bottom">
              <view class="dash-sum">
                <text class="dash-total">周期合计 {{ total }} 百次</text>
                <text class="dash-avg">日均 {{ average }} 百次</text>
                <text v-if="period === periods[0]" class="dash-delta"
                  ><HnIcon name="trending-up" :size="13" /> 较前 7 天 +{{ delta }}%</text
                >
              </view>
              <HnButton
                class="dash-toggle"
                :label="expanded ? '收起明细' : '每日明细'"
                @click="expanded = !expanded"
              />
            </view>
            <view v-if="expanded" class="dash-details">
              <view class="hx-line dash-day" v-for="day in days" :key="day.label">
                <text class="dash-day-label">{{ day.label }}</text
                ><text class="dash-day-value">{{ day.value * 100 }} 次</text>
              </view>
            </view>
          </view>

          <view class="vw-card dash-todo">
            <view class="dash-card-head">
              <view class="dash-card-title">
                <view class="vw-card-title">今日待办</view>
                <text class="dash-sub">已完成 {{ todos.length }} / {{ todoOptions.length }} 项</text>
              </view>
              <view class="dash-glyph dash-tone-2">
                <HnIcon name="clipboard-check" :size="18" />
              </view>
            </view>
            <HnCheckbox
              class="dash-todo-list"
              label="今日待办清单"
              v-model="todos"
              :options="todoOptions"
            />
            <view class="dash-quick">
              <text class="dash-quick-label">快捷操作</text>
              <view class="dash-quick-actions">
                <HnButton label="核对项目详情" @click="visit('detail')" />
                <HnButton label="撰写本周动态" @click="visit('editor')" />
              </view>
            </view>
          </view>
        </view>

        <view class="dash-lower">
          <view class="vw-card dash-projects">
            <view class="dash-card-head">
              <view class="dash-card-title">
                <view class="vw-card-title">项目进展</view>
                <text class="dash-sub">最近更新的 3 个项目</text>
              </view>
              <HnButton class="dash-view-project" label="项目详情" @click="visit('detail')" />
            </view>
            <view class="dash-proj-list">
              <view class="dash-proj" v-for="project in projects" :key="project.name">
                <view class="dash-proj-main">
                  <view class="dash-proj-top">
                    <text class="dash-proj-name">{{ project.name }}</text>
                    <HnTag :label="project.status" :kind="project.kind" />
                  </view>
                  <text class="dash-sub">{{ project.owner }} · 交付 {{ project.due }}</text>
                </view>
                <view class="dash-proj-progress">
                  <view
                    class="dash-track"
                    role="progressbar"
                    :aria-label="project.name + ' 进度'"
                    :aria-valuenow="project.progress"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <view class="dash-fill" :style="{ width: project.progress + '%' }"></view>
                  </view>
                  <text class="dash-proj-pct">{{ project.progress }}%</text>
                </view>
              </view>
            </view>
            <view class="dash-proj-foot">
              <HnIcon name="info" :size="14" />
              <text>打开「项目详情」可查看「春季影像计划」的完整信息与归档流程。</text>
            </view>
          </view>

          <view class="vw-card dash-activity">
            <view class="dash-card-head">
              <view class="dash-card-title">
                <view class="vw-card-title">最近动态</view>
                <text class="dash-sub">内容、项目与成员的近期变化</text>
              </view>
            </view>
            <HnTimeline class="dash-timeline" :items="activity" />
          </view>
        </view>

        <view class="vw-foot">
          <text>Vuno JS 工作区 · 本地演示数据，不连接后端</text>
          <text>指标与趋势为独立示例样本，离开页面后重置</text>
        </view>
      </template>
    </view>
  </view>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
/* imports */
import { back, visit } from "./navigation";
import { usePageKeyboard } from "./dashboard-keyboard";

usePageKeyboard(".dashboard");

const metrics = [
  { label: "内容发布", value: "326", unit: "篇", note: "已发布内容", icon: "file-text" as const },
  { label: "访问量", value: "8,639", unit: "次", note: "累计访问", icon: "activity" as const },
  { label: "项目", value: "13", unit: "个", note: "项目总数", icon: "folder" as const },
  { label: "待处理", value: "6", unit: "项", note: "等待你确认", icon: "clipboard-list" as const },
];
const visits = [25, 52, 37, 44, 70, 53, 84, 48, 54, 43, 76, 69, 81, 92];
const periods = ["近 7 天", "近 14 天"];
const period = ref(periods[1]);
const expanded = ref(false);
const days = computed(() => {
  const values = visits.slice(period.value === periods[0] ? -7 : -14);
  return values.map((value, index) => {
    const offset = values.length - 1 - index;
    const label = offset ? offset + " 天前" : "今天";
    return {
      value,
      label,
      today: offset === 0,
      description: label + "访问量 " + value * 100 + " 次",
    };
  });
});
const total = computed(() => days.value.reduce((sum, day) => sum + day.value, 0));
const average = computed(() => (total.value / days.value.length).toFixed(1));
// 近 7 天与它前 7 天（visits 前 7 项）相比；仅用于 7 天周期的趋势提示。
const prior = visits.slice(0, 7).reduce((sum, value) => sum + value, 0);
const delta = computed(() => (((total.value - prior) / prior) * 100).toFixed(1));
const todoOptions = [
  "核对《春季影像计划》交付清单",
  "撰写本周项目动态",
  "确认 3 篇待发布内容",
  "整理三月外拍素材",
];
const todos = ref<string[]>([]);
const projects = [
  {
    name: "春季影像计划",
    status: "进行中",
    kind: "info" as const,
    owner: "林青",
    due: "2028-03-12",
    progress: 72,
  },
  {
    name: "官网视觉升级",
    status: "进行中",
    kind: "info" as const,
    owner: "林晓",
    due: "2028-03-20",
    progress: 76,
  },
  {
    name: "品牌资源库",
    status: "已完成",
    kind: "success" as const,
    owner: "周宁",
    due: "2028-03-05",
    progress: 100,
  },
];
const activity = [
  { key: "publish", title: "《风从山谷来》已发布", time: "今天 09:42", status: "内容" },
  { key: "visit", title: "今日访问量达到 9,200 次", time: "今天 08:20", status: "数据" },
  { key: "deliver", title: "「品牌资源库」完成交付", time: "昨天 17:30", status: "项目" },
  { key: "member", title: "周宁加入影像内容组", time: "昨天 14:05", status: "成员" },
];
type Scenario = "ready" | "empty" | "error";
const phase = ref<Scenario | "loading">("loading");
const loading = computed(() => phase.value === "loading");
const task = useTask();
async function load(scenario: Scenario = "ready") {
  phase.value = "loading";
  const result = await task.run<"ready" | "empty">(
    (cancel) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          if (scenario === "error") reject(new Error("模拟概览加载失败"));
          else resolve(scenario);
        }, 800);
        cancel(() => clearTimeout(timer));
      }),
  );
  if (result.status === "cancelled") return;
  phase.value = result.status === "success" ? result.value : "error";
}
onMounted(() => load());
</script>
<style>
/* ---------- Vuno Workspace shell (shared by the workspace templates) ---------- */
.vw {
  background: var(--hn-canvas);
  color: var(--hn-ink);
  min-height: 100vh;
  font-size: 14px;
  line-height: 1.55;
  font-variant-numeric: tabular-nums;
}
.vw-top {
  position: sticky;
  top: 0;
  z-index: 8;
  background: var(--hn-surface);
  border-bottom: 1px solid var(--hn-line);
}
.vw-topbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  max-width: 1320px;
  min-height: 64px;
  margin: 0 auto;
  padding: 8px clamp(14px, 3vw, 32px);
  box-sizing: border-box;
}
.vw-brand,
.vw-brand-text,
.vw-nav,
.vw-head-actions {
  display: flex;
  align-items: center;
}
.vw-brand {
  gap: 10px;
  flex: none;
}
.vw-mark {
  width: 28px;
  height: 24px;
  flex: none;
  background: linear-gradient(62deg, #142678 49%, #466aff 50%);
  clip-path: polygon(0 0, 31% 0, 50% 45%, 69% 0, 100% 0, 56% 100%, 44% 100%);
}
.vw-brand-text {
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.vw-brand-sub {
  padding-left: 8px;
  border-left: 1px solid var(--hn-line);
  color: var(--hn-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.vw .dash-brand,
.vw .content-brand {
  color: var(--hn-ink);
  font-size: 17px;
  font-weight: 750;
  letter-spacing: -0.2px;
  white-space: nowrap;
}
.vw-grow {
  flex: 1 1 auto;
}
.vw-nav {
  gap: 2px;
  flex: none;
}
.vw-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 38px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--hn-muted);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
}
.vw-tab::after {
  border: 0;
}
.vw-tab:hover {
  color: var(--hn-ink);
  background: var(--hn-field);
}
.vw-tab-on,
.vw-tab-on:hover {
  color: var(--hn-accent);
  background: var(--hn-selected);
  font-weight: 600;
}
.vw-demo {
  color: var(--hn-muted);
  font-size: 12px;
  white-space: nowrap;
}
.vw .vw-back.hx-btn {
  flex: none;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 9px;
  font-size: 13px;
}
.vw-me {
  flex: none;
}
.vw-body {
  max-width: 1320px;
  margin: 0 auto;
  padding: 26px clamp(14px, 3vw, 32px) 40px;
  box-sizing: border-box;
}
.vw-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 20px;
  margin-bottom: 20px;
}
.vw-head-main {
  min-width: 0;
}
.vw-crumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  color: var(--hn-muted);
  font-size: 12px;
}
.vw-crumb-cur {
  color: var(--hn-ink);
  font-weight: 500;
}
.vw-sep {
  color: var(--hn-edge);
  opacity: 0.7;
}
.vw-title {
  font-size: clamp(24px, 2.1vw, 30px);
  font-weight: 750;
  letter-spacing: -0.6px;
  line-height: 1.25;
}
.vw-desc {
  display: block;
  margin-top: 6px;
  color: var(--hn-muted);
  font-size: 14px;
}
.vw-head-actions {
  flex-wrap: wrap;
  gap: 8px;
}
.vw-card {
  min-width: 0;
  box-sizing: border-box;
  padding: 20px;
  border: 1px solid var(--hn-line);
  border-radius: var(--hn-radius-panel);
  background: var(--hn-surface);
}
.vw-card-title {
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.1px;
}
.vw-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 16px;
  margin-top: 22px;
  color: var(--hn-muted);
  font-size: 12px;
}
.vw :focus-visible {
  outline: 2px solid var(--hn-accent);
  outline-offset: 2px;
}
.vw .hx-btn.hx-primary {
  border-color: transparent;
  background: var(--hn-accent);
  color: var(--hn-surface);
  font-weight: 600;
}

/* ---------- Dashboard ---------- */
.dashboard uni-button:focus-visible {
  outline: 2px solid var(--hn-accent);
  outline-offset: 2px;
}
.dash-demo {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 2px 2px 10px;
  border: 1px dashed var(--hn-line);
  border-radius: 10px;
}
.dash-demo-label {
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-demo-short {
  display: none;
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-demo .hx-btn {
  min-height: 32px;
  padding: 0 10px;
  border-color: transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-demo .hx-btn:hover {
  background: var(--hn-field);
  color: var(--hn-ink);
}
.dash-demo .hx-btn[disabled] {
  opacity: 0.45;
}
.dash-refresh.hx-btn {
  min-height: 38px;
  padding: 0 16px;
  border-radius: 9px;
  font-size: 13px;
}
.dash-loading-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dash-loading-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 16px;
}
.dash-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 34px 20px;
}
.dash-state-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 4px;
  border-radius: 14px;
  background: var(--hn-selected);
  color: var(--hn-accent);
}
.dash-state-error .dash-state-icon {
  background: var(--hn-rose);
  color: var(--hn-danger);
}
.dash-state .hx-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 8px 4px;
}
.dash-state-note {
  display: block;
  text-align: center;
  color: var(--hn-muted);
  font-size: 13px;
}
.dash-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 14px;
}
.dash-metric {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 18px;
}
.dash-metric-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dash-metric-label {
  color: var(--hn-muted);
  font-size: 13px;
}
.dash-glyph {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--hn-selected);
  color: var(--hn-accent);
}
.dash-tone-1 {
  background: var(--hn-lilac);
  color: var(--hn-violet);
}
.dash-tone-2 {
  background: var(--hn-sand);
  color: var(--hn-warning);
}
.dash-tone-3 {
  background: var(--hn-mint);
  color: var(--hn-success);
}
.dash-number-row {
  display: flex;
  align-items: baseline;
  gap: 5px;
}
.dash-number {
  font-size: 30px;
  font-weight: 720;
  letter-spacing: -0.5px;
  line-height: 1.25;
}
.dash-unit {
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-metric-note {
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-main {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(300px, 1fr);
  gap: 14px;
  align-items: start;
  margin-bottom: 14px;
}
.dash-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px 14px;
}
.dash-card-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.dash-sub {
  color: var(--hn-muted);
  font-size: 12.5px;
}
.dash-chart {
  display: flex;
  height: 210px;
  margin-top: 40px;
  border-bottom: 1px solid var(--hn-line);
  background: repeating-linear-gradient(
    to top,
    transparent 0,
    transparent 51px,
    var(--hn-field) 51px,
    var(--hn-field) 52px
  );
}
.dash-column {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: flex-end;
  justify-content: center;
}
.dash-bar {
  position: relative;
  width: 58%;
  max-width: 40px;
  background: var(--hn-accent);
  border-radius: 7px 7px 0 0;
}
.dash-bar::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--hn-surface);
  opacity: 0.42;
}
.dash-today::before {
  display: none;
}
.dash-value {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  padding-bottom: 5px;
  color: var(--hn-ink);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.dash-axis {
  margin-top: 8px;
  font-size: 12px;
}
.dash-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  margin-top: 16px;
}
.dash-sum {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  min-width: 0;
}
.dash-total {
  font-size: 14px;
  font-weight: 600;
}
.dash-avg {
  color: var(--hn-muted);
  font-size: 12.5px;
}
.dash-delta {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--hn-success);
  font-size: 12.5px;
  font-weight: 600;
}
.dash-toggle.hx-btn {
  min-height: 38px;
  padding: 0 14px;
  border-radius: 9px;
  font-size: 13px;
}
.dash-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 28px;
  margin-top: 12px;
  border-top: 1px solid var(--hn-line);
}
.dash-day {
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--hn-line);
  font-size: 13px;
}
.dash-day-label {
  color: var(--hn-muted);
}
.dash-day-value {
  font-weight: 550;
}
.dash-trend .hx-radio {
  width: auto;
  min-height: 36px;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 13px;
}
.dash-period {
  flex: none;
  gap: 0;
}
.dash-period .hx-label {
  display: none;
}
.dash-period .hx-options {
  flex-direction: row;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: var(--hn-field);
}
.dash-period .hx-choice {
  width: auto;
  min-height: 34px;
  padding: 5px 12px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  font-size: 13px;
  white-space: nowrap;
}
.dash-period .hx-choice.hx-checked {
  color: var(--hn-ink);
  background: var(--hn-surface);
  font-weight: 600;
}
.dash-period .hx-mark {
  display: none;
}
.dash-todo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dash-todo-list {
  min-width: 0;
}
.dash-todo-list > .hx-label {
  display: none;
}
.dash-todo-list .hx-options {
  gap: 2px;
}
.dash-todo-list .hx-choice {
  min-height: 40px;
  gap: 8px;
  padding: 9px 8px;
  border-color: transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--hn-ink);
  font-size: 13.5px;
}
.dash-todo-list .hx-choice:hover {
  background: var(--hn-field);
}
.dash-todo-list .hx-choice.hx-checked {
  color: var(--hn-muted);
  background: transparent;
  border-color: transparent;
  text-decoration: line-through;
}
.dash-quick {
  padding-top: 12px;
  border-top: 1px solid var(--hn-line);
}
.dash-quick-label {
  display: block;
  margin-bottom: 8px;
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dash-quick-actions .hx-btn {
  min-height: 38px;
  padding: 0 12px;
  border-radius: 9px;
  font-size: 13px;
}
.dash-lower {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}
.dash-view-project.hx-btn {
  min-height: 34px;
  padding: 0 12px;
  border-radius: 8px;
  font-size: 12.5px;
}
.dash-proj-list {
  margin-top: 4px;
}
.dash-proj {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(120px, 160px);
  align-items: center;
  gap: 6px 16px;
  padding: 13px 0;
  border-top: 1px solid var(--hn-line);
}
.dash-proj-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 8px;
}
.dash-proj-name {
  font-size: 14px;
  font-weight: 600;
}
.dash-proj-progress {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dash-track {
  flex: 1;
  min-width: 48px;
  height: 6px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--hn-field);
}
.dash-fill {
  height: 100%;
  border-radius: 6px;
  background: var(--hn-accent);
}
.dash-proj-pct {
  flex: none;
  width: 38px;
  color: var(--hn-muted);
  font-size: 12px;
  text-align: right;
}
.dash-proj-foot {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid var(--hn-line);
  color: var(--hn-muted);
  font-size: 12px;
}
.dash-timeline {
  margin-top: 12px;
}
.dash-timeline .hx-event {
  padding-bottom: 16px;
}
.dash-timeline .hx-event:last-child {
  padding-bottom: 0;
}
@media (max-width: 1080px) {
  .dash-main,
  .dash-lower {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 900px) {
  .vw-top {
    position: static;
  }
  .vw-topbar {
    padding-top: 10px;
    padding-bottom: 6px;
  }
  .vw-nav {
    order: 10;
    flex: 1 0 100%;
    overflow-x: auto;
    margin: 0 -4px;
    padding-bottom: 2px;
  }
  .vw-tab {
    min-height: 40px;
    padding: 0 10px;
  }
  .vw-demo {
    display: none;
  }
  .dash-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 759px) {
  .vw-body {
    padding: 18px 14px 30px;
  }
  .vw-head {
    align-items: flex-start;
    margin-bottom: 16px;
  }
  .vw-me {
    display: none;
  }
  .vw-title {
    font-size: 22px;
  }
  .vw-desc {
    font-size: 13px;
  }
  .vw .vw-back.hx-btn {
    min-height: 44px;
  }
  .vw-tab {
    min-height: 44px;
  }
  .vw-card {
    padding: 16px;
    border-radius: 14px;
  }
  .vw-brand-sub {
    display: none;
  }
  .dash-metrics {
    gap: 10px;
    margin-bottom: 10px;
  }
  .dash-main,
  .dash-lower {
    gap: 10px;
    margin-bottom: 10px;
  }
  .dash-metric {
    padding: 14px;
  }
  .dash-number {
    font-size: 26px;
  }
  .dash-glyph {
    width: 32px;
    height: 32px;
    border-radius: 9px;
  }
  .dash-demo .hx-btn {
    min-height: 44px;
  }
  .dash-refresh.hx-btn,
  .dash-toggle.hx-btn,
  .dash-view-project.hx-btn,
  .dash-quick-actions .hx-btn {
    min-height: 44px;
  }
  .dash-chart {
    height: 180px;
    margin-top: 36px;
  }
  .dash-details {
    grid-template-columns: minmax(0, 1fr);
  }
  .dash-proj {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }
  .dash-todo-list .hx-choice {
    min-height: 44px;
  }
  .dash-trend .hx-radio {
    min-height: 44px;
  }
}
@media (max-width: 480px) {
  .dash-demo-label {
    display: none;
  }
  .dash-demo-short {
    display: inline;
  }
  .dash-demo {
    padding-left: 2px;
    border-color: transparent;
  }
  .dash-value {
    font-size: 11px;
  }
  .dash-sub {
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vw-tab,
  .vw .hx-btn,
  .dash-bar {
    transition: none;
    animation: none;
  }
}
/* ---------- 宽屏工作区（≥1280）：顶栏与正文随视口展开，栅格按宽度重排 ---------- */
/* 1280–1599 沿用原 1600 档的展开规则（4 指标、1.7fr:1fr 主区、1.08fr:1fr 下区）；2000+ 进阶规则不变。 */
@media (min-width: 1280px) {
  .vw-topbar {
    max-width: none;
    padding: 10px clamp(32px, 2.4vw, 56px);
  }
  .vw-body {
    max-width: none;
    margin: 0;
    padding: 34px clamp(32px, 2.4vw, 56px) 56px;
  }
  .vw-head {
    align-items: center;
    margin-bottom: 24px;
  }
  .vw-title {
    font-size: 34px;
  }
  .vw-card {
    padding: 24px 26px;
  }
  .dash-metrics {
    gap: 18px;
    margin-bottom: 18px;
  }
  .dash-metric {
    min-height: 150px;
    padding: 22px 24px;
  }
  .dash-glyph {
    width: 42px;
    height: 42px;
    border-radius: 12px;
  }
  .dash-number {
    font-size: 36px;
  }
  .dash-metric-note {
    font-size: 12.5px;
  }
  .dash-main {
    gap: 18px;
    margin-bottom: 18px;
  }
  .dash-lower {
    gap: 18px;
  }
  .dash-chart {
    height: 240px;
    margin-top: 44px;
  }
  .dash-bar {
    max-width: 52px;
  }
  .dash-todo-list .hx-choice {
    min-height: 44px;
    font-size: 14px;
  }
  .dash-proj {
    grid-template-columns: minmax(0, 1fr) minmax(180px, 240px);
    padding: 16px 0;
  }
  .dash-proj-name {
    font-size: 15px;
  }
  .dash-timeline .hx-event {
    padding-bottom: 18px;
  }
  .dash-view-project.hx-btn {
    min-height: 38px;
    padding: 0 14px;
    font-size: 13px;
  }
}
@media (min-width: 2000px) {
  .vw-body {
    padding-top: 38px;
  }
  .dash-main {
    grid-template-columns: minmax(0, 1.75fr) minmax(360px, 0.9fr);
    gap: 20px;
  }
  .dash-lower {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.95fr);
    gap: 20px;
  }
  .dash-chart {
    height: 264px;
    margin-top: 48px;
  }
  .dash-bar {
    max-width: 60px;
  }
}
/* #ifdef H5 */
/* uni-app H5 scopes page styles, so component internals need :deep() there.
   The other builds use the unscoped rules above; Vue's bundler leaves this block
   inert because :deep() is only meaningful in scoped styles. */
.dash-trend :deep(.hx-radio) {
  width: auto;
  min-height: 36px;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 13px;
}
.dash-period :deep(.hx-label) {
  display: none;
}
.dash-period :deep(.hx-options) {
  flex-direction: row;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: var(--hn-field);
}
.dash-period :deep(.hx-choice) {
  width: auto;
  min-height: 34px;
  padding: 5px 12px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  font-size: 13px;
  white-space: nowrap;
}
.dash-period :deep(.hx-choice.hx-checked) {
  color: var(--hn-ink);
  background: var(--hn-surface);
  font-weight: 600;
}
.dash-period :deep(.hx-mark) {
  display: none;
}
.dash-todo-list :deep(.hx-label) {
  display: none;
}
.dash-todo-list :deep(.hx-options) {
  gap: 2px;
}
.dash-todo-list :deep(.hx-choice) {
  min-height: 40px;
  gap: 8px;
  padding: 9px 8px;
  border-color: transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--hn-ink);
  font-size: 13.5px;
}
.dash-todo-list :deep(.hx-choice:hover) {
  background: var(--hn-field);
}
.dash-todo-list :deep(.hx-choice.hx-checked) {
  color: var(--hn-muted);
  border-color: transparent;
  background: transparent;
  text-decoration: line-through;
}
@media (max-width: 759px) {
  .dash-trend :deep(.hx-radio) {
    min-height: 44px;
  }
  .dash-todo-list :deep(.hx-choice) {
    min-height: 44px;
  }
}
/* #endif */
</style>
