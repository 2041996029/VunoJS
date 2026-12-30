// VUNO-PERF-001：HnTable 100 / 1000 / 10000 行整表挂载实测（非虚拟行）。
// 口径与审查 evidence/business/performance.json 的 table 模式一致：
// Chrome（默认通道）、1280×900、1 列、本地静态生产构建、每个 n 连续 3 次、CDP
// Performance 指标；记录挂载耗时 ms、两帧耗时、DOM 总数、数据行数、高度与脚本/布局耗时。
// 运行：pnpm --dir lab run perf:table（结果写入 lab/reports/table-perf.json）。
// 不参与 pnpm run verify（耗时且依赖本机 Chrome）；docs/performance.md 记录本轮结果。
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import os from "node:os";
import assert from "node:assert/strict";
import { build, preview } from "vite";
import vue from "@vitejs/plugin-vue";
import { chromium } from "playwright-core";

const lab = resolve(".");
const tempRoot = resolve(lab, "apps/vue/.table-perf");
const outDir = resolve(lab, "test-results/table-perf-dist");
mkdirSync(resolve(lab, "reports"), { recursive: true });

const installed = JSON.parse(
  readFileSync(resolve(lab, "apps/vue/node_modules/@vunojs-ui/vue/package.json"), "utf8"),
);
const labVersion = JSON.parse(readFileSync(resolve(lab, "package.json"), "utf8")).version;
assert.equal(
  installed.version,
  labVersion,
  "需先安装当前版本 tgz（./build/clients.ps1）：apps/vue 安装 " + installed.version + "，源码 " + labVersion,
);

const harness = {
  "index.html": [
    "<!doctype html>",
    '<html lang="zh-CN"><head><meta charset="utf-8"><link rel="icon" href="data:,"><title>HnTable perf</title></head>',
    '<body style="margin:0"><div id="app"></div><script type="module" src="./main.js"></script></body></html>',
  ].join("\n"),
  "main.js": [
    'import { createApp } from "vue";',
    'import App from "./App.vue";',
    'createApp(App).mount("#app");',
    "",
  ].join("\n"),
  "App.vue": [
    "<script setup>",
    'import { nextTick, ref } from "vue";',
    'import { HnTable } from "@vunojs-ui/vue";',
    'import "@vunojs-ui/vue/style.css";',
    "const rows = ref([]);",
    'const columns = [{ key: "name", label: "项目" }];',
    "window.__perf = {",
    "  async render(n) {",
    "    rows.value = [];",
    "    await nextTick();",
    "    const start = performance.now();",
    "    rows.value = Array.from({ length: n }, (_, i) => ({",
    '      id: String(i), key: String(i), label: "项目" + i, name: "项目" + i,',
    "    }));",
    "    await nextTick();",
    "    const height = document.body.offsetHeight;",
    "    const ms = performance.now() - start;",
    "    return {",
    "      ms,",
    "      height,",
    '      nodes: document.querySelectorAll("*").length,',
    '      count: document.querySelectorAll(".hx-tr:not(.hx-head)").length,',
    "    };",
    "  },",
    "};",
    "</script>",
    "<template>",
    '  <main style="padding:12px"><HnTable v-if="rows.length" label="数据" :columns="columns" :rows="rows" /></main>',
    "</template>",
    "",
  ].join("\n"),
};

const result = {
  time: new Date().toISOString(),
  node: process.version,
  cpu: os.cpus()[0]?.model,
  memory: os.totalmem(),
  os: os.release(),
  framework: installed.version,
  browser: null,
  mode: "table",
  columns: 1,
  rows: [100, 1000, 10000],
  repeats: 3,
  perf: [],
  summary: {},
  errors: [],
};

let browser;
let server;
try {
  rmSync(tempRoot, { recursive: true, force: true });
  mkdirSync(tempRoot, { recursive: true });
  for (const [name, content] of Object.entries(harness))
    writeFileSync(resolve(tempRoot, name), content);
  await build({
    root: tempRoot,
    configFile: false,
    plugins: [vue()],
    logLevel: "warn",
    build: { outDir, emptyOutDir: true, assetsInlineLimit: 0 },
  });
  server = await preview({
    root: tempRoot,
    configFile: false,
    build: { outDir },
    preview: { host: "127.0.0.1", port: 0 },
  });
  browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
  result.browser = browser.version();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.on("pageerror", (error) => result.errors.push(["runtime", String(error)]));
  page.on("console", (message) => {
    if (message.type() === "error") result.errors.push(["console", message.text()]);
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => window.__perf);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Performance.enable");
  const metrics = async () =>
    Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
  for (let repeat = 1; repeat <= result.repeats; repeat++) {
    for (const n of result.rows) {
      await cdp.send("HeapProfiler.collectGarbage");
      const before = await metrics();
      const out = await page.evaluate(async (count) => {
        const start = performance.now();
        const measured = await window.__perf.render(count);
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        return { ...measured, twoFrames: performance.now() - start };
      }, n);
      const after = await metrics();
      const row = {
        repeat,
        n,
        ms: out.ms,
        twoFrames: out.twoFrames,
        height: out.height,
        nodes: out.nodes,
        count: out.count,
        scriptMs: (after.ScriptDuration - before.ScriptDuration) * 1000,
        layoutMs: (after.LayoutDuration - before.LayoutDuration) * 1000,
      };
      result.perf.push(row);
      assert.equal(row.count, n, "HnTable 应整表挂载 " + n + " 行（当前非虚拟行）");
      console.log("table", n, "repeat", repeat, "ms", Number(row.ms.toFixed(1)), "nodes", row.nodes);
    }
  }
  for (const n of result.rows) {
    const rows = result.perf.filter((row) => row.n === n);
    const pick = (key) => rows.map((row) => row[key]).sort((a, b) => a - b);
    result.summary[n] = {
      ms: pick("ms").map((value) => Number(value.toFixed(1))),
      twoFrames: pick("twoFrames").map((value) => Number(value.toFixed(1))),
      nodes: rows[0].nodes,
      domRows: rows[0].count,
      height: rows[0].height,
    };
  }
  assert.deepEqual(result.errors, []);
} catch (error) {
  result.errors.push(["script", String(error)]);
  console.error(error);
  process.exitCode = 1;
} finally {
  writeFileSync(resolve(lab, "reports/table-perf.json"), JSON.stringify(result, null, 2) + "\n");
  if (browser) await browser.close().catch(() => {});
  if (server) server.httpServer.close();
  rmSync(tempRoot, { recursive: true, force: true });
  if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });
}
