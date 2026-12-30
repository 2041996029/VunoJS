// VunoJS 运行时使用统计验收（v1.2.1 加固：默认开启、默认只报公开后缀主机且非“私有域豁免”、
// 宿主声明 strict 模式仅允许显式主机清单、fetch 显式请求策略、2xx 成功后才按 origin/UTC 日去重、
// 失败下次加载重试、披露与计量口径）。
//
// 运行：在 lab 目录执行 `node tests/usage-report.mjs`
// 前置：`pnpm run build` 并把当前 tgz 安装到 apps/vue 与 apps/uni（见 tests/AGENTS.md 与 lab/README.md）。
// 全程拦截所有请求（context.route("**/*")），只响应合成页面与合成上报端点，不访问真实网络、
// 不向生产端点发送任何请求。浏览器使用 Chrome（HN_BROWSER 可覆盖）或 Playwright 自带 Chromium。
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(labRoot, "package.json"), "utf8"));
const source = readFileSync(join(labRoot, "packages/components/usage-report.ts"), "utf8");
const brand = readFileSync(join(labRoot, "packages/components/brand-console.ts"), "utf8");
const endpoint = "https://www.vunojs.com/api/usage/report";
const STORAGE_KEY = "vunojs-usage-reported";
const DAY1 = Date.UTC(2026, 11, 30, 12, 0, 0); // 2026-12-30T12:00:00Z
const DAY1_KEY = "2026-12-30";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (message) => console.log("[usage-report] " + message);

/* ============================ 静态检查（源码与安装包） ============================ */

assert.match(source, new RegExp('const REPORT_VERSION = "' + pkg.version.replaceAll(".", "\\.") + '"'), "REPORT_VERSION 必须等于当前包版本");
assert.ok(source.includes('const ENDPOINT = "' + endpoint + '"'), "上报端点错误");
assert.ok(source.includes("__VUNOJS_USAGE_REPORT_HOSTS__"), "缺少显式私有主机允许清单（window）");
assert.ok(source.includes("vunojs-usage-report-hosts"), "缺少显式私有主机允许清单（meta）");
assert.ok(source.includes("__VUNOJS_USAGE_REPORT_MODE__"), "缺少宿主声明的严格模式（window）");
assert.ok(source.includes("vunojs-usage-report-mode"), "缺少宿主声明的严格模式（meta）");
assert.match(source, /isStrictMode/, "缺少严格模式判定函数");
assert.ok(source.includes("isPublicSuffixHostname"), "缺少公开后缀主机判定（公开后缀不等同公有部署）");
assert.match(source, /SPECIAL_USE_SUFFIXES/, "缺少特殊用途后缀拒绝清单");
for (const suffix of ["internal", "local", "localhost", "test", "example", "invalid", "home", "corp", "lan", "intranet", "private", "arpa", "onion"]) {
  assert.ok(source.includes('"' + suffix + '"'), "特殊用途后缀拒绝清单缺少 " + suffix);
}
assert.match(source, /PUBLIC_TLD_SOURCE/, "缺少公开 TLD 清单");
{
  const tldBlock = source.match(/const PUBLIC_TLD_SOURCE =([\s\S]*?);\nconst PUBLIC_TLDS/);
  assert.ok(tldBlock, "无法解析 PUBLIC_TLD_SOURCE");
  const tldWords = new Set(tldBlock[1].replace(/["+\s]/g, " ").trim().split(/\s+/));
  assert.ok(tldWords.size > 1000, "公开 TLD 清单应涵盖 IANA 根区全量公开 TLD，实际 " + tldWords.size);
  for (const tld of ["com", "org", "net", "dev", "app", "de", "jp", "uk", "cn", "co", "io", "ai", "xn--fiqs8s"]) {
    assert.ok(tldWords.has(tld), "公开 TLD 清单缺少 " + tld);
  }
  for (const forbidden of ["arpa", "internal", "local", "localhost", "test", "example", "invalid", "home", "corp", "lan", "intranet", "private", "onion"]) {
    assert.ok(!tldWords.has(forbidden), "特殊用途后缀不应进入公开 TLD 清单: " + forbidden);
  }
  assert.ok(!source.includes("__TLD_LIST__"), "TLD 清单占位符未替换");
}
assert.ok(!/navigator\.sendBeacon/.test(source), "不应再使用 navigator.sendBeacon");
assert.match(source, /fetch\(ENDPOINT,\s*\{[\s\S]*?mode:\s*"cors"[\s\S]*?credentials:\s*"omit"[\s\S]*?referrerPolicy:\s*"no-referrer"[\s\S]*?keepalive:\s*true/, "fetch 必须显式声明 mode=cors、credentials=omit、referrerPolicy=no-referrer、keepalive=true");
assert.match(source, /response\.ok\s*!==\s*true/, "必须仅在 2xx（response.ok）成功后写入当日标记");
assert.match(source, /navigator\.webdriver/, "自动化浏览器应跳过上报");
assert.match(source, /globalPrivacyControl/, "缺少 GPC 退出");
assert.match(source, /doNotTrack/, "缺少 DNT 退出");
assert.match(source, /vunojs-usage-report/, "缺少 meta 退出开关");
assert.match(source, /__VUNOJS_USAGE_REPORT__/, "缺少全局退出开关");
assert.ok(brand.includes('import "./usage-report";'), "brand-console 必须引入 usage-report");
assert.ok(brand.includes("VunoJS v" + pkg.version + " · 官网：VunoJS.com"), "品牌标识版本必须与包版本一致");

const installedVue = resolve(labRoot, "apps/vue/node_modules/@vunojs-ui/vue");
const installedUni = resolve(labRoot, "apps/uni/node_modules/@vunojs-ui/uni");
const vueManifest = JSON.parse(readFileSync(join(installedVue, "package.json"), "utf8"));
const uniManifest = JSON.parse(readFileSync(join(installedUni, "package.json"), "utf8"));
assert.equal(vueManifest.version, pkg.version, "已安装 Vue 包版本必须等于源码版本（先运行 pnpm run build 并安装当前 tgz）");
assert.equal(uniManifest.version, pkg.version, "已安装 uni 包版本必须等于源码版本（先运行 pnpm run build 并安装当前 tgz）");
for (const [label, manifest] of [["vue", vueManifest], ["uni", uniManifest]]) {
  assert.ok(manifest.sideEffects.includes("./usage-report.ts"), label + " sideEffects 必须包含 ./usage-report.ts");
  assert.ok(manifest.files.includes("usage-report.ts") || manifest.files.includes("index.js"), label + " 必须携带上报代码");
}
const installedVueCode = readFileSync(join(installedVue, "index.js"), "utf8");
assert.ok(installedVueCode.includes(endpoint), "Vue 包 index.js 未包含上报端点（可能被摇树）");
assert.ok(!/navigator\.sendBeacon/.test(installedVueCode), "安装包不应再包含 navigator.sendBeacon");
assert.ok(installedVueCode.includes("__VUNOJS_USAGE_REPORT_MODE__"), "Vue 包 index.js 未包含严格模式实现");
const installedUniCode = readFileSync(join(installedUni, "usage-report.ts"), "utf8");
assert.match(installedUniCode, /credentials:\s*"omit"/, "uni 包 usage-report.ts 未包含加固后的 fetch 策略");
assert.ok(installedUniCode.includes("__VUNOJS_USAGE_REPORT_MODE__"), "uni 包 usage-report.ts 未包含严格模式实现");
assert.ok(installedUniCode.includes("vunojs-usage-report-mode"), "uni 包 usage-report.ts 未包含严格模式 meta 名");
log("静态检查通过：版本 " + pkg.version + "、公开 TLD/特殊后缀、fetch 策略、无 sendBeacon、退出开关、strict 模式与安装包");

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
          "globalThis.__usageReportProbeReady = !!HnButton;",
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
assert.ok(!chunk.code.includes("sendBeacon"), "单组件消费端构建产物不应包含 sendBeacon");
assert.ok(chunk.code.includes("__VUNOJS_USAGE_REPORT_MODE__"), "单组件消费端构建产物未包含严格模式实现");
assert.match(chunk.code, /credentials:\s*"omit"/, "构建产物缺少 credentials: omit");
assert.match(chunk.code, /referrerPolicy:\s*"no-referrer"/, "构建产物缺少 referrerPolicy: no-referrer");
assert.match(chunk.code, /keepalive:\s*true/, "构建产物缺少 keepalive: true");
assert.match(chunk.code, /mode:\s*"cors"/, "构建产物缺少 mode: cors");
const probeCode = chunk.code;
log("探针构建通过：单组件引入路径包含加固后的上报代码（" + probeCode.length + " 字节）");

/* ============================ 浏览器拦截夹具 ============================ */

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

// 页面级固定时间：用于确定性的 UTC 日期与跨日测试（浏览器本地时区设为 Asia/Shanghai）。
function installFixedDate({ fixedNow }) {
  const RealDate = Date;
  class FixedDate extends RealDate {
    constructor(...args) {
      if (args.length === 0) super(fixedNow);
      else super(...args);
    }
    static now() {
      return fixedNow;
    }
  }
  globalThis.Date = FixedDate;
}

async function makeContext(options = {}) {
  const context = await browser.newContext({
    locale: "zh-CN",
    serviceWorkers: "block",
    timezoneId: options.timezoneId || "Asia/Shanghai",
  });
  // 默认自动化浏览器 webdriver=true 会被上报器跳过；这里模拟真实用户浏览器。
  // 同时记录 sendBeacon 调用次数（应为 0），并按需模拟 DNT/GPC/存储禁用/退出配置。
  await context.addInitScript(
    ({ webdriver, dnt, gpc, windowDnt, allowHosts, disableStorage, reportOff, mode }) => {
      try {
        Object.defineProperty(Navigator.prototype, "webdriver", { configurable: true, get: () => webdriver });
      } catch {}
      if (dnt !== undefined) {
        try {
          Object.defineProperty(Navigator.prototype, "doNotTrack", { configurable: true, get: () => dnt });
        } catch {}
      }
      if (gpc !== undefined) {
        try {
          Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { configurable: true, get: () => gpc });
        } catch {}
      }
      if (windowDnt !== undefined) {
        try {
          Object.defineProperty(window, "doNotTrack", { configurable: true, get: () => windowDnt });
        } catch {}
      }
      if (allowHosts !== undefined) globalThis.__VUNOJS_USAGE_REPORT_HOSTS__ = allowHosts;
      if (reportOff) globalThis.__VUNOJS_USAGE_REPORT__ = false;
      if (mode !== undefined) globalThis.__VUNOJS_USAGE_REPORT_MODE__ = mode;
      if (disableStorage) {
        try {
          Object.defineProperty(Storage.prototype, "getItem", { configurable: true, value() { throw new Error("storage disabled (fixture)"); } });
          Object.defineProperty(Storage.prototype, "setItem", { configurable: true, value() { throw new Error("storage disabled (fixture)"); } });
        } catch {}
      }
      globalThis.__sendBeaconCalls = 0;
      try {
        Object.defineProperty(Navigator.prototype, "sendBeacon", {
          configurable: true,
          value() {
            globalThis.__sendBeaconCalls += 1;
            return true;
          },
        });
      } catch {}
    },
    {
      webdriver: options.webdriver === undefined ? false : options.webdriver,
      dnt: options.dnt,
      gpc: options.gpc,
      windowDnt: options.windowDnt,
      allowHosts: options.allowHosts,
      mode: options.mode,
      disableStorage: options.disableStorage === true,
      reportOff: options.reportOff === true,
    },
  );
  return context;
}

/**
 * 为 context 安装全量拦截路由并返回会话对象。
 * - 任何到真实上报端点的请求都由 behavior 合成响应（从不访问真实网络）。
 * - 已知合成 origin 的页面请求返回探针 HTML；其它任何请求一律 abort 并记入 unexpected。
 */
function createSession(context, options = {}) {
  const reports = [];
  const unexpected = [];
  const known = new Set();
  let behavior = options.behavior || (() => ({ status: 202 }));

  context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.href === endpoint) {
      const headers = await request.allHeaders();
      const entry = {
        method: request.method(),
        url: request.url(),
        body: request.postData() || "",
        contentType: headers["content-type"] || "",
        origin: headers.origin || "",
        referer: headers.referer || "",
        cookie: headers.cookie || "",
        userAgentPresent: Boolean(headers["user-agent"]),
      };
      reports.push(entry);
      let decision;
      try {
        decision = await behavior(reports.length, entry);
      } catch {
        decision = { status: 500 };
      }
      if (decision && decision.abort) {
        await route.abort("failed");
        return;
      }
      const status = (decision && decision.status) || 202;
      const responseHeaders = { "Access-Control-Allow-Origin": "*" };
      if (decision && decision.headers) Object.assign(responseHeaders, decision.headers);
      await route.fulfill({
        status,
        contentType: "application/json",
        headers: responseHeaders,
        body: JSON.stringify({ ok: status >= 200 && status < 300 }),
      });
      return;
    }
    if (url.pathname === "/usage-report-probe.js") {
      await route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: probeCode });
      return;
    }
    if (known.has(url.origin)) {
      if (url.pathname === "/favicon.ico") {
        await route.fulfill({ status: 204, body: "" });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        headers: options.referrerPolicy ? { "Referrer-Policy": options.referrerPolicy } : {},
        body: html(options.head || ""),
      });
      return;
    }
    unexpected.push(request.url());
    await route.abort("blockedbyclient");
  });

  return {
    reports,
    unexpected,
    setBehavior(next) {
      behavior = next;
    },
    async open(origin, openOptions = {}) {
      const base = new URL(origin);
      const target = base.origin + (openOptions.path || "/");
      known.add(base.origin);
      const page = openOptions.page || (await context.newPage());
      if (openOptions.fixedNow !== undefined) await page.addInitScript(installFixedDate, { fixedNow: openOptions.fixedNow });
      await page.goto(target, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => globalThis.__usageReportProbeReady === true, null, { timeout: 8000 });
      await sleep(openOptions.settle === undefined ? 450 : openOptions.settle);
      return page;
    },
  };
}

async function reload(page) {
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => globalThis.__usageReportProbeReady === true, null, { timeout: 8000 });
  await sleep(450);
}

async function stored(page) {
  return page.evaluate((key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }, STORAGE_KEY);
}

async function waitUntil(predicate, timeoutMs, label) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await predicate()) return;
    await sleep(50);
  }
  throw new Error("等待超时: " + label);
}

try {
  /* ===================== 1) 默认公开域上报 + 正文/元数据约束 + 同日去重 ===================== */
  {
    const context = await makeContext();
    // 合成端点域 Cookie 与站点 Cookie：credentials: omit 时两者都不应随上报请求发送。
    await context.addCookies([
      { name: "vunojs_synthetic_endpoint", value: "endpoint-fixture", url: "https://www.vunojs.com", secure: true, sameSite: "Lax" },
      { name: "vunojs_synthetic_site", value: "site-fixture", url: "https://shop.example.com", secure: true, sameSite: "Lax" },
    ]);
    // 宿主页面故意下发宽松的 Referrer-Policy: unsafe-url，验证请求级 no-referrer 覆盖。
    const session = createSession(context, { referrerPolicy: "unsafe-url" });
    const page = await session.open("https://shop.example.com", { path: "/synthetic-path", fixedNow: DAY1 });
    assert.equal(session.reports.length, 1, "公开域名应上报 1 次，实际 " + session.reports.length);
    const entry = session.reports[0];
    assert.equal(entry.method, "POST");
    assert.equal(entry.url, endpoint);
    assert.match(entry.contentType, /^text\/plain/i, "请求应为 text/plain 简单请求");
    const payload = JSON.parse(entry.body);
    assert.deepEqual(payload, { site: "shop.example.com", version: pkg.version }, "请求正文应只包含 site/version");
    assert.deepEqual(Object.keys(payload).sort(), ["site", "version"], "请求正文字段只能是 site/version");
    assert.equal(entry.cookie, "", "credentials: omit 时不应携带 Cookie（含端点域 Cookie），实际: " + entry.cookie);
    assert.equal(entry.referer, "", "referrerPolicy: no-referrer 时不应携带 Referer（即使宿主为 unsafe-url），实际: " + entry.referer);
    assert.equal(entry.origin, "https://shop.example.com", "浏览器仍会发送 Origin 传输元数据（已在披露中说明）");
    assert.equal(entry.userAgentPresent, true, "浏览器仍会发送 User-Agent 传输元数据（已在披露中说明）");
    assert.equal(await page.evaluate(() => globalThis.__sendBeaconCalls), 0, "不应调用 sendBeacon");
    assert.equal(await stored(page), DAY1_KEY, "2xx 成功后应写入 UTC 当日标记");
    assert.equal(session.unexpected.length, 0, "不应有未被拦截的请求: " + session.unexpected.join(", "));
    log("公开域上报 1 次；正文仅 site/version；Cookie 与 Referer 未随请求；sendBeacon 0 次；Origin/UA 仍在传输层");

    await reload(page);
    assert.equal(session.reports.length, 1, "同 origin 同 UTC 日重载不应重复上报");
    log("同 origin 同日重载：0 次新增上报（存储值 " + (await stored(page)) + "）");
    await context.close();
  }

  /* ===================== 1b) 公开后缀上的私有部署默认上报（当前明确口径，非“私有域豁免”） ===================== */
  {
    const context = await makeContext();
    const session = createSession(context);
    // corp-app.example.com 是仅内网可达的私有部署主机，但末级为公开 TLD .com。
    // 客户端只能识别“公开后缀”，无法识别部署性质，因此默认上报完整主机名与版本。
    // 该断言固定当前披露口径；企业不得据此认为“私有部署自动不上报”。
    const page = await session.open("https://corp-app.example.com", { fixedNow: DAY1 });
    assert.equal(session.reports.length, 1, "公开后缀上的私有部署主机默认应上报 1 次，实际 " + session.reports.length);
    assert.deepEqual(
      JSON.parse(session.reports[0].body),
      { site: "corp-app.example.com", version: pkg.version },
      "公开后缀私有主机默认上报完整主机名与版本（口径：公开后缀 ≠ 公有部署）",
    );
    assert.equal(await stored(page), DAY1_KEY, "公开后缀私有主机成功后写入当日标记");
    assert.equal(await page.evaluate(() => globalThis.__sendBeaconCalls), 0, "不应调用 sendBeacon");
    assert.equal(session.unexpected.length, 0, "不应有未被拦截的请求: " + session.unexpected.join(", "));
    log("公开后缀私有部署默认上报（口径记录）：corp-app.example.com → site 完整主机名 + version；只有非公开后缀才默认豁免");
    await context.close();
  }

  /* ===================== 2) 退出开关兼容：meta / window / DNT / GPC / webdriver ===================== */
  {
    const cases = [
      ["meta=off", { head: '<meta name="vunojs-usage-report" content="off">' }],
      ["meta=false", { head: '<meta name="vunojs-usage-report" content="false">' }],
      ["meta=0", { head: '<meta name="vunojs-usage-report" content="0">' }],
      ["window.__VUNOJS_USAGE_REPORT__=false", { context: { reportOff: true } }],
      ["DNT=1", { context: { dnt: "1" } }],
      ["window.doNotTrack=1", { context: { windowDnt: "1" } }],
      ["GPC=true", { context: { gpc: true } }],
      ["webdriver=true", { context: { webdriver: true } }],
    ];
    for (const [label, testCase] of cases) {
      const context = await makeContext(testCase.context || {});
      const session = createSession(context, { head: testCase.head || "" });
      const page = await session.open("https://optout.example.com", { fixedNow: DAY1, settle: 350 });
      assert.equal(session.reports.length, 0, label + " 时不应上报");
      assert.equal(await stored(page), null, label + " 时不应写入当日标记");
      assert.equal(await page.evaluate(() => globalThis.__sendBeaconCalls), 0, label + " 时不应调用 sendBeacon");
      await context.close();
    }
    log("退出兼容通过：" + cases.length + " 种退出/跳过条件均 0 请求、0 标记、0 次 sendBeacon");

    // 关闭开关优先于显式私有主机允许清单。
    const context = await makeContext({ allowHosts: ["app.corp.internal"] });
    const session = createSession(context, { head: '<meta name="vunojs-usage-report" content="off">' });
    await session.open("https://app.corp.internal", { fixedNow: DAY1, settle: 350 });
    assert.equal(session.reports.length, 0, "meta=off 应优先于显式主机允许清单");
    await context.close();
    log("meta=off 优先于显式主机允许清单：0 请求");
  }

  /* ===================== 2b) 公开后缀主机 + 库执行前关闭（meta off / 引入前脚本 window false） ===================== */
  {
    // session.open 会等待 __usageReportProbeReady === true，确认库脚本确已执行；
    // 以下关闭配置均写在库脚本执行之前，验证“关闭配置先于首次库执行”。
    const cases = [
      ["<head> meta=off（位于库脚本之前）", { head: '<meta name="vunojs-usage-report" content="off">' }],
      ["引入库前的内联脚本 window.__VUNOJS_USAGE_REPORT__=false", { head: "<script>window.__VUNOJS_USAGE_REPORT__ = false;</script>" }],
      ["页面脚本执行前的全局变量 false（addInitScript）", { context: { reportOff: true } }],
    ];
    for (const [label, testCase] of cases) {
      const context = await makeContext(testCase.context || {});
      const session = createSession(context, { head: testCase.head || "" });
      const page = await session.open("https://corp-app.example.com", { fixedNow: DAY1, settle: 350 });
      assert.equal(session.reports.length, 0, label + "：公开后缀主机应 0 请求");
      assert.equal(await stored(page), null, label + "：不应写入当日标记");
      assert.equal(await page.evaluate(() => globalThis.__sendBeaconCalls), 0, label + "：不应调用 sendBeacon");
      assert.equal(session.unexpected.length, 0, "不应有未被拦截的请求: " + session.unexpected.join(", "));
      await context.close();
    }
    log("加载前关闭（公开后缀主机 corp-app.example.com）：meta off / 内联脚本 window false / init 脚本 false 共 3 种均 0 请求、0 标记、0 次 sendBeacon");
  }

  /* ===================== 3) 非公开/特殊/未知主机不上报 ===================== */
  {
    const context = await makeContext();
    const session = createSession(context);
    const skipped = [
      ["localhost", "http://localhost"],
      ["localhost 子域", "https://app.localhost"],
      ["IPv4 回环", "http://127.0.0.1"],
      ["IPv6 回环", "http://[::1]"],
      ["IPv4 私网", "https://192.168.1.10"],
      ["单标签主机", "https://inventory"],
      [".internal", "https://dev.example.internal"],
      [".local", "https://printer.local"],
      [".test", "https://app.test"],
      [".example（末级 TLD）", "https://app.example"],
      [".invalid", "https://app.invalid"],
      [".home", "https://portal.home"],
      [".corp", "https://intra.corp"],
      [".lan", "https://nas.lan"],
      [".intranet", "https://wiki.intranet"],
      [".private", "https://vault.private"],
      [".arpa", "https://1.0.0.10.in-addr.arpa"],
      [".onion", "https://example.onion"],
      ["未知 TLD", "https://shop.example.notarealtld"],
      ["两位未知 TLD", "https://portal.example.zz"],
    ];
    for (const [label, origin] of skipped) {
      try {
        const page = await session.open(origin, { fixedNow: DAY1, settle: 260 });
        assert.equal(await stored(page), null, label + " 不应写入当日标记");
        await page.close();
      } catch (error) {
        throw new Error("跳过用例 " + label + " (" + origin + ") 导航失败: " + (error && error.message ? error.message : error));
      }
    }
    await sleep(250);
    assert.equal(session.reports.length, 0, "以下主机不应上报: " + skipped.map((x) => x[0]).join(", "));
    assert.equal(session.unexpected.length, 0, "不应有未被拦截的请求: " + session.unexpected.join(", "));
    log("非公开主机跳过通过：" + skipped.length + " 类（localhost/IPv4/IPv6/单标签/13 个特殊后缀/未知 TLD）0 请求");
    await context.close();
  }

  /* ===================== 4) 公网 ccTLD / IDN 可上报 ===================== */
  {
    const context = await makeContext();
    const session = createSession(context);
    const origins = [
      "https://shop.example.co.jp",
      "https://www.example.com.cn",
      "https://example.de",
      "https://example.co.uk",
      "https://xn--fsqu00a.xn--fiqs8s",
    ];
    for (const origin of origins) await session.open(origin, { fixedNow: DAY1 });
    assert.equal(session.reports.length, origins.length, "公网 ccTLD/IDN 应各上报 1 次，实际 " + session.reports.length);
    const sites = session.reports.map((item) => JSON.parse(item.body).site).sort();
    assert.deepEqual(
      sites,
      ["example.co.uk", "example.de", "shop.example.co.jp", "www.example.com.cn", "xn--fsqu00a.xn--fiqs8s"].sort(),
      "公网 ccTLD 上报的 site 应为完整 hostname",
    );
    assert.equal(session.unexpected.length, 0, "不应有未被拦截的请求: " + session.unexpected.join(", "));
    log("公网 ccTLD/IDN 上报通过：" + origins.join("、"));
    await context.close();
  }

  /* ===================== 5) 显式私有主机允许清单（window 与 meta） ===================== */
  {
    const context = await makeContext({ allowHosts: ["app.corp.internal", "INVENTORY", "portal.lan."] });
    const session = createSession(context);
    await session.open("https://app.corp.internal", { fixedNow: DAY1 });
    await session.open("https://inventory", { fixedNow: DAY1 });
    await session.open("https://portal.lan", { fixedNow: DAY1 });
    await session.open("https://other.corp.internal", { fixedNow: DAY1, settle: 300 });
    assert.equal(session.reports.length, 3, "显式允许清单应精确放行 3 个主机（归一化大小写/末尾点），未列出的私有域仍跳过");
    assert.deepEqual(
      session.reports.map((item) => JSON.parse(item.body).site).sort(),
      ["app.corp.internal", "inventory", "portal.lan"],
      "显式允许的私有主机上报 site 应为原 hostname",
    );
    await context.close();
    log("显式私有主机（window 清单，精确匹配 + 大小写/末尾点归一化）：3 次接收，未列出私有域 0 次");

    const metaContext = await makeContext();
    const metaSession = createSession(metaContext, {
      head: '<meta name="vunojs-usage-report-hosts" content="wiki.intranet, app.private.lan">',
    });
    await metaSession.open("https://wiki.intranet", { fixedNow: DAY1 });
    await metaSession.open("https://app.private.lan", { fixedNow: DAY1 });
    await metaSession.open("https://other.intranet", { fixedNow: DAY1, settle: 300 });
    assert.equal(metaSession.reports.length, 2, "meta 主机允许清单应精确放行 2 个主机");
    assert.deepEqual(
      metaSession.reports.map((item) => JSON.parse(item.body).site).sort(),
      ["app.private.lan", "wiki.intranet"],
    );
    await metaContext.close();
    log("显式私有主机（meta 清单）：2 次接收，未列出私有域 0 次");
  }

  /* ===================== 5b) 宿主声明的严格模式（strict）：仅显式允许清单主机上报 ===================== */
  {
    // 5b-1) window 声明 strict + window 允许清单：清单内公开主机上报，未列出公开域/私有域 0 请求。
    const windowContext = await makeContext({ mode: "strict", allowHosts: ["shop.example.com"] });
    const windowSession = createSession(windowContext);
    const listedPage = await windowSession.open("https://shop.example.com", { fixedNow: DAY1 });
    const unlistedPage = await windowSession.open("https://unlisted.example.com", { fixedNow: DAY1, settle: 300 });
    const privatePage = await windowSession.open("https://app.corp.internal", { fixedNow: DAY1, settle: 300 });
    assert.equal(windowSession.reports.length, 1, "strict（window）仅清单内主机上报 1 次，实际 " + windowSession.reports.length);
    assert.deepEqual(
      JSON.parse(windowSession.reports[0].body),
      { site: "shop.example.com", version: pkg.version },
      "strict（window）应上报清单内主机完整主机名与版本",
    );
    assert.equal(await stored(listedPage), DAY1_KEY, "strict 清单内主机成功后写入当日标记");
    assert.equal(await stored(unlistedPage), null, "strict 未列出的公开后缀主机不应写入当日标记");
    assert.equal(await stored(privatePage), null, "strict 未列出的私有主机不应写入当日标记");
    assert.equal(await listedPage.evaluate(() => globalThis.__sendBeaconCalls), 0, "strict 模式不应调用 sendBeacon");
    assert.equal(windowSession.unexpected.length, 0, "不应有未被拦截的请求: " + windowSession.unexpected.join(", "));
    await windowContext.close();
    log("strict（window）通过：仅允许清单内的 shop.example.com 上报 1 次；未列出公开域 unlisted.example.com 与私有域 app.corp.internal 均 0 请求");

    // 5b-2) meta 声明 strict + meta 允许清单（content 值大小写不敏感）。
    const metaContext = await makeContext();
    const metaSession = createSession(metaContext, {
      head:
        '<meta name="vunojs-usage-report-mode" content="Strict">' +
        '<meta name="vunojs-usage-report-hosts" content="portal.example.org, app.corp.internal">',
    });
    const portalPage = await metaSession.open("https://portal.example.org", { fixedNow: DAY1 });
    await metaSession.open("https://app.corp.internal", { fixedNow: DAY1 });
    const otherPublicPage = await metaSession.open("https://other.example.org", { fixedNow: DAY1, settle: 300 });
    assert.equal(metaSession.reports.length, 2, "strict（meta）应仅放行清单内 2 个主机，实际 " + metaSession.reports.length);
    assert.deepEqual(
      metaSession.reports.map((item) => JSON.parse(item.body).site).sort(),
      ["app.corp.internal", "portal.example.org"],
      "strict（meta）上报的 site 应为清单内主机",
    );
    assert.equal(await stored(portalPage), DAY1_KEY, "strict（meta）清单内主机成功后写入当日标记");
    assert.equal(await stored(otherPublicPage), null, "strict（meta）未列出公开后缀主机不应写入当日标记");
    await metaContext.close();
    log("strict（meta，content=Strict）通过：清单内 portal.example.org 与 app.corp.internal 上报 2 次；未列出公开域 0 请求");

    // 5b-3) 关闭开关优先于严格模式与允许清单（meta off / window false）。
    {
      const context = await makeContext({ mode: "strict", allowHosts: ["shop.example.com"] });
      const session = createSession(context, { head: '<meta name="vunojs-usage-report" content="off">' });
      const page = await session.open("https://shop.example.com", { fixedNow: DAY1, settle: 350 });
      assert.equal(session.reports.length, 0, "strict 模式下 meta=off 仍应优先：0 请求");
      assert.equal(await stored(page), null, "strict + meta=off 不应写入当日标记");
      await context.close();
    }
    {
      const context = await makeContext({ mode: "strict", allowHosts: ["shop.example.com"], reportOff: true });
      const session = createSession(context);
      const page = await session.open("https://shop.example.com", { fixedNow: DAY1, settle: 350 });
      assert.equal(session.reports.length, 0, "strict 模式下 window false 仍应优先：0 请求");
      assert.equal(await stored(page), null, "strict + window false 不应写入当日标记");
      await context.close();
    }
    log("strict 关闭优先通过：meta=off / window false 时即使主机在清单内也 0 请求、0 标记");

    // 5b-4) 清单精确匹配：子域、把清单主机当作前缀拼接的公开主机、以及其它公开主机均不上报。
    {
      const context = await makeContext({ mode: "strict", allowHosts: ["app.corp.internal"] });
      const session = createSession(context);
      const page = await session.open("https://app.corp.internal", { fixedNow: DAY1 });
      await session.open("https://sub.app.corp.internal", { fixedNow: DAY1, settle: 300 });
      await session.open("https://app.corp.internal.example.com", { fixedNow: DAY1, settle: 300 });
      await session.open("https://other.example.com", { fixedNow: DAY1, settle: 300 });
      assert.equal(session.reports.length, 1, "strict 清单仅精确匹配：子域/前缀拼接/未列出公开域不应上报，实际 " + session.reports.length);
      assert.equal(JSON.parse(session.reports[0].body).site, "app.corp.internal", "strict 精确匹配只上报清单主机本身");
      assert.equal(await stored(page), DAY1_KEY, "精确匹配的清单主机成功后写入当日标记");
      await context.close();
    }
    log("strict 精确匹配通过：仅 app.corp.internal 上报 1 次；sub.app.corp.internal、app.corp.internal.example.com、other.example.com 均 0 请求");

    // 5b-5) strict 但未配置允许清单：公开后缀主机也不上报。
    {
      const context = await makeContext({ mode: "strict" });
      const session = createSession(context);
      const page = await session.open("https://shop.example.com", { fixedNow: DAY1, settle: 300 });
      assert.equal(session.reports.length, 0, "strict 模式未配置允许清单时，公开后缀主机应 0 请求");
      assert.equal(await stored(page), null, "strict 模式未配置允许清单时不应写入当日标记");
      await context.close();
    }
    log("strict 空清单通过：公开后缀主机 shop.example.com 0 请求、0 标记");

    // 5b-6) 任一来源声明 strict 即启用；缺省/其他值保持当前行为。
    {
      const context = await makeContext({ mode: "default" });
      const session = createSession(context, { head: '<meta name="vunojs-usage-report-mode" content="strict">' });
      const page = await session.open("https://unlisted.example.com", { fixedNow: DAY1, settle: 300 });
      assert.equal(session.reports.length, 0, "window 非 strict、meta 为 strict 时应启用严格模式：未列出公开域 0 请求");
      assert.equal(await stored(page), null, "任一来源声明 strict 时未列出主机不应写入当日标记");
      await context.close();
    }
    {
      const context = await makeContext({ mode: "default" });
      const session = createSession(context);
      const page = await session.open("https://shop.example.com", { fixedNow: DAY1 });
      await session.open("https://app.corp.internal", { fixedNow: DAY1, settle: 300 });
      assert.equal(session.reports.length, 1, "mode 非 strict（缺省/其他值）应保持当前行为：公开后缀上报、非公开后缀不上报");
      assert.equal(JSON.parse(session.reports[0].body).site, "shop.example.com", "非 strict 模式只上报公开后缀主机");
      assert.equal(await stored(page), DAY1_KEY, "非 strict 模式公开后缀主机成功后写入当日标记");
      await context.close();
    }
    log("strict 触发条件通过：任一来源声明 strict 即启用；其他值保持当前行为（公开后缀上报、非公开后缀不上报）");
  }

  /* ===================== 6) 失败不标记、下次加载重试（503/429/500/网络/CORS） ===================== */
  {
    const failures = [
      ["503", () => ({ status: 503 })],
      ["429", () => ({ status: 429, headers: { "Retry-After": "60" } })],
      ["500", () => ({ status: 500 })],
      ["网络失败（fetch reject）", () => ({ abort: true })],
      // 注：Playwright 的 route.fulfill 不施加 CORS 拦截，无法用合成响应稳定模拟“CORS 缺失”；
      // 真实浏览器中 CORS 失败会使 fetch reject，与“网络失败”路径一致（不写标记、下次重试）。
    ];
    let index = 0;
    for (const [label, failure] of failures) {
      index += 1;
      const context = await makeContext();
      const session = createSession(context, {
        behavior: (attempt) => (attempt === 1 ? failure() : { status: 202 }),
      });
      const origin = "https://fail-" + index + ".example.org";
      const page = await session.open(origin, { fixedNow: DAY1 });
      assert.equal(session.reports.length, 1, label + "：首次加载应尝试 1 次");
      assert.equal(await stored(page), null, label + "：失败不应写入当日标记");
      await reload(page);
      assert.equal(session.reports.length, 2, label + "：重载应重试（第 2 次 2xx）");
      assert.equal(await stored(page), DAY1_KEY, label + "：重试成功后才写入当日标记");
      await reload(page);
      assert.equal(session.reports.length, 2, label + "：成功后同日不再重复上报");
      assert.equal(session.unexpected.length, 0, "不应有未被拦截的请求: " + session.unexpected.join(", "));
      await context.close();
      log(label + "：首次不标记；重载重试并在 2xx 后标记；成功后不再重复（尝试 2 次 / 成功接收 2 次）");
    }
  }

  /* ===================== 7) 跨协议 / 跨端口 / 多 origin 分别计数 ===================== */
  {
    const context = await makeContext();
    const session = createSession(context);
    const origins = [
      "https://multi.example.org",
      "http://multi.example.org",
      "https://multi.example.org:8443",
      "https://other.example.net",
    ];
    const pages = [];
    for (const origin of origins) pages.push(await session.open(origin, { fixedNow: DAY1 }));
    assert.equal(session.reports.length, 4, "协议/端口/子域不同即不同 origin，应分别接收，实际 " + session.reports.length);
    assert.deepEqual(
      session.reports.map((item) => JSON.parse(item.body).site),
      ["multi.example.org", "multi.example.org", "multi.example.org", "other.example.net"],
      "同一 hostname 在 http/https/自定义端口上各计一次；site 只含 hostname（不含端口/协议）",
    );
    for (const page of pages) assert.equal(await stored(page), DAY1_KEY, "每个 origin 各自写入当日标记");
    await reload(pages[0]);
    await reload(pages[1]);
    assert.equal(session.reports.length, 4, "各 origin 已成功后同日重载不应新增");
    log("跨协议/端口/多 origin：http + https + 自定义端口 + 另一主机 = 4 次成功接收（同一主机名计 3 次）");
    await context.close();
  }

  /* ===================== 8) UTC 跨日（浏览器本地为 Asia/Shanghai） ===================== */
  {
    const context = await makeContext({ timezoneId: "Asia/Shanghai" });
    const session = createSession(context);
    const origin = "https://utc.example.org";
    // 2026-12-30T23:59:50Z：Asia/Shanghai 本地已是 2026-12-31 07:59，UTC 日仍为 12-30。
    const page1 = await session.open(origin, { fixedNow: Date.UTC(2026, 11, 30, 23, 59, 50) });
    assert.equal(session.reports.length, 1, "UTC 12-30 首次应上报");
    assert.equal(await stored(page1), "2026-12-30", "去重日应按 UTC 日期（而非本地日期）记录");
    await page1.close();

    // 2026-12-31T00:00:10Z：跨过 UTC 日界，应重新上报。
    const page2 = await session.open(origin, { fixedNow: Date.UTC(2026, 11, 31, 0, 0, 10) });
    assert.equal(session.reports.length, 2, "UTC 跨日后应再次上报");
    assert.equal(await stored(page2), "2026-12-31", "跨日后应写入新的 UTC 日期");
    await reload(page2);
    assert.equal(session.reports.length, 2, "新 UTC 日内重载不应重复");
    log("UTC 跨日通过：12-30T23:59:50Z 记 2026-12-30；12-31T00:00:10Z 重新上报并记 2026-12-31（本地时区 Asia/Shanghai）");
    await context.close();
  }

  /* ===================== 9) 并发标签页：无跨标签锁，成功后同日去重 ===================== */
  {
    const context = await makeContext();
    let releaseGate;
    const gate = new Promise((resolveGate) => {
      releaseGate = resolveGate;
    });
    const session = createSession(context, {
      behavior: async (attempt) => {
        // 等两个标签页都发出请求后再一起返回 2xx，稳定复现“同时读到空存储”的并发窗口。
        if (attempt >= 2) releaseGate();
        await Promise.race([gate, sleep(3000)]);
        return { status: 202 };
      },
    });
    const origin = "https://concurrent.example.org";
    const [page1, page2] = await Promise.all([
      session.open(origin, { fixedNow: DAY1, settle: 700 }),
      session.open(origin, { fixedNow: DAY1, settle: 700 }),
    ]);
    await waitUntil(() => session.reports.length >= 2, 5000, "两个并发标签页均应发出请求");
    await sleep(300);
    assert.equal(session.reports.length, 2, "并发标签页冷启动可各发送一次（无跨标签锁），实际 " + session.reports.length);
    assert.equal(await stored(page1), DAY1_KEY, "标签页 1 成功后写入当日标记");
    assert.equal(await stored(page2), DAY1_KEY, "标签页 2 成功后写入当日标记");
    await reload(page1);
    await reload(page2);
    assert.equal(session.reports.length, 2, "两个标签页成功接收后，同 origin 同日不再新增");
    log("并发：两个标签页同时冷启动各成功接收 1 次（共 2 次，无跨标签锁）；之后同 origin 同日去重生效");
    await context.close();
  }

  /* ===================== 10) 存储禁用：仍上报但无法去重（已披露） ===================== */
  {
    const context = await makeContext({ disableStorage: true });
    const session = createSession(context);
    const page = await session.open("https://nostorage.example.org", { fixedNow: DAY1 });
    assert.equal(session.reports.length, 1, "存储禁用时仍应上报 1 次");
    await reload(page);
    assert.equal(session.reports.length, 2, "存储禁用无法去重：每次加载可再成功 1 次，服务端按成功接收计数");
    log("存储禁用：每次加载各成功 1 次（无法去重，计入成功接收次数；已在披露中说明）");
    await context.close();
  }

  /* ===================== 11) sendBeacon 不可用 / fetch 不可用 ===================== */
  {
    const context = await makeContext();
    await context.addInitScript(() => {
      try {
        Object.defineProperty(Navigator.prototype, "sendBeacon", { configurable: true, value: undefined });
      } catch {}
    });
    const session = createSession(context);
    await session.open("https://beaconless.example.org", { fixedNow: DAY1 });
    assert.equal(session.reports.length, 1, "sendBeacon 不可用时仍通过 fetch 上报 1 次");
    await context.close();
    log("sendBeacon 不可用：fetch 正常上报 1 次");
  }
  {
    const context = await makeContext();
    await context.addInitScript(() => {
      try {
        Object.defineProperty(window, "fetch", { configurable: true, value: undefined });
      } catch {}
    });
    const session = createSession(context);
    const page = await session.open("https://nofetch.example.org", { fixedNow: DAY1, settle: 350 });
    assert.equal(session.reports.length, 0, "fetch 不可用时应直接跳过（不回退 sendBeacon）");
    assert.equal(await stored(page), null, "fetch 不可用时不应写入当日标记");
    assert.equal(await page.evaluate(() => globalThis.__sendBeaconCalls), 0, "fetch 不可用时不应调用 sendBeacon");
    await context.close();
    log("fetch 不可用：跳过上报（0 请求、0 标记、sendBeacon 0 次）");
  }
} finally {
  await browser.close();
}

console.log("USAGE REPORT OK");
