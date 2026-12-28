// VUNO-OPS-002：Vue 宿主与 uni-app H5 宿主的静态加载兜底回归。
// 用法（在 lab 目录）：node tests/boot-fallback.mjs
//   HN_BOOT_KINDS=vue,uni  只跑指定宿主（默认两者都跑；仅用于调试/分步验证）。
// 测试把两宿主构建到系统临时目录，再通过本地静态服务器 + Playwright 加载，
// 不写入 apps/*/dist，也不依赖已构建产物；因此能覆盖当前 index.html 的真实生产构建。
// 覆盖：正常加载两轮（不闪现兜底、挂载后兜底移除且不遮挡）、延迟脚本两轮（慢加载时可见说明与刷新入口，
// 加载完成后消失）、阻断全部 JS 两轮（说明与刷新入口可读、点击确实重新请求当前文档）、
// 以及禁用 JavaScript 时的 <noscript> 兜底（说明与刷新入口，且不重复显示两份说明）。
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync } from "node:fs";
import { readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const labRoot = fileURLToPath(new URL("..", import.meta.url));
const fallbackDelay = 1200; // 与两宿主 index.html 中 #vuno-boot-fallback 的 animation-delay 一致
const slowScriptDelay = 2800;
const viewport = { width: 390, height: 844 };
const kinds = (process.env.HN_BOOT_KINDS || "vue,uni")
  .split(",")
  .map((kind) => kind.trim())
  .filter((kind) => kind === "vue" || kind === "uni");
if (!kinds.length) throw new Error("HN_BOOT_KINDS selected nothing");

function run(command, args, options) {
  const result = spawnSync(command, args, { encoding: "utf8", stdio: "pipe", ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(
      `command failed (${result.status}): ${command} ${args.join(" ")}\n${result.stdout || ""}\n${result.stderr || ""}`,
    );
  }
  return result;
}

function buildHost(kind, outDir) {
  if (kind === "vue") {
    return run(
      process.execPath,
      ["node_modules/vite/bin/vite.js", "build", "--outDir", outDir, "--emptyOutDir"],
      { cwd: join(labRoot, "apps/vue") },
    );
  }
  return run(
    process.execPath,
    ["node_modules/@dcloudio/vite-plugin-uni/bin/uni.js", "build", "-p", "h5"],
    { cwd: join(labRoot, "apps/uni"), env: { ...process.env, UNI_OUTPUT_DIR: outDir } },
  );
}

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

async function serve(root) {
  const server = createServer(async (request, response) => {
    try {
      const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
      if (path.startsWith("//") || path.includes("\\") || path.includes(":")) throw Error("bad path");
      let file = resolve(root, "." + path);
      if (!file.startsWith(resolve(root))) throw Error("outside root");
      const info = await stat(file);
      const target = path.endsWith("/") || info.isDirectory() ? resolve(file, "index.html") : file;
      const body = await readFile(target);
      response.writeHead(200, {
        "Content-Type": mime[extname(target)] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      response.end(body);
    } catch {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("not found");
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}

function isScriptRequest(request) {
  if (request.resourceType() === "script") return true;
  const path = new URL(request.url()).pathname;
  return /\.(?:m?js)$/i.test(path);
}

// 在页面脚本之前记录兜底是否真的“可见过”，用于断言正常加载不闪现。
function watchFallback() {
  window.__boot = { fallbackVisible: false, appearedAt: 0 };
  const started = performance.now();
  const tick = () => {
    const fallback = document.getElementById("vuno-boot-fallback");
    if (fallback && Number.parseFloat(getComputedStyle(fallback).opacity) > 0.5) {
      if (!window.__boot.fallbackVisible) {
        window.__boot.appearedAt = Math.round(performance.now() - started);
      }
      window.__boot.fallbackVisible = true;
    }
    if (performance.now() - started < 20000) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

async function assertFallbackRevealed(page) {
  await page.waitForFunction(
    () => {
      const fallback = document.getElementById("vuno-boot-fallback");
      return fallback && Number.parseFloat(getComputedStyle(fallback).opacity) > 0.5;
    },
    null,
    { timeout: fallbackDelay + 2500 },
  );
}

async function assertReloadLink(page, fallbackScope, url) {
  const link = fallbackScope.getByRole("link", { name: "重新加载" });
  assert.equal(await link.count(), 1, "exactly one reload link");
  assert.equal(await link.getAttribute("href"), "", "reload link uses native href=\"\"");
  assert.equal(await link.evaluate((anchor) => anchor.href), url, "reload link resolves to current URL");
  const box = await link.boundingBox();
  assert(box && box.width > 0 && box.height > 0, "reload link is visible and has a hit box");
  return link;
}

async function assertMounted(page, label) {
  await page.locator("#app .hx-root").first().waitFor({ state: "visible", timeout: 20000 });
  await page.waitForFunction(() => document.querySelectorAll("#app .hx-link").length === 4, null, {
    timeout: 20000,
  });
  assert.equal(
    await page.locator("#vuno-boot-fallback").count(),
    0,
    `${label}: fallback should be removed by the mounted app`,
  );
  // 兜底不能遮挡应用：首个列表链接中心点命中的必须是应用内容。
  const link = page.locator("#app .hx-link").first();
  await link.scrollIntoViewIfNeeded();
  const hit = await link.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const target = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return {
      insideApp: !!target && !!target.closest("#app .hx-root"),
      isFallback: !!target && !!target.closest("#vuno-boot-fallback"),
      tag: target ? target.tagName : null,
    };
  });
  assert(hit.insideApp && !hit.isFallback, `${label}: app content must be clickable: ${JSON.stringify(hit)}`);
}

async function newPage(browser, contextOptions = {}) {
  const context = await browser.newContext({ viewport, locale: "zh-CN", ...contextOptions });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text().slice(0, 200));
  });
  return { context, page, errors };
}

async function normalLoad(browser, url, round) {
  const { context, page, errors } = await newPage(browser);
  try {
    await page.addInitScript(watchFallback);
    await page.goto(url, { waitUntil: "load" });
    await assertMounted(page, `normal round ${round}`);
    await page.waitForTimeout(250);
    const boot = await page.evaluate(() => window.__boot);
    assert.equal(
      boot.fallbackVisible,
      false,
      `normal round ${round}: fallback flashed on a normal load (appeared at ${boot.appearedAt}ms)`,
    );
    assert.deepEqual(errors, [], `normal round ${round}: page errors`);
  } finally {
    await context.close();
  }
}

async function slowLoad(browser, url, round) {
  const { context, page, errors } = await newPage(browser);
  try {
    await page.addInitScript(watchFallback);
    await page.route("**/*", async (route) => {
      if (isScriptRequest(route.request())) {
        await new Promise((done) => setTimeout(done, slowScriptDelay));
      }
      await route.continue();
    });
    await page.goto(url, { waitUntil: "commit" });
    await assertFallbackRevealed(page);
    assert.equal(
      await page.locator("#app .hx-root").count(),
      0,
      `slow round ${round}: app must still be loading while the fallback is visible`,
    );
    const fallback = page.locator("#vuno-boot-fallback");
    const text = await fallback.innerText();
    assert.match(text, /脚本没有加载成功/, "slow load explains the likely failure");
    assert.match(text, /检查网络或浏览器的脚本拦截设置/, "slow load gives a recovery hint");
    await assertReloadLink(page, fallback, url);
    const seen = await page.evaluate(() => window.__boot);
    assert.equal(seen.fallbackVisible, true, "slow load: fallback was sampled as visible");
    assert(
      seen.appearedAt >= fallbackDelay - 200,
      `slow round ${round}: fallback appeared too early (${seen.appearedAt}ms)`,
    );
    await assertMounted(page, `slow round ${round}`);
    assert.deepEqual(errors, [], `slow round ${round}: page errors`);
  } finally {
    await context.close();
  }
}

async function blockedLoad(browser, url, round) {
  const { context, page } = await newPage(browser);
  try {
    let documents = 0;
    page.on("request", (request) => {
      if (request.resourceType() === "document") documents++;
    });
    await page.route("**/*", async (route) => {
      if (isScriptRequest(route.request())) await route.abort("blockedbyclient");
      else await route.continue();
    });
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await assertFallbackRevealed(page);
    const text = await page.locator("#vuno-boot-fallback").innerText();
    assert.match(text, /通常是脚本没有加载成功/, "blocked JS: failure explanation is readable");
    assert.match(text, /检查网络或浏览器的脚本拦截设置/, "blocked JS: recovery hint is readable");
    assert.equal(
      await page.locator("#app .hx-root").count(),
      0,
      `blocked round ${round}: app must not mount without scripts`,
    );
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      `blocked round ${round}: fallback must not overflow 390px`,
    );
    const link = await assertReloadLink(page, page.locator("#vuno-boot-fallback"), url);
    // 恢复入口是原生链接：在 JS 被阻断时点击仍应重新请求当前文档，并再次给出说明。
    const before = documents;
    const navigated = page.waitForEvent("framenavigated", { predicate: (frame) => frame === page.mainFrame() });
    await link.click();
    await navigated;
    await page.waitForLoadState("domcontentloaded");
    assert(documents > before, `blocked round ${round}: reload link must request the document again`);
    assert.equal(new URL(page.url()).href, url, "blocked round: reload stays on the same URL");
    await assertFallbackRevealed(page);
    assert.match(await page.locator("#vuno-boot-fallback").innerText(), /重新加载/);
  } finally {
    await context.close();
  }
}

async function noJavaScript(browser, url) {
  const { context, page } = await newPage(browser, { javaScriptEnabled: false });
  try {
    await page.goto(url, { waitUntil: "load" });
    const noscript = page.locator("#app noscript p");
    await noscript.waitFor({ state: "visible" });
    const text = await noscript.innerText();
    assert.match(text, /当前浏览器已禁用 JavaScript/, "noscript explains the disabled script state");
    assert.match(text, /重新加载/, "noscript keeps the reload entry");
    assert.equal(await page.locator("#app noscript a").getAttribute("href"), "", "noscript reload uses href=\"\"");
    assert.equal(await page.locator("#app noscript a").evaluate((anchor) => anchor.href), url);
    // 禁用 JS 时只显示 noscript 说明，延迟显现的脚本失败说明被隐藏，避免重复两份文案。
    assert.equal(
      await page.locator("#vuno-boot-fallback").isVisible(),
      false,
      "no-JS: the generic script-failure fallback should be hidden by the noscript style",
    );
    assert.equal(await page.locator("#app .hx-root").count(), 0);
  } finally {
    await context.close();
  }
}

const work = mkdtempSync(join(tmpdir(), "vuno-boot-"));
const browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
const failures = [];
try {
  console.log("chrome", browser.version());
  for (const kind of kinds) {
    const outDir = join(work, kind);
    let server;
    try {
      const started = Date.now();
      buildHost(kind, outDir);
      server = await serve(outDir);
      console.log(`${kind}: built to temp in ${Date.now() - started}ms, serving ${server.url}`);
      for (const round of [1, 2]) {
        await normalLoad(browser, server.url, round);
        console.log(`${kind}: normal load round ${round} passed (no fallback flash, unmounted, not covering)`);
        await slowLoad(browser, server.url, round);
        console.log(`${kind}: delayed scripts round ${round} passed (fallback visible, then removed)`);
        await blockedLoad(browser, server.url, round);
        console.log(`${kind}: all scripts blocked round ${round} passed (text, reload link, reload request)`);
      }
      await noJavaScript(browser, server.url);
      console.log(`${kind}: JavaScript disabled noscript fallback passed`);
    } catch (error) {
      failures.push(`${kind}: ${error.stack || error}`);
      console.error(`${kind}: FAILED\n${error.stack || error}`);
    } finally {
      if (server) await new Promise((done) => server.server.close(done));
    }
  }
} finally {
  await browser.close();
  await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}
if (failures.length) {
  console.error(`\n${failures.length} host(s) failed:\n` + failures.join("\n\n"));
  process.exitCode = 1;
} else {
  console.log(`boot fallback checks passed for: ${kinds.join(", ")} (2 normal + 2 delayed + 2 blocked rounds + no-JS each)`);
}
