// 反馈/展示/主题补齐回归（VUNO-11 / VUNO-12 / VUNO-20）：
//   HnEmpty / HnResult / HnSkeleton / HnStatistic / HnProgress / HnDescriptions / HnTabs
//   + _gap-theme.scss 的 --hn-* 契约与 .hx-compact 密度模式。
//
// 运行（在 lab 目录）：
//   node tests/gap-feedback.mjs            # 默认：校验已安装包与源码同轮，再用 Vite + Playwright 探针
//                                          # 需先 pnpm run build 与 ./build/clients.ps1，且 base.scss/style.scss
//                                          # 已 @use ./gap-theme 与 ./gap-feedback（见两文件头部注释）。
//   node tests/gap-feedback.mjs --source   # 构建前源码自查：Vite 直接挂载 packages/components 源码 +
//                                          # 现场编译 theme/style/_gap-theme/_gap-feedback；不校验已安装包。
// 环境变量：HN_BROWSER（默认 chrome）、HN_KEEP_HARNESS=1（保留临时 harness）、
//          VUNO_GAP_FEEDBACK_OUT=<dir>（写出 gap-feedback.json）。
// 覆盖：新 API/插槽、Tabs badge/label、Descriptions 自定义/空态、Statistic 单位与 sparkline 插槽、
//       Empty/Result 操作与语义、Progress 尺寸/阈值色/aria、Skeleton reduced-motion（无 JS 计时器）、
//       compact 密度在局部容器与 .hx-root.hx-compact 两种挂法下生效、1440/390 无横向溢出、
//       浅/深主题 axe-core 扫描与关键颜色实际计算值。不替代已有 demo 的 a11y/expanded 回归。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requireFromLab = createRequire(resolve(lab, "package.json"));
const axePath = requireFromLab.resolve("axe-core/axe.min.js");
const sass = requireFromLab("sass");
const vuePlugin = requireFromLab("@vitejs/plugin-vue");
const vue = vuePlugin.default ?? vuePlugin;
const sourceMode = process.argv.includes("--source");
const keepHarness = process.env.HN_KEEP_HARNESS === "1";
const channel = process.env.HN_BROWSER || "chrome";
const outDir = process.env.VUNO_GAP_FEEDBACK_OUT ? resolve(process.env.VUNO_GAP_FEEDBACK_OUT) : null;
const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
const installedVue = join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue");
const installedUni = join(lab, "apps", "uni", "node_modules", "@vunojs-ui", "uni");
const COMPONENTS = [
  "HnEmpty.vue",
  "HnResult.vue",
  "HnSkeleton.vue",
  "HnStatistic.vue",
  "HnProgress.vue",
  "HnDescriptions.vue",
  "HnTabs.vue",
];
const SCSS = ["_gap-feedback.scss", "_gap-theme.scss"];
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const passedChecks = [];
const axeLog = [];
const report = { task: "VUNO-11/12/20", mode: sourceMode ? "source" : "installed", version, browser: null, checks: passedChecks, axe: axeLog, ok: false };
function passed(label) {
  passedChecks.push(label);
  console.log("PASS " + label);
}

// ---------------------------------------------------------------- 已安装包 / 声明 / CSS 入口核对
function verifyInstalled() {
  for (const [kind, dir] of [["vue", installedVue], ["uni", installedUni]]) {
    assert(existsSync(join(dir, "package.json")), `缺少 ${kind} 已安装包：先运行 pnpm run build 与 ./build/clients.ps1`);
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.version, version, `${kind} 安装包版本应为 ${version}`);
    const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
    for (const file of [...COMPONENTS, ...SCSS]) {
      const disk = sha256(join(lab, "packages", "components", file));
      assert.equal(sources[file], disk, `${kind} 安装包 sources.json 与源码不一致：${file}（请重新构建并安装）`);
    }
    if (kind === "uni") {
      for (const file of COMPONENTS) {
        assert.equal(sha256(join(dir, file)), sha256(join(lab, "packages", "components", file)), `uni 安装包不是当前源码：${file}`);
      }
    }
  }
  const css = {
    "style.css": readFileSync(join(installedVue, "style.css"), "utf8"),
    "base.css": readFileSync(join(installedVue, "base.css"), "utf8"),
  };
  for (const [name, text] of Object.entries(css)) {
    for (const marker of [
      ".hx-compact",
      ".hx-tab-badge",
      ".hx-empty-actions",
      ".hx-result-details",
      ".hx-desc-value",
      "--hn-font-sans:",
      "--hn-chart-8:",
      "--hn-layer-toast:",
      "hx-skeleton-shimmer",
    ]) {
      assert(
        text.includes(marker),
        `${name} 缺少 ${marker}：请确认 base.scss 与 style.scss 已 @use ./gap-theme、./gap-feedback 并重新构建安装`,
      );
    }
  }
  const declarations = {
    "HnEmpty.vue.d.ts": ["secondaryAction", "compact"],
    "HnResult.vue.d.ts": ["warning", "loading", "details", "compact"],
    "HnSkeleton.vue.d.ts": ["title", "description", "compact"],
    "HnStatistic.vue.d.ts": ["unit", "suffix", "prefix", "icon"],
    "HnProgress.vue.d.ts": ["tone", "size"],
    "HnDescriptions.vue.d.ts": ["key", "slot", "tone", "emptyText"],
    "HnTabs.vue.d.ts": ["badge", "count", "disabled", "ariaLabel"],
  };
  for (const [file, markers] of Object.entries(declarations)) {
    const text = readFileSync(join(installedVue, file), "utf8");
    for (const marker of markers) assert(text.includes(marker), `vue 声明 ${file} 缺少 ${marker}（请重新构建）`);
  }
  passed("已安装包 / 源码哈希 / 声明 / style.css+base.css 入口与本次源码一致");
}

// ---------------------------------------------------------------- 浏览器夹具（只使用公开组件 API）
const APP_VUE = `<template>
  <main id="fixture" class="hx-root" :class="{ 'hx-dark': dark, 'hx-compact': rootCompact }">
    <div class="probes" aria-hidden="true">
      <span id="probe-accent" style="color: var(--hn-accent)"></span>
      <span id="probe-success" style="color: var(--hn-success)"></span>
      <span id="probe-warning" style="color: var(--hn-warning)"></span>
      <span id="probe-danger" style="color: var(--hn-danger)"></span>
      <span id="probe-muted" style="color: var(--hn-muted)"></span>
    </div>
    <div class="fx-toolbar">
      <button id="toggle-dark" type="button" class="hx-btn" @click="dark = !dark">
        切换主题（当前 {{ dark ? "深色" : "浅色" }}）
      </button>
      <button id="toggle-compact" type="button" class="hx-btn" @click="rootCompact = !rootCompact">
        切换根密度
      </button>
    </div>
    <div id="event-log" class="fx-note" role="status">事件：{{ events.join(",") }}</div>

    <section class="fx" id="sec-empty">
      <h2 class="fx-title">HnEmpty</h2>
      <div class="fx-row">
        <HnEmpty
          id="empty-basic"
          label="暂无项目"
          description="当前筛选下没有可展示的项目。"
          icon="inbox"
          action="新建项目"
          secondary-action="清空筛选"
          @action="log('empty-action')"
          @secondary="log('empty-secondary')"
        />
        <HnEmpty
          id="empty-error"
          error
          label="加载失败"
          description="网络不可用，请稍后重试。"
          action="重试"
          @action="log('empty-retry')"
        >
          <template #error><span>请求编号：req-001</span></template>
          <template #default><span class="empty-default">默认插槽补充</span></template>
        </HnEmpty>
        <HnEmpty id="empty-custom" label="自定义空态" compact>
          <template #icon><span class="empty-custom-icon">◎</span></template>
          <template #description><span class="empty-custom-desc">自定义说明</span></template>
          <template #action>
            <button type="button" class="custom-empty-action" @click="log('empty-custom-action')">自定义主操作</button>
          </template>
          <template #secondary>
            <button type="button" class="custom-empty-secondary" @click="log('empty-custom-secondary')">自定义次操作</button>
          </template>
          <template #default><span class="empty-custom-default">自定义补充</span></template>
        </HnEmpty>
      </div>
    </section>

    <section class="fx" id="sec-result">
      <h2 class="fx-title">HnResult</h2>
      <div class="fx-row">
        <HnResult
          id="result-legacy"
          title="无法读取"
          status="error"
          action="重试"
          secondary="返回列表"
          @action="log('result-action')"
          @secondary="log('result-secondary')"
        />
        <HnResult
          id="result-warning"
          title="配额即将用完"
          status="warning"
          description="已使用 90% 的月度配额。"
          details="详情属性：quota=90/100"
        >
          <template #icon><span class="result-custom-icon">!</span></template>
          <template #description><span class="result-custom-desc">自定义说明：剩余 10%</span></template>
          <template #details><span class="result-custom-details">权限说明：仅管理员可调整额度。</span></template>
          <template #actions>
            <button type="button" class="result-slot-action" @click="log('result-slot-action')">联系管理员</button>
          </template>
        </HnResult>
        <HnResult
          id="result-forbidden"
          title="无权限访问"
          status="forbidden"
          description="当前账号没有查看该站点的权限。"
          details="请联系管理员在「成员」中分配「只读」角色。"
        />
        <HnResult id="result-loading" title="正在保存" status="loading" action="取消" @action="log('result-cancel')" />
        <HnResult id="result-info" title="操作说明" description="默认状态为 info，可不传 status。" />
        <HnResult id="result-default-slot" title="已完成" status="success" icon="shield-check">
          <button type="button" class="result-default-action" @click="log('result-default-action')">继续</button>
        </HnResult>
      </div>
    </section>

    <section class="fx" id="sec-skeleton">
      <h2 class="fx-title">HnSkeleton</h2>
      <div class="fx-row">
        <HnSkeleton id="sk-default" label="加载项目" :rows="3" />
        <HnSkeleton id="sk-title" title="正在加载项目" description="正在同步项目列表…" :rows="4" />
        <HnSkeleton id="sk-custom" label="自定义骨架" compact title="自定义标题" description="自定义说明">
          <div class="custom-skeleton">自定义骨架内容</div>
        </HnSkeleton>
      </div>
    </section>

    <section class="fx" id="sec-stat">
      <h2 class="fx-title">HnStatistic</h2>
      <div class="fx-row">
        <div class="fx-card" id="stat-basic-card">
          <HnStatistic id="stat-basic" label="本月访问量" :value="13268" :trend="12.5" description="较上月" unit="次" icon="inbox" />
        </div>
        <div class="fx-card">
          <HnStatistic id="stat-suffix" label="可用率" :value="99.95" :precision="2" prefix="≈" suffix="%" description="近 30 天" />
        </div>
        <div class="fx-card">
          <HnStatistic id="stat-slots" label="在线站点" :value="1200" unit="个">
            <template #extra><span class="stat-extra">实时</span></template>
            <template #value><span class="stat-custom-value">1.2k</span></template>
            <div class="spark-stub" role="img" aria-label="近 7 天趋势示意"><span>▁▃▅▇</span></div>
          </HnStatistic>
        </div>
        <div class="fx-card">
          <HnStatistic id="stat-nan" label="异常值" :value="nanValue" :trend="nanValue" description="非有限值" unit="次" />
        </div>
        <div class="fx-card">
          <HnStatistic id="stat-zero" label="零值" :value="0" :precision="0" unit="次" />
        </div>
        <button type="button" class="fx-kpi-button" @click="log('kpi-button')">
          <HnStatistic id="stat-in-button" label="按钮内统计" :value="88" :trend="2" description="KPI 按钮" />
        </button>
      </div>
    </section>

    <section class="fx" id="sec-progress">
      <h2 class="fx-title">HnProgress</h2>
      <div class="fx-col">
        <HnProgress id="prog-default" label="完成进度" :value="75" :threshold="70" />
        <HnProgress id="prog-below" label="潮汐进度" :value="64" :threshold="80" variant="tide" />
        <HnProgress id="prog-busy" label="同步中" />
        <div class="fx-row">
          <HnProgress id="prog-sm" label="CPU 使用率" :value="42" :threshold="80" size="sm" tone="danger" />
          <HnProgress id="prog-circle" label="月目标" :value="40" circle size="sm" tone="warning" />
          <HnProgress id="prog-success" label="健康度" :value="88" tone="success" size="sm" />
        </div>
      </div>
    </section>

    <section class="fx" id="sec-desc">
      <h2 class="fx-title">HnDescriptions</h2>
      <HnDescriptions id="desc-legacy" :items="legacyDesc" :columns="2" />
      <HnDescriptions id="desc-custom" :items="customDesc" :columns="3">
        <template #value="{ item, value, slotName }">
          <span v-if="slotName === 'status'" class="desc-custom-status">● 运行中</span>
          <span v-else-if="slotName === 'note'" class="desc-custom-note">已脱敏显示</span>
          <span v-else class="desc-custom-value">{{ value }}</span>
        </template>
      </HnDescriptions>
      <HnDescriptions id="desc-empty" :items="[]" empty-text="没有可展示的字段" />
      <HnDescriptions id="desc-empty-slot" :items="[]">
        <template #empty><span class="desc-custom-empty">自定义空态</span></template>
      </HnDescriptions>
      <HnDescriptions id="desc-strings" :items="['仅标签项']" />
      <HnDescriptions id="desc-narrow" :items="narrowDesc" :columns="3" />
    </section>

    <section class="fx" id="sec-tabs">
      <h2 class="fx-title">HnTabs</h2>
      <HnTabs id="tabs-rich" v-model="rich" label="任务分类" :items="richItems" @close="log('tabs-close:' + $event)" />
      <div class="fx-note">当前：<span id="rich-current">{{ rich }}</span></div>
      <HnTabs id="tabs-keep" v-model="keepActive" :items="keepItems" keep>
        <template #default="{ item }">
          <div class="keep-panel" :id="'keep-panel-' + item.key">{{ item.label }} 面板</div>
        </template>
      </HnTabs>
      <HnTabs id="tabs-label" v-model="labelActive" :items="labelItems">
        <template #label="{ item, active }">
          <span class="custom-tab-label" :data-active="active">★{{ item.label }}</span>
        </template>
        <template #default="{ item }">
          <div class="label-panel">{{ item.label }} 内容</div>
        </template>
      </HnTabs>
      <div class="fx-note">label 当前：<span id="label-current">{{ labelActive }}</span></div>
      <HnTabs id="tabs-leaf" variant="leaf" v-model="leafActive" :items="leafItems" />
      <HnTabs id="tabs-long" v-model="longActive" :items="longItems" />
    </section>

    <section class="fx" id="sec-density">
      <h2 class="fx-title">密度与 token</h2>
      <div class="fx-row">
        <div id="density-normal" class="density-sample">
          <div class="hx-card">
            <div class="hx-panel">
              <div class="hx-field">
                <span class="hx-label">标签</span>
                <div class="hx-control">控件</div>
              </div>
              <div class="hx-table">
                <div class="hx-tr"><span class="hx-td">行内容</span></div>
                <div class="hx-tr"><span class="hx-td">行二</span></div>
              </div>
            </div>
          </div>
          <HnProgress id="prog-density-normal" label="密度进度" :value="50" />
          <HnTabs id="tabs-density-normal" v-model="densityActive" :items="densityItems" />
          <HnEmpty label="密度空态" action="操作" />
        </div>
        <div id="density-compact" class="hx-compact density-sample">
          <div class="hx-card">
            <div class="hx-panel">
              <div class="hx-field">
                <span class="hx-label">标签</span>
                <div class="hx-control">控件</div>
              </div>
              <div class="hx-table">
                <div class="hx-tr"><span class="hx-td">行内容</span></div>
                <div class="hx-tr"><span class="hx-td">行二</span></div>
              </div>
            </div>
          </div>
          <HnProgress id="prog-density-compact" label="密度进度" :value="50" />
          <HnTabs id="tabs-density-compact" v-model="densityActive2" :items="densityItems" />
          <HnEmpty label="密度空态" action="操作" />
        </div>
      </div>
    </section>
  </main>
</template>
<script setup lang="ts">
import { ref } from "vue";
import {
  HnEmpty,
  HnResult,
  HnSkeleton,
  HnStatistic,
  HnProgress,
  HnDescriptions,
  HnTabs,
} from "__IMPORT__";

const dark = ref(false);
const rootCompact = ref(false);
const events = ref<string[]>([]);
function log(name: string) {
  events.value = [...events.value, name];
}
const nanValue = Number.NaN;
const longToken = "demo_access_0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
const legacyDesc = [
  { label: "负责人", value: "陈明" },
  { label: "任务数", value: 0 },
  { label: "备注", span: 2 },
];
const customDesc = [
  { key: "status", label: "状态", value: "运行中", slot: "status", tone: "success" },
  { key: "token", label: "访问令牌", value: longToken, mono: true, span: 2 },
  { key: "note", label: "备注", slot: "note" },
];
const narrowDesc = [
  { key: "id", label: "实例标识", value: longToken, mono: true, span: 2 },
  { key: "region", label: "区域", value: "华东-上海" },
];
const rich = ref("all");
const richItems = [
  { key: "all", label: "全部", count: 12, icon: "inbox" },
  { key: "doing", label: "进行中", count: 3 },
  { key: "done", label: "已完成", badge: "新" },
  { key: "off", label: "已停用", disabled: true },
  { key: "tmp", label: "临时", closable: true },
];
const keepActive = ref("k1");
const keepItems = [
  { key: "k1", label: "概览" },
  { key: "k2", label: "详情" },
];
const labelActive = ref("l1");
const labelItems = [
  { key: "l1", label: "全部" },
  { key: "l2", label: "进行中", count: 2 },
];
const leafActive = ref("a");
const leafItems = [
  { key: "a", label: "全部" },
  { key: "b", label: "进行中" },
  { key: "c", label: "已完成" },
];
const longActive = ref("x1");
const longItems = [
  { key: "x1", label: "全部访问与拦截记录" },
  { key: "x2", label: "自定义规则命中明细" },
  { key: "x3", label: "内置规则包状态" },
  { key: "x4", label: "CC 防护与限流" },
  { key: "x5", label: "拦截响应模板" },
  { key: "x6", label: "Bot 特征管理" },
];
const densityActive = ref("d1");
const densityActive2 = ref("d1");
const densityItems = [
  { key: "d1", label: "概览" },
  { key: "d2", label: "明细" },
];
</script>
<style>
  html,
  body {
    margin: 0;
    background: #f7f8fb;
  }
  #fixture {
    box-sizing: border-box;
    max-width: 1180px;
    margin: 0 auto;
    padding: 16px;
  }
  .fx-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 8px;
  }
  .fx-note {
    color: var(--hn-muted);
    font-size: 13px;
    overflow-wrap: anywhere;
    margin: 6px 0;
  }
  .fx-title {
    font-size: 16px;
    margin: 0 0 10px;
  }
  .fx {
    min-width: 0;
    max-width: 100%;
    margin: 18px 0;
  }
  .fx-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 14px;
    min-width: 0;
  }
  .fx-row > * {
    min-width: 0;
    max-width: 100%;
  }
  .fx-col {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }
  .fx-card {
    box-sizing: border-box;
    min-width: 0;
    max-width: 100%;
    padding: 14px;
    border: 1px solid var(--hn-line);
    border-radius: var(--hn-radius-md, 12px);
    background: var(--hn-surface);
  }
  .fx-kpi-button {
    display: block;
    width: 220px;
    max-width: 100%;
    padding: 14px;
    text-align: left;
    border: 1px solid var(--hn-line);
    border-radius: var(--hn-radius-md, 12px);
    background: var(--hn-surface);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .empty-custom-icon {
    font-size: 24px;
  }
  .empty-custom-action,
  .empty-custom-secondary,
  .custom-empty-action,
  .custom-empty-secondary,
  .result-slot-action,
  .result-default-action {
    min-height: 36px;
  }
  .stat-extra {
    color: var(--hn-muted);
    font-size: 12px;
  }
  .stat-custom-value {
    font-size: 28px;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }
  .spark-stub {
    display: block;
    width: 100%;
    min-width: 0;
    color: var(--hn-accent);
    font-size: 16px;
    letter-spacing: 2px;
    overflow: hidden;
  }
  .desc-custom-status {
    font-weight: 600;
  }
  .desc-custom-note {
    color: var(--hn-muted);
  }
  .density-sample {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1 1 320px;
    min-width: 0;
    max-width: 100%;
  }
</style>
`;

const SOURCE_ENTRY = [
  'export { default as HnEmpty } from "@components/HnEmpty.vue";',
  'export { default as HnResult } from "@components/HnResult.vue";',
  'export { default as HnSkeleton } from "@components/HnSkeleton.vue";',
  'export { default as HnStatistic } from "@components/HnStatistic.vue";',
  'export { default as HnProgress } from "@components/HnProgress.vue";',
  'export { default as HnDescriptions } from "@components/HnDescriptions.vue";',
  'export { default as HnTabs } from "@components/HnTabs.vue";',
].join("\n");

// 与 build/pack.mjs 的 Vue 包一致：view → div、text → span，普通 button 补 type="button"。
const browserTags = (node) => {
  if (node.type !== 1) return;
  const tags = { view: "div", text: "span" };
  if (Object.hasOwn(tags, node.tag)) {
    node.tag = tags[node.tag];
    node.tagType = 0;
  }
  if (
    node.tag === "button" &&
    !node.props.some(
      (prop) =>
        (prop.type === 6 && prop.name === "type") ||
        (prop.type === 7 && prop.name === "bind" && prop.arg?.content === "type"),
    )
  ) {
    node.props.push({
      type: 6,
      name: "type",
      value: { type: 2, content: "button", loc: node.loc },
      loc: node.loc,
    });
  }
};

// 源码模式：按当前 style.scss 实际 @use 顺序编译；若入口尚未 @use gap-theme/gap-feedback，
// 则按文档顺序把它们补在末尾（仅用于构建前自查；默认模式仍校验已安装包的真实 style.css/base.css）。
function sourceCss() {
  const themePath = existsSync(resolve(lab, "theme", "theme.css"))
    ? resolve(lab, "theme", "theme.css")
    : resolve(lab, "../uni/src/styles/theme.css");
  const theme = readFileSync(themePath, "utf8")
    .replaceAll(".hn-root", ".hx-root")
    .replaceAll(".hn-dark", ".hx-dark");
  const stripCharset = (css) => css.replace(/^@charset "UTF-8";\s*/, "");
  const components = resolve(lab, "packages/components");
  const entry = readFileSync(join(components, "style.scss"), "utf8");
  const style = stripCharset(sass.compile(join(components, "style.scss")).css);
  const trailing = SCSS.filter((file) => !entry.includes('"./' + file.replace(/^_/, "").replace(/\.scss$/, "") + '"'));
  const gap = trailing.map((file) => stripCharset(sass.compile(join(components, file)).css)).join("\n");
  return theme + style + (gap ? "\n" + gap : "");
}

const INDEX_HTML = [
  "<!doctype html>",
  '<html lang="zh-CN">',
  "<head>",
  '<meta charset="utf-8" />',
  '<meta name="viewport" content="width=device-width, initial-scale=1" />',
  '<meta name="vunojs-usage-report" content="off" />',
  '<link rel="icon" href="data:," />',
  "<title>Vuno gap feedback</title>",
  "</head>",
  '<body><div id="app"></div><script type="module" src="/main.js"></script></body>',
  "</html>",
].join("\n");

async function startHarness() {
  const work = mkdtempSync(join(tmpdir(), "vuno-gap-feedback-"));
  const harness = join(work, "harness");
  mkdirSync(harness, { recursive: true });
  writeFileSync(join(harness, "index.html"), INDEX_HTML);
  writeFileSync(join(harness, "App.vue"), APP_VUE.replace("__IMPORT__", sourceMode ? "./source-entry.js" : "@vunojs-ui/vue"));
  if (sourceMode) {
    writeFileSync(join(harness, "source-entry.js"), SOURCE_ENTRY);
    writeFileSync(join(harness, "vuno.css"), sourceCss());
    writeFileSync(
      join(harness, "main.js"),
      ['import { createApp } from "vue";', 'import "./vuno.css";', 'import App from "./App.vue";', 'createApp(App).mount("#app");'].join("\n"),
    );
  } else {
    writeFileSync(
      join(harness, "main.js"),
      [
        'import { createApp } from "vue";',
        'import "@vunojs-ui/vue/style.css";',
        'import App from "./App.vue";',
        'createApp(App).mount("#app");',
      ].join("\n"),
    );
  }
  const dev = await createServer({
    root: harness,
    configFile: false,
    logLevel: "error",
    cacheDir: join(work, ".vite"),
    plugins: [vue({ template: { compilerOptions: { nodeTransforms: [browserTags] } } })],
    resolve: {
      alias: [
        { find: /^vue$/, replacement: resolve(lab, "node_modules/vue") },
        { find: "@vunojs-ui/vue", replacement: installedVue },
        { find: "@components/", replacement: resolve(lab, "packages/components") + "/" },
      ],
    },
    server: {
      host: "127.0.0.1",
      port: 0,
      strictPort: false,
      hmr: false,
      watch: null,
      fs: { allow: [resolve(lab, ".."), harness] },
    },
    optimizeDeps: { include: ["vue"] },
  });
  await dev.listen();
  return { work, dev, url: dev.resolvedUrls.local[0] };
}

// ---------------------------------------------------------------- 页面读取辅助
const styleOf = (page, sel, prop) =>
  page.evaluate(
    ([s, p]) => {
      const el = document.querySelector(s);
      if (!el) throw new Error("缺少元素：" + s);
      return getComputedStyle(el)[p];
    },
    [sel, prop],
  );
const tokenOf = (page, sel, name) =>
  page.evaluate(
    ([s, n]) => {
      const el = document.querySelector(s);
      if (!el) throw new Error("缺少元素：" + s);
      return getComputedStyle(el).getPropertyValue(n).trim();
    },
    [sel, name],
  );
const attr = (page, sel, name) => page.locator(sel).first().getAttribute(name);
const textOf = async (page, sel) => (await page.locator(sel).first().innerText()).replace(/\s+/g, " ").trim();
const eventLog = (page) => textOf(page, "#event-log");
const assertEvent = async (page, label, name, present = true) => {
  const log = await eventLog(page);
  assert.equal(log.includes(name), present, `${label}: 事件 ${name} 应${present ? "存在" : "不存在"}，当前「${log}」`);
};

const TOKEN_NAMES = [
  "--hn-contract-version",
  "--hn-font-sans",
  "--hn-font-mono",
  "--hn-font-size-md",
  "--hn-font-weight-semibold",
  "--hn-line-height-base",
  "--hn-line-height-tight",
  "--hn-color-canvas",
  "--hn-color-surface",
  "--hn-color-field",
  "--hn-color-selected",
  "--hn-color-text",
  "--hn-color-text-secondary",
  "--hn-color-text-muted",
  "--hn-color-line",
  "--hn-color-border-strong",
  "--hn-color-primary",
  "--hn-color-on-primary",
  "--hn-color-accent",
  "--hn-color-accent-soft",
  "--hn-color-focus-ring",
  "--hn-color-success",
  "--hn-color-success-soft",
  "--hn-color-warning",
  "--hn-color-warning-soft",
  "--hn-color-danger",
  "--hn-color-danger-soft",
  "--hn-color-violet",
  "--hn-color-violet-soft",
  "--hn-color-overlay",
  "--hn-space-2",
  "--hn-space-4",
  "--hn-space-6",
  "--hn-form-gap",
  "--hn-section-gap",
  "--hn-page-gutter",
  "--hn-radius-sm",
  "--hn-radius-md",
  "--hn-radius-lg",
  "--hn-radius-xl",
  "--hn-radius-pill",
  "--hn-touch-target",
  "--hn-control-height",
  "--hn-control-height-sm",
  "--hn-control-height-compact",
  "--hn-shadow-sm",
  "--hn-shadow-md",
  "--hn-shadow-lg",
  "--hn-shadow-overlay",
  "--hn-layer-dropdown",
  "--hn-layer-overlay",
  "--hn-layer-dialog",
  "--hn-layer-drawer",
  "--hn-layer-loading",
  "--hn-layer-toast",
  "--hn-chart-1",
  "--hn-chart-2",
  "--hn-chart-3",
  "--hn-chart-4",
  "--hn-chart-5",
  "--hn-chart-6",
  "--hn-chart-7",
  "--hn-chart-8",
  "--hn-chart-grid",
  "--hn-chart-axis",
  "--hn-chart-bg",
  "--hn-duration-fast",
  "--hn-duration-normal",
  "--hn-duration-slow",
  "--hn-ease-standard",
  "--hn-progress-height",
  "--hn-progress-track",
  "--hn-skeleton-bg",
  "--hn-skeleton-highlight",
  "--hn-row-padding-y",
];
async function tokensOf(page) {
  return page.evaluate((names) => {
    const el = document.querySelector("#fixture");
    const cs = getComputedStyle(el);
    return Object.fromEntries(names.map((name) => [name, cs.getPropertyValue(name).trim()]));
  }, TOKEN_NAMES);
}

async function axeScan(page, label) {
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document.querySelector("#fixture"), { resultTypes: ["violations"] });
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target.join(" "), summary: n.failureSummary })),
    }));
  });
  axeLog.push({ label, violations: violations.length, ids: violations.map((v) => v.id) });
  assert.deepEqual(violations, [], `${label}: axe violations ${JSON.stringify(violations)}`);
  passed(`${label}：axe-core 0 violations（默认 4.5:1 阈值）`);
}

async function assertNoOverflow(page, label) {
  const result = await page.evaluate(() => {
    const root = document.querySelector("#fixture");
    const rect = root.getBoundingClientRect();
    const offenders = [...document.querySelectorAll("#fixture .fx, #fixture .fx-row > *, #fixture .fx-col > *, #fixture .fx-row > .fx-card")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.right > window.innerWidth + 0.5 || r.left < -0.5 || r.width > root.clientWidth + 0.5;
      })
      .map((el) => ({
        tag: el.tagName,
        id: el.id,
        cls: String(el.className).slice(0, 80),
        right: Math.round(el.getBoundingClientRect().right),
        width: Math.round(el.getBoundingClientRect().width),
      }));
    return {
      innerWidth: window.innerWidth,
      docScroll: document.documentElement.scrollWidth,
      bodyScroll: document.body.scrollWidth,
      rootScroll: root.scrollWidth,
      rootClient: root.clientWidth,
      rootRight: Math.round(rect.right),
      offenders,
    };
  });
  assert.ok(
    result.docScroll <= result.innerWidth + 1,
    `${label}: 页面横向溢出 doc=${result.docScroll} > viewport=${result.innerWidth}（rootScroll=${result.rootScroll}）`,
  );
  assert.ok(
    result.rootScroll <= result.rootClient + 1,
    `${label}: #fixture 横向溢出 ${result.rootScroll} > ${result.rootClient}`,
  );
  assert.deepEqual(result.offenders.slice(0, 3), [], `${label}: 子项超出视口 ${JSON.stringify(result.offenders.slice(0, 3))}`);
}

// ---------------------------------------------------------------- 主场景（1440 → 390，浅/深，density）
async function runMain(page, url) {
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (error) => pageErrors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push("console: " + message.text());
  });
  page.setDefaultTimeout(8000);
  await page.goto(url);
  await page.locator("#fixture").waitFor();
  await page.waitForFunction(() => getComputedStyle(document.querySelector("#fixture")).getPropertyValue("--hn-font-sans").trim().length > 0);
  await page.addScriptTag({ path: axePath });

  // 1) HnEmpty ------------------------------------------------------------
  assert.equal(await attr(page, "#empty-basic", "role"), "status", "非错误空态 role=status");
  assert.equal(await page.locator("#empty-basic .hx-empty-icon .hx-icon").count(), 1, "icon prop 渲染 HnIcon");
  assert.match(await textOf(page, "#empty-basic .hx-empty-description"), /当前筛选下没有可展示的项目/);
  await page.locator("#empty-basic").getByRole("button", { name: "新建项目", exact: true }).click();
  await page.locator("#empty-basic").getByRole("button", { name: "清空筛选", exact: true }).click();
  await assertEvent(page, "Empty 主操作", "empty-action");
  await assertEvent(page, "Empty 次操作", "empty-secondary");
  assert.equal(await attr(page, "#empty-error", "role"), "alert", "错误空态 role=alert");
  assert.equal(await page.locator("#empty-error .hx-empty-label.hx-error").count(), 1, "error 保留 hx-error 标签");
  assert.match(await textOf(page, "#empty-error .hx-empty-error-detail"), /请求编号：req-001/);
  assert.match(await textOf(page, "#empty-error .empty-default"), /默认插槽补充/);
  await page.locator("#empty-error").getByRole("button", { name: "重试", exact: true }).click();
  await assertEvent(page, "Empty 错误重试", "empty-retry");
  assert.equal(await page.locator("#empty-custom").evaluate((el) => el.classList.contains("hx-empty-compact")), true);
  assert.equal(await styleOf(page, "#empty-custom", "paddingTop"), "16px", "compact prop 收紧空态内边距");
  assert.equal(await page.locator("#empty-custom .hx-empty-actions .hx-recover").count(), 0, "action 插槽替换内置主按钮");
  assert.match(await textOf(page, "#empty-custom .empty-custom-icon"), /◎/);
  assert.match(await textOf(page, "#empty-custom .empty-custom-desc"), /自定义说明/);
  assert.match(await textOf(page, "#empty-custom .empty-custom-default"), /自定义补充/);
  await page.locator("#empty-custom").getByRole("button", { name: "自定义主操作", exact: true }).click();
  await page.locator("#empty-custom").getByRole("button", { name: "自定义次操作", exact: true }).click();
  await assertEvent(page, "Empty 自定义主操作", "empty-custom-action");
  await assertEvent(page, "Empty 自定义次操作", "empty-custom-secondary");
  passed("HnEmpty：description/icon/次操作/默认与具名插槽/role=alert|status/可访问名称/compact");

  // 2) HnResult -----------------------------------------------------------
  assert.equal(await attr(page, "#result-legacy", "role"), "alert", "error 结果 role=alert");
  assert.equal(await page.locator("#result-legacy .hx-result-status-error").count(), 1);
  assert.match(await textOf(page, "#result-legacy"), /操作失败/);
  assert.equal(await page.locator("#result-legacy [role=heading][aria-level='2']").count(), 1, "标题为 level 2 标题");
  await page.locator("#result-legacy").getByRole("button", { name: "重试", exact: true }).click();
  await page.locator("#result-legacy").getByRole("button", { name: "返回列表", exact: true }).click();
  await assertEvent(page, "Result 主操作", "result-action");
  await assertEvent(page, "Result 次操作", "result-secondary");
  // warning：description/details/actions/icon 插槽 + 扩展状态
  assert.equal(await attr(page, "#result-warning", "role"), "status");
  assert.equal(await page.locator("#result-warning .hx-result-status-warning").count(), 1, "warning 状态类");
  assert.match(await textOf(page, "#result-warning .hx-result-status"), /需要注意/);
  assert.match(await textOf(page, "#result-warning .result-custom-desc"), /自定义说明：剩余 10%/);
  assert.match(await textOf(page, "#result-warning .result-custom-details"), /权限说明：仅管理员可调整额度/);
  assert.match(await textOf(page, "#result-warning .result-custom-icon"), /!/);
  assert.equal(await page.locator("#result-warning .result-slot-action").count(), 1, "actions 插槽渲染");
  assert.equal(await page.locator("#result-warning .hx-result-actions .hx-primary").count(), 0, "actions 插槽下不渲染内置按钮");
  await page.locator("#result-warning").getByRole("button", { name: "联系管理员", exact: true }).click();
  await assertEvent(page, "Result actions 插槽", "result-slot-action");
  // forbidden：无 action 也能显示权限说明，不出现空操作区
  assert.equal(await attr(page, "#result-forbidden", "role"), "status");
  assert.match(await textOf(page, "#result-forbidden .hx-result-status"), /无权限/);
  assert.match(await textOf(page, "#result-forbidden .hx-result-details"), /请联系管理员在「成员」中分配「只读」角色/);
  assert.equal(await page.locator("#result-forbidden .hx-result-actions").count(), 0, "省略 action/secondary 后无空操作区");
  // loading：aria-busy + 处理中
  assert.equal(await attr(page, "#result-loading", "role"), "status");
  assert.equal(await attr(page, "#result-loading", "aria-busy"), "true");
  assert.match(await textOf(page, "#result-loading .hx-result-status"), /处理中/);
  await page.locator("#result-loading").getByRole("button", { name: "取消", exact: true }).click();
  await assertEvent(page, "Result loading 操作", "result-cancel");
  // info（status 省略）+ 默认插槽作为操作区
  assert.match(await textOf(page, "#result-info .hx-result-status"), /提示/);
  assert.equal(await page.locator("#result-info .hx-result-actions").count(), 0);
  assert.match(await textOf(page, "#result-default-slot .hx-result-status"), /已完成/);
  assert.equal(await page.locator("#result-default-slot .hx-result-actions .result-default-action").count(), 1, "默认插槽进入操作区");
  assert.equal(
    await styleOf(page, "#result-default-slot .hx-result-status", "color"),
    await styleOf(page, "#probe-success", "color"),
    "success 状态文字使用 --hn-success",
  );
  await page.locator("#result-default-slot").getByRole("button", { name: "继续", exact: true }).click();
  await assertEvent(page, "Result 默认插槽操作", "result-default-action");
  passed("HnResult：旧契约/扩展状态/description+details 插槽/无 action/默认与 actions 插槽/aria");

  // 3) HnSkeleton ---------------------------------------------------------
  assert.equal(await attr(page, "#sk-default", "role"), "status");
  assert.equal(await attr(page, "#sk-default", "aria-busy"), "true");
  assert.equal(await attr(page, "#sk-default", "aria-label"), "加载项目");
  assert.equal(await page.locator("#sk-default .hx-placeholder").count(), 3, "默认 3 行占位");
  assert.equal(await attr(page, "#sk-title", "aria-label"), "正在加载项目", "标题作为无 label 时的 aria-label");
  assert.match(await textOf(page, "#sk-title .hx-skeleton-title"), /正在加载项目/);
  assert.match(await textOf(page, "#sk-title .hx-skeleton-description"), /正在同步项目列表/);
  assert.equal(await page.locator("#sk-title .hx-placeholder").count(), 4, "rows=4");
  assert.equal(await page.locator("#sk-custom .hx-placeholder").count(), 0, "默认插槽取代占位条");
  assert.match(await textOf(page, "#sk-custom .custom-skeleton"), /自定义骨架内容/);
  assert.equal(await page.locator("#sk-custom").evaluate((el) => el.classList.contains("hx-skeleton-compact")), true);
  assert.match(await styleOf(page, "#sk-default .hx-placeholder", "animationName"), /hx-skeleton-shimmer/, "骨架流光为纯 CSS 关键帧");
  const skSource = readFileSync(resolve(lab, "packages/components/HnSkeleton.vue"), "utf8");
  assert.ok(!/setTimeout|setInterval|requestAnimationFrame/.test(skSource), "HnSkeleton 不依赖 JS 动画计时器");
  passed("HnSkeleton：title/description/自定义插槽/compact/aria-busy，纯 CSS 流光且无 JS 计时器");

  // 4) HnStatistic --------------------------------------------------------
  assert.equal(await page.locator("#stat-basic .hx-figure").innerText(), "13,268");
  assert.equal(await attr(page, "#stat-basic", "role"), "group");
  assert.equal(await attr(page, "#stat-basic", "aria-label"), "本月访问量：13,268次", "aria 摘要 label+value+unit");
  assert.equal(await textOf(page, "#stat-basic .hx-stat-trend"), "增长 12.5%");
  assert.equal(await page.locator("#stat-basic .hx-stat-icon .hx-icon").count(), 1);
  assert.equal(await attr(page, "#stat-suffix", "aria-label"), "可用率：≈99.95%");
  assert.equal(await page.locator("#stat-suffix .hx-figure").innerText(), "99.95");
  assert.equal(await textOf(page, "#stat-suffix .hx-stat-prefix"), "≈");
  assert.equal(await textOf(page, "#stat-suffix .hx-stat-suffix"), "%");
  // value / extra / 默认（sparkline）插槽
  assert.equal(await textOf(page, "#stat-slots .stat-custom-value"), "1.2k");
  assert.equal(await page.locator("#stat-slots .hx-figure").count(), 0, "value 插槽替换默认格式化值");
  assert.equal(await textOf(page, "#stat-slots .stat-extra"), "实时");
  assert.equal(await page.locator("#stat-slots .spark-stub").count(), 1, "默认插槽可嵌入 sparkline");
  assert.equal(await page.locator("#stat-slots .spark-stub").isVisible(), true);
  assert.equal(await attr(page, "#stat-slots", "aria-label"), "在线站点：1,200个");
  // 非有限值：— 且隐藏趋势；0 / 精度保留
  assert.equal(await page.locator("#stat-nan .hx-figure").innerText(), "—");
  assert.equal(await page.locator("#stat-nan .hx-stat-trend").count(), 0, "非有限趋势隐藏");
  assert.equal(await attr(page, "#stat-nan", "aria-label"), "异常值：—");
  assert.ok(!/NaN|Infinity/.test(await textOf(page, "#stat-nan")), "非有限值不输出 NaN");
  assert.equal(await page.locator("#stat-zero .hx-figure").innerText(), "0");
  assert.equal(await attr(page, "#stat-zero", "aria-label"), "零值：0次");
  await page.locator(".fx-kpi-button").click();
  await assertEvent(page, "按钮内 KPI", "kpi-button");
  passed("HnStatistic：unit/suffix/prefix/icon/值插槽/默认 sparkline 插槽/extra，保留精度、趋势与「—」摘要");

  // 5) HnProgress ---------------------------------------------------------
  assert.equal(await attr(page, "#prog-default", "role"), "progressbar");
  assert.equal(await attr(page, "#prog-default", "aria-label"), "完成进度");
  assert.equal(await attr(page, "#prog-default", "aria-valuenow"), "75");
  assert.equal(await attr(page, "#prog-default", "aria-valuemin"), "0");
  assert.equal(await attr(page, "#prog-default", "aria-valuemax"), "100");
  assert.equal(await attr(page, "#prog-default", "aria-valuetext"), "75%，已达标");
  assert.match(await textOf(page, "#prog-default"), /完成进度 · 75% · 已达标/);
  assert.equal(await page.locator("#prog-default").evaluate((el) => el.classList.contains("hx-progress-tone-success")), true, "达标自动转 success 阈值色");
  assert.equal(
    await styleOf(page, "#prog-default .hx-fill", "backgroundColor"),
    await styleOf(page, "#probe-success", "color"),
    "达标填充色取 --hn-success",
  );
  const ratio = await page.evaluate(() => {
    const meter = document.querySelector("#prog-default .hx-meter").getBoundingClientRect();
    const fill = document.querySelector("#prog-default .hx-fill").getBoundingClientRect();
    return fill.width / meter.width;
  });
  assert.ok(Math.abs(ratio - 0.75) < 0.04, "线性进度宽度比例约 75%，实际 " + ratio.toFixed(3));
  // 未达标 tide：保持 accent，波纹仍在
  assert.equal(await attr(page, "#prog-below", "aria-valuetext"), "64%");
  assert.match(await textOf(page, "#prog-below"), /潮汐进度 · 64%/);
  assert.equal(await page.locator("#prog-below").evaluate((el) => el.classList.contains("hx-progress-tone-accent")), true, "未达标保持 accent");
  assert.equal(await page.locator("#prog-below.hx-progress-tide .hx-meter-tide .hx-tide-wave").count(), 2, "tide 波纹保留");
  assert.ok(!(await textOf(page, "#prog-below")).includes("已达标"));
  // tide 离屏暂停保留：进入视口 running，离开视口 paused。
  await page.locator("#prog-below").scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => getComputedStyle(document.querySelector("#prog-below .hx-tide-wave")).animationPlayState === "running",
    null,
    { timeout: 4000 },
  );
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForFunction(
    () =>
      document.querySelector("#prog-below").classList.contains("hx-tide-offscreen") &&
      getComputedStyle(document.querySelector("#prog-below .hx-tide-wave")).animationPlayState === "paused",
    null,
    { timeout: 4000 },
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  passed("HnProgress tide：离屏暂停/回视口恢复保持（IntersectionObserver 未受根节点增类影响）");
  // 忙碌
  assert.equal(await attr(page, "#prog-busy", "aria-valuenow"), null, "忙碌态不输出 aria-valuenow");
  assert.equal(await attr(page, "#prog-busy", "aria-valuetext"), "处理中");
  assert.equal(await attr(page, "#prog-busy", "aria-busy"), "true");
  assert.equal(await page.locator("#prog-busy .hx-busy-fill").count(), 1);
  assert.match(await textOf(page, "#prog-busy"), /同步中 · 处理中/);
  // 小尺寸 + 显式 tone + 环形
  assert.equal(await page.locator("#prog-sm").evaluate((el) => el.classList.contains("hx-progress-sm") && el.classList.contains("hx-progress-tone-danger")), true);
  assert.equal(await attr(page, "#prog-sm", "aria-valuetext"), "42%");
  assert.equal(await styleOf(page, "#prog-sm .hx-meter", "height"), "6px", "size=sm 细条 6px");
  assert.equal(
    await styleOf(page, "#prog-sm .hx-fill", "backgroundColor"),
    await styleOf(page, "#probe-danger", "color"),
    "显式 tone=danger 覆盖阈值自动色",
  );
  assert.equal(await page.locator("#prog-circle .hx-ring").count(), 1);
  assert.equal(await page.locator("#prog-circle .hx-meter").count(), 0);
  assert.equal(await styleOf(page, "#prog-circle .hx-ring", "width"), "44px", "size=sm 环形 44px");
  assert.equal(await page.locator("#prog-circle").evaluate((el) => el.classList.contains("hx-progress-tone-warning")), true);
  assert.equal(await attr(page, "#prog-circle", "aria-valuenow"), "40");
  assert.equal(await page.locator("#prog-success").evaluate((el) => el.classList.contains("hx-progress-tone-success")), true);
  passed("HnProgress：line/circle/tide/busy、aria-valuenow+valuetext+aria-busy、size=sm、阈值色与显式 tone");

  // 6) HnDescriptions -----------------------------------------------------
  const legacyText = await textOf(page, "#desc-legacy");
  assert.match(legacyText, /陈明/);
  assert.match(legacyText, /任务数 0/);
  assert.match(legacyText, /备注 —/);
  assert.equal(await page.locator("#desc-legacy .hx-desc-item").count(), 3);
  assert.equal((await styleOf(page, "#desc-legacy", "gridTemplateColumns")).split(" ").length, 2, "1440 下 columns=2");
  assert.equal(await textOf(page, "#desc-custom .desc-custom-status"), "● 运行中");
  assert.equal(await page.locator("#desc-custom .hx-desc-item").first().locator(".hx-desc-value.hx-desc-tone-success").count(), 1, "tone=success 语义类");
  assert.equal(await textOf(page, "#desc-custom .desc-custom-note"), "已脱敏显示");
  assert.equal(await page.locator("#desc-custom .hx-desc-mono").count(), 1, "mono 项带等宽类");
  const tokenItem = page.locator("#desc-custom .hx-desc-item").nth(1);
  assert.match(await tokenItem.locator(".desc-custom-value").innerText(), /^demo_access_[0-9a-f]{64}$/, "value 插槽回退分支渲染原始值");
  assert.match(await tokenItem.evaluate((el) => getComputedStyle(el).gridColumn), /span 2/, "span=2 在 3 列下跨两列");
  assert.equal(await textOf(page, "#desc-empty .hx-desc-empty"), "没有可展示的字段");
  assert.equal(await attr(page, "#desc-empty .hx-desc-empty", "role"), "status");
  assert.equal(await textOf(page, "#desc-empty-slot .desc-custom-empty"), "自定义空态");
  assert.match(await textOf(page, "#desc-strings"), /仅标签项 —/);
  passed("HnDescriptions：旧 items/columns/placeholder、string 项、key/slot/mono/tone、value 静态插槽、空态");

  // 7) HnTabs -------------------------------------------------------------
  const rich = page.locator("#tabs-rich");
  assert.equal(await rich.getByRole("tablist").getAttribute("aria-label"), "任务分类");
  assert.equal(await rich.getByRole("tab").count(), 5);
  assert.equal(await page.locator("#tabs-rich-tab-all").evaluate((el) => el.getAttribute("aria-controls")), "tabs-rich-panel-all");
  assert.equal(await page.locator("#tabs-rich-panel-all").evaluate((el) => el.getAttribute("aria-labelledby")), "tabs-rich-tab-all");
  const badgeTexts = (await rich.locator(".hx-tab-badge").allInnerTexts()).map((s) => s.trim());
  assert.deepEqual(badgeTexts, ["12", "3", "新"], "count 与 badge 都渲染为可读文本");
  assert.equal(await rich.locator(".hx-tab-icon").count(), 1, "icon 渲染");
  assert.equal(await page.locator("#tabs-rich-tab-all").getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#tabs-rich-tab-all").getAttribute("tabindex"), "0");
  assert.equal(await page.locator("#tabs-rich-tab-doing").getAttribute("tabindex"), "-1");
  assert.equal(await page.locator("#tabs-rich-tab-off").getAttribute("disabled"), "", "disabled 项禁用");
  // 禁用项不可通过脚本点击选中
  await page.evaluate(() => document.getElementById("tabs-rich-tab-off").click());
  assert.equal(await textOf(page, "#rich-current"), "all", "点击禁用项不改变 modelValue");
  // 点击切换、面板与 aria-selected
  await rich.getByRole("tab", { name: /进行中/ }).click();
  assert.equal(await textOf(page, "#rich-current"), "doing");
  assert.equal(await page.locator("#tabs-rich-tab-doing").getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#tabs-rich-panel-doing").innerText(), "进行中");
  assert.equal(await page.locator("#tabs-rich-tab-all").getAttribute("tabindex"), "-1");
  // 方向键跳过 disabled、Home/End 与回绕
  await page.locator("#tabs-rich-tab-all").focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await textOf(page, "#rich-current"), "doing", "ArrowRight 选中下一可用标签");
  assert.equal(await page.evaluate(() => document.activeElement.id), "tabs-rich-tab-doing");
  await page.keyboard.press("ArrowRight");
  assert.equal(await textOf(page, "#rich-current"), "done");
  await page.keyboard.press("ArrowRight");
  assert.equal(await textOf(page, "#rich-current"), "tmp", "ArrowRight 跳过 disabled 项");
  await page.keyboard.press("ArrowRight");
  assert.equal(await textOf(page, "#rich-current"), "all", "ArrowRight 回绕到首项");
  await page.keyboard.press("End");
  assert.equal(await textOf(page, "#rich-current"), "tmp", "End 移到末个可用项");
  await page.keyboard.press("Home");
  assert.equal(await textOf(page, "#rich-current"), "all", "Home 移到首个可用项");
  // Delete 仅关闭 closable 项；关闭按钮位于 tablist 之外但保留可访问名称与 close 事件
  assert.equal(await page.locator("#tabs-rich .hx-segments .hx-tab-close").count(), 0, "关闭按钮不得位于 tablist 内");
  assert.equal(await page.locator("#tabs-rich .hx-tab-closers .hx-tab-close").count(), 1);
  assert.equal(await page.locator("#tabs-rich .hx-tab-closers .hx-tab-close").getAttribute("aria-label"), "关闭临时");
  await page.locator("#tabs-rich-tab-tmp").focus();
  await page.keyboard.press("Delete");
  await assertEvent(page, "Tabs Delete 关闭 closable 项", "tabs-close:tmp");
  await page.locator("#tabs-rich .hx-tab-closers .hx-tab-close").click();
  await page.locator("#tabs-rich-tab-all").focus();
  await page.keyboard.press("Delete");
  const closeCount = (await eventLog(page)).split("tabs-close:").length - 1;
  assert.equal(closeCount, 2, "关闭按钮与 Delete 都触发 close；非 closable 项 Delete 不触发 close");
  // keep：访问过的面板隐藏保留
  await page.locator("#tabs-keep").getByRole("tab", { name: "详情", exact: true }).click();
  assert.equal(await page.locator("#tabs-keep [role=tabpanel]").count(), 2, "keep 保留访问过的面板");
  assert.equal(await page.locator("#keep-panel-k1").count(), 1);
  assert.equal(await page.locator("#keep-panel-k1").isVisible(), false, "非当前面板隐藏保留");
  assert.equal(await page.locator("#keep-panel-k2").isVisible(), true);
  assert.equal(await textOf(page, "#keep-panel-k2"), "详情 面板");
  // 自定义 label 插槽（静态具名，接收 item/active），不自动注入 badge
  assert.equal(await page.locator("#tabs-label .custom-tab-label").count(), 2);
  assert.deepEqual((await page.locator("#tabs-label .custom-tab-label").allInnerTexts()).map((s) => s.trim()), ["★全部", "★进行中"]);
  assert.equal(await page.locator("#tabs-label .hx-tab-badge").count(), 0, "label 插槽接管标签内容");
  assert.equal(await page.locator("#tabs-label .custom-tab-label").first().getAttribute("data-active"), "true");
  await page.locator("#tabs-label").getByRole("tab", { name: /进行中/ }).click();
  assert.equal(await textOf(page, "#label-current"), "l2");
  assert.equal(await page.locator("#tabs-label .label-panel").innerText(), "进行中 内容");
  assert.equal(await page.locator("#tabs-label .custom-tab-label").nth(1).getAttribute("data-active"), "true");
  // leaf 变体：保留折页指示与键盘
  assert.equal(await page.locator("#tabs-leaf").evaluate((el) => el.classList.contains("hx-tabs-leaf")), true);
  assert.equal(await page.locator("#tabs-leaf .hx-leaf-flip").count(), 1, "仅激活标签有折页指示");
  await page.locator("#tabs-leaf").getByRole("tab", { name: "进行中", exact: true }).click();
  assert.equal(await page.locator("#tabs-leaf .hx-leaf-flip").count(), 1);
  await page.locator("#tabs-leaf-tab-b").focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator("#tabs-leaf-tab-c").getAttribute("aria-selected"), "true", "leaf 变体键盘仍可用");
  passed("HnTabs：badge/count/icon/disabled/closable、方向键+Home/End+Delete、keep、label 插槽、leaf");

  // 8) token 契约（浅色）与字体覆盖 ------------------------------------------
  const lightTokens = await tokensOf(page);
  const missing = TOKEN_NAMES.filter((name) => !lightTokens[name]);
  assert.deepEqual(missing, [], "缺少公开 token：" + missing.join(", "));
  assert.equal(lightTokens["--hn-contract-version"], "1");
  assert.equal(lightTokens["--hn-color-surface"], "#ffffff");
  assert.equal(lightTokens["--hn-color-text"], "#111827");
  assert.equal(lightTokens["--hn-color-accent"], "#255bcc");
  assert.equal(lightTokens["--hn-color-danger"], "#b32944");
  assert.equal(lightTokens["--hn-color-primary"], "#111827");
  assert.equal(lightTokens["--hn-color-on-primary"], "#ffffff");
  assert.equal(lightTokens["--hn-chart-1"], lightTokens["--hn-color-accent"]);
  assert.equal(lightTokens["--hn-chart-2"], lightTokens["--hn-color-success"]);
  assert.equal(lightTokens["--hn-chart-7"], "#8492a6");
  assert.equal(lightTokens["--hn-radius-md"], "12px");
  assert.equal(lightTokens["--hn-space-2"], "8px");
  assert.equal(lightTokens["--hn-form-gap"], "8px");
  assert.equal(lightTokens["--hn-section-gap"], "16px");
  assert.equal(lightTokens["--hn-layer-dialog"], "1100");
  assert.equal(lightTokens["--hn-layer-toast"], "1300");
  assert.equal(lightTokens["--hn-progress-height"], "8px");
  assert.equal(lightTokens["--hn-row-padding-y"], "10px");
  assert.match(lightTokens["--hn-font-sans"], /system-ui/);
  assert.match(lightTokens["--hn-font-mono"], /ui-monospace/);
  assert.equal(lightTokens["--hn-line-height-base"], "1.55");
  assert.match(await styleOf(page, "#fixture", "fontFamily"), /system-ui/, "字体 token 应用于 .hx-root");
  await page.evaluate(() => document.querySelector("#fixture").style.setProperty("--hn-font-sans", '"Courier New", monospace'));
  assert.match(await styleOf(page, "#fixture", "fontFamily"), /Courier New/, "覆盖 --hn-font-sans 后根字体跟随");
  await page.evaluate(() => document.querySelector("#fixture").style.removeProperty("--hn-font-sans"));
  passed("主题 token：清单齐全、颜色别名指向生成主题、图表/层级/间距/圆角/字体/控件高度与字体覆盖生效");

  // 9) compact 密度：局部 .hx-compact 与 .hx-root.hx-compact 两种挂法 ----------------
  const pairs = [
    ["#density-normal .hx-field", "#density-compact .hx-field", "rowGap", "8px", "6px", "表单字段间距"],
    ["#density-normal .hx-control", "#density-compact .hx-control", "height", "46px", "36px", "控件高度"],
    ["#density-normal .hx-tr", "#density-compact .hx-tr", "paddingTop", "10px", "6px", "表格行距"],
    ["#density-normal .hx-card", "#density-compact .hx-card", "paddingTop", "24px", "16px", "卡片内边距"],
    ["#density-normal .hx-panel", "#density-compact .hx-panel", "rowGap", "16px", "12px", "面板间距"],
    ["#density-normal .hx-empty", "#density-compact .hx-empty", "paddingTop", "32px", "18px", "空态内边距"],
    ["#density-normal .hx-empty .hx-btn", "#density-compact .hx-empty .hx-btn", "minHeight", "44px", "36px", "按钮最小高度"],
    ["#prog-density-normal .hx-meter", "#prog-density-compact .hx-meter", "height", "8px", "6px", "进度条高度"],
    ["#tabs-density-normal .hx-tab-content", "#tabs-density-compact .hx-tab-content", "paddingTop", "16px", "10px", "标签面板顶部间距"],
  ];
  for (const [normal, compact, prop, expectedNormal, expectedCompact, label] of pairs) {
    assert.equal(await styleOf(page, normal, prop), expectedNormal, `未启用 compact 时${label}应为 ${expectedNormal}`);
    assert.equal(await styleOf(page, compact, prop), expectedCompact, `局部 .hx-compact 下${label}应为 ${expectedCompact}`);
  }
  assert.equal(await tokenOf(page, "#density-compact", "--hn-form-gap"), "6px");
  assert.equal(await tokenOf(page, "#density-compact", "--hn-touch"), "36px");
  // 挂到 .hx-root 本身：普通区域（density-normal）与既有组件同步收紧。
  await page.locator("#toggle-compact").click();
  assert.equal(await page.locator("#fixture").evaluate((el) => el.classList.contains("hx-compact")), true);
  const rootCompactCases = [
    ["#density-normal .hx-field", "rowGap", "6px", "表单字段间距"],
    ["#density-normal .hx-control", "height", "36px", "控件高度"],
    ["#density-normal .hx-tr", "paddingTop", "6px", "表格行距"],
    ["#density-normal .hx-card", "paddingTop", "16px", "卡片内边距"],
    ["#density-normal .hx-panel", "rowGap", "12px", "面板间距"],
    ["#density-normal .hx-empty", "paddingTop", "18px", "空态内边距"],
    ["#density-normal .hx-empty .hx-btn", "minHeight", "36px", "按钮最小高度"],
    ["#prog-default .hx-meter", "height", "6px", "进度条高度"],
    ["#sec-tabs .hx-tab-content", "paddingTop", "10px", "标签面板顶部间距"],
  ];
  for (const [sel, prop, expected, label] of rootCompactCases) {
    assert.equal(await styleOf(page, sel, prop), expected, `.hx-root.hx-compact 下${label}应为 ${expected}`);
  }
  assert.equal(await tokenOf(page, "#fixture", "--hn-touch"), "36px");
  assert.equal(await tokenOf(page, "#fixture", "--hn-input"), "34px");
  assert.equal(await tokenOf(page, "#fixture", "--hx-control-height"), "36px");
  assert.equal(await tokenOf(page, "#fixture", "--hn-progress-height"), "6px");
  await page.locator("#toggle-compact").click();
  assert.equal(await styleOf(page, "#density-normal .hx-control", "height"), "46px", "关闭根 compact 后恢复 46px");
  assert.equal(await tokenOf(page, "#fixture", "--hn-touch"), "44px");
  passed("compact 密度：局部 .hx-compact 与 .hx-root.hx-compact 均收紧控件/表单/表格/空态/进度/Tab 面板，关闭后恢复");

  // 10) 1440 浅色 axe
  await axeScan(page, "1440 浅色");

  // 11) 深色（1440）：token 换值、语义色实际计算值、axe
  await page.locator("#toggle-dark").click();
  assert.equal(await page.locator("#fixture").evaluate((el) => el.classList.contains("hx-dark")), true);
  const darkTokens = await tokensOf(page);
  assert.equal(darkTokens["--hn-color-surface"], "#1a2231");
  assert.equal(darkTokens["--hn-color-text"], "#f1f5ff");
  assert.equal(darkTokens["--hn-color-accent"], "#a7c8ff");
  assert.equal(darkTokens["--hn-color-danger"], "#ffa4b6");
  assert.equal(darkTokens["--hn-chart-1"], darkTokens["--hn-color-accent"]);
  assert.notEqual(darkTokens["--hn-color-surface"], lightTokens["--hn-color-surface"]);
  assert.equal(
    await styleOf(page, "#prog-default .hx-fill", "backgroundColor"),
    await styleOf(page, "#probe-success", "color"),
    "深色下达标填充自动取深色 --hn-success",
  );
  assert.equal(await styleOf(page, "#result-default-slot .hx-result-status", "color"), await styleOf(page, "#probe-success", "color"));
  // leaf 变体标签有 0.2s 颜色过渡；等过渡结束再采样，避免把中间帧当作终态（与 motion-contrast 同一时序口径）。
  await page.waitForTimeout(320);
  await axeScan(page, "1440 深色");
  await page.locator("#toggle-dark").click();
  await page.waitForTimeout(320);

  // 12) 390：响应式列、Tabs 横向滚动、无横向溢出、axe（浅/深/compact）
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(160);
  assert.equal((await styleOf(page, "#desc-legacy", "gridTemplateColumns")).split(" ").length, 1, "390 下 Descriptions 单列");
  assert.equal((await styleOf(page, "#desc-narrow", "gridTemplateColumns")).split(" ").length, 1);
  await assertNoOverflow(page, "390 浅色");
  const tabsOverflow = await page.evaluate(() => {
    const el = document.querySelector("#tabs-long .hx-segments");
    const root = document.querySelector("#tabs-long");
    return {
      scroll: el.scrollWidth,
      client: el.clientWidth,
      rootRight: Math.round(root.getBoundingClientRect().right),
      inner: window.innerWidth,
    };
  });
  assert.ok(tabsOverflow.scroll > tabsOverflow.client + 5, `390 下长标签 Tabs 应在 .hx-segments 内横向滚动（scroll=${tabsOverflow.scroll}, client=${tabsOverflow.client}）`);
  assert.ok(tabsOverflow.rootRight <= tabsOverflow.inner + 0.5, "Tabs 根节点不得撑破视口");
  await page.evaluate(() => {
    const el = document.querySelector("#tabs-long .hx-segments");
    el.scrollLeft = el.scrollWidth;
  });
  assert.ok(await page.locator("#tabs-long-tab-x6").isVisible(), "横向滚动后可看到末尾标签");
  await axeScan(page, "390 浅色");
  await assertNoOverflow(page, "390 浅色（交互后）");
  await page.locator("#toggle-dark").click();
  await page.waitForTimeout(320);
  await assertNoOverflow(page, "390 深色");
  await axeScan(page, "390 深色");
  await page.locator("#toggle-compact").click();
  await assertNoOverflow(page, "390 深色 compact");
  assert.equal(await styleOf(page, "#density-normal .hx-control", "height"), "36px");
  await axeScan(page, "390 深色 compact");
  await page.locator("#toggle-compact").click();
  await page.locator("#toggle-dark").click();
  passed("1440/390：浅色、深色与 compact 下无横向溢出；390 下 Descriptions 单列、Tabs 横向滚动不撑破");

  assert.deepEqual(pageErrors, [], "页面错误：" + pageErrors.join(" | "));
  assert.deepEqual(consoleErrors, [], "控制台错误：" + consoleErrors.join(" | "));
  passed("主场景无 pageerror / console.error");
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------------------------------------------------------------- reduced-motion 场景
async function runReduced(page, url) {
  await page.goto(url);
  await page.locator("#fixture").waitFor();
  await page.waitForFunction(() => getComputedStyle(document.querySelector("#fixture")).getPropertyValue("--hn-font-sans").trim().length > 0);
  await sleep(120);
  assert.equal(await styleOf(page, "#sk-default .hx-placeholder", "animationName"), "none", "reduced-motion 下骨架无动画");
  assert.equal(await styleOf(page, "#sk-default .hx-placeholder", "backgroundImage"), "none", "reduced-motion 下退回静态底色");
  assert.equal(await page.evaluate(() => document.querySelector("#sk-default .hx-placeholder").getAnimations().length), 0, "reduced-motion 下无运行中动画");
  passed("prefers-reduced-motion：HnSkeleton 关闭流光并保留静态占位（不依赖 JS 计时器）");
}

// ---------------------------------------------------------------- 主入口
let server;
let browser;
let work;
let exitError;
try {
  if (!sourceMode) verifyInstalled();
  if (sourceMode) console.log("gap-feedback: --source 模式：直接挂载 packages/components 源码并现场编译样式；未校验已安装包");
  const harness = await startHarness();
  work = harness.work;
  server = harness.dev;
  browser = await chromium.launch({ channel, headless: true });
  report.browser = { channel, version: browser.version() };
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, locale: "zh-CN" });
  try {
    await runMain(page, harness.url);
  } finally {
    await page.close();
  }
  const reduced = await browser.newPage({ viewport: { width: 1200, height: 900 }, locale: "zh-CN", reducedMotion: "reduce" });
  try {
    await runReduced(reduced, harness.url);
  } finally {
    await reduced.close();
  }
  report.ok = true;
  console.log(
    `gap-feedback passed: ${passedChecks.length} checks, ${axeLog.length} axe runs 0 violations (${channel} ${browser.version()}, v${version}, ${report.mode})`,
  );
} catch (error) {
  exitError = error;
  report.error = String(error?.stack || error);
  console.error(error?.stack || error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) await server.close().catch(() => {});
  if (work && !keepHarness) rmSync(work, { recursive: true, force: true });
  else if (work) console.log("gap-feedback: kept harness dir:", work);
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "gap-feedback.json"), JSON.stringify(report, null, 2) + "\n");
  }
}
if (exitError) process.exitCode = 1;
