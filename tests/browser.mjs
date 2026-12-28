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
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { components } from "../build/registry.mjs";
mkdirSync("reports", { recursive: true });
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
        // WebKit 首次装载 H5/字体通常比 Chrome 慢，沿用 2.8s 会把加载时间当成产品失败。
        p.setDefaultTimeout(engine === "webkit" ? 8000 : 2800);
        const errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("console", (msg) => {
          if (msg.type() === "error") errors.push(msg.text());
        });
        try {
          await p.goto(server.resolvedUrls.local[0]);
          await run(p, kind, width);
          await checkCatalog(p, kind, width);
          await checkTemplates(p,width);
          await checkAccount(p, kind, width);
          await checkRecords(p, kind, width);
          await checkDashboard(p, kind, width);
          await checkContent(p, kind, width);
          assert.deepEqual(errors, []);
          results.push({ kind, width, passed: true });
          console.log(kind, width, "passed");
        } catch (err) {
          console.error(
            kind,
            width,
            errors,
            err.message.slice(0, 500),
            err.stack
              .split("\n")
              .filter((l) => l.includes("browser.mjs"))
              .slice(-3),
          );
          if (process.env.HN_DEBUG) console.error(err.stack);
          await p
            .screenshot({ path: "reports/error-" + kind + "-" + width + ".png" })
            .catch((shotError) => console.error("error screenshot failed:", shotError.message));
          results.push({ kind, width, passed: false });
          process.exitCode = 1;
        } finally {
          await p.close();
        }
      }
    } finally {
      server.httpServer.close();
    }
  }
} finally {
  writeFileSync(
    "reports/browser.json",
    JSON.stringify({ engine, browser: browser.version(), results }, null, 2),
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
  await expectRows(4);
  assert.equal(await $(".hx-head").isVisible(), width >= 760);
  assert.equal(await $(".hx-mobile-label").first().isVisible(), width < 760);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await shot("home");
  const input = $("input").first();
  await input.fill("山间");
  await expectRows(1);
  await input.fill("无结果");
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
  await search.fill("不存在");
  await $(".hx-no-results").waitFor();
  assert.equal(await $(".hx-option").count(), 0);
  await search.fill(" 完成 ");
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
  await createProject(p, { click, tap, within, shot, expectRows, day, width });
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
