<template>
  <view class="hx-root vw detail-shell">
    <view class="vw-top" role="banner">
      <view class="vw-topbar">
        <view class="vw-brand">
          <view class="vw-mark" aria-hidden="true"></view>
          <view class="vw-brand-text">
            <text class="vw-brand-name">Vuno JS 工作区</text>
            <text class="vw-brand-sub">Workspace</text>
          </view>
        </view>
        <view class="vw-nav" role="navigation" aria-label="工作区导航">
          <button type="button" class="vw-tab" @click="visit('dashboard')">
            <HnIcon name="layout-dashboard" :size="16" /><text>工作台</text>
          </button>
          <button
            type="button"
            class="vw-tab vw-tab-on"
            aria-current="page"
            @click="visit('detail')"
          >
            <HnIcon name="folder" :size="16" /><text>项目</text>
          </button>
          <button type="button" class="vw-tab" @click="visit('editor')">
            <HnIcon name="pencil" :size="16" /><text>内容</text>
          </button>
        </view>
        <view class="vw-grow"></view>
        <text class="vw-demo">本地演示 · 离开后重置</text>
        <HnPageHeader class="detail-back" title="" back @back="back" />
        <HnAvatar class="vw-me" name="林青" :size="32" />
      </view>
    </view>

    <view class="vw-body" role="main">
      <view class="vw-crumb" role="navigation" aria-label="面包屑">
        <text>工作区</text><text class="vw-sep" aria-hidden="true">/</text><text>项目</text
        ><text class="vw-sep" aria-hidden="true">/</text
        ><text class="vw-crumb-cur">春季影像计划</text>
      </view>

      <view class="detail-head">
        <view class="detail-head-main">
          <view class="detail-eyebrow">
            <text>项目详情</text><text class="vw-sep" aria-hidden="true">·</text
            ><text>P-2028-017</text>
          </view>
          <view class="detail-title-row">
            <view class="vw-title" role="heading" aria-level="1">春季影像计划</view>
            <HnTag
              class="detail-status"
              :label="archived ? '已归档' : '进行中'"
              :kind="archived ? 'success' : 'info'"
            />
            <HnTag v-if="!archived" label="高优先级" kind="error" />
          </view>
          <text class="vw-desc"
            >整理三月外拍照片并交付样册，为春季内容专题准备主视觉与图文素材。</text
          >
        </view>
        <view class="vw-head-actions detail-head-actions">
          <HnButton
            class="detail-open-editor"
            label="撰写项目动态"
            primary
            @click="visit('editor')"
          />
          <HnButton
            v-if="!archived"
            class="detail-archive"
            :label="failed ? '重试归档' : '归档项目'"
            @click="confirm = true"
          />
        </view>
      </view>

      <view v-if="failed || archived" class="detail-alerts">
        <HnAlert
          v-if="failed"
          title="归档失败"
          message="项目未变更。检查后可再次点击「重试归档」。"
          kind="error"
        />
        <HnAlert
          v-if="archived"
          title="项目已归档"
          message="项目状态已更新为「已归档」。本页为本地演示，离开后重置。"
          kind="success"
        />
      </view>

      <view class="detail-stats">
        <view class="vw-card detail-stat" v-for="stat in stats" :key="stat.label">
          <text class="detail-stat-label">{{ stat.label }}</text>
          <view class="detail-stat-value-row">
            <view class="detail-stat-value">{{ stat.value }}</view>
            <text class="detail-stat-unit">{{ stat.unit }}</text>
          </view>
          <text class="detail-stat-note">{{ stat.note }}</text>
        </view>
      </view>

      <view class="detail-layout">
        <view class="detail-main">
          <view class="vw-card detail-about">
            <view class="detail-card-head">
              <view class="vw-card-title">项目概览</view>
              <text class="detail-card-note">最近更新 · 今天 09:42</text>
            </view>
            <view class="detail-progress">
              <view class="detail-progress-top">
                <text>整体进度</text><text class="detail-progress-num">72%</text>
              </view>
              <view
                class="dash-track detail-track"
                role="progressbar"
                aria-label="项目整体进度"
                aria-valuenow="72"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <view class="dash-fill" :style="{ width: '72%' }"></view>
              </view>
              <text class="detail-card-note"
                >拍摄与筛选已完成，正在进行样册排版，交付前需完成一次内容评审。</text
              >
            </view>
            <HnDescriptions :items="info" :columns="2" />
          </view>

          <view class="vw-card detail-milestones">
            <view class="detail-card-head">
              <view class="vw-card-title">交付节点</view>
              <text class="detail-card-note"
                >{{ milestonesDone }} / {{ milestones.length }} 已完成</text
              >
            </view>
            <view class="detail-mile-list">
              <view
                class="detail-mile"
                v-for="item in milestones"
                :key="item.name"
                :class="'detail-mile-' + item.state"
              >
                <view class="detail-mile-icon">
                  <HnIcon :name="item.icon" :size="18" />
                </view>
                <view class="detail-mile-main">
                  <view class="detail-mile-top">
                    <text class="detail-mile-name">{{ item.name }}</text>
                    <text class="detail-mile-date">{{ item.date }}</text>
                  </view>
                  <text class="detail-mile-note">{{ item.note }}</text>
                </view>
                <text class="detail-mile-state" :class="'detail-mile-state-' + item.state">{{
                  item.label
                }}</text>
              </view>
            </view>
          </view>

          <view class="vw-card detail-events">
            <view class="detail-card-head">
              <view class="vw-card-title">项目动态</view>
              <text class="detail-card-note">共 {{ events.length }} 条记录</text>
            </view>
            <HnTimeline class="detail-timeline" :items="events" />
          </view>
        </view>

        <view class="detail-side">
          <view class="vw-card detail-members">
            <view class="detail-card-head">
              <view class="vw-card-title">项目成员</view>
              <text class="detail-card-note">{{ members.length }} 人</text>
            </view>
            <view class="detail-member-list">
              <view class="detail-member" v-for="member in members" :key="member.name">
                <HnAvatar :name="member.name" :size="34" />
                <view class="detail-member-main">
                  <text class="detail-member-name">{{ member.name }}</text>
                  <text class="detail-member-role">{{ member.role }}</text>
                </view>
                <HnTag v-if="member.lead" label="负责人" />
              </view>
            </view>
            <view class="detail-foot-note">
              <HnIcon name="users" :size="14" /><text>影像内容组 · 4 位成员协作中</text>
            </view>
          </view>

          <view class="vw-card detail-files">
            <view class="detail-card-head">
              <view class="vw-card-title">交付物</view>
              <text class="detail-card-note">{{ files.length }} 个文件</text>
            </view>
            <view class="detail-file-list">
              <view class="detail-file" v-for="file in files" :key="file.name">
                <view class="detail-file-icon"><HnIcon :name="file.icon" :size="18" /></view>
                <view class="detail-file-main">
                  <text class="detail-file-name">{{ file.name }}</text>
                  <text class="detail-file-meta">{{ file.meta }}</text>
                </view>
                <text class="detail-file-size">{{ file.size }}</text>
              </view>
            </view>
            <view class="detail-foot-note">
              <HnIcon name="info" :size="14" /><text>示例交付物，仅用于展示项目信息。</text>
            </view>
          </view>

          <view class="vw-card detail-archive-card">
            <view class="detail-card-head">
              <view class="vw-card-title">归档设置</view>
              <HnIcon name="archive" :size="18" />
            </view>
            <text class="detail-card-note"
              >归档后项目状态变为「已归档」，不再出现在进行中列表。本页为本地演示，离开后恢复。</text
            >
            <view class="detail-switch-box">
              <HnSwitch v-model="simulate" label="模拟下次归档失败" :disabled="archived" />
              <text class="detail-card-note"
                >演示控制：只影响下一次归档尝试；失败不会改变项目状态。</text
              >
            </view>
            <view v-if="archived" class="detail-archived-note">
              <HnIcon name="shield-check" :size="15" />
              <text>项目已归档，归档记录见「项目动态」。</text>
            </view>
          </view>
        </view>
      </view>

      <view class="vw-foot">
        <text>Vuno JS 工作区 · 项目详情本地演示</text>
        <text>项目、成员与动态均为示例数据，不连接后端</text>
      </view>
    </view>

    <HnDialog title="确认归档" v-model="confirm" @confirm="archive">
      <text
        >归档后项目状态将变为「已归档」，并从进行中的项目列表移出。本页为本地演示，离开后恢复。</text
      >
    </HnDialog>
  </view>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
/* imports */
import { back, visit } from "./navigation";
import { usePageKeyboard } from "../content/content-keyboard";

usePageKeyboard(".detail-shell");

const stats = [
  { label: "整体进度", value: "72", unit: "%", note: "样册初稿已评审" },
  { label: "任务完成", value: "9", unit: "/ 13", note: "剩余 4 项待推进" },
  { label: "团队成员", value: "4", unit: "人", note: "影像内容组" },
  { label: "交付日期", value: "03-12", unit: "2028", note: "距交付 4 天" },
];
const info = [
  { label: "负责人", value: "林青" },
  { label: "交付日期", value: "2028-03-12" },
  { label: "所属空间", value: "影像内容组" },
  { label: "优先级", value: "高" },
  { label: "开始日期", value: "2028-03-01" },
  { label: "项目编号", value: "P-2028-017" },
  {
    label: "项目说明",
    span: 2,
    value: "整理三月外拍照片并交付样册，为春季内容专题准备主视觉与图文素材。",
  },
];
const milestones = [
  {
    name: "拍摄脚本与排期",
    date: "03-03",
    note: "确认主题、场地与出镜名单",
    state: "done",
    label: "已完成",
    icon: "circle-check" as const,
  },
  {
    name: "三月外拍执行",
    date: "03-05",
    note: "完成 3 组外景与 1 组棚拍",
    state: "done",
    label: "已完成",
    icon: "circle-check" as const,
  },
  {
    name: "照片筛选与调色",
    date: "03-09",
    note: "从 420 张原片筛选 36 张",
    state: "now",
    label: "进行中",
    icon: "loader-circle" as const,
  },
  {
    name: "样册排版与评审",
    date: "03-11",
    note: "输出 24 页样册初稿",
    state: "todo",
    label: "待开始",
    icon: "clock" as const,
  },
];
const files = [
  { name: "样册初稿.pdf", meta: "24 页 · 今天 09:42", size: "8.4 MB", icon: "file-text" as const },
  { name: "精选成片.zip", meta: "36 张 · 昨天 17:30", size: "128 MB", icon: "images" as const },
  { name: "拍摄脚本.docx", meta: "3 页 · 03-03", size: "42 KB", icon: "file" as const },
];
const members = [
  { name: "林青", role: "项目负责人 · 内容策划", lead: true },
  { name: "陈雨", role: "摄影师", lead: false },
  { name: "周宁", role: "视觉设计", lead: false },
  { name: "张远", role: "后期修图", lead: false },
];
const archived = ref(false),
  failed = ref(false),
  simulate = ref(false),
  confirm = ref(false);
const milestonesDone = computed(() => milestones.filter((item) => item.state === "done").length);
const events = computed(() => [
  ...(archived.value
    ? [{ key: "closed", title: "项目已归档", time: "本次操作", status: "已完成" }]
    : []),
  { key: "review", title: "完成样册初稿评审", time: "03-08 16:20", status: "已完成" },
  { key: "shoot", title: "完成三月外拍执行", time: "03-05 09:00", status: "已完成" },
  { key: "plan", title: "确认拍摄脚本与排期", time: "03-03 14:30", status: "已完成" },
  { key: "created", title: "创建项目", time: "03-01 10:00", status: "已完成" },
]);
function archive() {
  failed.value = simulate.value;
  simulate.value = false;
  if (!failed.value) archived.value = true;
}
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
.vw-brand-name {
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
.vw-body {
  max-width: 1320px;
  margin: 0 auto;
  padding: 26px clamp(14px, 3vw, 32px) 40px;
  box-sizing: border-box;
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
.vw-crumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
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

/* ---------- Project detail ---------- */
.detail-shell uni-button:focus-visible {
  outline: 2px solid var(--hn-accent);
  outline-offset: 2px;
}
.detail-shell .detail-back {
  flex: none;
  gap: 0;
}
.detail-shell .detail-back .hx-heading,
.detail-shell .detail-back .hx-type-muted {
  display: none;
}
.detail-shell .detail-back .hx-inline {
  min-height: 38px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--hn-line);
  border-radius: 9px;
  background: var(--hn-surface);
  color: var(--hn-nav);
  font-size: 13px;
}
.detail-shell .detail-back .hx-inline:hover {
  color: var(--hn-ink);
  background: var(--hn-field);
}
.vw-body > .vw-crumb {
  margin-bottom: 10px;
}
.detail-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 20px;
  margin-bottom: 18px;
}
.detail-head-main {
  min-width: 0;
}
.detail-eyebrow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
  color: var(--hn-muted);
  font-size: 12px;
  font-weight: 500;
}
.detail-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
}
.detail-head-actions {
  flex-wrap: wrap;
  gap: 8px;
}
.detail-head-actions .hx-btn {
  min-height: 40px;
  padding: 0 16px;
  border-radius: 9px;
  font-size: 13px;
}
.detail-alerts {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 14px;
}
.detail-alerts .hx-alert[role="alert"] {
  background: var(--hn-rose);
  border-left-color: var(--hn-danger);
}
.detail-alerts .hx-alert[role="status"] {
  background: var(--hn-mint);
  border-left-color: var(--hn-success);
}
.detail-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 14px;
}
.detail-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 18px;
}
.detail-stat-label {
  color: var(--hn-muted);
  font-size: 13px;
}
.detail-stat-value-row {
  display: flex;
  align-items: baseline;
  gap: 5px;
}
.detail-stat-value {
  font-size: 28px;
  font-weight: 720;
  letter-spacing: -0.5px;
  line-height: 1.25;
}
.detail-stat-unit {
  color: var(--hn-muted);
  font-size: 12px;
}
.detail-stat-note {
  color: var(--hn-muted);
  font-size: 12px;
}
.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(280px, 1fr);
  gap: 14px;
  align-items: start;
}
.detail-main,
.detail-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.detail-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-bottom: 14px;
}
.detail-card-note {
  color: var(--hn-muted);
  font-size: 12.5px;
}
.detail-progress {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--hn-line);
}
.detail-progress-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
}
.detail-progress-num {
  font-size: 18px;
  font-weight: 700;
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
.detail-track {
  height: 8px;
  flex: none;
}
.detail-about .hx-desc {
  gap: 14px 24px;
  font-size: 14px;
  line-height: 1.6;
}
.detail-mile-list {
  display: flex;
  flex-direction: column;
}
.detail-mile {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid var(--hn-line);
}
.detail-mile:first-child {
  padding-top: 0;
  border-top: 0;
}
.detail-mile-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--hn-field);
  color: var(--hn-muted);
}
.detail-mile-done .detail-mile-icon {
  background: var(--hn-mint);
  color: var(--hn-success);
}
.detail-mile-now .detail-mile-icon {
  background: var(--hn-selected);
  color: var(--hn-accent);
}
.detail-mile-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.detail-mile-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
}
.detail-mile-name {
  font-size: 14px;
  font-weight: 600;
}
.detail-mile-date {
  color: var(--hn-muted);
  font-size: 12px;
}
.detail-mile-note {
  color: var(--hn-muted);
  font-size: 12.5px;
}
.detail-mile-state {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  padding: 3px 10px;
  border-radius: 20px;
  background: var(--hn-field);
  color: var(--hn-muted);
  font-size: 12.5px;
  line-height: 1.5;
  white-space: nowrap;
}
.detail-mile-state-done {
  background: var(--hn-mint);
  color: var(--hn-success);
}
.detail-mile-state-now {
  background: var(--hn-selected);
  color: var(--hn-accent);
}
.detail-timeline {
  margin-top: 4px;
}
.detail-timeline .hx-event {
  padding-bottom: 18px;
}
.detail-timeline .hx-event:last-child {
  padding-bottom: 0;
}
.detail-member-list {
  display: flex;
  flex-direction: column;
}
.detail-member {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 0;
}
.detail-member + .detail-member {
  border-top: 1px solid var(--hn-line);
}
.detail-member-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
.detail-member-name {
  font-size: 14px;
  font-weight: 600;
}
.detail-member-role {
  color: var(--hn-muted);
  font-size: 12.5px;
}
.detail-foot-note {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--hn-line);
  color: var(--hn-muted);
  font-size: 12.5px;
}
.detail-file-list {
  display: flex;
  flex-direction: column;
}
.detail-file {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
}
.detail-file + .detail-file {
  border-top: 1px solid var(--hn-line);
}
.detail-file-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--hn-selected);
  color: var(--hn-accent);
}
.detail-file-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.detail-file-name {
  font-size: 13.5px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.detail-file-meta {
  color: var(--hn-muted);
  font-size: 12px;
}
.detail-file-size {
  flex: none;
  color: var(--hn-muted);
  font-size: 12px;
  white-space: nowrap;
}
.detail-switch-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--hn-field);
}
.detail-switch-box .hx-switch-row {
  gap: 12px;
}
.detail-switch-box .hx-label {
  color: var(--hn-ink);
  font-size: 13px;
}
.detail-switch-box .detail-card-note {
  font-size: 12px;
}
.detail-archived-note {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--hn-mint);
  color: var(--hn-success);
  font-size: 12.5px;
}
@media (max-width: 1080px) {
  .detail-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .detail-side {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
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
  .detail-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 759px) {
  .vw-body {
    padding: 18px 14px 30px;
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
  .detail-shell .detail-back .hx-inline {
    min-height: 44px;
  }
  .detail-head {
    align-items: flex-start;
    margin-bottom: 14px;
  }
  .detail-head-actions {
    width: 100%;
  }
  .detail-head-actions .hx-btn {
    min-height: 44px;
  }
  .detail-head-actions .detail-open-editor.hx-btn {
    flex: 1;
  }
  .detail-stats {
    gap: 10px;
    margin-bottom: 10px;
  }
  .detail-stat {
    padding: 14px;
  }
  .detail-stat-value {
    font-size: 24px;
  }
  .detail-layout,
  .detail-main,
  .detail-side {
    gap: 10px;
  }
  .detail-side {
    display: flex;
  }
  .detail-about .hx-desc {
    gap: 12px 16px;
  }
  .detail-mile {
    flex-wrap: wrap;
  }
  .detail-mile-main {
    flex-basis: 60%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vw-tab,
  .vw .hx-btn {
    transition: none;
    animation: none;
  }
}
/* ---------- 宽屏工作区（≥1280）：项目头、指标与双栏随视口展开 ---------- */
/* 1280–1599 沿用原 1600 档的展开规则（4 指标、1.7fr:1fr 主区）；2000+ 进阶规则不变。 */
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
  .vw-title {
    font-size: 34px;
  }
  .vw-card {
    padding: 24px 26px;
  }
  .detail-head {
    align-items: center;
    margin-bottom: 22px;
  }
  .detail-stats {
    gap: 18px;
    margin-bottom: 18px;
  }
  .detail-stat {
    min-height: 142px;
    padding: 22px 24px;
  }
  .detail-stat-value {
    font-size: 34px;
  }
  .detail-layout {
    gap: 18px;
  }
  .detail-main,
  .detail-side {
    gap: 18px;
  }
  .detail-about .hx-desc {
    gap: 18px 32px;
  }
  .detail-progress {
    margin-bottom: 22px;
    padding-bottom: 22px;
  }
  .detail-mile {
    padding: 14px 0;
  }
  .detail-member {
    padding: 12px 0;
  }
  .detail-file {
    padding: 12px 14px;
  }
  .detail-timeline .hx-event {
    padding-bottom: 18px;
  }
}
@media (min-width: 2000px) {
  .vw-body {
    padding-top: 38px;
  }
  .detail-layout {
    grid-template-columns: minmax(0, 1.55fr) minmax(360px, 0.86fr);
    gap: 20px;
  }
  .detail-stats {
    gap: 20px;
  }
  .detail-main,
  .detail-side {
    gap: 20px;
  }
  .detail-about .hx-desc {
    gap: 20px 40px;
  }
}
/* #ifdef H5 */
/* uni-app H5 scopes page styles; repeat component-internal rules via :deep(). */
.detail-shell .detail-back :deep(.hx-heading),
.detail-shell .detail-back :deep(.hx-type-muted) {
  display: none;
}
.detail-shell .detail-back :deep(.hx-inline) {
  min-height: 38px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--hn-line);
  border-radius: 9px;
  background: var(--hn-surface);
  color: var(--hn-nav);
  font-size: 13px;
}
.detail-shell .detail-back :deep(.hx-inline:hover) {
  color: var(--hn-ink);
  background: var(--hn-field);
}
.detail-alerts :deep(.hx-alert[role="alert"]) {
  background: var(--hn-rose);
  border-left-color: var(--hn-danger);
}
.detail-alerts :deep(.hx-alert[role="status"]) {
  background: var(--hn-mint);
  border-left-color: var(--hn-success);
}
.detail-switch-box :deep(.hx-switch-row) {
  gap: 12px;
}
.detail-switch-box :deep(.hx-label) {
  color: var(--hn-ink);
  font-size: 13px;
}
.detail-timeline :deep(.hx-event) {
  padding-bottom: 18px;
}
.detail-timeline :deep(.hx-event:last-child) {
  padding-bottom: 0;
}
@media (max-width: 759px) {
  .detail-shell .detail-back :deep(.hx-inline) {
    min-height: 44px;
  }
}
/* #endif */
</style>
