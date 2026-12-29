// VunoJS v1.2.0 运行时内置使用统计验收（默认开启、浏览器公开站点、每日一次、可退出）。
// 运行：在 lab 目录执行 `node tests/usage-report.mjs`（需先 pnpm run build + ./build/clients.ps1）。
// 全程拦截 https://www.vunojs.com 与 http://localhost 的请求，不访问真实网络，不写入生产统计。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(labRoot, "package.json"), "utf8"));
const source = readFileSync(join(labRoot, "packages/components/usage-report.ts"), "utf8");
const brand = readFileSync(join(labRoot, "packages/components/brand-console.ts"), "utf8");
const endpoint = "https://www.vunojs.com/api/usage/report";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (message) => console.log("[usage-report] " + message);

assert.match(source, new RegExp('const REPORT_VERSION = "' + pkg.version.replaceAll(".", "\\.") + '"'), "REPORT_VERSION 必须等于当前包版本");
assert.ok(source.includes('const ENDPOINT = "' + endpoint + '"'), "上报端点错误");
assert.match(source, /navigator\.sendBeacon/, "缺少 sendBeacon");
assert.match(source, /navigator\.webdriver/, "自动化浏览器应跳过上报");
assert.match(source, /vunojs-usage-report/, "缺少 meta 退出开关");
assert.match(source, /__VUNOJS_USAGE_REPORT__/, "缺少全局退出开关");
assert.ok(brand.includes('import "./usage-report";'), "brand-console 必须引入 usage-report");
assert.ok(brand.includes("VunoJS v" + pkg.version + " · 官网：VunoJS.com"), "品牌标识版本必须与包版本一致");

const installedVue = resolve(labRoot, "apps/vue/node_modules/@vunojs-ui/vue");
const installedUni = resolve(labRoot, "apps/uni/node_modules/@vunojs-ui/uni");
const vueManifest = JSON.parse(readFileSync(join(installedVue, "package.json"), "utf8"));
const uniManifest = JSON.parse(readFileSync(join(installedUni, "package.json"), "utf8"));
assert.equal(vueManifest.version, pkg.version, "已安装 Vue 包版本必须等于源码版本");
assert.equal(uniManifest.version, pkg.version, "已安装 uni 包版本必须等于源码版本");
for (const [label, manifest] of [["vue", vueManifest], ["uni", uniManifest]]) {
  assert.ok(manifest.sideEffects.includes("./usage-report.ts"), label + " sideEffects 必须包含 ./usage-report.ts");
  assert.ok(manifest.files.includes("usage-report.ts") || manifest.files.includes("index.js"), label + " 必须携带上报代码");
}
assert.ok(readFileSync(join(installedVue, "index.js"), "utf8").includes(endpoint), "Vue 包 index.js 未包含上报端点（可能被摇树）");
log("静态检查通过：版本 " + pkg.version + "、sideEffects、安装包入口与退出开关");

// 构建一个只引入 HnButton 的消费端探针，验证单组件路径也包含上报副作用。
const entryId = "virtual:usage-report-vue-probe";
const resolvedEntry = "\0" + entryId;
const result = await build({
  root: resolve(labRoot, "apps/vue"),
  configFile: false,
  logLevel: "error",
  plugins: [
    {
      name: "usage-report-probe",
      resolveId(id) {
        if (id === entryId) return resolvedEntry;
      },
      load(id) {
        if (id !== resolvedEntry) return;
        return [
          'import { HnButton } from "@vunojs-ui/vue";',
          'globalThis.__usageReportProbeReady = !!HnButton;',
        ].join("\n");
      },
    },
  ],
  build: {
    write: false,
    minify: false,
    rollupOptions: {
      input: entryId,
      output: {
        format: "iife",
        name: "UsageReportProbe",
        inlineDynamicImports: true,
        entryFileNames: "usage-report-probe.js",
      },
    },
  },
});
const outputs = Array.isArray(result) ? result : [result];
const chunk = outputs.flatMap((item) => item.output).find((item) => item.type === "chunk");
assert(chunk, "探针构建没有输出 chunk");
assert.ok(chunk.code.includes("__usageReportProbeReady"), "探针缺少挂载标记");
assert.ok(chunk.code.includes(endpoint), "单组件消费端构建产物未包含上报端点（可能被摇树）");
const probeCode = chunk.code;

const player = await import("playwright-core");
let browser;
try {
  browser = await player.chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
} catch {
  browser = await player.chromium.launch();
}

function html(extraHead = "") {
  return '<!doctype html><html><head><meta charset="utf-8">' + extraHead + '</head><body><div id="app"></div><script src="/usage-report-probe.js"></script></body></html>';
}

async function makeContext() {
  const context = await browser.newContext({ locale: "zh-CN" });
  // 默认自动化浏览器 webdriver=true 会被上报器跳过；这里模拟真实用户浏览器。
  await context.addInitScript(() => {
    try {
      Object.defineProperty(Navigator.prototype, "webdriver", { configurable: true, get: () => false });
    } catch {
      try { Object.defineProperty(navigator, "webdriver", { configurable: true, get: () => false }); } catch {}
    }
  });
  return context;
}

async function runPage(context, origin, extraHead = "", reports = []) {
  const page = await context.newPage();
  await page.route(origin + "/**", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.pathname === "/api/usage/report") {
      reports.push({ method: request.method(), body: request.postData() || "" });
      await route.fulfill({ status: 202, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: '{"ok":true}' });
    } else if (url.pathname === "/usage-report-probe.js") {
      await route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: probeCode });
    } else {
      await route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html(extraHead) });
    }
  });
  await page.goto(origin + "/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => globalThis.__usageReportProbeReady === true, null, { timeout: 8000 });
  await sleep(900);
  return page;
}

try {
  // 1) 正常站点：默认上报一次，内容只包含 site/version
  {
    const context = await makeContext();
    const reports = [];
    const page = await runPage(context, "https://www.vunojs.com", "", reports);
    assert.equal(reports.length, 1, "正常站点应上报 1 次，实际 " + reports.length);
    assert.equal(reports[0].method, "POST");
    const payload = JSON.parse(reports[0].body);
    assert.deepEqual(payload, { site: "www.vunojs.com", version: pkg.version }, "上报内容应只包含 site/version");
    log("正常站点上报: " + reports[0].body);

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => globalThis.__usageReportProbeReady === true, null, { timeout: 8000 });
    await sleep(700);
    assert.equal(reports.length, 1, "同一浏览器同一天不应重复上报");
    log("同日重复加载: 0 次新增上报");
    await context.close();
  }

  // 2) meta 退出
  {
    const context = await makeContext();
    const reports = [];
    await runPage(context, "https://www.vunojs.com", '<meta name="vunojs-usage-report" content="off">', reports);
    assert.equal(reports.length, 0, "meta=off 时不应上报");
    log("meta=vunojs-usage-report off: 不上报");
    await context.close();
  }

  // 3) 全局开关退出（在库加载前设置）
  {
    const context = await makeContext();
    await context.addInitScript(() => { globalThis.__VUNOJS_USAGE_REPORT__ = false; });
    const reports = [];
    await runPage(context, "https://www.vunojs.com", "", reports);
    assert.equal(reports.length, 0, "__VUNOJS_USAGE_REPORT__=false 时不应上报");
    log("全局开关 false: 不上报");
    await context.close();
  }

  // 4) 本地开发域名不上报
  {
    const context = await makeContext();
    const reports = [];
    await runPage(context, "http://localhost", "", reports);
    assert.equal(reports.length, 0, "localhost 开发环境不应上报");
    log("localhost: 不上报");
    await context.close();
  }
} finally {
  await browser.close();
}

console.log("USAGE REPORT OK");
