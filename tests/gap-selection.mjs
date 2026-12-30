// VUNO-08/09/10/19 选择原语、壳层组合、状态语义与日期快捷范围回归。
// 独立 Vite 夹具 + Playwright（Chrome），默认从已安装的 @vunojs-ui/vue 引入（与 component-findings.mjs 同轮核对口径）：
//   在 lab 目录执行 `node tests/gap-selection.mjs`（需先 pnpm run build 与 ./build/clients.ps1）。
// 源码预览（不替代构建后门禁）：VUNO_SELECTION_SOURCE=1 node tests/gap-selection.mjs
// 证据：可选 VUNO_SELECTION_OUT=<dir> 写出 gap-selection.json。浏览器默认 Chrome，可用 HN_BROWSER 覆盖。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createRequire } from "node:module";
import vue from "@vitejs/plugin-vue";
import { build, preview } from "vite";
import * as sass from "sass";

const axePath = createRequire(import.meta.url).resolve("axe-core/axe.min.js");

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceMode = process.env.VUNO_SELECTION_SOURCE === "1";
const channel = process.env.HN_BROWSER || "chrome";
const outDir = process.env.VUNO_SELECTION_OUT ? resolve(process.env.VUNO_SELECTION_OUT) : null;
const TARGET_FILES = [
  "HnSelect.vue",
  "HnCheckbox.vue",
  "HnRadio.vue",
  "HnSegmented.vue",
  "HnTag.vue",
  "HnAlert.vue",
  "HnMenu.vue",
  "HnSidebar.vue",
  "HnBreadcrumb.vue",
  "HnDatePicker.vue",
  "contracts.ts",
  "_gap-selection.scss",
];
const report = {
  scope: ["VUNO-08", "VUNO-09", "VUNO-10", "VUNO-19-presets"],
  mode: sourceMode ? "source-preview" : "installed-package",
  version: JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version,
  startedAt: new Date().toISOString(),
  node: process.version,
  browser: null,
  passed: [],
  failures: [],
  styles: { wired: null, contrast: {} },
};
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
let browser;
let exitError;
let server;
let fixtureDir;

function passed(label) {
  report.passed.push(label);
  console.log("PASS", label);
}

// 已安装包与当前源码同轮核对；样式入口必须已经接入 _gap-selection.scss（否则 tone/badge/preset 无样式可验）。
function verifyInstalled() {
  const installed = join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue");
  assert(
    existsSync(join(installed, "package.json")),
    "缺少已安装包：先运行 pnpm run build 与 ./build/clients.ps1（或设置 VUNO_SELECTION_SOURCE=1 做源码预览）",
  );
  const pkg = JSON.parse(readFileSync(join(installed, "package.json"), "utf8"));
  assert.equal(pkg.version, report.version, `已安装包版本应为 ${report.version}`);
  const sources = JSON.parse(readFileSync(join(installed, "sources.json"), "utf8"));
  for (const file of TARGET_FILES) {
    assert.equal(
      sources[file],
      sha256(join(lab, "packages", "components", file)),
      `安装包 sources.json 与源码不一致：${file}（请重新构建并安装）`,
    );
  }
  const style = readFileSync(join(installed, "style.css"), "utf8");
  for (const marker of [
    ".hx-tag-warning",
    ".hx-tag-neutral",
    ".hx-alert-danger",
    ".hx-alert-compact",
    ".hx-date-presets",
    ".hx-menu-badge",
    ".hx-check-single",
    ".hx-seg-badge",
    ".hx-breadcrumb-disabled",
    ".hx-side-header",
  ]) {
    assert(
      style.includes(marker),
      `已安装 style.css 缺少 ${marker}：_gap-selection.scss 未接入样式入口或未重新构建`,
    );
  }
  const declarations = Object.fromEntries(
    TARGET_FILES.filter((file) => file.endsWith(".vue")).map((file) => [
      file,
      readFileSync(join(installed, file + ".d.ts"), "utf8"),
    ]),
  );
  const requires = {
    "HnSelect.vue": ["clearable", "placeholder"],
    "HnCheckbox.vue": ["indeterminate", "checkAll", "mode"],
    "HnRadio.vue": ["description"],
    "HnSegmented.vue": ["badge", "icon", "description"],
    "HnTag.vue": ["tone", "dot", "violet"],
    "HnAlert.vue": ["hidePrefix", "tone", "actions"],
    "HnMenu.vue": ["badge", "count", "href", "navigate"],
    "HnSidebar.vue": ["showToggle", "header", "footer"],
    "HnBreadcrumb.vue": ["href", "navigate"],
    "HnDatePicker.vue": ["presets", "preset"],
  };
  for (const [file, markers] of Object.entries(requires)) {
    for (const marker of markers)
      assert(
        declarations[file].includes(marker),
        `已安装 ${file}.d.ts 缺少 ${marker}（请重新构建并安装）`,
      );
  }
  report.styles.wired = true;
  passed("Vue 已安装包 / 源码同轮一致，声明与样式入口包含新能力（_gap-selection.scss 已接入）");
}

// 仅源码预览时使用的样式拼接：主题 + style.scss；lead 尚未接入时补编译 gap 分片（默认构建模式不走到这里）。
function sourceStyleText() {
  const components = join(lab, "packages", "components");
  const themePath = existsSync(join(lab, "theme", "theme.css"))
    ? join(lab, "theme", "theme.css")
    : join(lab, "..", "uni", "src", "styles", "theme.css");
  const theme = readFileSync(themePath, "utf8")
    .replaceAll(".hn-root", ".hx-root")
    .replaceAll(".hn-dark", ".hx-dark");
  const entry = readFileSync(join(components, "style.scss"), "utf8");
  let body = sass.compile(join(components, "style.scss")).css.replace(/^@charset "UTF-8";\s*/, "");
  if (!entry.includes("gap-selection")) {
    body += "\n" + sass.compile(join(components, "_gap-selection.scss")).css.replace(/^@charset "UTF-8";\s*/, "");
  }
  const style = theme + body;
  for (const marker of [".hx-tag-warning", ".hx-alert-danger", ".hx-date-presets", ".hx-check-single"]) {
    assert(style.includes(marker), `源码预览样式缺少 ${marker}：无法验证 _gap-selection.scss`);
  }
  report.styles.wired = true;
  return style;
}

// 页面内夹具：只从 @vunojs-ui/vue 引入（源码预览时由 Vite alias 指向 packages/components/index.ts）。
const HARNESS = `import { createApp, h, reactive, nextTick } from "vue";
import * as U from "@vunojs-ui/vue";
import "./styles.css";

const log = {
  select: [], selectMulti: [], single: [], multi: [], tri: [], radio: [], seg: [], segStr: [],
  menu: [], menuNav: [], crumb: [], crumbNav: [], crumbLegacy: [], date: [], dateSingle: [],
  preset: [], sidebar: [], alertClose: [], radioLegacy: [], checkLegacy: [],
};
const m = reactive({
  single: 2, multi: [1], legacy: "随笔", aria: "", ariaError: "",
  singleBool: false, indeterminate: false, singleError: "", checks: ["a"], checksError: "", tri: ["a"],
  radio: 2, radioError: "", legacyRadio: "中", legacyChecks: ["设计"], seg: 2, segStr: "列表", segLong: 1, menu: "home",
  date: "", dateRange: [], dateError: "", sidebarOpen: true, sidebarNoToggle: false,
});
const selectOptions = [
  { value: 1, label: "一", description: "第一项", group: "数字" },
  { value: 2, label: "二", description: "第二项", group: "数字" },
  { value: "2", label: "字符串二", description: "与数字 2 不同的值", group: "数字" },
  { value: 3, label: "三", disabled: true, group: "数字" },
  { value: "x", label: "字母", group: "其他" },
];
const stringOptions = ["随笔", "摄影", "摄像"];

const app = createApp({
  render() {
    return h("div", { class: "hx-root gap-page", id: "root" }, [
      h("section", { class: "gap-section", id: "select-single" }, [
        h(U.HnSelect, {
          label: "数字单选", modelValue: m.single, options: selectOptions, searchable: true,
          clearable: true, hint: "请选择数字",
          "onUpdate:modelValue": (v) => { log.select.push(v); m.single = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "select-multi" }, [
        h(U.HnSelect, {
          label: "多选", multiple: true, modelValue: m.multi, options: selectOptions, clearable: true,
          "onUpdate:modelValue": (v) => { log.selectMulti.push(v); m.multi = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "select-legacy" }, [
        h(U.HnSelect, {
          label: "字符串", modelValue: m.legacy, options: stringOptions, searchable: true,
          "onUpdate:modelValue": (v) => { m.legacy = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "select-aria" }, [
        h(U.HnSelect, {
          label: "负责人", modelValue: m.aria, options: stringOptions, required: true,
          hint: "仅显示在线成员", error: m.ariaError,
          "onUpdate:modelValue": (v) => { m.aria = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "check-single" }, [
        h(U.HnCheckbox, {
          label: "启用站点", modelValue: m.singleBool, indeterminate: m.indeterminate,
          hint: "启用后对外开放", error: m.singleError,
          "onUpdate:modelValue": (v) => { log.single.push(v); m.singleBool = v; m.indeterminate = false; },
        }),
      ]),
      h("section", { class: "gap-section", id: "check-group" }, [
        h(U.HnCheckbox, {
          label: "站点范围", modelValue: m.checks, checkAll: true, hint: "至少选择一个", error: m.checksError,
          options: [
            { value: "a", label: "华东", description: "上海 / 杭州", group: "国内" },
            { value: "b", label: "华北", group: "国内" },
            { value: "c", label: "华南", group: "海外" },
            { value: "d", label: "停用项", disabled: true, group: "海外" },
          ],
          "onUpdate:modelValue": (v) => { log.multi.push(v); m.checks = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "check-tri" }, [
        h(U.HnCheckbox, {
          label: "当前页", modelValue: m.tri, options: ["a", "b", "c"], checkAll: true, checkAllLabel: "全选当前页",
          "onUpdate:modelValue": (v) => { log.tri.push(v); m.tri = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "radio-object" }, [
        h(U.HnRadio, {
          label: "负责人", modelValue: m.radio, hint: "按负责人筛选", error: m.radioError,
          options: [
            { value: 1, label: "林晓", description: "产品", group: "内部" },
            { value: 2, label: "陈雨", description: "设计", group: "内部" },
            { value: 3, label: "停用项", disabled: true, group: "外部" },
            { value: "2", label: "字符串二", group: "外部" },
          ],
          "onUpdate:modelValue": (v) => { log.radio.push(v); m.radio = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "radio-legacy" }, [
        h(U.HnRadio, {
          label: "优先级", modelValue: m.legacyRadio, options: ["低", "中", "高"],
          "onUpdate:modelValue": (v) => { m.legacyRadio = v; log.radioLegacy.push(v); },
        }),
      ]),
      h("section", { class: "gap-section", id: "check-legacy" }, [
        h(U.HnCheckbox, {
          label: "项目标签", modelValue: m.legacyChecks, options: ["设计", "开发", "归档"], disabledOptions: ["归档"],
          "onUpdate:modelValue": (v) => { m.legacyChecks = v; log.checkLegacy.push(v); },
        }),
      ]),
      h("section", { class: "gap-section", id: "seg-object" }, [
        h(U.HnSegmented, {
          label: "视图", modelValue: m.seg,
          options: [
            { value: 1, label: "全部", badge: 12 },
            { value: 2, label: "进行中", badge: 3, icon: "list", description: "正在处理" },
            { value: 3, label: "已停用", badge: 0, disabled: true },
          ],
          "onUpdate:modelValue": (v) => { log.seg.push(v); m.seg = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "seg-legacy" }, [
        h(U.HnSegmented, {
          label: "旧版视图", modelValue: m.segStr, options: ["列表", "看板", "日历"],
          "onUpdate:modelValue": (v) => { log.segStr.push(v); m.segStr = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "seg-long" }, [
        h(U.HnSegmented, {
          label: "长选项", size: "sm", modelValue: m.segLong,
          options: [
            { value: 1, label: "全部站点与证书状态", badge: 128 },
            { value: 2, label: "仅看已启用站点", badge: 96 },
            { value: 3, label: "仅看即将到期站点", badge: 30 },
            { value: 4, label: "仅看已过期站点", badge: 2 },
            { value: 5, label: "仅看已停用站点", badge: 0 },
          ],
          "onUpdate:modelValue": (v) => { log.seg.push(v); m.segLong = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "tags" }, [
        h(U.HnTag, { class: "tag-neutral", label: "草稿" }),
        h(U.HnTag, { class: "tag-kind-success", label: "已发布", kind: "success" }),
        h(U.HnTag, { class: "tag-kind-error", label: "发布失败", kind: "error" }),
        h(U.HnTag, { class: "tag-info", label: "信息", tone: "info" }),
        h(U.HnTag, { class: "tag-warning", label: "即将到期", tone: "warning", dot: true }),
        h(U.HnTag, { class: "tag-danger", label: "已拦截", tone: "danger", dot: true, size: "sm", icon: "ban" }),
        h(U.HnTag, { class: "tag-violet", label: "试运行", tone: "violet", icon: "play" }),
        h(U.HnTag, { class: "tag-slot", tone: "success", dot: true }, { default: () => "自定义内容" }),
      ]),
      h("section", { class: "gap-section", id: "alerts" }, [
        h(U.HnAlert, {
          class: "alert-legacy", title: "同步提醒", message: "离线时只保留本地草稿。", closable: true,
          onClose: () => log.alertClose.push("legacy"),
        }),
        h(U.HnAlert, {
          class: "alert-danger", tone: "danger", title: "保存失败", message: "配置未写入。", hidePrefix: true,
        }, {
          actions: () => [
            h("button", { class: "hx-btn action-retry", type: "button" }, "重试"),
            h("button", { class: "hx-btn action-cancel", type: "button" }, "取消"),
          ],
        }),
        h(U.HnAlert, { class: "alert-warning", tone: "warning", title: "即将到期", message: "证书 3 天后到期。", compact: true }),
        h(U.HnAlert, { class: "alert-custom", tone: "success" }, {
          title: () => "自定义标题",
          default: () => h("p", { class: "alert-body-slot" }, "默认内容"),
        }),
        h(U.HnAlert, { class: "alert-neutral", tone: "neutral", title: "提示", message: "中性提示", hidePrefix: true }),
        h(U.HnAlert, { class: "alert-info", tone: "info", title: "说明", message: "信息提示" }),
      ]),
      h("section", { class: "gap-section", id: "menu" }, [
        h(U.HnMenu, {
          label: "主导航", modelValue: m.menu,
          items: [
            { key: "home", label: "概览", icon: "home" },
            { key: "sites", label: "站点", icon: "globe", count: 128 },
            { key: "rules", label: "规则", badge: "新" },
            { key: "alerts", label: "告警", count: 3 },
            { key: "off", label: "停用", disabled: true },
            { key: "docs", label: "文档", href: "/docs" },
            { key: "ext", label: "外链", to: "/external" },
          ],
          "onUpdate:modelValue": (v) => { log.menu.push(v); m.menu = v; },
          onNavigate: (item) => log.menuNav.push({ key: item.key, target: item.href || item.to || "" }),
        }),
        h(U.HnMenu, {
          label: "自定义标签", modelValue: m.menu,
          items: [{ key: "custom", label: "自定义项", badge: 2 }, { key: "plain", label: "普通" }],
          "onUpdate:modelValue": (v) => { log.menu.push(v); m.menu = v; },
        }, { label: ({ item }) => h("span", { class: "custom-label" }, "自定义-" + item.label) }),
        h(U.HnMenu, {
          label: "折叠导航", collapsed: true, modelValue: m.menu,
          items: [{ key: "home", label: "概览", count: 4 }, { key: "sites", label: "站点" }],
          "onUpdate:modelValue": (v) => { log.menu.push(v); m.menu = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "menu-group" }, [
        h(U.HnMenu, {
          label: "分组导航", modelValue: m.menu,
          items: [
            { key: "g1", label: "甲", group: "组一" },
            { key: "g2", label: "乙", group: "组一" },
            { key: "g3", label: "丙", group: "组二" },
          ],
          "onUpdate:modelValue": (v) => { log.menu.push(v); m.menu = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "crumbs" }, [
        h(U.HnBreadcrumb, {
          items: [
            { label: "首页", href: "#home" },
            { label: "项目", href: "/projects" },
            { label: "成员", disabled: true },
            { label: "详情" },
          ],
          onSelect: (index, item) => log.crumb.push({ index, label: typeof item === "string" ? item : item.label }),
          onNavigate: (item, index) => log.crumbNav.push({ index, href: item.href }),
        }),
        h(U.HnBreadcrumb, {
          label: "旧版面包屑", items: ["首页", "项目", "成员", "详情"], max: 3,
          onSelect: (index) => log.crumbLegacy.push(index),
        }),
        h(U.HnBreadcrumb, {
          label: "显式当前项面包屑",
          items: [
            { label: "首页", href: "/home", current: true },
            { label: "项目", href: "/p" },
            { label: "详情" },
          ],
          onSelect: (index, item) => log.crumb.push({ index, label: typeof item === "string" ? item : item.label }),
          onNavigate: (item, index) => log.crumbNav.push({ index, href: item.href }),
        }),
      ]),
      h("section", { class: "gap-section", id: "date" }, [
        h(U.HnDatePicker, {
          label: "统计周期", modelValue: m.dateRange, range: true,
          presets: [
            { label: "最近 7 天", days: 7 },
            { label: "最近 30 天", days: 30 },
            { label: "固定二月", value: ["2028-02-01", "2028-02-29"] },
            { label: "最近 1 小时", hours: 1 },
          ],
          "onUpdate:modelValue": (v) => { log.date.push(v); m.dateRange = v; },
          onPreset: (p) => log.preset.push({ label: p.label, days: p.days ?? null, hours: p.hours ?? null }),
        }),
        h(U.HnDatePicker, {
          label: "发布日期", modelValue: m.date, hint: "选择发布日期", error: m.dateError,
          "onUpdate:modelValue": (v) => { log.dateSingle.push(v); m.date = v; },
        }),
      ]),
      h("section", { class: "gap-section", id: "sidebar" }, [
        h(U.HnSidebar, {
          title: "目录", modelValue: m.sidebarOpen, width: 260,
          "onUpdate:modelValue": (v) => { log.sidebar.push(v); m.sidebarOpen = v; },
        }, {
          header: () => h("div", { class: "side-head-slot" }, "品牌区"),
          default: () => h("div", { class: "side-default-slot" }, "菜单区"),
          footer: () => h("div", { class: "side-foot-slot" }, "版本 1.2.1"),
        }),
        h(U.HnSidebar, {
          title: "自管", modelValue: m.sidebarNoToggle, showToggle: false,
          "onUpdate:modelValue": (v) => { m.sidebarNoToggle = v; },
        }, { default: () => h("div", { class: "side-managed" }, "自管内容") }),
      ]),
    ]);
  },
});
app.mount("#app");
window.__gap = { m, log, nextTick: () => nextTick() };
`;

const FIXTURE_CSS = `
html, body { margin: 0; background: #fff; }
.gap-page { padding: 16px; max-width: 100%; box-sizing: border-box; }
.gap-section { margin-bottom: 20px; min-width: 0; max-width: 100%; }
#tags { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
#sidebar { display: flex; align-items: flex-start; gap: 16px; flex-wrap: wrap; }
#menu-group .hx-field, #menu .hx-field { max-width: 280px; }
`;

// 在浅色与深色下分别读取元素文字色与最近的实色背景，按 WCAG 2.x 计算对比度。
function themeContrast(page, selector) {
  return page.evaluate((selector) => {
    const parse = (text) => {
      const match = text.match(/rgba?\(([^)]+)\)/);
      if (!match) return null;
      const parts = match[1].split(",").map((part) => Number.parseFloat(part));
      return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
    };
    const luminance = (color) => {
      const channel = (value) => {
        const v = value / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
    };
    const collect = () => {
      const out = [];
      for (const el of document.querySelectorAll(selector)) {
        const style = getComputedStyle(el);
        const fg = parse(style.color);
        let node = el;
        let bg = parse(getComputedStyle(node).backgroundColor);
        while ((!bg || bg.a === 0) && node.parentElement) {
          node = node.parentElement;
          bg = parse(getComputedStyle(node).backgroundColor);
        }
        if (!fg || !bg || bg.a === 0) continue;
        const ratio =
          (Math.max(luminance(fg), luminance(bg)) + 0.05) /
          (Math.min(luminance(fg), luminance(bg)) + 0.05);
        out.push({
          text: (el.textContent || "").trim().slice(0, 24),
          color: style.color,
          background: bg,
          ratio: Math.round(ratio * 100) / 100,
        });
      }
      return out;
    };
    const root = document.querySelector("#root");
    root.classList.remove("hx-dark");
    const light = collect();
    root.classList.add("hx-dark");
    const dark = collect();
    root.classList.remove("hx-dark");
    return { light, dark };
  }, selector);
}

async function assertContrast(page, selector, label) {
  const result = await themeContrast(page, selector);
  assert(result.light.length > 0, `对比度样本为空：${selector}`);
  for (const [theme, samples] of Object.entries(result)) {
    for (const sample of samples) {
      assert(
        sample.ratio >= 4.5,
        `${label}（${theme}）对比度 ${sample.ratio} < 4.5：「${sample.text}」 ${sample.color} on rgb(${sample.background.r}, ${sample.background.g}, ${sample.background.b})`,
      );
    }
  }
  report.styles.contrast[selector] = {
    light: Math.min(...result.light.map((item) => item.ratio)),
    dark: Math.min(...result.dark.map((item) => item.ratio)),
  };
  passed(`${label} 明暗主题文字对比度 ≥ 4.5（样本 ${result.light.length}）`);
}

const logOf = (page, key) => page.evaluate((key) => window.__gap.log[key].map((item) => (item && typeof item === "object" ? JSON.parse(JSON.stringify(item)) : item)), key);
const stateOf = (page, key) => page.evaluate((key) => JSON.parse(JSON.stringify(window.__gap.m[key])), key);
const setState = (page, patch) =>
  page.evaluate((patch) => {
    Object.assign(window.__gap.m, patch);
  }, patch);

async function scenarios(page) {
  // ---------------------------------------------------------------- HnSelect 对象 options / 类型 / 分组 / 搜索 / 清空
  {
    const single = page.locator("#select-single");
    const trigger = single.locator(".hx-trigger");
    assert.equal(await trigger.getAttribute("aria-label"), "数字单选 二", "可访问名 = label + 当前展示值");
    assert.equal(await trigger.innerText(), "二");
    assert.equal((await single.locator(".hx-label").innerText()).trim(), "数字单选");
    await trigger.click();
    const pane = page.locator(".hx-select-pane");
    await pane.waitFor();
    assert.equal(await pane.locator(".hx-option").count(), 5, "对象选项应全部渲染");
    assert.deepEqual(
      (await pane.locator(".hx-option-heading").allInnerTexts()).map((text) => text.trim()),
      ["数字", "其他"],
      "分组标题按首次出现顺序渲染",
    );
    assert.equal(
      await pane.locator(".hx-option").filter({ hasText: "字符串二" }).locator(".hx-option-desc").innerText(),
      "与数字 2 不同的值",
      "描述在选项内可见",
    );
    assert.equal(await pane.locator(".hx-option").filter({ hasText: "三" }).first().isDisabled(), true, "禁用项不可选");
    const search = pane.locator("input.hx-search");
    await search.fill("第二");
    await page.waitForFunction(() => document.querySelectorAll(".hx-select-pane .hx-option").length === 1);
    assert.match(await pane.locator(".hx-option").innerText(), /二/, "搜索命中描述");
    await pane.locator(".hx-option").click();
    await pane.waitFor({ state: "hidden" });
    let emitted = await logOf(page, "select");
    assert.equal(emitted.at(-1), 2, "对象选项回写原始数值 value（不是 label）");
    assert.equal(typeof emitted.at(-1), "number");
    assert.equal(await trigger.innerText(), "二", "触发框显示 label");
    await trigger.click();
    await pane.locator("input.hx-search").fill("字母");
    await page.waitForFunction(() => document.querySelectorAll(".hx-select-pane .hx-option").length === 1);
    await pane.locator(".hx-option").click();
    await pane.waitFor({ state: "hidden" });
    emitted = await logOf(page, "select");
    assert.equal(emitted.at(-1), "x", "字符串 value 原样回写");
    await trigger.click();
    await pane.locator(".hx-option").filter({ hasText: "字符串二" }).click();
    await pane.waitFor({ state: "hidden" });
    emitted = await logOf(page, "select");
    assert.equal(emitted.at(-1), "2", '字符串 "2" 必须与数字 2 区分（Object.is，不做隐式转换）');
    assert.equal(typeof emitted.at(-1), "string");
    assert.equal(await trigger.innerText(), "字符串二");
    // 清空：单值回写空字符串并回到 placeholder。
    await single.locator(".hx-select-clear").click();
    emitted = await logOf(page, "select");
    assert.equal(emitted.at(-1), "", "单选清空回写空字符串");
    assert.equal(await trigger.innerText(), "请选择");
    assert.equal(await single.locator(".hx-select-clear").count(), 0, "清空后不再显示清除按钮");
    assert.equal((await stateOf(page, "single")), "");
    passed("HnSelect 对象 options：value/label 分离、分组、描述、禁用、搜索、数值/字符串严格区分、清空");
  }
  {
    const multiCase = page.locator("#select-multi");
    const trigger = multiCase.locator(".hx-trigger");
    assert.equal(await trigger.innerText(), "一");
    await multiCase.locator(".hx-select-clear").click();
    assert.deepEqual(await logOf(page, "selectMulti"), [[]], "多选清空回写空数组");
    assert.equal(await trigger.innerText(), "请选择");
    await trigger.click();
    const pane = page.locator(".hx-select-pane");
    await pane.waitFor();
    const pick = (label) =>
      pane.locator(".hx-option").filter({
        has: page.locator(".hx-option-label", { hasText: new RegExp("^" + label + "$") }),
      });
    await pick("二").click(); // 数字 2
    await pick("字符串二").click(); // 字符串 "2"
    let emitted = await logOf(page, "selectMulti");
    assert.deepEqual(emitted.at(-1), [2, "2"], "多选同时保留数值 2 与字符串 \"2\"");
    assert.equal(await pane.locator(".hx-option").filter({ hasText: "字符串二" }).getAttribute("aria-pressed"), "true");
    await pane.locator(".hx-option").filter({ hasText: "字符串二" }).click();
    emitted = await logOf(page, "selectMulti");
    assert.deepEqual(emitted.at(-1), [2], "再次点击仅移除同类型同值的 \"2\"");
    await pane.locator(".hx-option").filter({ hasText: "字母" }).click();
    emitted = await logOf(page, "selectMulti");
    assert.deepEqual(emitted.at(-1), [2, "x"], "多选按点击顺序追加原始 value");
    await pane.locator(".hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    assert.equal(await trigger.innerText(), "二、字母", "多选触发框显示 label 并以顿号连接");
    passed("HnSelect 多选对象 options：数组回写原始值、严格比较、label 展示");
  }
  {
    const legacy = page.locator("#select-legacy");
    await legacy.locator(".hx-trigger").click();
    const pane = page.locator(".hx-select-pane");
    await pane.waitFor();
    assert.deepEqual(
      (await pane.locator(".hx-option").allInnerTexts()).map((text) => text.trim()),
      ["随笔", "摄影", "摄像"],
      "string[] 选项保持原样渲染（innerText 仅 label）",
    );
    assert.equal(await pane.locator(":scope > .hx-option").count(), 3, "无 group 时不插入包裹层（保留旧 DOM 结构）");
    await pane.locator("input.hx-search").fill("摄影");
    await page.waitForFunction(() => document.querySelectorAll(".hx-select-pane .hx-option").length === 1);
    assert.equal((await pane.locator(".hx-option").innerText()).trim(), "摄影", "无分组搜索后选项 innerText 仍为纯 label");
    await pane.locator(".hx-option").click();
    await pane.waitFor({ state: "hidden" });
    assert.equal(await stateOf(page, "legacy"), "摄影", "string[] 仍回写字符串");
    assert.equal(await legacy.locator(".hx-trigger").innerText(), "摄影");
    await legacy.locator(".hx-trigger").click();
    await pane.waitFor();
    assert.equal(await pane.locator("input.hx-search").inputValue(), "", "关闭后清空关键词");
    assert.equal(await pane.locator(".hx-option").count(), 3, "重新打开显示完整列表");
    await pane.locator(".hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    passed("HnSelect 兼容 string[] 选项与旧 v-model 行为（含搜索/重置/取消）");
  }
  {
    const ariaCase = page.locator("#select-aria");
    const trigger = ariaCase.locator(".hx-trigger");
    assert.equal(await trigger.getAttribute("aria-label"), "负责人 请选择", "可访问名 = label + 可见值，不拼接 hint/错误");
    assert.ok(!/在线成员|加载失败/.test(await trigger.getAttribute("aria-label")), "hint/错误不进入可访问名");
    const hintId = await ariaCase.locator(".hx-hint").getAttribute("id");
    assert.match(hintId, /^hx-field-\d+-hint$/);
    assert.equal(await trigger.getAttribute("aria-describedby"), hintId, "hint 走 aria-describedby");
    assert.equal(await trigger.getAttribute("aria-invalid"), "false");
    await setState(page, { ariaError: "加载失败" });
    await ariaCase.locator(".hx-error").waitFor();
    const errorId = await ariaCase.locator(".hx-error").getAttribute("id");
    assert.match(errorId, /^hx-field-\d+-error$/);
    assert.equal(await trigger.getAttribute("aria-describedby"), errorId, "出错时仅关联错误元素");
    assert.equal(await trigger.getAttribute("aria-invalid"), "true");
    assert.equal(await ariaCase.locator(".hx-hint").count(), 0, "出错时隐藏 hint");
    await setState(page, { ariaError: "" });
    await ariaCase.locator(".hx-hint").waitFor();
    assert.equal(await trigger.getAttribute("aria-describedby"), hintId, "错误清除后恢复关联 hint");
    assert.equal(await trigger.getAttribute("aria-invalid"), "false");
    await trigger.click();
    await page.locator(".hx-select-pane").waitFor();
    await page.keyboard.press("Escape");
    await ariaCase.locator(".hx-error").waitFor();
    assert.equal(await ariaCase.locator(".hx-error").innerText(), "负责人不能为空", "关闭后触发必填提示");
    assert.equal(await trigger.getAttribute("aria-describedby"), await ariaCase.locator(".hx-error").getAttribute("id"));
    assert.equal(await trigger.getAttribute("aria-invalid"), "true");
    passed("HnSelect aria：可访问名 = label + 可见值（不含 hint/错误）、hint/error 经 describedby、aria-invalid 与必填提示");
  }

  // ---------------------------------------------------------------- HnCheckbox 单布尔 / indeterminate / 三态 / 对象组
  {
    const singleCase = page.locator("#check-single");
    const single = singleCase.locator(".hx-check-single");
    assert.equal(await single.getAttribute("role"), "checkbox");
    assert.equal(await single.getAttribute("aria-label"), "启用站点", "label 为复选框可访问名");
    assert.match(await single.innerText(), /启用站点/);
    assert.equal(await single.getAttribute("aria-checked"), "false");
    assert.equal(await singleCase.locator(".hx-hint").count(), 1);
    assert.equal(await single.getAttribute("aria-describedby"), await singleCase.locator(".hx-hint").getAttribute("id"));
    await single.click();
    assert.equal((await logOf(page, "single")).at(-1), true, "点击回写 true");
    assert.equal(await single.getAttribute("aria-checked"), "true");
    await single.focus();
    await page.keyboard.press("Space");
    assert.equal((await logOf(page, "single")).at(-1), false, "Space 切换布尔值");
    assert.equal(await single.getAttribute("aria-checked"), "false");
    await page.keyboard.press("Enter");
    assert.equal((await logOf(page, "single")).at(-1), true, "Enter 切换布尔值");
    await setState(page, { indeterminate: true });
    await page.waitForFunction(() => document.querySelector("#check-single .hx-check-single").getAttribute("aria-checked") === "mixed");
    assert.equal(await single.getAttribute("aria-checked"), "mixed", "indeterminate 暴露 aria-checked=mixed");
    assert.match(await single.innerText(), /–/, "半选显示短横而非对勾");
    await single.click();
    assert.equal((await logOf(page, "single")).at(-1), true, "半选点击按全选语义回写 true");
    assert.equal(await single.getAttribute("aria-checked"), "true");
    await setState(page, { singleError: "启用失败" });
    await singleCase.locator(".hx-error").waitFor();
    assert.equal(await single.getAttribute("aria-describedby"), await singleCase.locator(".hx-error").getAttribute("id"));
    assert.equal(await single.getAttribute("aria-invalid"), "true");
    await setState(page, { singleError: "" });
    await singleCase.locator(".hx-error").waitFor({ state: "hidden" });
    passed("HnCheckbox 单布尔模式：role/aria-checked、indeterminate=mixed、Space/Enter、describedby/invalid");
  }
  {
    const grp = page.locator("#check-group");
    const root = grp.locator(".hx-field").first();
    assert.equal(await root.getAttribute("role"), "group");
    assert.equal(await root.getAttribute("aria-label"), "站点范围");
    assert.equal(await root.getAttribute("aria-describedby"), await grp.locator(".hx-hint").getAttribute("id"));
    const options = grp.locator(".hx-checkbox:not(.hx-check-all)");
    assert.equal(await options.count(), 4);
    assert.deepEqual(
      (await grp.locator(".hx-option-heading").allInnerTexts()).map((text) => text.trim()),
      ["国内", "海外"],
      "多选组 group 分组标题",
    );
    assert.equal(await grp.locator(".hx-choice-desc").innerText(), "上海 / 杭州", "对象选项描述可见");
    assert.equal(await options.nth(3).isDisabled(), true, "对象选项 disabled 生效");
    const all = grp.locator(".hx-check-all");
    assert.equal(await all.getAttribute("role"), "checkbox");
    assert.equal(await all.getAttribute("aria-checked"), "mixed", "部分选中时全选为 mixed");
    assert.equal(await all.getAttribute("tabindex"), "0");
    assert.equal(await options.nth(0).getAttribute("aria-checked"), "true", "初始 a 已选");
    await options.nth(1).click();
    assert.deepEqual((await logOf(page, "multi")).at(-1), ["a", "b"], "多选对象回写原始值并按点击顺序追加");
    assert.equal(await all.getAttribute("aria-checked"), "mixed");
    await all.click();
    assert.deepEqual((await logOf(page, "multi")).at(-1), ["a", "b", "c"], "三态半选点击补全可用项（跳过禁用项 d）");
    assert.equal(await all.getAttribute("aria-checked"), "true");
    await all.click();
    assert.deepEqual((await logOf(page, "multi")).at(-1), [], "再点全选取消全部可用项");
    assert.equal(await all.getAttribute("aria-checked"), "false");
    await setState(page, { checksError: "至少选择一个站点" });
    await grp.locator(".hx-error").waitFor();
    assert.equal(await root.getAttribute("aria-invalid"), "true");
    assert.equal(await root.getAttribute("aria-describedby"), await grp.locator(".hx-error").getAttribute("id"));
    await setState(page, { checksError: "" });
    await grp.locator(".hx-error").waitFor({ state: "hidden" });
    passed("HnCheckbox 多选组对象 options：value 回写、描述/禁用、check-all 三态与 aria-invalid");
  }
  {
    const tri = page.locator("#check-tri");
    const all = tri.locator(".hx-check-all");
    const options = tri.locator(".hx-checkbox:not(.hx-check-all)");
    assert.equal(await all.getAttribute("aria-checked"), "mixed", "初始部分选中");
    assert.match(await all.innerText(), /全选当前页/);
    assert.equal(await all.getAttribute("tabindex"), "0");
    await all.click();
    assert.deepEqual((await logOf(page, "tri")).at(-1), ["a", "b", "c"], "全选补齐全部可用项");
    assert.equal(await all.getAttribute("aria-checked"), "true");
    await all.click();
    assert.deepEqual((await logOf(page, "tri")).at(-1), [], "全选取消");
    assert.equal(await all.getAttribute("aria-checked"), "false");
    await options.nth(0).click();
    assert.deepEqual((await logOf(page, "tri")).at(-1), ["a"]);
    assert.equal(await all.getAttribute("aria-checked"), "mixed", "单选一项回到 mixed");
    await options.nth(0).focus();
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains("hx-checkbox")), true);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("b")), true, "方向键移动到下一项");
    await page.keyboard.press("Space");
    assert.deepEqual((await logOf(page, "tri")).at(-1), ["a", "b"], "Space 勾选焦点项");
    await page.keyboard.press("Enter");
    assert.deepEqual((await logOf(page, "tri")).at(-1), ["a"], "Enter 取消焦点项");
    const tabs = await options.evaluateAll((els) => els.map((el) => el.tabIndex));
    assert.equal(tabs.filter((value) => value === 0).length, 1, "选项组只保留一个 Tab 停靠点");
    await all.focus();
    await page.keyboard.press("ArrowDown");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("b")), true, "全选向下进入当前 Tab 停靠选项");
    passed("HnCheckbox 全选原语三态键盘：混合/全选/未选、Space/Enter、方向键与 roving tabindex");
  }

  // ---------------------------------------------------------------- HnRadio 对象/数值/布尔严格比较与 roving tabindex
  {
    const radio = page.locator("#radio-object");
    const root = radio.locator(".hx-field").first();
    assert.equal(await root.getAttribute("role"), "radiogroup");
    assert.equal(await root.getAttribute("aria-label"), "负责人");
    assert.equal(await root.getAttribute("aria-describedby"), await radio.locator(".hx-hint").getAttribute("id"));
    const options = radio.locator(".hx-radio");
    assert.equal(await options.count(), 4);
    assert.deepEqual(
      (await radio.locator(".hx-option-heading").allInnerTexts()).map((text) => text.trim()),
      ["内部", "外部"],
      "单选组 group 分组标题",
    );
    assert.match(await options.nth(0).innerText(), /林晓/);
    assert.match(await options.nth(0).innerText(), /产品/);
    assert.equal(await options.nth(1).getAttribute("aria-checked"), "true", "数值 2 选中");
    assert.match(await options.nth(1).innerText(), /陈雨/);
    assert.equal(await options.nth(2).isDisabled(), true, "对象 disabled 生效");
    assert.equal(await options.nth(3).getAttribute("aria-checked"), "false", '字符串 "2" 不因宽松相等被当成数值 2');
    assert.deepEqual(await options.evaluateAll((els) => els.map((el) => el.tabIndex)), [-1, 0, -1, -1], "roving tabindex 停在已选项");
    await options.nth(1).focus();
    await page.keyboard.press("ArrowDown");
    let emitted = await logOf(page, "radio");
    assert.equal(emitted.at(-1), "2", "方向键回写原始字符串值");
    assert.equal(typeof emitted.at(-1), "string");
    assert.equal(await options.nth(3).getAttribute("aria-checked"), "true");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("字符串二")), true, "方向键移动焦点");
    await page.keyboard.press("ArrowRight");
    emitted = await logOf(page, "radio");
    assert.equal(emitted.at(-1), 1, "末尾回绕到首项并回写数值 1");
    assert.equal(await options.nth(0).getAttribute("aria-checked"), "true");
    await page.keyboard.press("End");
    assert.equal((await logOf(page, "radio")).at(-1), "2", "End 跳到末个可用项");
    await page.keyboard.press("Home");
    assert.equal((await logOf(page, "radio")).at(-1), 1, "Home 回到首项");
    const before = (await logOf(page, "radio")).length;
    await options.nth(0).click();
    assert.equal((await logOf(page, "radio")).length, before, "再次点击已选项不发事件");
    await options.nth(0).focus();
    await page.keyboard.press("ArrowLeft");
    assert.equal((await logOf(page, "radio")).at(-1), "2", "左方向键回绕到末个可用项");
    assert.equal(await options.nth(2).getAttribute("tabindex"), "-1", "禁用项永不成为 Tab 停靠点");
    await setState(page, { radioError: "负责人不可用" });
    await radio.locator(".hx-error").waitFor();
    assert.equal(await root.getAttribute("aria-invalid"), "true");
    assert.equal(await root.getAttribute("aria-describedby"), await radio.locator(".hx-error").getAttribute("id"));
    await setState(page, { radioError: "" });
    passed("HnRadio 对象 options：数值/字符串严格区分、描述/禁用、roving tabindex 与方向键/Home/End、aria");
  }
  {
    // 旧 string[] 单选：保持直子按钮 DOM、innerText 仍为纯 label、已选项 Tab 停靠。
    const legacy = page.locator("#radio-legacy");
    const options = legacy.locator(".hx-radio");
    assert.equal(await options.count(), 3);
    assert.equal(await legacy.locator(".hx-options > .hx-radio").count(), 3, "无 group 时不插入包裹层");
    assert.equal((await legacy.locator(".hx-radio.hx-checked").innerText()).trim(), "中", "旧单选 innerText 仍为纯 label");
    assert.deepEqual(await options.evaluateAll((els) => els.map((el) => el.tabIndex)), [-1, 0, -1]);
    await options.nth(2).click();
    assert.equal((await logOf(page, "radioLegacy")).at(-1), "高");
    assert.equal((await legacy.locator(".hx-radio.hx-checked").innerText()).trim(), "高");
    await options.nth(2).focus();
    await page.keyboard.press("ArrowLeft");
    assert.equal((await logOf(page, "radioLegacy")).at(-1), "中");
    passed("HnRadio 兼容 string[] 旧用法：innerText/roving tabindex/方向键");
  }
  {
    // 旧 string[] 多选：保持直子按钮 DOM、disabledOptions、选中顺序追加与取消只移除目标。
    const legacy = page.locator("#check-legacy");
    const options = legacy.locator(".hx-checkbox");
    assert.equal(await options.count(), 3);
    assert.equal(await legacy.locator(".hx-options > .hx-checkbox").count(), 3, "无 group 时不插入包裹层");
    assert.equal(await options.nth(2).isDisabled(), true, "disabledOptions 仍生效");
    assert.equal(await legacy.locator(".hx-checkbox.hx-checked").count(), 1);
    await options.nth(1).click();
    assert.deepEqual((await logOf(page, "checkLegacy")).at(-1), ["设计", "开发"], "按选中顺序追加");
    assert.equal(await legacy.locator(".hx-checkbox.hx-checked").count(), 2);
    await options.nth(0).click();
    assert.deepEqual((await logOf(page, "checkLegacy")).at(-1), ["开发"], "取消只移除目标值");
    assert.equal(await legacy.locator(".hx-checkbox.hx-checked").count(), 1);
    await options.nth(0).focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("开发")), true, "方向键移动焦点");
    await page.keyboard.press("Home");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("设计")), true, "Home 回到首项");
    passed("HnCheckbox 兼容 string[] 旧用法：直子 DOM、disabledOptions、追加/取消顺序、方向键");
  }

  // ---------------------------------------------------------------- HnSegmented 对象/计数/图标/尺寸/键盘
  {
    const seg = page.locator("#seg-object");
    const buttons = seg.locator(".hx-seg");
    assert.equal(await buttons.count(), 3);
    assert.equal(await buttons.nth(1).getAttribute("aria-pressed"), "true", "数值 2 对应的按钮激活");
    assert.equal(await buttons.nth(0).locator(".hx-seg-badge").innerText(), "12", "badge 计数可见");
    assert.equal(await buttons.nth(1).locator(".hx-seg-badge").innerText(), "3");
    assert.equal(await buttons.nth(2).locator(".hx-seg-badge").innerText(), "0", "0 计数也显示");
    assert.equal(await buttons.nth(2).isDisabled(), true, "对象 disabled 生效");
    assert.equal(await buttons.nth(1).locator(".hx-seg-icon").count(), 1);
    const mask = await buttons
      .nth(1)
      .locator(".hx-seg-icon")
      .evaluate((el) => getComputedStyle(el).maskImage || getComputedStyle(el).webkitMaskImage);
    assert.match(mask, /^url\("data:image\/svg\+xml/, "icon 用 SVG mask 渲染（复用图标表，不引入 HnIcon.vue）");
    assert.equal(await buttons.nth(1).getAttribute("aria-label"), "进行中，3，正在处理", "计数与描述进入可访问名");
    await buttons.nth(0).click();
    assert.equal((await logOf(page, "seg")).at(-1), 1, "回写数值 1");
    assert.equal(await buttons.nth(0).getAttribute("aria-pressed"), "true");
    assert.equal(await buttons.nth(1).getAttribute("aria-pressed"), "false");
    await buttons.nth(0).focus();
    await page.keyboard.press("ArrowRight");
    assert.equal((await logOf(page, "seg")).at(-1), 2, "右方向键选择下一可用项");
    assert.equal(await buttons.nth(1).getAttribute("aria-pressed"), "true");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("进行中")), true);
    await page.keyboard.press("Home");
    assert.equal((await logOf(page, "seg")).at(-1), 1, "Home 选择首项");
    await page.keyboard.press("End");
    assert.equal((await logOf(page, "seg")).at(-1), 2, "End 选择末个可用项（跳过禁用项）");
    const legacySeg = page.locator("#seg-legacy");
    const legacyButtons = legacySeg.locator(".hx-seg");
    assert.equal(await legacyButtons.nth(0).getAttribute("aria-pressed"), "true", "旧 string[] 初次选中");
    await legacyButtons.nth(1).click();
    assert.equal(await stateOf(page, "segStr"), "看板", "旧 string[] 回写字符串");
    assert.equal(await legacyButtons.nth(1).getAttribute("aria-pressed"), "true");
    await legacyButtons.nth(1).focus();
    await page.keyboard.press("ArrowRight");
    assert.equal((await logOf(page, "segStr")).at(-1), "日历");
    passed("HnSegmented：对象 value/label/badge/icon/description/size、strict value、aria-pressed 与方向键/Home/End");
  }

  // ---------------------------------------------------------------- HnTag tone/dot/size/icon/slot/kind 兼容
  {
    const tags = page.locator("#tags");
    const neutral = tags.locator(".tag-neutral");
    assert.match(await neutral.getAttribute("class"), /hx-tag-neutral/);
    assert.equal(await neutral.innerText(), "草稿");
    const kindSuccess = tags.locator(".tag-kind-success");
    assert.match(await kindSuccess.getAttribute("class"), /hx-tag-success/, "kind=success 保留旧类名");
    assert.match(await kindSuccess.getAttribute("class"), /hx-tag-success/);
    const kindError = tags.locator(".tag-kind-error");
    assert.match(await kindError.getAttribute("class"), /hx-tag-danger/, "kind=error 映射 danger");
    assert.match(await kindError.getAttribute("class"), /hx-tag-error/, "kind=error 保留旧类名");
    assert.match(await tags.locator(".tag-info").getAttribute("class"), /hx-tag-info/);
    const warning = tags.locator(".tag-warning");
    assert.match(await warning.getAttribute("class"), /hx-tag-warning/);
    assert.equal(await warning.locator(".hx-tag-dot").count(), 1, "dot 渲染");
    assert.equal(await warning.locator(".hx-tag-dot").getAttribute("aria-hidden"), "true");
    assert.equal(await warning.innerText(), "即将到期", "dot 不产生额外文本，状态仍由文字表达");
    const danger = tags.locator(".tag-danger");
    assert.match(await danger.getAttribute("class"), /hx-tag-danger/);
    assert.match(await danger.getAttribute("class"), /hx-tag-sm/);
    assert.equal(await danger.locator(".hx-tag-icon").count(), 1);
    assert.match(
      await danger.locator(".hx-tag-icon").evaluate((el) => getComputedStyle(el).maskImage || getComputedStyle(el).webkitMaskImage),
      /^url\("data:image\/svg\+xml/,
      "Tag icon 用 SVG mask 渲染",
    );
    assert.equal(await tags.locator(".tag-slot").innerText(), "自定义内容", "默认插槽替换 label");
    assert.equal(await tags.locator(".tag-slot .hx-tag-dot").count(), 1);
    assert.match(await tags.locator(".tag-violet").getAttribute("class"), /hx-tag-violet/);
    // 非颜色唯一表达：所有 tag 均有文字；dot 元素 aria-hidden。
    for (const tag of await tags.locator(".hx-tag").all()) {
      assert.ok((await tag.innerText()).trim().length > 0, "每个标签都有文字内容");
    }
    passed("HnTag：neutral/info/success/warning/danger/violet、kind 兼容、dot、size、icon、默认插槽");
  }

  // ---------------------------------------------------------------- HnAlert tone/title/actions/compact/closable
  {
    const alerts = page.locator("#alerts");
    const legacy = alerts.locator(".alert-legacy");
    assert.equal(await legacy.getAttribute("role"), "status", "旧默认 info → status");
    assert.match(await legacy.getAttribute("class"), /hx-alert-info/);
    assert.match(await legacy.innerText(), /提示 · 同步提醒/);
    assert.match(await legacy.innerText(), /离线时只保留本地草稿/);
    await legacy.locator(".hx-inline").click();
    await legacy.waitFor({ state: "hidden" });
    assert.deepEqual(await logOf(page, "alertClose"), ["legacy"], "closable 关闭只隐藏并 emit close");
    const danger = alerts.locator(".alert-danger");
    assert.equal(await danger.getAttribute("role"), "alert", "danger → role=alert");
    assert.match(await danger.getAttribute("class"), /hx-alert-danger/);
    assert.equal((await danger.locator(".hx-alert-title").innerText()).trim(), "保存失败", "hidePrefix 省略前缀");
    assert.equal(await danger.locator(".hx-alert-actions button").count(), 2, "actions 插槽渲染");
    assert.equal(await danger.locator(".action-retry").innerText(), "重试");
    assert.equal(await danger.locator(".hx-alert-message").innerText(), "配置未写入。");
    const warning = alerts.locator(".alert-warning");
    assert.equal(await warning.getAttribute("role"), "status", "warning → status");
    assert.match(await warning.getAttribute("class"), /hx-alert-warning/);
    assert.match(await warning.getAttribute("class"), /hx-alert-compact/);
    assert.match(await warning.locator(".hx-alert-title").innerText(), /^\s*注意 · 即将到期\s*$/);
    const custom = alerts.locator(".alert-custom");
    assert.equal(await custom.getAttribute("role"), "status");
    assert.match(await custom.locator(".hx-alert-title").innerText(), /成功 · 自定义标题/, "自定义标题插槽 + 前缀");
    assert.equal(await custom.locator(".alert-body-slot").innerText(), "默认内容", "默认插槽内容");
    const neutral = alerts.locator(".alert-neutral");
    assert.match(await neutral.getAttribute("class"), /hx-alert-neutral/);
    assert.equal((await neutral.locator(".hx-alert-title").innerText()).trim(), "提示");
    assert.match(await alerts.locator(".alert-info").getAttribute("class"), /hx-alert-info/);
    assert.equal(await alerts.locator(".hx-alert[role=alert]").count(), 1, "仅 danger 使用 alert 角色");
    passed("HnAlert：tone/kind、hidePrefix、自定义标题、message/默认插槽、actions、compact、closable、role 语义");
  }

  // ---------------------------------------------------------------- HnMenu badge/count/href/to/插槽/键盘/折叠
  {
    const menu = page.locator("#menu");
    const first = menu.locator('[role="navigation"]').nth(0);
    assert.equal(await first.getAttribute("aria-label"), "主导航");
    const items = first.locator(".hx-menu-item");
    assert.equal(await items.count(), 7);
    assert.equal(await items.filter({ hasText: "站点" }).locator(".hx-menu-badge").innerText(), "99+", "count>99 显示 99+");
    assert.equal(await items.filter({ hasText: "规则" }).locator(".hx-menu-badge").innerText(), "新", "badge 文本优先");
    assert.equal(await items.filter({ hasText: "告警" }).locator(".hx-menu-badge").innerText(), "3");
    assert.equal(await items.filter({ hasText: "概览" }).getAttribute("aria-current"), "page");
    assert.equal(await items.filter({ hasText: "停用" }).isDisabled(), true, "disabled 项不可用");
    await items.filter({ hasText: "站点" }).click();
    assert.equal((await logOf(page, "menu")).at(-1), "sites", "update:modelValue 保留");
    assert.equal(await items.filter({ hasText: "站点" }).getAttribute("aria-current"), "page", "aria-current 随选中切换");
    assert.equal(await items.filter({ hasText: "概览" }).getAttribute("aria-current"), null);
    const pathBefore = new URL(page.url()).pathname;
    await items.filter({ hasText: "文档" }).click();
    assert.equal((await logOf(page, "menu")).at(-1), "docs");
    assert.deepEqual((await logOf(page, "menuNav")).at(-1), { key: "docs", target: "/docs" }, "href 项 emit navigate");
    await items.filter({ hasText: "外链" }).click();
    assert.deepEqual((await logOf(page, "menuNav")).at(-1), { key: "ext", target: "/external" }, "to 项 emit navigate");
    assert.equal(new URL(page.url()).pathname, pathBefore, "组件不执行 window/location 跳转");
    await items.filter({ hasText: "概览" }).focus();
    await page.keyboard.press("ArrowDown");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.includes("站点")), true, "方向键移动菜单焦点");
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains("hx-menu-item")), true);
    const custom = menu.locator('[role="navigation"]').nth(1);
    assert.equal(await custom.locator(".custom-label").first().innerText(), "自定义-自定义项", "label 插槽生效");
    assert.match(await custom.locator(".hx-menu-item").first().innerText(), /自定义-自定义项/);
    assert.equal(await custom.locator(".hx-menu-item").first().locator(".hx-menu-badge").innerText(), "2");
    await custom.locator(".hx-menu-item").first().click();
    assert.equal((await logOf(page, "menu")).at(-1), "custom");
    const collapsed = menu.locator('[role="navigation"]').nth(2);
    const short = collapsed.locator(".hx-menu-item");
    assert.deepEqual(
      (await short.locator(".hx-menu-short").allInnerTexts()).map((text) => text.trim()),
      ["概", "站"],
      "折叠态只显示首字",
    );
    assert.equal(await collapsed.locator(".hx-icon").count(), 0, "collapsed 时不渲染图标");
    assert.equal(await short.nth(0).getAttribute("aria-label"), "概览，4", "折叠态可访问名补全 label + 计数");
    assert.equal(await short.nth(0).locator(".hx-menu-badge").count(), 0, "折叠态隐藏视觉徽标");
    const groupMenu = page.locator("#menu-group [role=navigation]");
    assert.equal(await groupMenu.locator(".hx-menu-item").count(), 3);
    const groupToggle = groupMenu.locator(".hx-inline").filter({ hasText: "组一" });
    assert.equal(await groupToggle.getAttribute("aria-expanded"), "true");
    await groupToggle.click();
    assert.equal(await groupToggle.getAttribute("aria-expanded"), "false", "折叠分组保留");
    assert.equal(await groupMenu.locator(".hx-menu-item").count(), 1);
    assert.equal((await groupMenu.locator(".hx-menu-item").innerText()).trim(), "丙");
    passed("HnMenu：badge/count、href/to→navigate 不跳转、aria-current、label 插槽、折叠与方向键、分组折叠");
  }

  // ---------------------------------------------------------------- HnBreadcrumb 对象项/href/disabled/current/折叠
  {
    const crumbs = page.locator("#crumbs");
    const navs = crumbs.locator('[role="navigation"]');
    assert.equal(await navs.count(), 3);
    const first = navs.nth(0);
    assert.equal(await first.locator(".hx-breadcrumb-current").innerText(), "详情");
    assert.equal(await first.locator(".hx-breadcrumb-current").getAttribute("aria-current"), "page");
    const buttons = first.locator(".hx-inline");
    assert.equal(await buttons.count(), 2, "仅可点击项渲染为按钮");
    const disabled = first.locator(".hx-breadcrumb-disabled");
    assert.equal(await disabled.innerText(), "成员", "disabled 项非按钮");
    assert.equal(await disabled.getAttribute("aria-disabled"), "true");
    const pathBefore = new URL(page.url()).pathname;
    const hashBefore = new URL(page.url()).hash;
    await buttons.filter({ hasText: "首页" }).click();
    assert.deepEqual((await logOf(page, "crumb")).at(-1), { index: 0, label: "首页" }, "select 收到 index 与原始对象");
    assert.deepEqual((await logOf(page, "crumbNav")).at(-1), { index: 0, href: "#home" }, "href 项 emit navigate");
    await buttons.filter({ hasText: "项目" }).click();
    assert.deepEqual((await logOf(page, "crumb")).at(-1), { index: 1, label: "项目" });
    assert.deepEqual((await logOf(page, "crumbNav")).at(-1), { index: 1, href: "/projects" });
    assert.equal(new URL(page.url()).pathname, pathBefore, "组件不强行跳转 pathname");
    assert.equal(new URL(page.url()).hash, hashBefore, "组件不强行跳转 hash");
    const legacy = navs.nth(1);
    assert.match(await legacy.innerText(), /更多层级/);
    await legacy.getByText("更多层级", { exact: true }).click();
    await legacy.getByText("成员", { exact: true }).waitFor();
    await legacy.getByText("成员", { exact: true }).click();
    assert.deepEqual(await logOf(page, "crumbLegacy"), [2], "旧 string[] 仍 emit select(index)");
    const marked = navs.nth(2);
    assert.equal(await marked.locator(".hx-breadcrumb-current").innerText(), "首页", "显式 current:true 覆盖默认末项");
    const markedButtons = marked.locator(".hx-inline");
    assert.equal(await markedButtons.count(), 2, "末项在非默认当前时保持可点击");
    await markedButtons.filter({ hasText: "详情" }).click();
    assert.deepEqual((await logOf(page, "crumb")).at(-1), { index: 2, label: "详情" });
    passed("HnBreadcrumb：对象项/string 兼容、select(index,item)、href→navigate 不跳转、disabled、current 覆盖、折叠");
  }

  // ---------------------------------------------------------------- HnDatePicker 快捷预设与 aria
  {
    const dateCase = page.locator("#date");
    const rangeTrigger = dateCase.locator(".hx-trigger").nth(0);
    const singleTrigger = dateCase.locator(".hx-trigger").nth(1);
    const pane = page.locator(".hx-date-pane");
    assert.equal(await rangeTrigger.getAttribute("aria-label"), "统计周期 选择日期", "可访问名 = label + 当前摘要");
    assert.equal(await singleTrigger.getAttribute("aria-label"), "发布日期 选择日期", "可访问名不含 hint");
    const hintId = await dateCase.locator(".hx-hint").getAttribute("id");
    assert.equal(await singleTrigger.getAttribute("aria-describedby"), hintId, "hint 经 describedby");
    assert.equal(await singleTrigger.getAttribute("aria-invalid"), "false");
    // 相对范围预设：写入 YYYY-MM-DD 范围并触发 preset 事件。
    await rangeTrigger.click();
    await pane.waitFor();
    assert.deepEqual(
      (await pane.locator(".hx-preset").allInnerTexts()).map((text) => text.trim()),
      ["最近 7 天", "最近 30 天", "固定二月", "最近 1 小时"],
      "预设按传入顺序渲染",
    );
    await pane.locator(".hx-preset").filter({ hasText: "最近 7 天" }).click();
    await pane.waitFor({ state: "hidden" });
    const expectedRange = await page.evaluate(() => {
      const pad = (value) => String(value).padStart(2, "0");
      const format = (date) => date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
      const now = new Date();
      const end = format(now);
      const start = format(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6));
      return [start, end];
    });
    let range = await stateOf(page, "dateRange");
    assert.deepEqual(range, expectedRange, "最近 7 天 = [今天-6, 今天]（本地日历日）");
    for (const value of range) assert.match(value, /^\d{4}-\d{2}-\d{2}$/, "预设不得破坏 YYYY-MM-DD 日期值");
    assert.deepEqual((await logOf(page, "preset")).at(-1), { label: "最近 7 天", days: 7, hours: null }, "preset 事件携带原预设");
    assert.equal((await logOf(page, "date")).at(-1).length, 2);
    // 仅时间语义的 preset：不改日期值，只发 preset 事件。
    await rangeTrigger.click();
    await pane.waitFor();
    await pane.locator(".hx-preset").filter({ hasText: "最近 1 小时" }).click();
    await pane.waitFor({ state: "hidden" });
    assert.deepEqual(await stateOf(page, "dateRange"), expectedRange, "hours 预设不得改写日期值");
    assert.equal((await logOf(page, "date")).at(-1).length, 2, "hours 预设不触发 update:modelValue");
    assert.deepEqual((await logOf(page, "preset")).at(-1), { label: "最近 1 小时", days: null, hours: 1 });
    // 固定值预设。
    await rangeTrigger.click();
    await pane.waitFor();
    await pane.locator(".hx-preset").filter({ hasText: "固定二月" }).click();
    await pane.waitFor({ state: "hidden" });
    assert.deepEqual(await stateOf(page, "dateRange"), ["2028-02-01", "2028-02-29"], "显式 value 预设原样写入范围");
    assert.equal((await logOf(page, "preset")).at(-1).label, "固定二月");
    // 原有清空/取消/单日/范围交互保持。
    await rangeTrigger.click();
    await pane.waitFor();
    await pane.locator(".hx-clear").click();
    await pane.waitFor({ state: "hidden" });
    assert.deepEqual(await stateOf(page, "dateRange"), [], "范围清空回写 []");
    const dateLogCount = (await logOf(page, "date")).length;
    await rangeTrigger.click();
    await pane.waitFor();
    await pane.locator(".hx-day:not(.hx-muted)").first().click();
    await pane.locator(".hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    assert.equal((await logOf(page, "date")).length, dateLogCount, "取消不提交草稿");
    assert.deepEqual(await stateOf(page, "dateRange"), [], "取消保留原值");
    await singleTrigger.click();
    await pane.waitFor();
    const day = await pane.locator(".hx-day:not(.hx-muted)").first().getAttribute("aria-label");
    await pane.locator(".hx-day:not(.hx-muted)").first().click();
    await pane.locator(".hx-confirm").click();
    await pane.waitFor({ state: "hidden" });
    assert.equal(await stateOf(page, "date"), day, "单日确认回写 YYYY-MM-DD");
    assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(await singleTrigger.getAttribute("aria-label"), "发布日期 " + day, "可访问名随所选日期更新且仍含可见文本");
    await singleTrigger.click();
    await pane.waitFor();
    await pane.locator(".hx-clear").click();
    await pane.waitFor({ state: "hidden" });
    assert.equal(await stateOf(page, "date"), "", "单日清空回写空字符串");
    await setState(page, { dateError: "日期不可用" });
    await dateCase.locator(".hx-error").waitFor();
    assert.equal(await singleTrigger.getAttribute("aria-describedby"), await dateCase.locator(".hx-error").getAttribute("id"), "出错时关联错误");
    assert.equal(await singleTrigger.getAttribute("aria-invalid"), "true");
    assert.equal(await singleTrigger.getAttribute("aria-label"), "发布日期 选择日期", "错误态可访问名仍为 label + 可见摘要，不混入错误");
    await setState(page, { dateError: "" });
    passed("HnDatePicker：快捷范围（days 相对 / value 固定 / hours 仅 preset）、YYYY-MM-DD 保持、清空/取消/单日、aria");
  }

  // ---------------------------------------------------------------- HnSidebar 插槽/宽度/自管开关
  {
    const side = page.locator("#sidebar");
    const sideA = side.locator(".hx-side").nth(0);
    const toggle = sideA.locator(".hx-btn").first();
    assert.match((await toggle.innerText()).replace(/\s+/g, ""), /收起目录/);
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
    const body = sideA.locator(".hx-side-body");
    assert.equal(await body.getAttribute("role"), "navigation");
    assert.equal(await body.evaluate((el) => el.style.width), "260px", "width 生效");
    const text = await body.innerText();
    assert.ok(text.indexOf("品牌区") >= 0 && text.indexOf("菜单区") >= 0 && text.indexOf("版本 1.2.1") >= 0);
    assert.ok(text.indexOf("品牌区") < text.indexOf("菜单区") && text.indexOf("菜单区") < text.indexOf("版本 1.2.1"), "header → 默认 → footer 顺序");
    await toggle.click();
    await body.waitFor({ state: "hidden" });
    assert.deepEqual(await logOf(page, "sidebar"), [false], "收起回写受控 modelValue");
    assert.equal(await toggle.getAttribute("aria-expanded"), "false");
    assert.match((await toggle.innerText()).replace(/\s+/g, ""), /展开目录/);
    await toggle.click();
    await body.waitFor();
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
    const sideB = side.locator(".hx-side").nth(1);
    assert.equal(await sideB.locator(".hx-btn").count(), 0, "showToggle=false 时不渲染自带 toggle");
    assert.equal(await sideB.locator(".hx-side-body").count(), 0, "受控关闭时不渲染 body");
    await setState(page, { sidebarNoToggle: true });
    await sideB.locator(".hx-side-body").waitFor();
    assert.equal(await sideB.locator(".hx-side-body").getAttribute("role"), "navigation");
    await setState(page, { sidebarNoToggle: false });
    await sideB.locator(".hx-side-body").waitFor({ state: "hidden" });
    passed("HnSidebar：header/footer 插槽顺序、width、showToggle=false、受控收起/展开");
  }

  // ---------------------------------------------------------------- 主题对比度：Tag tone / Alert tone / 计数徽标
  {
    await setState(page, { menu: "sites" });
    await page.waitForTimeout(40);
    await assertContrast(page, "#tags .hx-tag", "HnTag 六种 tone 文字");
    await assertContrast(page, "#alerts .hx-alert-title, #alerts .hx-alert-message", "HnAlert 标题与正文");
    await assertContrast(page, "#seg-object .hx-seg-badge", "HnSegmented 计数徽标");
    await assertContrast(page, "#menu .hx-menu-badge", "HnMenu 徽标（含激活态）");
  }

  // ---------------------------------------------------------------- 390 窄屏：分段横向滚动、无页面溢出、窄屏 dialog/Esc
  {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(80);
    const fits = async (label) => {
      const size = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth,
        bodyScrollWidth: document.body.scrollWidth,
      }));
      assert.ok(size.scrollWidth <= size.innerWidth, `${label} 页面横向溢出：${JSON.stringify(size)}`);
    };
    const side = page.locator("#sidebar");
    const sideA = side.locator(".hx-side").nth(0);
    const toggleA = sideA.locator(".hx-btn").first();
    const sideBody = sideA.locator(".hx-side-body");
    await sideBody.waitFor();
    assert.equal(await sideBody.getAttribute("role"), "dialog", "窄屏 body 切换为 dialog");
    assert.equal(await sideBody.getAttribute("aria-modal"), "true");
    assert.equal(await page.locator(".hx-side-mask").count(), 1, "窄屏显示遮罩");
    await page.keyboard.press("Escape");
    await sideBody.waitFor({ state: "hidden" });
    assert.deepEqual(await logOf(page, "sidebar"), [false, true, false], "Esc 通过受控回写关闭窄屏导航");
    assert.equal(await page.locator(".hx-side-mask").count(), 0, "关闭后遮罩移除");
    assert.equal(
      await page.evaluate(() => document.activeElement === document.querySelector("#sidebar .hx-side > .hx-btn")),
      true,
      "Esc 关闭后焦点归还展开按钮",
    );
    // 重新打开后点击遮罩外部区域关闭（点击 body 内部不关闭）。
    await toggleA.click();
    await sideBody.waitFor();
    await sideBody.locator(".side-head-slot").click();
    assert.equal(await sideBody.isVisible(), true, "点击抽屉内部不关闭");
    await page.locator(".hx-side-mask").click({ position: { x: 360, y: 400 } });
    await sideBody.waitFor({ state: "hidden" });
    assert.deepEqual(await logOf(page, "sidebar"), [false, true, false, true, false], "遮罩点击同样回写受控 modelValue");
    assert.equal(await page.locator(".hx-side-mask").count(), 0, "遮罩关闭后移除");
    await fits("390 关闭导航后");
    const seg = page.locator("#seg-long .hx-segments");
    const scroll = await seg.evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      overflowX: getComputedStyle(el).overflowX,
    }));
    assert.equal(scroll.overflowX, "auto", "长分段容器可横向滚动");
    assert.ok(scroll.scrollWidth > scroll.clientWidth, `长分段应产生内部滚动：${JSON.stringify(scroll)}`);
    for (const id of ["select-single", "select-multi", "select-legacy", "select-aria", "check-group", "seg-object", "seg-long", "tags", "alerts", "menu", "crumbs", "date"]) {
      const over = await page.locator("#" + id).evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return rect.right > innerWidth + 1;
      });
      assert.equal(over, false, `#${id} 在 390 下超出视口`);
    }
    await fits("390 全页");
    const tagBox = await page.locator("#tags").boundingBox();
    assert.ok(tagBox && tagBox.x >= -1 && tagBox.x + tagBox.width <= 391, "390 标签区不溢出");
    passed("390 窄屏：Segmented 横向滚动不撑破、各选择/壳层/状态区无页面横向溢出、Sidebar 窄屏 dialog/遮罩/Esc");
  }
  await page.setViewportSize({ width: 1440, height: 960 });
  // 交互后的静态快照再跑一次 axe（默认规则，含严格 4.5:1 对比度）；面板关闭态不包含弹层。
  await page.waitForTimeout(120);
  await page.addScriptTag({ path: axePath });
  const axe = await page.evaluate(async () => {
    const result = await window.axe.run(document.querySelector("#root"), { resultTypes: ["violations"] });
    return result.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 4).map((node) => ({
        target: node.target.join(" "),
        summary: node.failureSummary,
      })),
    }));
  });
  assert.deepEqual(axe, [], "axe 违规：" + JSON.stringify(axe));
  report.axe = { violations: 0 };
  passed("axe-core：选择/壳层/状态组件交互后快照 0 violations（默认规则）");
}

try {
  if (!sourceMode) verifyInstalled();
  fixtureDir = mkdtempSync(join(tmpdir(), "vuno-gap-selection-"));
  const uiEntry = sourceMode
    ? join(lab, "packages", "components", "index.ts")
    : join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "index.js");
  const styleText = sourceMode
    ? sourceStyleText()
    : readFileSync(join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "style.css"), "utf8");
  writeFileSync(
    join(fixtureDir, "index.html"),
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>gap selection</title><link rel="icon" href="data:,"></head><body><div id="app"></div><script type="module" src="/main.js"></script></body></html>',
  );
  writeFileSync(join(fixtureDir, "styles.css"), styleText + "\n" + FIXTURE_CSS);
  writeFileSync(join(fixtureDir, "main.js"), HARNESS);
  await build({
    root: fixtureDir,
    configFile: false,
    logLevel: "error",
    plugins: [vue()],
    resolve: {
      alias: [
        { find: /^@vunojs-ui\/vue$/, replacement: uiEntry },
        { find: /^vue$/, replacement: join(lab, "node_modules", "vue", "dist", "vue.esm-browser.prod.js") },
      ],
    },
    build: { outDir: "dist", emptyOutDir: true, minify: false },
  });
  server = await preview({
    root: fixtureDir,
    configFile: false,
    build: { outDir: "dist" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  browser = await chromium.launch({ channel, headless: true });
  report.browser = { channel, version: browser.version() };
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, locale: "zh-CN" });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => !!window.__gap, null, { timeout: 15000 });
  await scenarios(page);
  assert.deepEqual(errors, [], "页面错误：" + errors.join(" | "));
  report.ok = true;
  console.log(
    `gap selection passed: ${report.passed.length} checks (${report.mode}, v${report.version}, ${channel} ${browser.version()})`,
  );
} catch (error) {
  exitError = error;
  report.failures.push(String(error?.stack || error));
  console.error(error?.stack || error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) await new Promise((resolveClose) => server.httpServer.close(resolveClose));
  if (fixtureDir) {
    try {
      rmSync(fixtureDir, { recursive: true, force: true });
    } catch {
      /* 临时目录清理失败不影响结果 */
    }
  }
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    report.ok = !exitError;
    writeFileSync(join(outDir, "gap-selection.json"), JSON.stringify(report, null, 2) + "\n");
  }
}
if (exitError) process.exitCode = 1;
