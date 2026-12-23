<template>
  <view class="hx-root detail-shell"
    ><HnContainer :width="800">
      <HnPageHeader
        title="项目详情"
        description="本地演示数据"
        back
        class="detail-back"
        @back="back"
      />
      <HnCard title="春季影像计划">
        <template #actions
          ><HnTag :label="archived ? '已归档' : '进行中'" :kind="archived ? 'success' : 'info'"
        /></template>
        <HnDescriptions :items="info" />
        <HnDivider label="项目动态" />
        <HnTimeline :items="events" />
        <HnSwitch v-model="simulate" label="模拟下次归档失败" :disabled="archived" />
        <HnAlert v-if="failed" title="归档失败" message="项目未变更，请重试。" kind="error" />
        <HnButton
          v-if="!archived"
          class="detail-archive"
          :label="failed ? '重试归档' : '归档项目'"
          @click="confirm = true"
        />
      </HnCard>
      <HnDialog title="确认归档" v-model="confirm" @confirm="archive"
        >归档仅影响本次演示，离开后恢复。</HnDialog
      >
    </HnContainer></view
  >
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
/* imports */
import { back } from "./navigation";
const info = [
  { label: "负责人", value: "林青" },
  { label: "交付日期", value: "2028-03-12" },
  { label: "说明", span: 2, value: "整理三月外拍照片并交付样册。" },
];
const archived = ref(false),
  failed = ref(false),
  simulate = ref(false),
  confirm = ref(false);
const events = computed(() => [
  { key: "created", title: "创建项目", time: "03-01", status: "已完成" },
  ...(archived.value
    ? [{ key: "closed", title: "项目已归档", time: "本次操作", status: "已完成" }]
    : []),
]);
function archive() {
  failed.value = simulate.value;
  simulate.value = false;
  if (!failed.value) archived.value = true;
}
</script>
<style>
.detail-shell {
  min-height: 100vh;
  padding: 24px 0;
  box-sizing: border-box;
}
.detail-shell .hx-panel {
  margin-top: 20px;
}
</style>
