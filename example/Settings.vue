<template>
  <view class="hx-root account account-settings">
    <view class="account-frame">
      <view
        class="account-brand-panel account-brand-panel--settings"
        role="complementary"
        aria-label="Vuno Workspace 设置导航"
      >
        <view class="account-brand-top">
          <view class="account-mark" aria-hidden="true">V</view>
          <view class="account-brand-text">
            <view class="account-brand-name">Vuno <text>Workspace</text></view>
            <text class="account-brand">Vuno JS · 设置</text>
          </view>
        </view>

        <view class="account-brand-copy">
          <view class="account-quote"
            ><text class="account-quote-line">让工作区更像</text
            ><text class="account-quote-line">你的团队。</text></view
          >
          <view class="account-quote-lead"
            >在同一个地方维护工作区资料、通知偏好与已保存设置。</view
          >
        </view>

        <view class="account-ws-card">
          <view class="account-ws-mark" aria-hidden="true">{{ identityMark }}</view>
          <view class="account-ws-text">
            <text class="account-ws-name">{{ identityName }}</text>
            <text class="account-ws-meta">{{ identityMeta }}</text>
          </view>
          <HnTag class="account-ws-tag" label="本地演示" kind="info" />
        </view>

        <view class="account-index-wrap" aria-hidden="true">
          <text class="account-index-label">本页内容</text>
          <view class="account-index">
            <view class="account-index-item" v-for="item in sections" :key="item.no">
              <text class="account-index-no">{{ item.no }}</text>
              <text class="account-index-text">{{ item.label }}</text>
            </view>
          </view>
        </view>

        <view class="account-brand-foot"
          ><HnIcon name="lock" :size="13" /><text>本地演示环境 · 修改只保存在当前页面</text></view
        >
      </view>

      <view class="account-main" role="main">
        <view class="account-topbar" role="navigation" aria-label="页面导航">
          <view class="account-crumb"
            ><text>工作区</text><text class="account-crumb-sep" aria-hidden="true">/</text
            ><text class="account-crumb-current">设置</text></view
          >
          <HnButton class="account-back" label="返回项目" @click="back" />
        </view>

        <view class="account-settings-layout">
          <view class="account-head">
            <view class="account-eyebrow"
              ><HnIcon name="settings" :size="12" /><text>工作区设置</text></view
            >
            <view class="account-title" role="heading" aria-level="1">工作区资料与偏好</view>
            <view class="hx-muted account-lead"
              >维护工作区的基本资料与通知偏好。更改只在本页模拟保存，离开后清除；重置会恢复示例默认值。</view
            >
          </view>

          <view class="account-settings-main">
            <HnForm
              class="account-form account-settings-form"
              label="工作区设置"
              submit-label="保存设置"
              :busy="busy"
              :invalid="!valid"
              @reset="reset"
              @submit="save"
            >
              <view class="account-group" id="settings-profile">
                <view class="account-group-head">
                  <HnIcon name="building-2" :size="14" />
                  <text class="account-group-title">工作区资料</text>
                  <text class="account-group-note">对外展示的基本信息</text>
                  <text class="account-group-index">01</text>
                </view>
                <HnInput
                  class="workspace"
                  label="工作区名称"
                  required
                  hint="显示在工作区标题与导航中"
                  :limit="48"
                  :reset-key="revision"
                  v-model="values.name"
                  :disabled="busy"
                />
                <HnInput
                  class="email"
                  label="联系邮箱"
                  required
                  hint="仅用于本地演示，不会发送邮件"
                  :limit="254"
                  :reset-key="revision"
                  v-model="values.email"
                  :error="values.email ? errors.email : ''"
                  :disabled="busy"
                />
                <view class="hx-field">
                  <view class="account-bio-head">
                    <text class="hx-label">工作区介绍</text>
                    <text class="account-counter">{{ values.bio.length }} / 180</text>
                  </view>
                  <textarea
                    class="hx-control account-bio"
                    aria-label="工作区介绍"
                    placeholder="用一两句话介绍这个工作区"
                    maxlength="180"
                    v-model="values.bio"
                    :disabled="busy"
                  ></textarea>
                  <text class="hx-hint">展示在概览与分享页，最多 180 字。</text>
                </view>
              </view>

              <view class="account-group" id="settings-notify">
                <view class="account-group-head">
                  <HnIcon name="bell" :size="14" />
                  <text class="account-group-title">通知偏好</text>
                  <text class="account-group-note">选择想要收到的提醒</text>
                  <text class="account-group-index">02</text>
                </view>
                <view class="account-toggle-row">
                  <view class="account-toggle-copy">
                    <text class="account-toggle-title">每周摘要</text>
                    <text class="account-toggle-desc">每周汇总工作区的动态、待办与更新。</text>
                  </view>
                  <HnSwitch
                    class="weekly"
                    label="每周摘要"
                    v-model="values.weekly"
                    :disabled="busy"
                  />
                </view>
                <view class="account-toggle-row">
                  <view class="account-toggle-copy">
                    <text class="account-toggle-title">发布提醒</text>
                    <text class="account-toggle-desc">内容发布或项目更新时发出提醒。</text>
                  </view>
                  <HnSwitch
                    class="notify"
                    label="发布提醒"
                    v-model="values.notify"
                    :disabled="busy"
                  />
                </view>
                <HnCheckbox
                  class="charts"
                  label="摘要内容"
                  hint="在每周摘要中附上访问与内容数据概览。"
                  :options="charts"
                  v-model="values.chart"
                  :disabled="busy"
                />
                <view v-if="failed" role="alert" class="hx-error account-alert">
                  <HnIcon name="circle-alert" :size="16" />
                  <view class="account-alert-copy">
                    <text class="account-alert-title">保存失败，已保留填写内容</text>
                    <text class="account-alert-note">本次失败由演示选项模拟，请重试。</text>
                  </view>
                </view>
              </view>
            </HnForm>

            <view class="account-demo">
              <view class="account-demo-copy">
                <view class="account-demo-title"
                  ><HnIcon name="sliders-horizontal" :size="12" /><text>演示选项</text></view
                >
                <text class="account-demo-note"
                  >开启后，下一次提交会模拟失败，用来验证错误提示与重试。</text
                >
              </view>
              <HnSwitch
                class="simulate"
                label="模拟下次提交失败"
                v-model="failNext"
                :disabled="busy"
              />
            </view>
          </view>

          <view class="account-settings-side">
            <view class="account-side-card account-hint-card">
              <view class="account-side-title"
                ><HnIcon name="info" :size="13" /><text>本地演示说明</text></view
              >
              <view class="account-hint-list">
                <view class="account-hint-item"
                  ><HnIcon name="check" :size="13" /><text
                    >所有更改仅保存在当前页面，离开后清除。</text
                  ></view
                >
                <view class="account-hint-item"
                  ><HnIcon name="check" :size="13" /><text
                    >重置只恢复表单默认值，不会删除已保存结果。</text
                  ></view
                >
                <view class="account-hint-item"
                  ><HnIcon name="check" :size="13" /><text
                    >清除已保存设置前需要二次确认。</text
                  ></view
                >
              </view>
            </view>

            <HnCard
              v-if="saved"
              class="account-side-card saved account-saved"
              title="上次保存的设置"
              role="status"
            >
              <template #actions>
                <HnTag class="account-saved-tag" label="已保存" kind="success" />
              </template>
              <view class="account-saved-identity">
                <view class="account-saved-mark" aria-hidden="true">{{ savedMark }}</view>
                <view class="account-saved-copy">
                  <text class="account-saved-name">{{ saved.name }}</text>
                  <text class="account-saved-email">{{ saved.email }}</text>
                </view>
              </view>
              <text class="account-saved-bio">{{ saved.bio }}</text>
              <view class="account-saved-summary"
                >每周摘要{{ saved.weekly ? "已开启" : "已关闭" }} · 发布提醒{{
                  saved.notify ? "已开启" : "已关闭"
                }}
                · {{ saved.chart.length ? "包含" : "不含" }}统计图表</view
              >
            </HnCard>

            <view v-if="saved" class="account-side-card account-danger">
              <view class="account-side-title account-danger-title"
                ><HnIcon name="shield-alert" :size="13" /><text>危险操作</text></view
              >
              <text class="account-danger-note"
                >清除后会移除上次保存结果并恢复默认设置，需要二次确认。</text
              >
              <HnButton
                class="clear-settings"
                label="清除已保存的设置"
                :disabled="busy"
                @click="confirmClear = true"
              />
            </view>
          </view>
        </view>
      </view>
    </view>

    <HnDialog v-model="confirmClear" title="清除已保存的设置" @confirm="clearSaved"
      >本次演示将恢复默认设置，是否继续？</HnDialog
    >
  </view>
</template>
<script setup lang="ts">
/* imports */
import { computed, ref } from "vue";
import { useDemo, back, session } from "./account";
const charts = ["包含统计图表"];
const sections = [
  { no: "01", label: "工作区资料" },
  { no: "02", label: "通知偏好" },
];
const defaults = {
  name: "Vuno 工作区",
  email: "hello@example.com",
  bio: "把平常的日子收进相册。",
  weekly: true,
  notify: false,
  chart: charts,
};
const confirmClear = ref(false);
function clearSaved() {
  saved.value = undefined;
  reset();
}
const saved = ref<typeof defaults>();
const {
  values,
  errors,
  valid,
  busy,
  revision,
  reset: restore,
  submit,
} = useForm(defaults, (data) => ({
  name: data.name.trim() ? "" : "请填写工作区名称",
  email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) ? "" : "请填写有效的联系邮箱",
}));
const { failNext, failed, clear, attempt } = useDemo();
const identityName = computed(() => session.value?.name || "演示访客");
const identityMeta = computed(() =>
  session.value ? session.value.role + " · 本地演示" : "尚未登录 · 本地演示",
);
const identityMark = computed(() => Array.from(identityName.value)[0] || "V");
const savedMark = computed(() => Array.from((saved.value?.name || "").trim())[0] || "V");
function reset() {
  restore();
  clear();
}
function save() {
  return submit(async (data) => {
    if (await attempt()) saved.value = data;
  });
}
</script>
<style src="./account.css"></style>
