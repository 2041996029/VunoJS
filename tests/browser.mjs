import { createProject } from "./forms.mjs";
import { checkList } from "./list.mjs";
import { checkContent } from "./content.mjs";
import { checkDashboard } from "./dashboard.mjs";
import { checkRecords } from "./records.mjs";
import { checkAccount } from "./account.mjs";
import {checkTemplates} from "./templates.mjs";
import { checkCatalog } from "./catalog.mjs";
import { verifyUnmount } from "./unmount.mjs";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { components } from "../build/registry.mjs";
import { getStage, resetStage, setStage } from "./stage.mjs";
import { fill } from "./wait.mjs";
mkdirSync("reports", { recursive: true });
mkdirSync("reports/traces", { recursive: true });
mkdirSync("reports/diagnostics", { recursive: true });
async function checkChevron(button, label) {
  const box = await button.boundingBox();
  const icon = button.locator(".hx-chevron");
  const rect = await icon.boundingBox();
  // Firefox 在亚像素布局下会返回 16.00003 这类值；0.05px 内视为同一尺寸。
  assert(Math.abs(rect.width - 16) <= 0.05, "icon width " + rect.width);
  assert(Math.abs(rect.height - 16) <= 0.05, "icon height " + rect.height);
  assert(Math.abs(rect.y + rect.height / 2 - box.y - box.height / 2) <= 0.5);
  assert.equal(
    await icon.evaluate((el) => getComputedStyle(el, "::before").borderRightWidth),
    "2px",
  );
  assert.doesNotMatch(await button.innerText(), /[⌄‹›∧∨<>]/);
  if (label) {
    assert.equal(await button.getAttribute("aria-label"), label);
    assert.equal(box.width, box.height);
    assert(Math.abs(rect.x + rect.width / 2 - box.x - box.width / 2) <= 0.5);
  }
}
const results = [];
const failures = [];
const runId = new Date().toISOString().replace(/[:.]/g, "-");
const startedAt = new Date().toISOString();
const startedMs = Date.now();
// 失败诊断：trace + 截图 + JSON（阶段、URL、错误、控制台、可一键复跑命令）。
// 通过时 trace 立即删除，只保留失败证据，避免每次门禁堆积大文件。
const keepTrace = process.env.HN_TRACE !== "0";
// 默认仍用 Chrome；跨浏览器复验可用 HN_ENGINE=firefox|webkit 指定引擎。
// 已安装的浏览器若与当前 playwright-core 版本不匹配，可用 HN_PLAYWRIGHT_CORE
// 指向本机匹配版本的 index.mjs（路径不进仓库，缺失时直接报错）。
const engine = process.env.HN_ENGINE || "chromium";
const player = process.env.HN_PLAYWRIGHT_CORE
  ? await import(pathToFileURL(process.env.HN_PLAYWRIGHT_CORE).href)
  : await import("playwright-core");
if (!player[engine]) throw new Error("unknown HN_ENGINE: " + engine);
const browser =
  engine === "chromium"
    ? await player.chromium.launch({ channel: process.env.HN_BROWSER || "chrome" })
    : await player[engine].launch();
console.log("engine", engine, browser.version());
const kinds = (process.env.HN_KINDS || "vue,uni").split(",").filter((kind) => kind === "vue" || kind === "uni");
const widths = (process.env.HN_WIDTHS || "1440,760,759,390,320").split(",").map(Number).filter((n) => n > 0);
if (!kinds.length || !widths.length) throw new Error("HN_KINDS / HN_WIDTHS selected nothing");
try {
  await verifyUnmount(browser);
  for (const kind of kinds) {
    const root = "apps/" + kind;
    const pack = root + "/node_modules/@vunojs-ui/" + kind;
    const hashes = JSON.parse(readFileSync(pack + "/sources.json", "utf8"));
    const sources = readdirSync("packages/components").filter((name) =>
      /\.(vue|ts|scss)$/.test(name),
    );
    assert.deepEqual(Object.keys(hashes).sort(), sources.sort());
    assert.deepEqual(
      sources.filter((name) => name.endsWith(".vue")),
      components.map((name) => name + ".vue").sort(),
    );
    const manifest = JSON.parse(readFileSync(pack + "/package.json", "utf8"));
    assert.equal(manifest.name, "@vunojs-ui/" + kind);
    assert.equal(manifest.version, JSON.parse(readFileSync("package.json", "utf8")).version);
    assert.equal(manifest.license, "MIT");
    assert.notEqual(manifest.private, true);
    assert.equal(manifest.publishConfig?.access, "public");
    assert(readFileSync(pack + "/LICENSE").equals(readFileSync("LICENSE")));
    assert.deepEqual(readdirSync(pack).sort(), [...manifest.files, "package.json"].sort());
    for (const file of manifest.files) {
      assert(
        readFileSync(pack + "/" + file).equals(readFileSync("dist/" + kind + "/" + file)),
        file,
      );
    }
    for (const [name, hash] of Object.entries(hashes)) {
      const digest = (path) =>
        createHash("sha256")
          .update(readFileSync(path + "/" + name))
          .digest("hex");
      assert.equal(digest("packages/components"), hash, name);
      if (kind === "uni" && !name.endsWith(".scss")) assert.equal(digest(pack), hash, name);
    }
    const server = await preview({
      root,
      configFile: false,
      build: { outDir: kind === "vue" ? "dist" : "dist/build/h5" },
      preview: { host: "127.0.0.1", port: 0 },
    });
    try {
      for (const width of widths) {
        const p = await browser.newPage({
          viewport: { width, height: width === 1440 ? 960 : 844 },
          hasTouch: width < 760,
          locale: "zh-CN",
        });
        // 默认超时只影响等待上限，不放宽任何行为断言；WebKit 首次装载 H5/字体通常更慢。
        // 可用 HN_TIMEOUT 显式覆盖；uni H5 760 的 textarea fill 在审查中曾达 2.8s。
        p.setDefaultTimeout(
          Number(process.env.HN_TIMEOUT) || (engine === "webkit" ? 10000 : 8000),
        );
        const errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("console", (msg) => {
          if (msg.type() === "error") errors.push(msg.text());
        });
        resetStage();
        setStage("viewport:start");
        const traceKey = runId + "-" + engine + "-" + kind + "-" + width;
        const traceFile = "reports/traces/" + traceKey + ".zip";
        const tempTrace = "reports/traces/.tmp-" + traceKey + ".zip";
        if (keepTrace) {
          await p.context().tracing.start({ screenshots: true, snapshots: true, sources: false });
        }
        let tracing = keepTrace;
        const stopTrace = async (path) => {
          if (!tracing) return;
          tracing = false;
          await p.context().tracing.stop({ path });
        };
        try {
          setStage("route:goto");
          await p.goto(server.resolvedUrls.local[0]);
          setStage("viewport:checks");
          await run(p, kind, width);
          setStage("page:catalog");
          await checkCatalog(p, kind, width);
          setStage("page:templates");
          await checkTemplates(p,width);
          setStage("page:account");
          await checkAccount(p, kind, width);
          setStage("page:records");
          await checkRecords(p, kind, width);
          setStage("page:dashboard");
          await checkDashboard(p, kind, width);
          setStage("page:content");
          await checkContent(p, kind, width);
          setStage("viewport:errors");
          assert.deepEqual(errors, []);
          await stopTrace(tempTrace);
          try {
            unlinkSync(tempTrace);
          } catch {}
          results.push({ kind, width, passed: true, durationMs: Date.now() - startedMs });
          console.log(kind, width, "passed");
        } catch (err) {
          const stage = getStage();
          const screenshot = "reports/error-" + kind + "-" + width + ".png";
          const diagnostics = "reports/diagnostics/" + traceKey + ".json";
          console.error(
            kind,
            width,
            "stage=" + stage.current,
            errors,
            err.message.slice(0, 500),
          );
          const stack = err.stack
            .split("\n")
            .filter((l) => l.includes("browser.mjs") || l.includes("tests/") || l.includes("Error"))
            .slice(-6);
          if (process.env.HN_DEBUG) console.error(err.stack);
          await p
            .screenshot({ path: screenshot })
            .catch((shotError) => console.error("error screenshot failed:", shotError.message));
          try {
            await stopTrace(traceFile);
          } catch (traceError) {
            console.error("error trace failed:", traceError.message);
          }
          let pageInfo = {};
          try {
            pageInfo = await Promise.race([
              p.evaluate(() => ({
                url: location.href,
                title: document.title,
                viewport: { width: innerWidth, height: innerHeight },
                scrollWidth: document.documentElement.scrollWidth,
                active: document.activeElement?.tagName + (document.activeElement?.className ? "." + String(document.activeElement.className).split(" ").join(".") : ""),
                dialogs: [...document.querySelectorAll('[role="dialog"],.hx-dialog-pane,.hx-select-pane,.hx-date-pane')].map((el) => ({ cls: el.className, visible: el.getClientRects().length > 0 })),
              })),
              new Promise((done) => setTimeout(() => done({ url: "<evaluate timeout>" }), 1500)),
            ]);
          } catch (pageError) {
            pageInfo = { url: "<evaluate failed>", error: pageError.message };
          }
          const diagnostic = {
            runId,
            time: new Date().toISOString(),
            engine,
            browser: browser.version(),
            kind,
            width,
            stage,
            url: pageInfo.url,
            title: pageInfo.title,
            viewport: pageInfo.viewport,
            scrollWidth: pageInfo.scrollWidth,
            activeElement: pageInfo.active,
            overlays: pageInfo.dialogs,
            consoleErrors: errors,
            message: err.message,
            stack,
            trace: keepTrace ? traceFile : null,
            screenshot,
            rerun:
              "HN_ENGINE=" + engine + " HN_KINDS=" + kind + " HN_WIDTHS=" + width + " node tests/browser.mjs",
          };
          writeFileSync(diagnostics, JSON.stringify(diagnostic, null, 2) + "\n");
          failures.push({
            kind,
            width,
            stage: stage.current,
            message: err.message.slice(0, 300),
            trace: diagnostic.trace,
            screenshot,
            diagnostics,
            rerun: diagnostic.rerun,
          });
          console.error(
            "  diagnostics:",
            diagnostics,
            diagnostic.trace ? "trace: " + diagnostic.trace : "trace: disabled",
            "rerun: " + diagnostic.rerun,
          );
          results.push({
            kind,
            width,
            passed: false,
            stage: stage.current,
            diagnostics,
            trace: diagnostic.trace,
            rerun: diagnostic.rerun,
            durationMs: Date.now() - startedMs,
          });
          process.exitCode = 1;
        } finally {
          await stopTrace(tempTrace).catch(() => {});
          try {
            unlinkSync(tempTrace);
          } catch {}
          await p.close();
        }
      }
    } finally {
      server.httpServer.close();
    }
  }
} finally {
  const summary = {
    runId,
    engine,
    browser: browser.version(),
    startedAt,
    finishedAt: new Date().toISOString(),
    durationMs: Date.now() - startedMs,
    results,
    failures,
  };
  writeFileSync(
    "reports/browser.json",
    JSON.stringify(summary, null, 2) + "\n",
  );
  writeFileSync(
    "reports/browser-failures.json",
    JSON.stringify(
      {
        runId,
        engine,
        browser: browser.version(),
        time: summary.finishedAt,
        failures,
        rerunCommand:
          failures.length > 0
            ? "pnpm run verify:browser:rerun"
            : null,
        fullCommand:
          "HN_ENGINE=" + engine + " node tests/browser.mjs" +
          (failures.length
            ? "  # 或仅失败组合: " + failures.map((item) => item.rerun).join(" ; ")
            : ""),
      },
      null,
      2,
    ) + "\n",
  );
  await browser.close();
}

async function run(p, kind, width) {
  const $ = (s) => p.locator(s);
  const tap = async (el) => (width < 760 ? el.tap() : el.click());
  const click = (s) => tap($(s).first());
  const shot = (name) =>
    p.screenshot({ path: "reports/" + kind + "-" + width + "-" + name + ".png" });
  const expectRows = async (n) =>
    p.waitForFunction((n) => document.querySelectorAll(".hx-link").length === n, n);
  const within = async (selector) => {
    const rect = await $(selector).boundingBox();
    assert(
      rect &&
        rect.x >= -1 &&
        rect.y >= -1 &&
        rect.x + rect.width <= width + 1 &&
        rect.y + rect.height <= p.viewportSize().height + 1,
      JSON.stringify(rect),
    );
  };
  setStage("home:rows");
  await expectRows(4);
  assert.equal(await $(".hx-head").isVisible(), width >= 760);
  assert.equal(await $(".hx-mobile-label").first().isVisible(), width < 760);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await shot("home");
  setStage("home:filter");
  const input = $("input").first();
  await fill(p, input, "山间", { label: "首页筛选输入" });
  await expectRows(1);
  await fill(p, input, "无结果", { label: "首页无结果筛选" });
  await $(".hx-empty").waitFor();
  await click(".reset .hx-btn,.reset.hx-btn");
  await expectRows(4);
  await p.waitForFunction(() => document.querySelector("input").value === "");
  assert.equal(await input.inputValue(), "");
  await checkChevron($(".hx-trigger").first());
  await click(".hx-trigger");
  await within(".hx-select-pane");
  if (width >= 760) {
    const t = await $(".hx-trigger").first().boundingBox(),
      m = await $(".hx-select-pane").boundingBox();
    assert(Math.abs(t.width - m.width) < 1 && Math.abs(t.x - m.x) < 1);
    await p.keyboard.press("Escape");
    await $(".hx-select-pane").waitFor({ state: "hidden" });
    await click(".hx-trigger");
  }
  const search = $("input.hx-search, .hx-search input");
  setStage("home:select-search");
  await fill(p, search, "不存在", { label: "选择器搜索" });
  await $(".hx-no-results").waitFor();
  assert.equal(await $(".hx-option").count(), 0);
  await fill(p, search, " 完成 ", { label: "选择器搜索完成项" });
  await $(".hx-option").first().waitFor();
  assert.equal(await $(".hx-option").count(), 1);
  assert.equal(await $(".hx-option").innerText(), "已完成");
  await shot("search");
  if (width >= 760) {
    await p.keyboard.press("End");
    await p.keyboard.press("ArrowLeft");
    assert.equal(await search.evaluate((el) => el.selectionStart), 3);
    await p.keyboard.press("ArrowDown");
    assert(await $(".hx-option").evaluate((el) => document.activeElement === el));
  }
  await click(".hx-select-pane .hx-cancel");
  await expectRows(4);
  await click(".hx-trigger");
  assert.equal(await search.inputValue(), "");
  assert.equal(await $(".hx-option").count(), 3);
  await tap($(".hx-option").nth(2));
  await expectRows(2);
  setStage("home:date-picker");
  await tap($(".hx-trigger").last());
  await within(".hx-date-pane");
  await checkChevron($(".hx-prev"), "上个月");
  await checkChevron($(".hx-next"), "下个月");
  if ((await $(".hx-date-pane .hx-heading").innerText()) === "2028-03") await click(".hx-prev");
  assert.equal(await $(".hx-date-pane .hx-heading").innerText(), "2028-02");
  assert(await $(".hx-prev").evaluate((el) => el.hasAttribute("disabled")));
  assert.equal(await $(".hx-day").count(), 42);
  const day = (n) => $(".hx-day:not(.hx-muted)").filter({ hasText: new RegExp("^" + n + "$") });
  await tap(day(29));
  assert(await $(".hx-confirm").evaluate((el) => el.hasAttribute("disabled")));
  await tap(day(16));
  await shot("range");
  await click(".hx-confirm");
  await expectRows(1);
  assert((await $(".hx-table").innerText()).includes("山间相册"));
  await tap($(".hx-trigger").last());
  await click(".hx-next");
  await tap(day(9));
  await click(".hx-cancel");
  await expectRows(1);
  setStage("home:detail-dialog");
  await click(".hx-link");
  assert((await $(".lab-detail").innerText()).includes("山间相册"));
  await within(".hx-dialog-pane");
  if (width >= 760) {
    await p.keyboard.press("Shift+Tab");
    assert(await $(".hx-dialog-pane").evaluate((el) => el.contains(document.activeElement)));
    await p.keyboard.press("Escape");
    await $(".hx-dialog-pane").waitFor({ state: "hidden" });
    await click(".hx-link");
  }
  await click(".hx-cancel");
  assert.equal(await $(".lab-notice").count(), 0);
  await click(".hx-link");
  await click(".hx-confirm");
  await $(".lab-notice").waitFor();
  await tap($(".hx-trigger").last());
  await click(".hx-clear");
  await expectRows(2);
  setStage("home:theme");
  await click(".theme .hx-btn,.theme.hx-btn");
  await $(".lab.hx-dark").waitFor();
  assert.equal(
    await $(".lab.hx-root").evaluate((el) => getComputedStyle(el).backgroundColor),
    "rgb(16, 21, 33)",
  );
  await click(".reset .hx-btn,.reset.hx-btn");
  await expectRows(4);
  assert(await p.evaluate(() => document.body.style.overflow !== "hidden"));
  await shot("dark");
  await checkThemes(p, { click, tap, shot });
  setStage("home:project-create");
  await createProject(p, { click, tap, within, shot, expectRows, day, width });
  setStage("home:project-list");
  await checkList(p, { click, tap, shot, expectRows });
}

async function checkThemes(p, { click, tap, shot }) {
  const light = "rgb(255, 255, 255)",
    dark = "rgb(26, 34, 49)";
  const listButton = ".list-theme .hx-btn,.list-theme.hx-btn";
  const pageButton = ".theme .hx-btn,.theme.hx-btn";
  const surface = async (selector, expected) => {
    const el = p.locator(selector);
    await el.waitFor();
    assert.equal(
      await el.evaluate((node) => getComputedStyle(node).backgroundColor),
      expected,
      selector,
    );
  };
  await surface(".lab-list", dark);
  const css = (selector, key) =>
    p.locator(selector).evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), key);
  assert.equal(
    await css(".filter-name.hx-field .hx-control,.filter-name .hx-control", "height"),
    "46px",
  );
  assert.equal(await css(".reset.hx-btn,.reset .hx-btn", "opacity"), "0.48");
  const local = p.locator(".lab-list");
  await local.evaluate((el) => el.style.setProperty("--hn-radius-control", "7px"));
  assert.equal(await css(listButton, "border-top-left-radius"), "7px");
  assert.equal(await css(pageButton, "border-top-left-radius"), "12px");
  await local.evaluate((el) => el.style.removeProperty("--hn-radius-control"));
  await click(listButton);
  await surface(".lab-list", light);
  await surface(".hx-card:not(.lab-list)", dark);
  await click(".hx-link");
  await surface(".hx-dialog-pane", light);
  await click(".hx-cancel");
  await click(".hx-trigger");
  await surface(".hx-select-pane", dark);
  await click(".hx-cancel");
  await tap(p.locator(".hx-trigger").last());
  await surface(".hx-date-pane", dark);
  await click(".hx-cancel");
  await click(pageButton);
  await surface(".lab-list", light);
  await click(pageButton);
  await surface(".lab-list", light);
  await click(listButton);
  await surface(".lab-list", dark);
  await click(pageButton);
  await click(listButton);
  await surface(".lab-list", dark);
  await surface(".hx-card:not(.lab-list)", light);
  await shot("scopes");
  await click(".hx-link");
  await surface(".hx-dialog-pane", dark);
  await click(".hx-cancel");
  await click(listButton);
  await surface(".lab-list", light);
}
