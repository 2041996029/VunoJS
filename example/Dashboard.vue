<template>
  <view class="hx-root dashboard">
    <view class="dash-body">
      <view class="hx-line">
        <view
          ><text class="dash-brand">Vuno JS 工作区</text
          ><view class="dash-title">数据概览</view></view
        >
        <HnButton class="dash-back" label="返回项目" @click="back" />
      </view>
      <view class="hx-card dash-controls">
        <text class="hx-muted">工作区示例数据 · 指标与趋势独立演示</text>
        <view class="dash-actions">
          <HnButton class="dash-refresh" label="刷新" :disabled="loading" @click="load()" />
          <HnButton
            class="dash-empty"
            label="模拟无数据"
            :disabled="loading"
            @click="load('empty')"
          />
          <HnButton class="dash-fail" label="模拟失败" :disabled="loading" @click="load('error')" />
        </view>
      </view>
      <view v-if="loading" class="hx-card dash-loading">
        <text class="hx-muted">正在加载概览…</text>
        <HnSkeleton label="正在加载概览" :rows="5" />
      </view>
      <view v-else-if="phase !== 'ready'" class="hx-card">
        <HnEmpty
          v-if="phase === 'error'"
          class="dash-error"
          label="概览加载失败"
          error
          action="重新加载"
          @action="load()"
        />
        <HnEmpty v-else class="dash-none" label="暂无概览数据" action="恢复示例" @action="load()" />
      </view>
      <template v-else>
        <view class="hx-card"
          ><view class="hx-heading">工作台 · 今日待办</view
          ><view class="dash-actions"
            ><HnButton label="核对项目详情" @click="visit('detail')" /><HnButton
              label="撰写本周动态"
              @click="visit('editor')" /></view
        ></view>
        <view class="dash-metrics">
          <view class="hx-card dash-metric" v-for="item in metrics" :key="item.label">
            <text class="hx-muted">{{ item.label }}</text>
            <view class="dash-number">{{ item.value }}</view>
          </view>
        </view>
        <view class="hx-card">
          <view class="dash-top">
            <view
              ><view class="hx-heading">访问趋势</view
              ><text class="hx-muted">每日访问量 · 单位为百次</text></view
            >
            <HnRadio class="dash-period" label="统计周期" v-model="period" :options="periods" />
          </view>
          <view class="dash-chart" role="list" aria-label="每日访问量">
            <view
              class="dash-column"
              v-for="day in days"
              :key="day.label"
              role="listitem"
              :aria-label="day.description"
            >
              <view
                class="dash-bar"
                :class="{ 'dash-today': day.today }"
                :style="{ height: day.value + '%' }"
              >
                <text class="dash-value">{{ day.value }}</text>
              </view>
            </view>
          </view>
          <view class="hx-line dash-axis hx-muted"
            ><text>{{ days.length - 1 }} 天前</text><text>今天</text></view
          >
          <view class="dash-bottom">
            <text class="hx-muted">周期合计 {{ total }} 百次</text>
            <HnButton
              class="dash-toggle"
              :label="expanded ? '收起明细' : '每日明细'"
              @click="expanded = !expanded"
            />
          </view>
          <view v-if="expanded" class="dash-details">
            <view class="hx-line dash-day" v-for="day in days" :key="day.label">
              <text>{{ day.label }}</text
              ><text>{{ day.value * 100 }} 次</text>
            </view>
          </view>
        </view>
      </template>
    </view>
  </view>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
/* imports */
import { back, visit } from "./navigation";
import { usePageKeyboard } from "./dashboard-keyboard";

usePageKeyboard(".dashboard");

const metrics = [
  { label: "内容发布", value: "326" },
  { label: "访问量", value: "8,639" },
  { label: "项目", value: "13" },
  { label: "待处理", value: "6" },
];
const visits = [25, 52, 37, 44, 70, 53, 84, 48, 54, 43, 76, 69, 81, 92];
const periods = ["近 7 天", "近 14 天"];
const period = ref(periods[1]);
const expanded = ref(false);
const days = computed(() => {
  const values = visits.slice(period.value === periods[0] ? -7 : -14);
  return values.map((value, index) => {
    const offset = values.length - 1 - index;
    const label = offset ? offset + " 天前" : "今天";
    return {
      value,
      label,
      today: offset === 0,
      description: label + "访问量 " + value * 100 + " 次",
    };
  });
});
const total = computed(() => days.value.reduce((sum, day) => sum + day.value, 0));
type Scenario = "ready" | "empty" | "error";
const phase = ref<Scenario | "loading">("loading");
const loading = computed(() => phase.value === "loading");
const task = useTask();
async function load(scenario: Scenario = "ready") {
  phase.value = "loading";
  const result = await task.run<"ready" | "empty">(
    (cancel) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          if (scenario === "error") reject(new Error("模拟概览加载失败"));
          else resolve(scenario);
        }, 800);
        cancel(() => clearTimeout(timer));
      }),
  );
  if (result.status === "cancelled") return;
  phase.value = result.status === "success" ? result.value : "error";
}
onMounted(() => load());
</script>
<style>
.dashboard {
  min-height: 100vh;
  box-sizing: border-box;
  padding: clamp(12px, 3vw, 40px);
  font-variant-numeric: tabular-nums;
}
.dashboard uni-button:focus-visible {
  outline: 2px solid var(--hn-accent);
  outline-offset: 2px;
}
.dash-body {
  max-width: 980px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.dash-brand {
  color: var(--hn-accent);
  font-weight: 600;
}
.dash-title,
.dash-number {
  font-size: 26px;
  font-weight: 700;
}
.dash-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.dash-number {
  margin-top: 8px;
}
.dash-actions,
.dash-controls,
.dash-top,
.dash-bottom {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
}
.dash-actions {
  justify-content: flex-start;
  gap: 8px;
}
.dash-chart {
  display: flex;
  height: 200px;
  margin-top: 44px;
  border-bottom: 1px solid var(--hn-edge);
  background: repeating-linear-gradient(
    to top,
    transparent 0,
    transparent 49px,
    var(--hn-line) 49px,
    var(--hn-line) 50px
  );
}
.dash-column {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: flex-end;
  justify-content: center;
}
.dash-bar {
  position: relative;
  width: 66%;
  max-width: 48px;
  background: var(--hn-accent);
  border-radius: 5px 5px 0 0;
}
.dash-bar::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--hn-surface);
  opacity: 0.36;
}
.dash-today::before {
  display: none;
}
.dash-value {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  font-weight: 600;
  padding-bottom: 4px;
}
.dash-axis {
  margin-top: 8px;
}
.dash-bottom {
  margin-top: 20px;
}
.dash-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 40px;
  margin-top: 12px;
}
.dash-day {
  border-top: 1px solid var(--hn-line);
  padding: 10px 0;
}
@media (max-width: 759px) {
  .dash-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .dashboard .hx-card {
    padding: 16px;
  }
  .dash-details {
    grid-template-columns: minmax(0, 1fr);
  }
  .dash-value {
    font-size: 12px;
  }
  .dash-body {
    gap: 12px;
  }
}
</style>
