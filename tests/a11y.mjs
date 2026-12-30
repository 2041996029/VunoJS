// 组件中心可访问性门禁：Vue 与 uni H5 的 117 个演示在 1440 / 390 两档运行 axe-core。
// 只扫描每个演示的默认状态（.cat-live），不替代交互中状态、读屏、读屏器或真机。
//
// VUNO-QA-001：旧门禁只在点击后固定等 100ms；若入场动效长于 100ms，扫描结果会取决于采样时机
// （ChipInput 的 .hx-chips-chip 曾在 100ms 处以半透明状态被 axe 判 4.32:1，350ms 稳态恢复）。
// 现在每个演示都显式采样两段，均保留 axe-core 默认阈值（正常字号 4.5:1，不传 rules 覆盖）：
//   transition：点击后约 100ms（入场动效进行中，复现原失败时序）
//   steady    ：点击后 ≥350ms（有限入场动画已结束的稳态）
// 对包含 .hx-chips-chip 的演示记录两段采样时 chip 与正文的计算 opacity，并断言均为 1：
// 入场动效不得让文字经过低透明度（VUNO-QA-001 约定；只允许轻微位移/缩放）。
// 确定性转场中点（把 hx-chips-in 暂停在 currentTime=100ms）、双主题与 prefers-reduced-motion
// 由 tests/motion-contrast.mjs 专项补充；本脚本仍是双宿主全量默认态门禁。
import { chromium } from "playwright-core";
import { preview } from "vite";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const TRANSITION_MS = 100;
const STEADY_MS = 350;
// 以本文件位置解析依赖：lab/tests → lab/node_modules（内部工作区），tests → 仓库根 node_modules（公开导出树/CI）。
// 旧写法 resolve("../package.json") 以 cwd 的上级为锚点，公开树 cwd 即仓库根时会指到仓库外而找不到 axe-core。
const req = createRequire(import.meta.url);
const axePath = req.resolve("axe-core/axe.min.js");
const expectedCount = Object.keys(JSON.parse(readFileSync("tests/expected.json", "utf8"))).length;
const browser = await chromium.launch({ channel: "chrome" });
const failures = [];
const chipSamples = [];
let scans = 0;

/** 距本次点击至少经过 ms 毫秒；计时起点是页面内点击演示项的 performance.now()。 */
async function waitReach(p, ms) {
  const elapsed = await p.evaluate(() => performance.now() - window.__a11yT0);
  if (elapsed < ms) await p.waitForTimeout(ms - elapsed);
}

/** ChipInput 文字透明度断言：chip 与正文的计算 opacity 必须为 1（文字不经过低透明度）。 */
function chipOpacityViolations(sample) {
  const badChip = sample.chipOpacity.filter((opacity) => opacity !== 1);
  const badText = sample.textOpacity.filter((opacity) => opacity !== null && opacity !== 1);
  if (!badChip.length && !badText.length) return null;
  return [
    {
      id: "chip-text-opacity",
      impact: "serious",
      help: "ChipInput 文字不得在入场动效中经过低透明度（opacity 必须恒为 1）",
      nodes: [
        {
          target: ".hx-chips-chip",
          summary: `chip opacity=${sample.chipOpacity.join("/")} text opacity=${sample.textOpacity.join("/")}`,
        },
      ],
    },
  ];
}

/** 同时记录采样时刻、ChipInput 标签透明度并运行 axe（默认规则，4.5:1 阈值）。 */
async function sample(p) {
  return p.evaluate(async () => {
    const elapsedMs = Math.round(performance.now() - window.__a11yT0);
    const live = document.querySelector(".cat-live");
    const chips = live ? [...live.querySelectorAll(".hx-chips-chip")] : [];
    const chipOpacity = chips.map((el) => Number(getComputedStyle(el).opacity));
    const textOpacity = chips.map((el) => {
      const text = el.querySelector(".hx-chips-text");
      return text ? Number(getComputedStyle(text).opacity) : null;
    });
    if (!live) {
      return {
        elapsedMs,
        chipOpacity,
        textOpacity,
        violations: [{ id: "missing-demo", impact: "critical", help: "missing .cat-live", nodes: [] }],
      };
    }
    const r = await window.axe.run(live, { resultTypes: ["violations"] });
    return {
      elapsedMs,
      chipOpacity,
      textOpacity,
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target.join(" "), summary: n.failureSummary })),
      })),
    };
  });
}

try {
  for (const kind of ["vue", "uni"]) {
    const server = await preview({
      root: "apps/" + kind,
      configFile: false,
      build: { outDir: kind === "vue" ? "dist" : "dist/build/h5" },
      preview: { host: "127.0.0.1", port: 0 },
    });
    try {
      for (const width of [1440, 390]) {
        const p = await browser.newPage({
          viewport: { width, height: width === 1440 ? 960 : 844 },
          locale: "zh-CN",
        });
        p.setDefaultTimeout(5000);
        const pageErrors = [];
        p.on("pageerror", (error) => pageErrors.push(error.message));
        try {
          await p.goto(
            server.resolvedUrls.local[0] + (kind === "uni" ? "#/pages/catalog/Catalog" : "#/catalog"),
          );
          await p.locator(".cat-item").first().waitFor({ state: "attached" });
          await p.addScriptTag({ path: axePath });
          const names = (await p.locator(".cat-item .cat-en").allInnerTexts()).map((s) => s.trim());
          assert.equal(names.length, expectedCount, kind + " catalog entries vs expected.json");
          for (const name of names) {
            await p.locator(".cat-item").evaluateAll((items, target) => {
              const item = items.find((el) => el.querySelector(".cat-en").textContent === target);
              if (!item) throw new Error("missing catalog item " + target);
              window.__a11yT0 = performance.now();
              item.click();
            }, name);

            // 转场态：点击后约 100ms。
            await waitReach(p, TRANSITION_MS);
            const transition = await sample(p);
            scans++;
            if (transition.chipOpacity.length) {
              chipSamples.push({
                kind,
                width,
                name,
                phase: "transition",
                elapsedMs: transition.elapsedMs,
                opacity: transition.chipOpacity,
                textOpacity: transition.textOpacity,
                axeViolations: transition.violations.length,
              });
            }
            if (transition.violations.length) {
              failures.push({ kind, width, name, phase: "transition", violations: transition.violations });
            }
            const transitionOpacity = chipOpacityViolations(transition);
            if (transitionOpacity) {
              failures.push({ kind, width, name, phase: "transition-opacity", violations: transitionOpacity });
            }

            // 稳态：点击后 ≥350ms，有限入场动画已结束。
            await waitReach(p, STEADY_MS);
            const steady = await sample(p);
            scans++;
            if (steady.chipOpacity.length) {
              chipSamples.push({
                kind,
                width,
                name,
                phase: "steady",
                elapsedMs: steady.elapsedMs,
                opacity: steady.chipOpacity,
                textOpacity: steady.textOpacity,
                axeViolations: steady.violations.length,
              });
            }
            if (steady.violations.length) {
              failures.push({ kind, width, name, phase: "steady", violations: steady.violations });
            }
            const steadyOpacity = chipOpacityViolations(steady);
            if (steadyOpacity) {
              failures.push({ kind, width, name, phase: "steady-opacity", violations: steadyOpacity });
            }
          }
          if (pageErrors.length) {
            failures.push({ kind, width, name: "(page errors)", phase: "page", violations: pageErrors });
          }
        } finally {
          await p.close();
        }
      }
    } finally {
      server.httpServer.close();
    }
  }
} finally {
  await browser.close();
}
for (const s of chipSamples) {
  console.log(
    `ChipInput ${s.kind} ${s.width} ${s.phase}@~${s.elapsedMs}ms opacity=${s.opacity.join("/")} textOpacity=${s.textOpacity.join("/")} axe=${s.axeViolations}`,
  );
}
if (failures.length) {
  for (const f of failures) {
    console.error("axe", f.kind, f.width, f.name, f.phase || "", JSON.stringify(f.violations));
  }
  console.error(
    `axe-core: ${failures.length} failing sample(s); ${scans} component scans (${expectedCount} components x 2 platforms x 2 widths x 2 phases: transition@~${TRANSITION_MS}ms, steady@>=${STEADY_MS}ms)`,
  );
  process.exit(1);
}
console.log(
  `axe-core: ${expectedCount} components x 2 platforms x 2 widths x 2 phases (transition@~${TRANSITION_MS}ms + steady@>=${STEADY_MS}ms) = ${scans} scans, 0 violations (default demo state, axe default 4.5:1 threshold)`,
);
