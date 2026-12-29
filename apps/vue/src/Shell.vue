<template>
  <nav v-if="siteBase" class="play-back" aria-label="网站导航">
    <a :href="siteBase"><span aria-hidden="true">←</span> 返回官网</a>
    <a :href="siteBase + 'examples/'">页面模板</a>
    <a :href="siteBase + 'guide/'">开发文档</a>
  </nav>
  <component v-if="page" :is="page.component" />
  <div v-show="!page"><App /></div>
</template>
<script setup lang="ts">
/// <reference types="vite/client" />
import { computed, defineAsyncComponent, onUnmounted, ref, watchEffect } from "vue";
import App from "./App.vue";
// 仅独立模板演示构建（base /examples/live/，含 GitHub Pages 的 /VunoJS/examples/live/）显示回官网入口；4316 主应用不显示。
const base = import.meta.env.BASE_URL;
const siteBase = base.endsWith("examples/live/") ? base.slice(0, -"examples/live/".length) : "";
const pages = new Map([
  [
    "#/admin",
    { title: "管理后台", component: defineAsyncComponent(() => import("./templates/Admin.vue")) },
  ],
  [
    "#/admin-pro",
    { title: "运营中台", component: defineAsyncComponent(() => import("./templates/AdminPro.vue")) },
  ],
  [
    "#/detail",
    { title: "项目详情", component: defineAsyncComponent(() => import("./templates/Detail.vue")) },
  ],
  [
    "#/editor",
    { title: "内容编辑", component: defineAsyncComponent(() => import("./content/Editor.vue")) },
  ],
  [
    "#/media",
    { title: "媒体中心", component: defineAsyncComponent(() => import("./content/Media.vue")) },
  ],
  [
    "#/dashboard",
    {
      title: "数据概览",
      component: defineAsyncComponent(() => import("./dashboard/Dashboard.vue")),
    },
  ],
  [
    "#/records",
    { title: "数据管理", component: defineAsyncComponent(() => import("./records/Records.vue")) },
  ],
  [
    "#/catalog",
    { title: "组件中心", component: defineAsyncComponent(() => import("./catalog/Catalog.vue")) },
  ],
  [
    "#/login",
    { title: "演示登录", component: defineAsyncComponent(() => import("./account/Login.vue")) },
  ],
  [
    "#/register",
    { title: "演示注册", component: defineAsyncComponent(() => import("./account/Register.vue")) },
  ],
  [
    "#/settings",
    { title: "设置", component: defineAsyncComponent(() => import("./account/Settings.vue")) },
  ],
]);
// 独立模板演示（/examples/live/）不设 hash 时直接进入管理后台，不再停在旧的项目管理首页。
if (siteBase && (!location.hash || location.hash === "#/" || location.hash === "#")) {
  history.replaceState(null, "", location.pathname + location.search + "#/admin");
}
const route = ref(location.hash);
const page = computed(() => pages.get(route.value));
watchEffect(() => {
  document.title = "Vuno JS · " + (page.value?.title ?? "项目管理");
});
function update() {
  route.value = location.hash;
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", update);
onUnmounted(() => window.removeEventListener("hashchange", update));
</script>
<style>
.play-back {
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 44px;
  padding: 0 16px;
  background: #f4f6fa;
  border-bottom: 1px solid #e6eaf1;
  color: #255bcc;
  font:
    13px/1.5 "Segoe UI",
    "PingFang SC",
    "Microsoft Yahei",
    sans-serif;
}
.play-back a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.play-back a:focus-visible {
  outline: 2px solid #255bcc;
  outline-offset: 2px;
}
</style>
