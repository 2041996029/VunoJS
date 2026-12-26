<template>
  <view class="hx-root account account-auth account-login">
    <view class="account-frame">
      <view class="account-brand-panel" role="complementary" aria-label="Vuno Workspace 介绍">
        <view class="account-brand-top">
          <view class="account-mark" aria-hidden="true">V</view>
          <view class="account-brand-text">
            <view class="account-brand-name">Vuno <text>Workspace</text></view>
            <text class="account-brand">Vuno JS · 演示登录</text>
          </view>
        </view>
        <view class="account-brand-copy">
          <view class="account-quote"
            ><text class="account-quote-line">欢迎回到</text
            ><text class="account-quote-line">你的工作区。</text></view
          >
          <view class="account-quote-lead"
            >用一个演示身份进入项目、内容与数据工作区，继续未完成的整理。</view
          >
          <view class="account-points">
            <view class="account-point"
              ><HnIcon name="layers" :size="16" /><text
                >登录后即可进入项目、内容与数据工作区</text
              ></view
            >
            <view class="account-point"
              ><HnIcon name="key-round" :size="16" /><text
                >演示验证码固定为 1234，仅用于体验流程</text
              ></view
            >
            <view class="account-point"
              ><HnIcon name="shield-check" :size="16" /><text
                >本地模拟，不连接服务器，也不收集真实凭据</text
              ></view
            >
          </view>
        </view>
        <view class="account-brand-foot"
          ><HnIcon name="lock" :size="13" /><text>本地演示环境 · 数据不离开本机</text></view
        >
      </view>

      <view class="account-main" role="main">
        <view class="account-topbar" role="navigation" aria-label="页面导航">
          <view class="account-crumb"
            ><text>账户</text><text class="account-crumb-sep" aria-hidden="true">/</text
            ><text class="account-crumb-current">登录</text></view
          >
          <HnButton class="account-back" label="返回项目" @click="back" />
        </view>

        <view class="account-content">
          <view class="account-head">
            <view class="account-eyebrow"
              ><HnIcon name="key-round" :size="12" /><text>登录到工作区</text></view
            >
            <view class="account-title" role="heading" aria-level="1">欢迎回来</view>
            <view class="hx-muted account-lead"
              >使用演示身份继续。此环境只在本机模拟登录，不会验证或保存真实的账号凭据。</view
            >
          </view>

          <HnForm
            class="account-form account-login-form"
            label="演示登录"
            submit-label="进入工作区"
            :busy="busy"
            :invalid="!valid"
            @reset="reset"
            @submit="login"
          >
            <view class="account-group">
              <view class="account-group-head">
                <HnIcon name="id-card" :size="14" />
                <text class="account-group-title">身份与验证</text>
                <text class="account-group-index">01</text>
              </view>
              <HnSelect
                class="role"
                v-model="values.role"
                label="工作区身份"
                :options="roles"
                hint="仅用于模拟不同的演示身份，不代表真实权限。"
                :disabled="busy"
              />
              <HnOtpInput
                class="code"
                v-model="values.code"
                label="演示验证码"
                :length="4"
                :hint="'演示验证码为 ' + DEMO_CODE + '，请勿输入真实验证码。'"
                required
                :error="values.code ? errors.code : ''"
                :disabled="busy"
              />
              <view v-if="failed" role="alert" class="hx-error account-alert">
                <HnIcon name="circle-alert" :size="16" />
                <view class="account-alert-copy">
                  <text class="account-alert-title">登录失败，请重试</text>
                  <text class="account-alert-note">本次失败由演示选项模拟，已保留填写内容。</text>
                </view>
              </view>
            </view>
          </HnForm>

          <view class="account-switch">
            <text>还没有演示账号？</text
            ><button class="hx-inline account-link" type="button" @click="visit('register')">
              创建演示账号
            </button>
          </view>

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
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
/* imports */
import { useDemo, back, visit, signIn, roles, DEMO_CODE } from "./account";
const {
  values,
  errors,
  busy,
  valid,
  submit,
  reset: restore,
} = useForm({ role: roles[0], code: "" }, (data) => ({
  code: !data.code
    ? "请填写演示验证码"
    : data.code !== DEMO_CODE
      ? "验证码不正确，请输入 " + DEMO_CODE
      : "",
  role: !roles.includes(data.role) ? "请选择身份并填写验证码" : "",
}));
const { failNext, failed, clear, attempt } = useDemo();
function reset() {
  restore();
  clear();
}
function login() {
  return submit(async (data) => {
    if (await attempt()) {
      signIn({
        name: data.role === "团队工作区" ? "林晓" : "演示用户",
        email: "demo@example.com",
        role: data.role,
      });
      back();
    }
  });
}
</script>
<style src="./account.css"></style>
