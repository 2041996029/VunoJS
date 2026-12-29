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
  position: sticky;
  top: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 44px;
  padding: 0 16px;
  box-sizing: border-box;
  background: #f4f6fa;
  /* 用内阴影画 1px 分隔线，保证导航总高正好 44px，下方粘性元素按 44px 偏移不重叠。 */
  box-shadow: inset 0 -1px 0 #e6eaf1;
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
/* play-back 吸顶后，live 模板内的粘性/固定元素整体下移 44px，避免被导航遮住。
   仅当页面根节点紧邻 .play-back 时生效：4316 主应用与 uni H5/微信没有 play-back，不受影响。 */
.play-back + .hx-root .va-top,
.play-back + .hx-root .ap-top,
.play-back + .hx-root .vw-top {
  top: 44px;
}
/* 管理后台：桌面侧栏 252px 通高；≤759px 时汉堡改为 fixed，落在 56px 高的顶栏内 12px 处。
   注意页面根节点自身带 .va 类（hx-root va），这里不能再写 .va 中间选择器。 */
.play-back + .hx-root .admin-nav {
  top: 44px;
  height: calc(100vh - 44px);
  min-height: calc(100vh - 44px);
}
.play-back + .hx-root .admin-nav .hx-side-body {
  height: calc(100vh - 44px);
  max-height: calc(100vh - 44px);
}
@media (max-width: 759px) {
  .play-back + .hx-root .admin-nav {
    top: 56px;
    height: auto;
    min-height: 0;
  }
  .play-back + .hx-root .admin-nav .hx-side-body {
    height: 100vh;
    max-height: 100vh;
  }
}
/* 运营中台：桌面左侧栏。≤1023px 改用 HnDrawer 遮罩抽屉（1100 层），无需偏移。 */
.play-back + .hx-root .ap-side {
  top: 44px;
  height: calc(100vh - 44px);
}
/* 编辑器右侧发布/检查栏：基准 84 / ≥1280 90 / ≥2100 94，各加 44px。 */
.play-back + .hx-root .editor-side {
  top: 128px;
}
@media (min-width: 1280px) {
  .play-back + .hx-root .editor-side {
    top: 134px;
  }
}
@media (min-width: 1900px) {
  .play-back + .hx-root .editor-publish,
  .play-back + .hx-root .editor-checks {
    top: 134px;
  }
}
@media (min-width: 2100px) {
  .play-back + .hx-root .editor-side,
  .play-back + .hx-root .editor-publish,
  .play-back + .hx-root .editor-checks {
    top: 138px;
  }
}
/* 组件中心左栏：原本 top:16px，吸顶导航下移到 44px 之后保持 16px 间距。 */
.play-back + .hx-root .cat-nav {
  top: 60px;
  max-height: calc(100vh - 76px);
}
</style>
