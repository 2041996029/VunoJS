<template>
  <view class="hx-root account">
    <view class="account-body">
      <view class="hx-line"
        ><text class="account-brand">Vuno JS · 设置</text
        ><HnButton class="account-back" label="返回项目" @click="back"
      /></view>
      <view class="hx-card">
        <view class="account-title">工作区资料</view>
        <view class="hx-muted">仅在本页模拟保存，离开后清除。重置会恢复示例默认值。</view>
        <HnForm
          class="account-form"
          label="工作区设置"
          submit-label="保存设置"
          :busy="busy"
          :invalid="!valid"
          @reset="reset"
          @submit="save"
        >
          <HnInput
            class="workspace"
            label="工作区名称"
            required
            :limit="48"
            :reset-key="revision"
            v-model="values.name"
            :disabled="busy"
          />
          <HnInput
            class="email"
            label="联系邮箱"
            required
            :limit="254"
            :reset-key="revision"
            v-model="values.email"
            :error="values.email ? errors.email : ''"
            :disabled="busy"
          />
          <view class="hx-field"
            ><text class="hx-label">工作区介绍 · {{ values.bio.length }} / 180</text>
            <textarea
              class="hx-control account-bio"
              aria-label="工作区介绍"
              maxlength="180"
              v-model="values.bio"
              :disabled="busy"
            ></textarea>
          </view>
          <view class="hx-heading">通知设置</view>
          <HnSwitch class="weekly" label="每周摘要" v-model="values.weekly" :disabled="busy" />
          <HnSwitch class="notify" label="发布提醒" v-model="values.notify" :disabled="busy" />
          <HnCheckbox
            class="charts"
            label="摘要内容"
            :options="charts"
            v-model="values.chart"
            :disabled="busy"
          />
          <HnSwitch class="simulate" label="模拟下次提交失败" v-model="failNext" :disabled="busy" />
          <view v-if="failed" role="alert" class="hx-error"
            >模拟保存失败，已保留填写内容，请重试</view
          >
        </HnForm>
      </view>
      <view class="hx-card" v-if="saved"
        ><view class="hx-heading">危险操作</view
        ><HnButton
          class="clear-settings"
          label="清除已保存的设置"
          :disabled="busy"
          @click="confirmClear = true"
      /></view>
      <HnDialog v-model="confirmClear" title="清除已保存的设置" @confirm="clearSaved"
        >本次演示将恢复默认设置，是否继续？</HnDialog
      >
      <view class="hx-card saved" role="status" v-if="saved">
        <view class="hx-heading">上次保存的设置</view>
        <view>{{ saved.name }} · {{ saved.email }}</view>
        <view>{{ saved.bio }}</view>
        <view
          >每周摘要{{ saved.weekly ? "已开启" : "已关闭" }} · 发布提醒{{
            saved.notify ? "已开启" : "已关闭"
          }}
          · {{ saved.chart.length ? "包含" : "不含" }}统计图表</view
        >
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
/* imports */
import { ref } from "vue";
import { useDemo, back } from "./account";
const charts = ["包含统计图表"];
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
