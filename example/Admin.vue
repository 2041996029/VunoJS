<template>
  <view class="hx-root tmpl-shell">
    <HnContainer :width="1100">
      <HnPageHeader
        class="admin-back"
        title="Vuno JS · 管理后台"
        description="演示工作区"
        back
        @back="back" />
      <view class="admin-columns">
        <HnResponsive class="admin-nav">
          <template #narrow
            ><HnSidebar title="导航" v-model="mobile"
              ><HnMenu
                :model-value="current"
                :items="items"
                @update:model-value="choose" /></HnSidebar
          ></template>
          <HnSidebar title="导航" v-model="wide"
            ><HnMenu :model-value="current" :items="items" @update:model-value="choose"
          /></HnSidebar>
        </HnResponsive>
        <view class="admin-body">
          <HnCard :title="section.label" :description="section.description">
            <HnSpace
              ><HnTag label="本地示例" /><HnButton
                class="admin-open"
                :label="'打开' + section.label"
                primary
                @click="visit(section.key)"
            /></HnSpace>
          </HnCard>
          <HnCard title="常用页面">
            <view class="admin-links"
              ><HnButton v-for="x in items" :key="x.key" :label="x.label" @click="visit(x.key)"
            /></view>
          </HnCard> </view></view></HnContainer
  ></view>
</template>
<script setup lang="ts">
import { ref, computed } from "vue";
/* imports */
import { back, visit } from "./navigation";
const items = [
  { key: "dashboard", label: "工作台", description: "查看访问趋势和项目动态。" },
  { key: "detail", label: "项目详情", description: "核对当前状态，确认归档。" },
  { key: "editor", label: "内容编辑", description: "撰写文章并保存本地草稿。" },
  { key: "settings", label: "工作区设置", description: "管理通知与资料。" },
  { key: "login", label: "演示登录", description: "在本地体验表单校验和失败重试。" },
];
const current = ref("dashboard"),
  mobile = ref(false),
  wide = ref(true);
const section = computed(() => items.find((x) => x.key === current.value) || items[0]);
function choose(k: string) {
  current.value = k;
  mobile.value = false;
}
</script>
<style>
.tmpl-shell {
  min-height: 100vh;
  padding: 24px 0;
  box-sizing: border-box;
}
.admin-columns {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-top: 24px;
}
.admin-body {
  display: grid;
  flex: 1;
  min-width: 0;
  gap: 16px;
}
.admin-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.admin-links .hx-btn {
  width: 100%;
}
@media (max-width: 759px) {
  .admin-columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  .admin-links {
    grid-template-columns: 1fr;
  }
}
</style>
