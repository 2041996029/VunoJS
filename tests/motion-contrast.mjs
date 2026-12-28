// ChipInput 入场动效对比度专项门禁（VUNO-QA-001）。
//
// 背景：.hx-chips-chip 旧入场关键帧从 opacity 0 淡入 0.2s，100ms 采样时文字被半透明
// 稀释，axe 实测 4.32:1；350ms 稳态才回到 1。修复后入场只做轻微位移/缩放、opacity 恒为 1。
// 本脚本保留 4.5:1 阈值，明确区分并采样三种状态：
//   transition：挂载后约 100ms 的真实时间采样（复现原门禁的采样时序）
//   paused    ：用 Web Animations API 把 hx-chips-in 暂停在 currentTime=100ms（确定性转场态）
//   steady    ：动画 finish 之后（≥350ms 稳态）
// 另外在 prefers-reduced-motion: reduce 下断言入场动画被关闭。
// 每个状态都记录 .hx-chips-chip 与 .hx-chips-text 的计算 opacity、前景/背景色、手算对比度、
// 动画名/状态/时间，并运行 axe-core（默认 color-contrast 阈值 4.5:1）；任一项不达标即失败。
//
// 覆盖：
//   - source：临时 Vite + Vue harness，挂载 packages/components/HnChipInput.vue 源码，
//     只加载 base.css + motion.css（按需接入顺序，同时验证拆分后的层叠对 ChipInput 可用）。
//   - vue / uni：真实消费端构建（apps/vue/dist、apps/uni/dist/build/h5）的组件中心，
//     在页面内注入本次源码编译的 base.css + motion.css 后重新挂载 ChipInput；
//     覆盖真实宿主 DOM（Vue 原生元素 / uni H5 的 uni-view、uni-input）与主题切换按钮。
//   - 轴：浅/深主题 × 1440/390；reduced-motion 再测浅/深 × 1440。
//
// 运行（在 lab 目录或任意目录）：
//   node tests/motion-contrast.mjs                  # 三个宿主
//   node tests/motion-contrast.mjs --source-only    # 只跑临时 harness（无需先构建 apps）
//   node tests/motion-contrast.mjs --report out.json
// 环境变量：HN_KEEP_HARNESS=1 保留临时 harness；HN_BROWSER 指定 Playwright channel（默认 chrome）。
// 退出码：全部通过 0；任何 axe 违规、opacity/对比度/动画断言或页面错误失败为 1。
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { createServer, preview } from "vite";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requireFromLab = createRequire(resolve(lab, "package.json"));
const axePath = requireFromLab.resolve("axe-core/axe.min.js");
const sass = requireFromLab("sass");
const vuePlugin = requireFromLab("@vitejs/plugin-vue");
const vue = vuePlugin.default ?? vuePlugin;
const keepHarness = process.env.HN_KEEP_HARNESS === "1";
const sourceOnly = process.argv.includes("--source-only");
const reportFlag = process.argv.indexOf("--report");
const reportPath = reportFlag >= 0 ? process.argv[reportFlag + 1] : null;
const THRESHOLD = 4.5;

// ---------- 样式：与 build/pack.mjs 同一拼装方式；按需接入顺序为 base.css → motion.css ----------
const themePath = existsSync(resolve(lab, "theme/theme.css"))
  ? resolve(lab, "theme/theme.css")
  : resolve(lab, "../uni/src/styles/theme.css");
const theme = readFileSync(themePath, "utf8")
  .replaceAll(".hn-root", ".hx-root")
  .replaceAll(".hn-dark", ".hx-dark");
const stripCharset = (css) => css.replace(/^@charset "UTF-8";\s*/, "");
const baseCss = theme + stripCharset(sass.compile(resolve(lab, "packages/components/base.scss")).css);
const motionCss = stripCharset(sass.compile(resolve(lab, "packages/components/motion.scss")).css);
// ChipInput 属 Moments 交互组件，其样式在 motion.css 中；这里按文档的按需方式依次引入。
const splitCss = baseCss + "\n" + motionCss;

// ---------- 临时 Vue harness（仅 source 宿主） ----------
const APP = `<template>
  <div class="mc-page hx-root" :class="{ 'hx-dark': dark }">
    <div class="hx-card mc-live">
      <div class="mc-controls">
        <button class="hx-btn mc-theme" type="button" @click="dark = !dark">切换主题</button>
        <button class="hx-btn mc-hide" type="button" @click="shown = false">卸载</button>
        <button class="hx-btn mc-show" type="button" @click="shown = true">重新挂载</button>
      </div>
      <HnChipInput
        v-if="shown"
        label="技能标签"
        v-model="tags"
        :max="5"
        placeholder="输入后按 Enter 或逗号"
      />
      <span role="status">已添加 {{ tags.length }} / 5 个标签：{{ tags.length ? tags.join("、") : "暂无" }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import HnChipInput from "@components/HnChipInput.vue";
const dark = ref(false);
const shown = ref(false);
const tags = ref<string[]>(["设计", "动效"]);
</script>
`;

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

// ---------- 宿主定义 ----------
const HOSTS = {
  source: {
    scope: ".hx-chips",
    chips: ".hx-chips-chip",
    css: "base.css → motion.css（临时 harness 源码挂载）",
  },
  vue: { scope: ".cat-live", chips: ".cat-live .hx-chips-chip", css: "注入 base.css → motion.css" },
  uni: { scope: ".cat-live", chips: ".cat-live .hx-chips-chip", css: "注入 base.css → motion.css" },
};
const hostList = sourceOnly ? ["source"] : ["source", "vue", "uni"];

const work = mkdtempSync(join(tmpdir(), "vuno-motion-contrast-"));
const harness = join(work, "harness");
const servers = {};
let sourceUrl = "";
let browser;
const runs = [];
const failures = [];
const pageErrors = new WeakMap();

const fail = (tag, message) => {
  failures.push({ tag, message });
  console.error(`FAIL ${tag}: ${message}`);
};

// ---------- 页面操作 ----------
function urlFor(host) {
  if (host === "source") return sourceUrl;
  if (host === "vue") return servers.vue.resolvedUrls.local[0] + "#/catalog";
  return servers.uni.resolvedUrls.local[0] + "#/pages/catalog/Catalog";
}

async function openPage(host, width, reduced) {
  const page = await browser.newPage({
    viewport: { width, height: width === 1440 ? 960 : 844 },
    locale: "zh-CN",
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  pageErrors.set(page, errors);
  await page.goto(urlFor(host));
  if (host === "source") await page.locator(".mc-page").waitFor({ state: "attached" });
  else await page.locator(".cat-item").first().waitFor({ state: "attached" });
  await page.addScriptTag({ path: axePath });
  // 真实消费端构建当前仍装着旧样式；注入本次源码编译的 base.css+motion.css 后再触发 ChipInput，
  // 让后注入的同名规则/关键帧生效（构建更新后注入内容与包内一致，结果不变）。
  if (host !== "source") await page.addStyleTag({ content: splitCss });
  return page;
}

async function setTheme(page, host, dark) {
  if (host === "source") {
    await page.evaluate((want) => {
      document.querySelector(".mc-page").classList.toggle("hx-dark", want);
    }, dark);
    return;
  }
  const current = await page.evaluate(
    () => document.querySelector(".catalog")?.classList.contains("hx-dark") ?? false,
  );
  if (current !== dark) {
    await page.evaluate(() => document.querySelector(".cat-theme")?.click());
    await page.waitForFunction(
      (want) => document.querySelector(".catalog")?.classList.contains("hx-dark") === want,
      dark,
    );
  }
}

/** 重新挂载一份 ChipInput，使两枚默认标签重新播放入场动画；__mcT0 记录点击时刻。 */
async function remountChips(page, host) {
  if (host === "source") {
    await page.evaluate(() => document.querySelector(".mc-hide").click());
    await page.waitForFunction(() => !document.querySelector(".hx-chips-chip"));
    await page.evaluate(() => {
      window.__mcT0 = performance.now();
      document.querySelector(".mc-show").click();
    });
  } else {
    const clickItem = (name) =>
      page.evaluate((target) => {
        const item = [...document.querySelectorAll(".cat-item")].find(
          (el) => el.querySelector(".cat-en")?.textContent === target,
        );
        if (!item) throw new Error("catalog item not found: " + target);
        item.click();
      }, name);
    // 先切到另一个演示卸载 ChipInput，再切回触发一次全新挂载与入场动画。
    await clickItem("Button");
    await page.waitForFunction(() => !document.querySelector(".cat-live .hx-chips-chip"));
    await page.evaluate(() => {
      window.__mcT0 = performance.now();
      const item = [...document.querySelectorAll(".cat-item")].find(
        (el) => el.querySelector(".cat-en")?.textContent === "ChipInput",
      );
      if (!item) throw new Error("catalog item not found: ChipInput");
      item.click();
    });
  }
  await page.waitForFunction(
    (sel) => document.querySelectorAll(sel).length >= 2,
    HOSTS[host].chips,
  );
}

/** 读取 ChipInput 标签的计算样式、手算对比度（含元素 opacity 合成）与动画状态。 */
async function snapshot(page, chipSel) {
  return page.evaluate((sel) => {
    const chips = [...document.querySelectorAll(sel)];
    const first = chips[0] ?? null;
    const text = first?.querySelector(".hx-chips-text") ?? null;
    const cs = first ? getComputedStyle(first) : null;
    const tcs = text ? getComputedStyle(text) : null;
    const parse = (value) => {
      const nums = (String(value).match(/[\d.]+/g) || []).map(Number);
      return { r: nums[0] ?? 0, g: nums[1] ?? 0, b: nums[2] ?? 0, a: nums.length > 3 ? nums[3] : 1 };
    };
    let parent = null;
    for (let el = first?.parentElement; el; el = el.parentElement) {
      const c = parse(getComputedStyle(el).backgroundColor);
      if (c.a > 0) {
        parent = c;
        break;
      }
    }
    parent ??= { r: 255, g: 255, b: 255, a: 1 };
    const parentRgb = [parent.r, parent.g, parent.b];
    const fg = parse(cs?.color ?? "rgb(0, 0, 0)");
    const bg = parse(cs?.backgroundColor ?? "rgba(0, 0, 0, 0)");
    const opacity = cs ? Number(cs.opacity) : null;
    const a = opacity ?? 1;
    // 元素整体 opacity < 1 时，文字与标签底色都按 alpha 合成到父级背景上，再算对比度。
    const blend = (c) => [c.r, c.g, c.b].map((v, i) => v * a + parentRgb[i] * (1 - a));
    const lum = (rgb) => {
      const [r, g, b] = rgb.map((v) => {
        const x = v / 255;
        return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    let contrast = null;
    if (opacity !== null) {
      const lf = lum(blend(fg));
      const lb = lum(blend(bg));
      const [hi, lo] = lf > lb ? [lf, lb] : [lb, lf];
      contrast = Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
    }
    return {
      chipCount: chips.length,
      opacity,
      textOpacity: tcs ? Number(tcs.opacity) : null,
      color: cs?.color ?? null,
      background: cs?.backgroundColor ?? null,
      parentBackground: `rgb(${parentRgb.join(", ")})`,
      contrast,
      transform: cs?.transform ?? null,
      animations: chips.flatMap((el) =>
        el.getAnimations().map((anim) => ({
          name: anim.animationName ?? "unknown",
          playState: anim.playState,
          currentTime: typeof anim.currentTime === "number" ? Math.round(anim.currentTime) : null,
        })),
      ),
    };
  }, chipSel);
}

/** axe-core：默认规则集（color-contrast 对 13px/550 文字要求 4.5:1），只取 violations。 */
async function axeScan(page, scopeSel) {
  return page.evaluate(async (sel) => {
    const root = document.querySelector(sel);
    if (!root) return [{ id: "missing-scope", impact: "critical", help: "scope not found: " + sel, nodes: [] }];
    const result = await window.axe.run(root, { resultTypes: ["violations"] });
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target.join(" "), summary: n.failureSummary })),
    }));
  }, scopeSel);
}

/** 统一判定一个采样状态；记录数据并返回问题列表（不抛异常，便于继续下一状态）。 */
function judge(tag, entry, phase, snap, violations, extra = {}) {
  const problems = [];
  const note = (ok, message) => {
    if (!ok) problems.push(message);
  };
  note(snap.chipCount >= 2, `chipCount=${snap.chipCount}`);
  note(snap.opacity === 1, `chip opacity=${snap.opacity}`);
  note(snap.textOpacity === 1, `text opacity=${snap.textOpacity}`);
  note(typeof snap.contrast === "number" && snap.contrast >= THRESHOLD, `手算对比度=${snap.contrast}:1`);
  note(violations.length === 0, `axe violations=${JSON.stringify(violations)}`);
  if (phase === "paused") {
    const paused = snap.animations.filter(
      (a) => a.name === "hx-chips-in" && a.playState === "paused" && a.currentTime === 100,
    );
    note(paused.length === snap.chipCount, `暂停在 100ms 的 hx-chips-in=${paused.length}/${snap.chipCount}`);
  }
  if (phase === "steady") {
    const running = snap.animations.filter((a) => a.playState === "running");
    note(running.length === 0, `稳态仍有运行中动画：${JSON.stringify(running)}`);
  }
  if (phase === "reduced") {
    note(snap.animations.length === 0, `减少动效下仍有动画：${JSON.stringify(snap.animations)}`);
  }
  const record = { phase, ...snap, axeViolations: violations, problems, ...extra };
  entry.phases[phase] = record;
  const anims = snap.animations.length
    ? snap.animations.map((a) => `${a.name}:${a.playState}@${a.currentTime}`).join(",")
    : "none";
  const at = extra.atMs == null ? "" : `@~${extra.atMs}ms`;
  console.log(
    `motion-contrast: [${tag}] ${phase}${at} opacity=${snap.opacity} textOpacity=${snap.textOpacity} contrast=${snap.contrast}:1 anims=[${anims}] axe=${violations.length}${problems.length ? " PROBLEMS=" + JSON.stringify(problems) : ""}`,
  );
  if (problems.length) fail(tag + " " + phase, problems.join("; "));
  return problems;
}

// ---------- 浅/深 × 1440/390：transition@100ms → paused@100ms → steady ----------
async function runNormalCombo(host, dark, width) {
  const themeName = dark ? "dark" : "light";
  const tag = `${host} ${themeName} ${width}`;
  const entry = { host, theme: themeName, width, reducedMotion: false, phases: {} };
  runs.push(entry);
  let page;
  try {
    page = await openPage(host, width, false);
    await setTheme(page, host, dark);

    // 1) transition：真实时间约 100ms 采样（复现原 a11y 固定等待的时序）。
    await remountChips(page, host);
    const atMount = await page.evaluate(() => performance.now() - window.__mcT0);
    if (atMount < 100) await page.waitForTimeout(100 - atMount);
    const atMs = Math.round(await page.evaluate(() => performance.now() - window.__mcT0));
    const live = await snapshot(page, HOSTS[host].chips);
    const liveViolations = await axeScan(page, HOSTS[host].scope);
    judge(tag, entry, "transition", live, liveViolations, { atMs });
    // 过渡采样后确认主题类与宿主一致（深色时演示根节点必须带 hx-dark）。
    const darkState = await page.evaluate(
      (sel) => document.querySelector(sel)?.classList.contains("hx-dark") ?? false,
      host === "source" ? ".mc-page" : ".cat-live .hx-root",
    );
    if (darkState !== dark) fail(tag, `主题类不符：hx-dark=${darkState}`);

    // 2) paused：重新挂载后立即把 hx-chips-in 暂停在 100ms，确定性检查转场中点。
    await remountChips(page, host);
    const pausedNames = await page.evaluate((sel) => {
      const names = [];
      for (const chip of document.querySelectorAll(sel)) {
        for (const anim of chip.getAnimations()) {
          if (anim.animationName === "hx-chips-in") {
            anim.pause();
            anim.currentTime = 100;
            names.push(anim.animationName);
          }
        }
      }
      return names;
    }, HOSTS[host].chips);
    await page.waitForTimeout(40);
    const paused = await snapshot(page, HOSTS[host].chips);
    const pausedViolations = await axeScan(page, HOSTS[host].scope);
    const pausedProblems = judge(tag, entry, "paused", paused, pausedViolations, { atMs: 100 });
    if (pausedNames.length !== paused.chipCount) {
      pausedProblems.push(`暂停调用 ${pausedNames.length} 次，chipCount=${paused.chipCount}`);
      fail(tag + " paused", pausedProblems[pausedProblems.length - 1]);
    }

    // 3) steady：finish 掉暂停中的入场动画并等待落定（≥350ms 稳态）。
    await page.evaluate((sel) => {
      for (const chip of document.querySelectorAll(sel)) {
        for (const anim of chip.getAnimations()) anim.finish();
      }
    }, HOSTS[host].chips);
    await page.waitForTimeout(80);
    const steady = await snapshot(page, HOSTS[host].chips);
    const steadyViolations = await axeScan(page, HOSTS[host].scope);
    judge(tag, entry, "steady", steady, steadyViolations, { atMs: null });

    const errors = pageErrors.get(page);
    entry.pageErrors = errors;
    if (errors.length) fail(tag, "page errors: " + errors.join(" | "));
  } catch (error) {
    fail(tag, error.stack || error.message);
  } finally {
    await page?.close();
  }
}

// ---------- prefers-reduced-motion: reduce：入场动画必须关闭 ----------
async function runReducedCombo(host, dark, width) {
  const themeName = dark ? "dark" : "light";
  const tag = `${host} ${themeName} ${width} reduced-motion`;
  const entry = { host, theme: themeName, width, reducedMotion: true, phases: {} };
  runs.push(entry);
  let page;
  try {
    page = await openPage(host, width, true);
    await setTheme(page, host, dark);
    await remountChips(page, host);
    await page.waitForTimeout(150);
    const snap = await snapshot(page, HOSTS[host].chips);
    const violations = await axeScan(page, HOSTS[host].scope);
    judge(tag, entry, "reduced", snap, violations, { atMs: 150 });
    const errors = pageErrors.get(page);
    entry.pageErrors = errors;
    if (errors.length) fail(tag, "page errors: " + errors.join(" | "));
  } catch (error) {
    fail(tag, error.stack || error.message);
  } finally {
    await page?.close();
  }
}

// ---------- 启动 ----------
try {
  mkdirSync(harness, { recursive: true });
  writeFileSync(join(harness, "vuno.css"), splitCss);
  writeFileSync(
    join(harness, "index.html"),
    [
      '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8" />',
      '<meta name="viewport" content="width=device-width, initial-scale=1" />',
      '<link rel="icon" href="data:," /><title>Vuno motion contrast</title></head>',
      '<body><div id="app"></div><script type="module" src="/main.js"></script></body></html>',
    ].join("\n"),
  );
  writeFileSync(
    join(harness, "main.js"),
    ['import { createApp } from "vue";', 'import "./vuno.css";', 'import App from "./App.vue";', 'createApp(App).mount("#app");'].join("\n"),
  );
  writeFileSync(join(harness, "App.vue"), APP);

  const dev = await createServer({
    root: harness,
    configFile: false,
    logLevel: "error",
    cacheDir: join(work, ".vite"),
    plugins: [vue({ template: { compilerOptions: { nodeTransforms: [browserTags] } } })],
    resolve: {
      alias: [
        { find: /^vue$/, replacement: resolve(lab, "node_modules/vue") },
        { find: /^@components\//, replacement: resolve(lab, "packages/components") + "/" },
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
  servers.source = dev;
  sourceUrl = dev.resolvedUrls.local[0];

  if (!sourceOnly) {
    const vueEntry = resolve(lab, "apps/vue/dist/index.html");
    const uniEntry = resolve(lab, "apps/uni/dist/build/h5/index.html");
    if (!existsSync(vueEntry) || !existsSync(uniEntry)) {
      fail(
        "setup",
        "缺少消费端构建（apps/vue/dist 或 apps/uni/dist/build/h5）；先完成 build + clients，或使用 --source-only",
      );
    } else {
      servers.vue = await preview({
        root: resolve(lab, "apps/vue"),
        configFile: false,
        build: { outDir: "dist" },
        preview: { host: "127.0.0.1", port: 0 },
      });
      servers.uni = await preview({
        root: resolve(lab, "apps/uni"),
        configFile: false,
        build: { outDir: "dist/build/h5" },
        preview: { host: "127.0.0.1", port: 0 },
      });
    }
  }

  browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
  console.log(
    `motion-contrast: hosts=[${hostList.filter((h) => h === "source" || servers[h]).join(", ")}] threshold=${THRESHOLD}:1 harness=${work}`,
  );
  for (const host of hostList) {
    if (host !== "source" && !servers[host]) continue;
    for (const width of [1440, 390]) {
      for (const dark of [false, true]) await runNormalCombo(host, dark, width);
    }
    for (const dark of [false, true]) await runReducedCombo(host, dark, 1440);
  }
} catch (error) {
  fail("setup", error.stack || error.message);
} finally {
  await browser?.close();
  for (const server of Object.values(servers)) await server?.close?.();
  if (!keepHarness) rmSync(work, { recursive: true, force: true });
  else console.log("motion-contrast: kept harness dir:", work);
}

const phases = runs.reduce((n, run) => n + Object.keys(run.phases).length, 0);
if (reportPath) {
  writeFileSync(
    reportPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        threshold: THRESHOLD,
        css: {
          baseBytes: Buffer.byteLength(baseCss),
          baseGzip: gzipSync(baseCss).length,
          motionBytes: Buffer.byteLength(motionCss),
          motionGzip: gzipSync(motionCss).length,
        },
        runs,
        failures,
      },
      null,
      2,
    ),
  );
  console.log("motion-contrast: report written to", reportPath);
}

if (failures.length) {
  console.error(
    `motion-contrast: ${failures.length} failure(s) across ${runs.length} run(s) / ${phases} sampled phase(s): ${failures.map((f) => f.tag).join(", ")}`,
  );
  process.exit(1);
}
console.log(
  `motion-contrast: PASS — ${runs.length} run(s) / ${phases} sampled phase(s); opacity=1 & contrast>=${THRESHOLD}:1 & axe=0 at transition/paused/steady; reduced-motion animations off`,
);
assert.equal(failures.length, 0);
