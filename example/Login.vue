<template>
  <view class="hx-root account">
    <view class="account-body">
      <view class="hx-line"
        ><text class="account-brand">Vuno JS · 演示登录</text
        ><HnButton class="account-back" label="返回项目" @click="back"
      /></view>
      <view class="hx-card">
        <view class="account-title">欢迎回来</view>
        <view class="hx-muted">仅模拟进入项目管理，无真实身份验证。请勿输入真实验证码。</view>
        <HnForm
          class="account-form"
          label="演示登录"
          submit-label="进入示例工作台"
          :busy="busy"
          :invalid="!valid"
          @reset="reset"
          @submit="login"
        >
          <HnSelect v-model="values.role" label="演示身份" :options="roles" :disabled="busy" />
          <HnInput
            class="code"
            v-model="values.code"
            label="演示验证码"
            placeholder="请输入 1234"
            hint="演示验证码为 1234"
            :limit="4"
            required
            :reset-key="revision"
            :error="values.code ? errors.code : ''"
            :disabled="busy"
          />
          <view v-if="failed" role="alert" class="hx-error">模拟登录失败，请重试</view>
          <HnSwitch class="simulate" label="模拟下次提交失败" v-model="failNext" :disabled="busy" />
        </HnForm>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
/* imports */
import { useDemo, back } from "./account";
const roles = ["个人工作区", "团队工作区"];
const {
  values,
  errors,
  busy,
  valid,
  revision,
  submit,
  reset: restore,
} = useForm({ role: roles[0], code: "" }, (data) => ({
  code: !data.code ? "请填写演示验证码" : data.code !== "1234" ? "验证码不正确，请输入 1234" : "",
  role: !roles.includes(data.role) ? "请选择身份并填写验证码" : "",
}));
const { failNext, failed, clear, attempt } = useDemo();
function reset() {
  restore();
  clear();
}
function login() {
  return submit(async () => {
    if (await attempt()) back();
  });
}
</script>
<style src="./account.css"></style>
