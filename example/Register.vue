<template>
  <view class="hx-root account account-auth account-register">
    <view class="account-frame">
      <view class="account-brand-panel" role="complementary" aria-label="Vuno Workspace 介绍">
        <view class="account-brand-top">
          <view class="account-mark" aria-hidden="true">V</view>
          <view class="account-brand-text">
            <view class="account-brand-name">Vuno <text>Workspace</text></view>
            <text class="account-brand">Vuno JS · 注册演示</text>
          </view>
        </view>
        <view class="account-brand-copy">
          <view class="account-quote"
            ><text class="account-quote-line">给工作区一个</text
            ><text class="account-quote-line">新的开始。</text></view
          >
          <view class="account-quote-lead"
            >创建本地演示账号，保存登录态与工作区身份；不会向服务器发送任何资料。</view
          >
          <view class="account-points">
            <view class="account-point"
              ><HnIcon name="shield-check" :size="16" /><text
                >账号只保存在本机，不会发送到服务器</text
              ></view
            >
            <view class="account-point"
              ><HnIcon name="user-check" :size="16" /><text
                >提交前逐项校验名称、邮箱与密码强度</text
              ></view
            >
            <view class="account-point"
              ><HnIcon name="key-round" :size="16" /><text
                >创建成功后自动登录，并记住演示身份</text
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
            ><text class="account-crumb-current">创建账号</text></view
          >
          <HnButton class="account-back" label="返回项目" @click="back" />
        </view>

        <view class="account-content">
          <view class="account-head">
            <view class="account-eyebrow"
              ><HnIcon name="user-plus" :size="12" /><text>创建工作区身份</text></view
            >
            <view class="account-title" role="heading" aria-level="1">创建演示账号</view>
            <view class="hx-muted account-lead"
              >填写以下信息创建本地演示账号，用于体验登录态与工作区。资料只保存在这台设备上，请勿使用真实密码或身份信息。</view
            >
          </view>

          <HnForm
            class="account-form register-form account-register-form"
            label="演示注册"
            submit-label="创建演示账号"
            :busy="busy"
            :invalid="!valid"
            @reset="reset"
            @submit="register"
          >
            <view class="account-group">
              <view class="account-group-head">
                <HnIcon name="user" :size="14" />
                <text class="account-group-title">基本信息</text>
                <text class="account-group-note">在本机展示的身份资料</text>
                <text class="account-group-index">01</text>
              </view>
              <view class="account-field-grid">
                <HnInput
                  class="reg-name"
                  v-model="values.name"
                  label="显示名称"
                  placeholder="如：林晓"
                  hint="2–20 个字符，将显示在工作区中"
                  required
                  :limit="20"
                  :reset-key="revision"
                  :error="values.name ? errors.name : ''"
                  :disabled="busy"
                />
                <HnInput
                  class="reg-email"
                  v-model="values.email"
                  label="邮箱"
                  placeholder="name@example.com"
                  hint="仅用于本地演示，不会发送邮件"
                  required
                  :limit="254"
                  :reset-key="revision"
                  :error="values.email ? errors.email : ''"
                  :disabled="busy"
                />
              </view>
              <HnSelect
                v-model="values.role"
                label="演示身份"
                :options="roles"
                hint="仅用于区分个人与团队演示身份。"
                :disabled="busy"
              />
            </view>

            <view class="account-group">
              <view class="account-group-head">
                <HnIcon name="lock" :size="14" />
                <text class="account-group-title">安全凭据</text>
                <text class="account-group-note">只在本机校验，不会上传</text>
                <text class="account-group-index">02</text>
              </view>
              <view class="account-field-grid">
                <HnInput
                  class="reg-password"
                  v-model="values.password"
                  label="演示密码"
                  placeholder="至少 8 位，包含字母和数字"
                  hint="至少 8 位，同时包含字母和数字；请勿使用真实密码"
                  required
                  :limit="64"
                  :reset-key="revision"
                  :error="values.password ? errors.password : ''"
                  :disabled="busy"
                />
                <HnInput
                  class="reg-confirm"
                  v-model="values.confirm"
                  label="确认密码"
                  placeholder="再次输入演示密码"
                  hint="再次输入上面的演示密码"
                  required
                  :limit="64"
                  :reset-key="revision"
                  :error="values.confirm ? errors.confirm : ''"
                  :disabled="busy"
                />
              </view>
              <HnCheckbox
                class="reg-agree"
                label="演示协议"
                :options="agreeOptions"
                v-model="values.agree"
                :disabled="busy"
              />
              <!-- 2026-12-30 · 协议提示行始终占位：勾选/取消只切换可见性，避免下方内容上下抖动。 -->
              <text
                class="hx-hint reg-agree-hint"
                :class="{ 'reg-agree-hint-empty': !errors.agree }"
                :aria-hidden="!errors.agree ? 'true' : undefined"
                >{{ errors.agree }}</text
              >
              <view v-if="failed" role="alert" class="hx-error account-alert">
                <HnIcon name="circle-alert" :size="16" />
                <view class="account-alert-copy">
                  <text class="account-alert-title">注册失败，请重试</text>
                  <text class="account-alert-note">本次失败由演示选项模拟，已保留填写内容。</text>
                </view>
              </view>
            </view>
          </HnForm>

          <view class="account-switch">
            <text>已有演示账号？</text
            ><button class="hx-inline account-link" type="button" @click="visit('login')">
              去登录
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
import { useDemo, back, visit, signIn, roles } from "./account";
const agreeOptions = ["我同意仅在本机保存演示账号，不会发送到服务器"];
const defaults = {
  name: "",
  email: "",
  password: "",
  confirm: "",
  role: roles[0],
  agree: [] as string[],
};
const {
  values,
  errors,
  busy,
  valid,
  revision,
  submit,
  reset: restore,
} = useForm(defaults, (data) => ({
  name: !data.name.trim()
    ? "请填写显示名称"
    : data.name.trim().length < 2
      ? "显示名称至少 2 个字符"
      : "",
  email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim()) ? "" : "请填写有效的邮箱地址",
  password:
    data.password.length < 8
      ? "密码至少 8 位"
      : !/[A-Za-z]/.test(data.password) || !/\d/.test(data.password)
        ? "密码需同时包含字母和数字"
        : "",
  confirm: data.confirm !== data.password ? "两次输入的密码不一致" : "",
  agree: data.agree.length ? "" : "请先勾选演示协议，再创建账号",
}));
const { failNext, failed, clear, attempt } = useDemo();
function reset() {
  restore();
  clear();
}
function register() {
  return submit(async (data) => {
    if (await attempt()) {
      signIn({
        name: data.name.trim(),
        email: data.email.trim(),
        role: data.role,
      });
      back();
    }
  });
}
</script>
<style src="./account.css"></style>
