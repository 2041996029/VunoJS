// 组件中心可访问性门禁：Vue 与 uni H5 的 84 个演示在 1440 / 390 两档运行 axe-core。
// 只扫描每个演示的默认状态（.cat-live），不替代交互中状态、读屏、读屏器或真机。
import { chromium } from "playwright-core";
import { preview } from "vite";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const req = createRequire(resolve("../package.json"));
const axePath = req.resolve("axe-core/axe.min.js");
const expectedCount = Object.keys(JSON.parse(readFileSync("tests/expected.json", "utf8"))).length;
const browser = await chromium.launch({ channel: "chrome" });
const failures = [];
let scans = 0;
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
              items.find((item) => item.querySelector(".cat-en").textContent === target)?.click();
            }, name);
            await p.waitForTimeout(100);
            const violations = await p.evaluate(async () => {
              const live = document.querySelector(".cat-live");
              if (!live) return [{ id: "missing-demo", impact: "critical", nodes: [] }];
              const r = await window.axe.run(live, { resultTypes: ["violations"] });
              return r.violations.map((v) => ({
                id: v.id,
                impact: v.impact,
                help: v.help,
                nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target.join(" "), summary: n.failureSummary })),
              }));
            });
            scans++;
            if (violations.length) failures.push({ kind, width, name, violations });
          }
          if (pageErrors.length) failures.push({ kind, width, name: "(page errors)", violations: pageErrors });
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
if (failures.length) {
  for (const f of failures) console.error("axe", f.kind, f.width, f.name, JSON.stringify(f.violations));
  console.error(
    `axe-core: ${failures.length} failing page(s); ${scans} component scans (${expectedCount} components x 2 platforms x 2 widths)`,
  );
  process.exit(1);
}
console.log(
  `axe-core: ${expectedCount} components x 2 platforms x 2 widths = ${scans} scans, 0 violations (default demo state)`,
);
