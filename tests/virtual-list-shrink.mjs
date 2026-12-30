// VUNO-BIZ-001 回归：HnVirtualList 滚动到底后原地收缩数据（splice/pop/length=）应在新范围绘制。
// 在 lab 目录执行：node tests/virtual-list-shrink.mjs
// 默认 Chrome；Edge/Firefox/WebKit 见文件末尾注释与 VunoJS-Remediation 证据日志。
// 只读取 apps/vue、apps/uni 中已安装的 @vunojs-ui 包；uni H5 夹具在 apps/uni/node_modules 下临时生成、构建、清理。
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { preview } from "vite";

const lab = resolve(process.env.HN_LAB_DIR || ".");
const engine = process.env.HN_ENGINE || "chromium";
const channel = engine === "chromium" ? process.env.HN_BROWSER || "chrome" : undefined;
if (!["chromium", "firefox", "webkit"].includes(engine)) {
  console.error("未知 HN_ENGINE: " + engine + "（只支持 chromium / firefox / webkit）");
  process.exit(2);
}
const kinds = (process.env.HN_VIRTUAL_KINDS || "vue,uni")
  .split(",")
  .filter((kind) => kind === "vue" || kind === "uni");
if (!kinds.length) {
  console.error("HN_VIRTUAL_KINDS 未选中 vue/uni");
  process.exit(2);
}
const outDir = resolve(process.env.HN_VIRTUAL_OUT || "reports");
mkdirSync(outDir, { recursive: true });
const shots = process.env.HN_VIRTUAL_SHOTS === "1";
const runId = `${engine}${channel ? "-" + channel : ""}`;
const reportPath = resolve(outDir, `virtual-list-shrink-${runId}.json`);

const engineRoot = process.env.HN_PLAYWRIGHT_CORE
  ? dirname(resolve(process.env.HN_PLAYWRIGHT_CORE))
  : dirname(createRequire(import.meta.url).resolve("playwright-core"));
const engineVersion = JSON.parse(readFileSync(resolve(engineRoot, "package.json"), "utf8")).version;
const player = process.env.HN_PLAYWRIGHT_CORE
  ? await import(pathToFileURL(resolve(process.env.HN_PLAYWRIGHT_CORE)).href)
  : await import("playwright-core");

const report = {
  task: "VUNO-BIZ-001",
  acceptance:
    "绘制提交后的两帧内显示新范围有效条目或宿主空态，保持更新前仍有效的滚动位置；无越界回弹和额外 more。",
  startedAt: new Date().toISOString(),
  node: process.version,
  engine,
  channel: channel || null,
  engineVersion,
  uniFixtureBuilt: false,
  results: [],
  checks: [],
  failures: [],
  pageErrors: {},
  shots: [],
};

// ---------------------------------------------------------------------------
// 页面内夹具辅助：Vue 与 uni H5 共用同一组测量/等待函数。
// ---------------------------------------------------------------------------
const PAGE_HELPERS = `
const labels = () => [...document.querySelectorAll(".hx-virtual-item")].map((el) => el.textContent.trim());
const snapshot = () => {
  const host = document.querySelector(".hx-window");
  const node = host ? host.querySelector(".uni-scroll-view > .uni-scroll-view") || host : null;
  const spacer = node ? node.querySelector(".uni-scroll-view-content > *") || node.firstElementChild : null;
  const items = [...document.querySelectorAll(".hx-virtual-item")];
  const style = spacer ? getComputedStyle(spacer) : null;
  const round = (value) => Math.round(value * 1000) / 1000;
  return {
    rows: items.length,
    labels: items.map((el) => el.textContent.trim()),
    top: node ? node.scrollTop : null,
    scrollHeight: node ? node.scrollHeight : null,
    clientHeight: node ? node.clientHeight : null,
    hostHeight: host ? round(host.getBoundingClientRect().height) : null,
    hostEmpty: Boolean(document.querySelector(".host-empty")),
    spacerPadTop: style ? parseFloat(style.paddingTop) : null,
    spacerHeight: spacer ? round(spacer.getBoundingClientRect().height) : null,
    itemHeight: items[0] ? round(items[0].getBoundingClientRect().height) : null,
  };
};
const settle = async (frames = 2) => {
  await nextTick();
  for (let i = 0; i < frames; i += 1) await new Promise((resolve) => requestAnimationFrame(resolve));
  await nextTick();
};
const waitUntil = async (predicate, timeout = 4000) => {
  const start = performance.now();
  while (!predicate()) {
    if (performance.now() - start > timeout) throw new Error("waitUntil timeout after " + timeout + "ms");
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
`;

// ---------------------------------------------------------------------------
// Vue 夹具：与审查报告一致的独立消费方式，路由拦截直接加载已安装的 Vue 包产物。
// ---------------------------------------------------------------------------
const VUE_FIXTURE_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>HnVirtualList shrink fixture</title>
<link rel="stylesheet" href="/css">
<script type="importmap">{"imports":{"vue":"/vue"}}</script>
<style>body{margin:0;font-family:sans-serif}.fixture{padding:8px}</style>
</head>
<body><div id="app"></div><script type="module" src="/main.js"></script></body>
</html>`;

const VUE_FIXTURE_MAIN = `
import { createApp, h, nextTick, reactive } from "/vue";
import { HnVirtualList } from "/ui";

const makeRows = (count, prefix = "记录") =>
  Array.from({ length: count }, (_, i) => ({ key: prefix + i, label: prefix + " " + i }));
const state = reactive({ rows: makeRows(1000), more: false, height: 240, rowHeight: 44, index: undefined });
const calls = [];
let list = null;
let app = null;
function onMore() { calls.push({ length: state.rows.length, at: performance.now() }); }
${PAGE_HELPERS}
function scrollTo(index) { return list && list.scrollTo(index); }
async function unmount() {
  if (app) { app.unmount(); app = null; list = null; }
  await nextTick();
}
async function mount(initial = {}) {
  await unmount();
  state.rows = makeRows(initial.count ?? 1000);
  state.more = initial.more ?? false;
  state.height = initial.height ?? 240;
  state.rowHeight = initial.rowHeight ?? 44;
  state.index = initial.index;
  calls.length = 0;
  app = createApp({
    render: () => h("div", { class: "fixture hx-root" }, [
      h(HnVirtualList, {
        ref: (value) => { list = value; },
        items: state.rows,
        height: state.height,
        rowHeight: state.rowHeight,
        index: state.index,
        more: state.more,
        onMore,
      }),
      state.rows.length === 0 ? h("div", { class: "host-empty" }, "暂无数据") : null,
    ]),
  });
  app.mount("#app");
  await nextTick();
}
window.audit = { state, calls, makeRows, mount, unmount, nextTick, scrollTo, snapshot, settle, waitUntil, sleep, labels };
`;

// ---------------------------------------------------------------------------
// uni H5 夹具：最小 uni-app 页面，经 DCloud 编译器生成真实 scroll-view，加载已安装的 uni 包。
// ---------------------------------------------------------------------------
const UNI_INDEX_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HnVirtualList shrink fixture (uni H5)</title>
</head>
<body style="margin:0">
<div id="app"></div>
<script type="module" src="/src/main.js"></script>
</body>
</html>`;

const UNI_MAIN_JS = `import { createSSRApp } from 'vue'
import App from './App.vue'
export function createApp() {
  return { app: createSSRApp(App) }
}
`;

const UNI_APP_VUE = `<script>
export default {}
</script>
<style>
@import "@vunojs-ui/uni/style.css";
body { margin: 0; background: #fff; }
</style>
`;

const UNI_MANIFEST = {
  name: "virtual-list-fixture",
  appid: "",
  versionName: "0.0.0",
  versionCode: "1",
  vueVersion: "3",
  h5: { router: { mode: "hash" } },
};

const UNI_PAGES_JSON = {
  pages: [
    {
      path: "pages/fixture/index",
      style: { navigationBarTitleText: "virtual-list-fixture" },
    },
  ],
  globalStyle: {
    navigationBarTitleText: "virtual-list-fixture",
    navigationBarTextStyle: "black",
    navigationBarBackgroundColor: "#ffffff",
    backgroundColor: "#ffffff",
  },
};

const UNI_VITE_CONFIG = `import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";

export default defineConfig({
  plugins: [uni()],
  server: { host: "127.0.0.1", fs: { strict: true } },
});
`;

const UNI_PAGE_VUE = `<template>
  <view class="fixture hx-root">
    <HnVirtualList
      v-if="visible"
      ref="list"
      :items="state.rows"
      :height="state.height"
      :row-height="state.rowHeight"
      :index="state.index"
      :more="state.more"
      @more="onMore"
    />
    <view v-if="state.rows.length === 0" class="host-empty">暂无数据</view>
  </view>
</template>
<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import HnVirtualList from "@vunojs-ui/uni/HnVirtualList.vue";

const makeRows = (count, prefix = "记录") =>
  Array.from({ length: count }, (_, i) => ({ key: prefix + i, label: prefix + " " + i }));
const state = reactive({ rows: makeRows(1000), more: false, height: 240, rowHeight: 44, index: undefined });
const visible = ref(true);
const list = ref();
const calls = [];
function onMore() { calls.push({ length: state.rows.length, at: performance.now() }); }
${PAGE_HELPERS}
function scrollTo(index) { return list.value && list.value.scrollTo(index); }
async function unmount() {
  visible.value = false;
  await nextTick();
}
async function mount(initial = {}) {
  visible.value = false;
  await nextTick();
  state.rows = makeRows(initial.count ?? 1000);
  state.more = initial.more ?? false;
  state.height = initial.height ?? 240;
  state.rowHeight = initial.rowHeight ?? 44;
  state.index = initial.index;
  calls.length = 0;
  visible.value = true;
  await nextTick();
}
onMounted(() => {
  window.audit = { state, calls, makeRows, mount, unmount, nextTick, scrollTo, snapshot, settle, waitUntil, sleep, labels };
});
</script>
<style scoped>
.fixture { padding: 8px; }
</style>
`;

// ---------------------------------------------------------------------------
// 页面内验收套件：同一套操作同时跑在 Vue 与 uni H5 上。
// ---------------------------------------------------------------------------
async function suiteInPage() {
  const audit = window.audit;
  const ROW = 44;
  const HEIGHT = 240;
  const close = (a, b) => typeof a === "number" && Number.isFinite(a) && Math.abs(a - b) <= 0.5;
  const same = (a, b) => a.length === b.length && a.every((value, index) => value === b[index]);
  const expectedWindow = (top, row, height, count, prefix = "记录") => {
    const begin = Math.max(0, Math.floor(top / row) - 3);
    const end = Math.min(count, begin + Math.ceil(height / row) + 7);
    const out = [];
    for (let i = begin; i < end; i += 1) out.push(prefix + " " + i);
    return out;
  };
  const scrollNode = () => {
    const host = document.querySelector(".hx-window");
    return host ? host.querySelector(".uni-scroll-view > .uni-scroll-view") || host : null;
  };
  const waitLast = (count) => audit.waitUntil(() => audit.labels().includes("记录 " + (count - 1)), 4000);
  const waitCalls = async (target, timeout = 2200) => {
    try {
      await audit.waitUntil(() => audit.calls.length >= target, timeout);
      return true;
    } catch {
      return false;
    }
  };
  const checks = [];
  const check = (name, ok, detail) => {
    checks.push({ name, ok: Boolean(ok), detail: ok ? undefined : detail });
  };
  const checkWindow = (name, snap, top, row, height, count, prefix = "记录") => {
    const expected = expectedWindow(top, row, height, count, prefix);
    check(name + "/top", close(snap.top, top), { top: snap.top, expected: top });
    check(
      name + "/window",
      snap.rows > 0 && same(snap.labels, expected),
      { labels: snap.labels, expected, top: snap.top, rows: snap.rows },
    );
    check(name + "/scroll-height", close(snap.scrollHeight, count * row), {
      scrollHeight: snap.scrollHeight,
      expected: count * row,
    });
  };
  const groups = [];
  const group = (name, run) => groups.push({ name, run });

  // 1. 100/1000/10000 × splice/替换数组 × 缩到 1 行 / 0 行；两帧内可见、无残留占位空白。
  group("shrink", async () => {
    for (const count of [100, 1000, 10000]) {
      for (const method of ["splice", "replace"]) {
        const tag = `shrink1/${count}/${method}`;
        await audit.mount({ count, more: false });
        audit.scrollTo(count - 1);
        await waitLast(count);
        await audit.settle(2);
        const before = audit.snapshot();
        check(tag + "/before-visible", before.labels.includes("记录 " + (count - 1)), before);
        check(tag + "/before-bottom", close(before.top, count * ROW - HEIGHT), {
          top: before.top,
          expected: count * ROW - HEIGHT,
        });
        if (method === "splice") audit.state.rows.splice(1);
        else audit.state.rows = audit.state.rows.slice(0, 1);
        await audit.nextTick();
        const immediate = audit.snapshot();
        await audit.settle(2);
        const after = audit.snapshot();
        check(tag + "/commit-visible", immediate.rows === 1 && same(immediate.labels, ["记录 0"]), immediate);
        check(tag + "/two-frame-visible", after.rows === 1 && same(after.labels, ["记录 0"]), after);
        check(tag + "/top-zero", close(after.top, 0), after.top);
        check(tag + "/paint-reset", close(after.spacerPadTop, 0) && close(after.spacerHeight, 44), {
          spacerPadTop: after.spacerPadTop,
          spacerHeight: after.spacerHeight,
        });
        check(tag + "/scroll-height", close(after.scrollHeight, HEIGHT), after.scrollHeight);
        check(tag + "/host-not-empty", after.hostEmpty === false, after.hostEmpty);
        check(tag + "/no-more", audit.calls.length === 0, audit.calls.length);

        const ztag = `shrink0/${count}/${method}`;
        await audit.mount({ count, more: false });
        audit.scrollTo(count - 1);
        await waitLast(count);
        await audit.settle(2);
        if (method === "splice") audit.state.rows.splice(0);
        else audit.state.rows = [];
        await audit.nextTick();
        const zimmediate = audit.snapshot();
        await audit.settle(2);
        const zero = audit.snapshot();
        check(ztag + "/commit-empty", zimmediate.rows === 0 && zimmediate.labels.length === 0, zimmediate);
        check(ztag + "/two-frame-empty", zero.rows === 0 && zero.labels.length === 0, zero);
        check(ztag + "/host-empty", zero.hostEmpty === true, zero.hostEmpty);
        check(ztag + "/top-zero", close(zero.top, 0), zero.top);
        check(ztag + "/paint-reset", close(zero.spacerPadTop, 0) && close(zero.spacerHeight, 0), {
          spacerPadTop: zero.spacerPadTop,
          spacerHeight: zero.spacerHeight,
        });
        check(ztag + "/scroll-height", close(zero.scrollHeight, HEIGHT), zero.scrollHeight);
        check(ztag + "/no-more", audit.calls.length === 0, audit.calls.length);
      }
    }
  });

  // 2. 非底部用户滚动位置保留；底部收缩回夹到新上界；替换数组对照。
  group("partial", async () => {
    await audit.mount({ count: 1000, more: false });
    const node = scrollNode();
    node.scrollTop = 440;
    await audit.waitUntil(() => close(audit.snapshot().top, 440) && !audit.labels().includes("记录 0") && audit.labels().includes("记录 19"), 4000);
    await audit.settle(2);
    audit.state.rows.splice(100);
    await audit.settle(2);
    let s = audit.snapshot();
    check("partial/user-440/kept", close(s.top, 440), s.top);
    check("partial/user-440/window", same(s.labels, expectedWindow(440, ROW, HEIGHT, 100)), s.labels);
    check("partial/user-440/scroll-height", close(s.scrollHeight, 4400), s.scrollHeight);
    check("partial/user-440/no-more", audit.calls.length === 0, audit.calls.length);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows.splice(100);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("partial/bottom-100", s, 4160, ROW, HEIGHT, 100);
    check("partial/bottom-100/padding", close(s.spacerPadTop, 91 * ROW), s.spacerPadTop);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows.splice(30);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("partial/bottom-30", s, 1080, ROW, HEIGHT, 30);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(23);
    await audit.waitUntil(() => close(audit.snapshot().top, 1012) && audit.labels().includes("记录 23"), 4000);
    await audit.settle(2);
    audit.state.rows.splice(30);
    await audit.settle(2);
    s = audit.snapshot();
    check("partial/keep-1012/top", close(s.top, 1012), s.top);
    check("partial/keep-1012/window", same(s.labels, expectedWindow(1012, ROW, HEIGHT, 30)), s.labels);
    check("partial/keep-1012/scroll-height", close(s.scrollHeight, 1320), s.scrollHeight);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows = audit.makeRows(100);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("partial/replace-bottom-100", s, 4160, ROW, HEIGHT, 100);

    await audit.mount({ count: 1000, more: false });
    audit.state.rows.splice(100);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("partial/from-top", s, 0, ROW, HEIGHT, 100);
    check("partial/no-more", audit.calls.length === 0, audit.calls.length);
  });

  // 3. height / rowHeight 变化（含最小行高 16 与容器变高、变矮）。
  group("layout", async () => {
    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    let s = audit.snapshot();
    check("layout/height/before-bottom", close(s.top, 43760), s.top);
    audit.state.height = 500;
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("layout/height-500", s, 43500, 44, 500, 1000);
    check("layout/height-500/client-height", close(s.clientHeight, 500), s.clientHeight);
    check("layout/height-500/host-height", close(s.hostHeight, 500), s.hostHeight);
    audit.state.height = 120;
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("layout/height-120", s, 43500, 44, 120, 1000);
    check("layout/height-120/client-height", close(s.clientHeight, 120), s.clientHeight);
    check("layout/height-120/host-height", close(s.hostHeight, 120), s.hostHeight);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rowHeight = 60;
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("layout/row-60", s, 43760, 60, 240, 1000);
    check("layout/row-60/item-height", close(s.itemHeight, 60), s.itemHeight);
    audit.state.rowHeight = 20;
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("layout/row-20", s, 19760, 20, 240, 1000);
    check("layout/row-20/item-height", close(s.itemHeight, 20), s.itemHeight);
    audit.state.rowHeight = 10;
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("layout/row-min16", s, 15760, 16, 240, 1000);
    check("layout/row-min16/item-height", close(s.itemHeight, 16), s.itemHeight);
    check("layout/no-more", audit.calls.length === 0, audit.calls.length);
  });

  // 4. index 定位、scrollTo 合法调用与程序定位后的收缩。
  group("index", async () => {
    await audit.mount({ count: 1000, index: 500, more: false });
    await audit.settle(2);
    let s = audit.snapshot();
    checkWindow("index/initial-500", s, 22000, ROW, HEIGHT, 1000);
    audit.state.rows.splice(100);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/shrink-while-index-500", s, 4160, ROW, HEIGHT, 100);
    audit.scrollTo(50);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/scrollTo-50-after-shrink", s, 2200, ROW, HEIGHT, 100);

    await audit.mount({ count: 1000, more: false });
    await audit.settle(2);
    audit.scrollTo(500);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/scrollTo-500", s, 22000, ROW, HEIGHT, 1000);
    audit.scrollTo(-3);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/scrollTo-negative", s, 0, ROW, HEIGHT, 1000);
    audit.scrollTo(1e9);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/scrollTo-huge", s, 43760, ROW, HEIGHT, 1000);
    audit.scrollTo(0);
    await audit.settle(2);
    audit.scrollTo(500);
    await audit.settle(2);
    audit.scrollTo(500);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/scrollTo-repeat-same", s, 22000, ROW, HEIGHT, 1000);

    // index 很小（target 不随收缩变化）且用户已滚到底部：仍必须由 maxTop 回夹。
    await audit.mount({ count: 1000, index: 5, more: false });
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/initial-5", s, 220, ROW, HEIGHT, 1000);
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows.splice(100);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/small-index-user-bottom-shrink", s, 4160, ROW, HEIGHT, 100);

    await audit.mount({ count: 1000, index: 200, more: false });
    await audit.settle(2);
    audit.state.index = 5;
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/prop-5", s, 220, ROW, HEIGHT, 1000);
    audit.state.index = 200;
    await audit.waitUntil(() => close(audit.snapshot().top, 8800), 4000);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/prop-200", s, 8800, ROW, HEIGHT, 1000);
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows.splice(100);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("index/prop-shrink-clamp", s, 4160, ROW, HEIGHT, 100);
    check("index/no-more", audit.calls.length === 0, audit.calls.length);
  });

  // 5. 数据增长保持用户位置（不跳到底部/顶部）；先缩后涨；同条数数组替换。
  group("growth", async () => {
    await audit.mount({ count: 100, more: false });
    audit.scrollTo(99);
    await waitLast(100);
    await audit.settle(2);
    audit.state.rows = audit.makeRows(1000);
    await audit.settle(2);
    let s = audit.snapshot();
    checkWindow("growth/replace-100-to-1000", s, 4160, ROW, HEIGHT, 1000);

    await audit.mount({ count: 100, more: false });
    audit.scrollTo(99);
    await waitLast(100);
    await audit.settle(2);
    audit.state.rows.push(...audit.makeRows(1000).slice(100));
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("growth/push-100-to-1000", s, 4160, ROW, HEIGHT, 1000);

    await audit.mount({ count: 100, more: false });
    await audit.settle(2);
    audit.state.rows = audit.makeRows(1000);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("growth/from-top", s, 0, ROW, HEIGHT, 1000);

    await audit.mount({ count: 0, more: false });
    await audit.settle(2);
    audit.state.rows = audit.makeRows(1000);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("growth/empty-to-1000", s, 0, ROW, HEIGHT, 1000);
    check("growth/empty-to-1000/host-not-empty", s.hostEmpty === false, s.hostEmpty);

    await audit.mount({ count: 0, more: false });
    await audit.settle(2);
    audit.state.rows = audit.makeRows(1);
    await audit.settle(2);
    s = audit.snapshot();
    check("growth/empty-to-1/visible", s.rows === 1 && same(s.labels, ["记录 0"]), s);
    check("growth/empty-to-1/geometry", close(s.top, 0) && close(s.spacerHeight, 44) && close(s.spacerPadTop, 0), s);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows.splice(1);
    await audit.settle(2);
    s = audit.snapshot();
    check("growth/shrink-to-1-then-grow/after-shrink", s.rows === 1 && same(s.labels, ["记录 0"]) && close(s.top, 0), s);
    audit.state.rows = audit.makeRows(1000);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("growth/shrink-to-1-then-grow/after-grow", s, 0, ROW, HEIGHT, 1000);
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    s = audit.snapshot();
    checkWindow("growth/shrink-to-1-then-grow/scrollTo-bottom", s, 43760, ROW, HEIGHT, 1000);

    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    audit.state.rows = audit.makeRows(1000, "更新");
    await audit.settle(2);
    s = audit.snapshot();
    check("growth/same-count-replace/top", close(s.top, 43760), s.top);
    check(
      "growth/same-count-replace/labels",
      same(s.labels, expectedWindow(43760, ROW, HEIGHT, 1000, "更新")),
      { labels: s.labels, expected: expectedWindow(43760, ROW, HEIGHT, 1000, "更新") },
    );
    check("growth/no-more", audit.calls.length === 0, audit.calls.length);
  });

  // 6. more 触发次数：触底一次、数据更新后再触底/重开去重、收缩不额外补发。
  group("more", async () => {
    await audit.mount({ count: 1000, more: true });
    await audit.sleep(150);
    check("more/initial/not-short-no-fetch", audit.calls.length === 0, audit.calls);
    audit.scrollTo(999);
    let got = await waitCalls(1);
    await audit.sleep(240);
    check("more/at-bottom/once", got && audit.calls.length === 1, audit.calls);

    audit.state.rows.splice(1);
    got = await waitCalls(2);
    await audit.sleep(240);
    check("more/shrink-short/once", got && audit.calls.length === 2, audit.calls);
    let s = audit.snapshot();
    check("more/shrink-short/visible", s.rows === 1 && same(s.labels, ["记录 0"]) && close(s.top, 0), s);

    audit.state.rows = audit.makeRows(1);
    await audit.sleep(240);
    check("more/same-count-replace/no-fetch", audit.calls.length === 2, audit.calls);

    audit.state.rows.splice(0);
    got = await waitCalls(3);
    await audit.sleep(240);
    check("more/shrink-zero/once", got && audit.calls.length === 3, audit.calls);

    audit.state.rows = audit.makeRows(1000);
    await audit.sleep(240);
    check("more/grow-not-short/no-fetch", audit.calls.length === 3, audit.calls);
    s = audit.snapshot();
    check("more/grow-not-short/visible", s.rows > 0 && s.labels.includes("记录 0"), s);

    audit.scrollTo(999);
    got = await waitCalls(4);
    await audit.sleep(240);
    check("more/growth-bottom/once", got && audit.calls.length === 4, audit.calls);

    audit.state.rows.splice(100);
    got = await waitCalls(5);
    await audit.sleep(240);
    check("more/shrink-long-at-bottom/once", got && audit.calls.length === 5, audit.calls);
    s = audit.snapshot();
    checkWindow("more/shrink-long-at-bottom/window", s, 4160, ROW, HEIGHT, 100);

    audit.state.rows = audit.makeRows(100);
    await audit.sleep(240);
    check("more/replace-same-count-at-bottom/no-fetch", audit.calls.length === 5, audit.calls);

    audit.scrollTo(0);
    await audit.sleep(160);
    audit.scrollTo(99);
    got = await waitCalls(6);
    await audit.sleep(240);
    check("more/retry-after-data-update/once", got && audit.calls.length === 6, audit.calls);

    audit.scrollTo(0);
    await audit.sleep(160);
    audit.scrollTo(99);
    got = await waitCalls(7);
    await audit.sleep(240);
    check("more/leave-bottom-rearm/once", got && audit.calls.length === 7, audit.calls);

    // 替换数组收缩的对照：同样只在触底后补发一次。
    await audit.mount({ count: 1000, more: true });
    await audit.sleep(150);
    audit.scrollTo(999);
    got = await waitCalls(1);
    await audit.sleep(240);
    check("more/replace-control/bottom-once", got && audit.calls.length === 1, audit.calls);
    audit.state.rows = audit.makeRows(100);
    got = await waitCalls(2);
    await audit.sleep(240);
    check("more/replace-control/shrink-long-at-bottom-once", got && audit.calls.length === 2, audit.calls);
    s = audit.snapshot();
    checkWindow("more/replace-control/shrink-long-window", s, 4160, ROW, HEIGHT, 100);

    // 空列表挂载自动补拉一次；同条数替换、more 重开不重复；条数变化才推进修订。
    await audit.mount({ count: 0, more: true });
    got = await waitCalls(1);
    await audit.sleep(240);
    check("more/empty/mount-once", got && audit.calls.length === 1, audit.calls);
    audit.state.rows = audit.makeRows(1);
    got = await waitCalls(2);
    await audit.sleep(240);
    check("more/empty/grow-once", got && audit.calls.length === 2, audit.calls);
    audit.state.rows = audit.makeRows(1);
    await audit.sleep(240);
    check("more/empty/same-count-replace-no-fetch", audit.calls.length === 2, audit.calls);
    audit.state.more = false;
    await audit.sleep(100);
    audit.state.more = true;
    await audit.sleep(240);
    check("more/empty/reopen-same-revision-no-fetch", audit.calls.length === 2, audit.calls);
    audit.state.rows.splice(0);
    got = await waitCalls(3);
    await audit.sleep(240);
    check("more/empty/shrink-zero-once", got && audit.calls.length === 3, audit.calls);

    await audit.mount({ count: 0, more: false });
    await audit.sleep(200);
    audit.state.rows = audit.makeRows(1);
    await audit.sleep(200);
    audit.state.height = 400;
    await audit.sleep(200);
    check("more/disabled/no-fetch", audit.calls.length === 0, audit.calls);
  });

  // 7. 收缩后迟到的越界 scroll 事件：渲染与节点都被限制在新上界内。
  group("stale-scroll", async () => {
    await audit.mount({ count: 1000, more: false });
    audit.scrollTo(999);
    await waitLast(1000);
    await audit.settle(2);
    const node = scrollNode();
    const before = audit.snapshot();
    check("stale/before-bottom", close(before.top, 43760), before.top);
    audit.state.rows.splice(100);
    const dispatchedAt = node.scrollTop;
    node.dispatchEvent(new Event("scroll"));
    const syncTop = node.scrollTop;
    await audit.settle(2);
    const after = audit.snapshot();
    check("stale/dispatch-carried-old-offset", close(dispatchedAt, 43760), dispatchedAt);
    check("stale/scroll-handler-clamped-node", syncTop <= 4160.5, { dispatchedAt, syncTop });
    check("stale/final-top", close(after.top, 4160), after.top);
    check(
      "stale/final-window",
      same(after.labels, expectedWindow(4160, ROW, HEIGHT, 100)),
      { labels: after.labels },
    );
    check("stale/no-more", audit.calls.length === 0, audit.calls.length);
  });

  // 8. 卸载清理与重新挂载。
  group("unmount", async () => {
    await audit.mount({ count: 1000, more: true });
    audit.scrollTo(999);
    const got = await waitCalls(1);
    await audit.sleep(220);
    check("unmount/bottom-once", got && audit.calls.length === 1, audit.calls);
    await audit.unmount();
    const atUnmount = audit.calls.length;
    audit.state.height = 400;
    audit.state.rows = audit.makeRows(1);
    await audit.sleep(260);
    check("unmount/removed", document.querySelector(".hx-window") === null, Boolean(document.querySelector(".hx-window")));
    check("unmount/no-more-after", audit.calls.length === atUnmount, { atUnmount, after: audit.calls.length });
    await audit.mount({ count: 100, more: false });
    audit.scrollTo(99);
    await waitLast(100);
    await audit.settle(2);
    const s = audit.snapshot();
    checkWindow("unmount/remount-window", s, 4160, ROW, HEIGHT, 100);
    check("unmount/remount-no-more", audit.calls.length === 0, audit.calls.length);
  });

  // 9. 空态 ↔ 单行。
  group("empty-single", async () => {
    await audit.mount({ count: 0, more: false });
    await audit.settle(2);
    let s = audit.snapshot();
    check("empty/initial/empty", s.rows === 0 && s.labels.length === 0 && s.hostEmpty, s);
    check("empty/initial/geometry", close(s.top, 0) && close(s.scrollHeight, HEIGHT) && close(s.spacerHeight, 0) && close(s.spacerPadTop, 0), s);
    audit.state.rows = audit.makeRows(1);
    await audit.settle(2);
    s = audit.snapshot();
    check("empty/to-single/visible", s.rows === 1 && same(s.labels, ["记录 0"]) && !s.hostEmpty, s);
    check("empty/to-single/geometry", close(s.top, 0) && close(s.scrollHeight, HEIGHT) && close(s.spacerHeight, 44) && close(s.spacerPadTop, 0), s);
    audit.state.rows.splice(0);
    await audit.settle(2);
    s = audit.snapshot();
    check("single/to-empty/empty", s.rows === 0 && s.labels.length === 0 && s.hostEmpty, s);
    check("single/to-empty/geometry", close(s.top, 0) && close(s.scrollHeight, HEIGHT) && close(s.spacerHeight, 0) && close(s.spacerPadTop, 0), s);
    check("empty-single/no-more", audit.calls.length === 0, audit.calls.length);
  });

  const results = [];
  for (const { name, run } of groups) {
    const start = checks.length;
    try {
      await run();
    } catch (error) {
      checks.push({
        name: name + "/exception",
        ok: false,
        detail: String((error && error.stack) || error),
      });
    }
    results.push({ name, checks: checks.slice(start) });
  }
  return results;
}

// ---------------------------------------------------------------------------
// 夹具启动/清理。
// ---------------------------------------------------------------------------
const uniTempPrefix = ".virtual-list-fixture-";

function uniFixtureDir() {
  const base = resolve(lab, "apps/uni");
  // 放在 node_modules 下：即使进程被强杀留下临时目录，也不会被 build/ledger.mjs 当作待审源码。
  const dir = resolve(base, "node_modules", uniTempPrefix + process.pid);
  if (!dir.startsWith(base + sep) || !basename(dir).startsWith(uniTempPrefix)) {
    throw new Error("unexpected uni fixture path: " + dir);
  }
  return { base, dir };
}

function buildUniFixture() {
  const { base, dir } = uniFixtureDir();
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(resolve(dir, "src/pages/fixture"), { recursive: true });
  const manifest = JSON.parse(readFileSync(resolve(base, "package.json"), "utf8"));
  manifest.name = "virtual-list-fixture";
  delete manifest.scripts;
  writeFileSync(resolve(dir, "package.json"), JSON.stringify(manifest, null, 2));
  writeFileSync(resolve(dir, "index.html"), UNI_INDEX_HTML);
  writeFileSync(resolve(dir, "vite.config.js"), UNI_VITE_CONFIG);
  writeFileSync(resolve(dir, "src/main.js"), UNI_MAIN_JS);
  writeFileSync(resolve(dir, "src/App.vue"), UNI_APP_VUE);
  writeFileSync(resolve(dir, "src/manifest.json"), JSON.stringify(UNI_MANIFEST, null, 2));
  writeFileSync(resolve(dir, "src/pages.json"), JSON.stringify(UNI_PAGES_JSON, null, 2));
  writeFileSync(resolve(dir, "src/pages/fixture/index.vue"), UNI_PAGE_VUE);
  const cli = resolve(base, "node_modules/@dcloudio/vite-plugin-uni/bin/uni.js");
  if (!existsSync(cli)) throw new Error("missing uni CLI: " + cli);
  const started = Date.now();
  const built = spawnSync(process.execPath, [cli, "build", "-p", "h5"], {
    cwd: dir,
    env: { ...process.env, NODE_ENV: "production" },
    encoding: "utf8",
    timeout: 240000,
    maxBuffer: 32 * 1024 * 1024,
  });
  const output = `${built.stdout || ""}\n${built.stderr || ""}`;
  if (built.status !== 0) {
    throw new Error(
      "uni H5 fixture build failed (status " + built.status + "): " + output.trim().slice(-3000),
    );
  }
  return { dir, buildMs: Date.now() - started, tail: output.trim().slice(-500) };
}

function cleanupUniFixture(dir) {
  if (!dir) return;
  const { base } = uniFixtureDir();
  if (!dir.startsWith(base + sep) || !basename(dir).startsWith(uniTempPrefix)) return;
  if (process.env.HN_VIRTUAL_KEEP_UNI === "1") {
    console.log("uni fixture kept:", dir);
    return;
  }
  rmSync(dir, { recursive: true, force: true });
}

async function createPage(browser, kind, options = {}) {
  const page = await browser.newPage({ viewport: { width: 900, height: 720 }, locale: "zh-CN" });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  if (kind === "vue") {
    const pkg = resolve(lab, "apps/vue/node_modules/@vunojs-ui/vue");
    const files = {
      "/vue": resolve(lab, "node_modules/vue/dist/vue.esm-browser.prod.js"),
      "/ui": resolve(pkg, "index.js"),
      "/css": resolve(pkg, "style.css"),
    };
    for (const [key, file] of Object.entries(files)) {
      if (!existsSync(file)) throw new Error("missing Vue fixture dependency: " + file);
    }
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol !== "https:" || url.hostname !== "fixture.invalid") return route.abort();
      if (url.pathname === "/") return route.fulfill({ contentType: "text/html", body: VUE_FIXTURE_HTML });
      if (url.pathname === "/main.js") return route.fulfill({ contentType: "text/javascript", body: VUE_FIXTURE_MAIN });
      if (files[url.pathname]) return route.fulfill({ path: files[url.pathname] });
      return route.fulfill({ status: 404, contentType: "text/plain", body: "not found" });
    });
    await page.goto("https://fixture.invalid/");
    await page.waitForFunction(() => Boolean(window.audit));
  } else {
    if (!options.url) throw new Error("missing uni fixture url");
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === "127.0.0.1") return route.continue();
      return route.abort();
    });
    await page.goto(options.url);
    await page.waitForFunction(() => Boolean(window.audit));
  }
  return { page, errors };
}

async function captureEvidence(page, kind, label) {
  if (!shots) return;
  try {
    await page.evaluate(async () => {
      const audit = window.audit;
      await audit.mount({ count: 10000, more: false });
      audit.scrollTo(9999);
      await audit.waitUntil(() => audit.labels().includes("记录 9999"), 4000);
      await audit.settle(2);
    });
    const before = resolve(outDir, `virtual-list-shrink-${kind}-${label}-before.png`);
    await page.screenshot({ path: before });
    report.shots.push(before);
    await page.evaluate(async () => {
      const audit = window.audit;
      audit.state.rows.splice(1);
      await audit.settle(2);
    });
    const after = resolve(outDir, `virtual-list-shrink-${kind}-${label}-after.png`);
    await page.screenshot({ path: after });
    report.shots.push(after);
  } catch (error) {
    report.failures.push({ kind, check: "evidence-screenshot", detail: String(error) });
  }
}

async function runKind(browser, kind) {
  let server;
  let uni;
  let page;
  let errors = [];
  try {
    let url;
    if (kind === "uni") {
      uni = buildUniFixture();
      report.uniFixtureBuilt = true;
      server = await preview({
        root: uni.dir,
        configFile: false,
        build: { outDir: "dist/build/h5" },
        preview: { host: "127.0.0.1", port: 0 },
      });
      url = server.resolvedUrls.local[0];
    }
    const created = await createPage(browser, kind, { url });
    page = created.page;
    errors = created.errors;
    const groups = await page.evaluate(suiteInPage);
    for (const group of groups) {
      const passed = group.checks.filter((item) => item.ok).length;
      console.log(`${kind} ${group.name}: ${passed}/${group.checks.length}`);
      for (const item of group.checks) {
        report.checks.push({ kind, group: group.name, name: item.name, ok: item.ok, detail: item.detail });
        if (!item.ok) {
          report.failures.push({ kind, group: group.name, check: item.name, detail: item.detail });
          console.error(`FAIL ${kind} ${group.name} ${item.name} ${JSON.stringify(item.detail)}`);
        }
      }
      report.results.push({ kind, group: group.name, passed, total: group.checks.length });
    }
    await captureEvidence(page, kind, runId);
  } catch (error) {
    report.failures.push({ kind, check: "suite", detail: String((error && error.stack) || error) });
    console.error(`FAIL ${kind} suite`, error);
  } finally {
    report.pageErrors[kind] = errors.slice();
    if (errors.length) {
      report.failures.push({ kind, check: "pageerror", detail: errors.slice() });
      console.error(`FAIL ${kind} pageerror`, errors);
    }
    if (page) await page.close().catch(() => {});
    if (server) await new Promise((resolveClose) => server.httpServer.close(resolveClose));
    if (uni) cleanupUniFixture(uni.dir);
  }
}

let browser;
try {
  browser = engine === "chromium" ? await player.chromium.launch({ channel }) : await player[engine].launch();
  report.browserVersion = browser.version();
  console.log(`engine ${engine}${channel ? " (" + channel + ")" : ""} ${browser.version()}, playwright-core ${engineVersion}, node ${process.version}`);
  for (const kind of kinds) await runKind(browser, kind);
} catch (error) {
  report.failures.push({ check: "runner", detail: String((error && error.stack) || error) });
  console.error("runner failure", error);
} finally {
  if (browser) await browser.close().catch(() => {});
  report.finishedAt = new Date().toISOString();
  report.passed = report.failures.length === 0 && report.pageErrors && Object.values(report.pageErrors).every((list) => list.length === 0);
  writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`report ${reportPath}`);
  console.log(`checks ${report.checks.filter((item) => item.ok).length}/${report.checks.length}, failures ${report.failures.length}`);
  if (!report.passed) process.exitCode = 1;
}

// Edge:      $env:HN_BROWSER='msedge'; node tests/virtual-list-shrink.mjs
// Firefox:   $env:HN_ENGINE='firefox'; $env:HN_PLAYWRIGHT_CORE='<匹配本机 firefox-1538 的 playwright-core/index.mjs>'; node tests/virtual-list-shrink.mjs
// WebKit:    $env:HN_ENGINE='webkit';  $env:HN_PLAYWRIGHT_CORE='<匹配本机 webkit-2336 的 playwright-core/index.mjs>'; node tests/virtual-list-shrink.mjs
// 可选环境变量：HN_VIRTUAL_KINDS=vue|uni、HN_VIRTUAL_OUT=<输出目录>、HN_VIRTUAL_SHOTS=1（保存 10000→1 前后截图）、HN_VIRTUAL_KEEP_UNI=1（保留临时 uni 夹具）。
