<template>
  <component v-if="page" :is="page.component" />
  <div v-show="!page"><App /></div>
</template>
<script setup lang="ts">
import { computed, defineAsyncComponent, onUnmounted, ref, watchEffect } from "vue";
import App from "./App.vue";
const pages = new Map([
  [
    "#/admin",
    { title: "管理后台", component: defineAsyncComponent(() => import("./templates/Admin.vue")) },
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
    "#/settings",
    { title: "设置", component: defineAsyncComponent(() => import("./account/Settings.vue")) },
  ],
]);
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
