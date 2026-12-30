// VUNO-14 补充：控制台标识日志关闭开关（默认保持开启，兼容旧行为）。
// 运行：在 lab 目录执行 `node tests/gap-console.mjs`（只依赖已安装的 vite / playwright-core，不读写生产服务）。
import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { chromium } from "playwright-core";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(labRoot, "packages/components/usage-report.ts");
const entryId = "virtual:gap-console-probe";
const resolvedEntry = "\0" + entryId;
const result = await build({
  root: labRoot,
  configFile: false,
  logLevel: "error",
  plugins: [
    {
      name: "gap-console-probe",
      resolveId(id) {
        if (id === entryId) return resolvedEntry;
      },
      load(id) {
        if (id === resolvedEntry) {
          return [
            'import { isConsoleLogEnabled } from ' + JSON.stringify(source) + ";",
            "globalThis.__consoleEnabled = isConsoleLogEnabled();",
            "export default isConsoleLogEnabled;",
          ].join("\n");
        }
      },
    },
  ],
  build: {
    write: false,
    minify: false,
    logLevel: "error",
    rollupOptions: {
      input: entryId,
      output: {
        format: "iife",
        name: "GapConsoleProbe",
        inlineDynamicImports: true,
        entryFileNames: "gap-console-probe.js",
      },
    },
  },
});
const outputs = Array.isArray(result) ? result : [result];
const chunk = outputs.flatMap((item) => item.output).find((item) => item.type === "chunk");
assert(chunk, "控制台开关探针未生成 chunk");
assert(chunk.code.includes("vunojs-console"), "关闭开关实现未进入探针产物");

const browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
try {
  const cases = [
    ["默认开启", "", {}, true],
    ["meta=off", '<meta name="vunojs-console" content="off">', {}, false],
    ["meta=false", '<meta name="vunojs-console" content="false">', {}, false],
    ["meta=0", '<meta name="vunojs-console" content="0">', {}, false],
    ["meta=on", '<meta name="vunojs-console" content="on">', {}, true],
    ["window=false", "", { __VUNOJS_CONSOLE__: false }, false],
    ["window='off'", "", { __VUNOJS_CONSOLE__: "off" }, false],
    ["window=true", "", { __VUNOJS_CONSOLE__: true }, true],
    ["无关 meta 不关闭", '<meta name="vunojs-usage-report" content="off">', {}, true],
  ];
  for (const [label, head, global, expected] of cases) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const setup = Object.entries(global)
      .map(([key, value]) => "globalThis." + key + " = " + JSON.stringify(value) + ";")
      .join("");
    await page.setContent(
      "<!doctype html><html><head>" + head + "</head><body>" +
        "<script>" + setup + "</script></body></html>",
    );
    await page.addScriptTag({ content: chunk.code });
    const actual = await page.evaluate(() => globalThis.__consoleEnabled);
    assert.deepEqual(errors, [], label + " 页面错误: " + errors.join(" | "));
    assert.equal(actual, expected, label + "：isConsoleLogEnabled 应为 " + expected);
    await page.close();
  }
  console.log("gap-console passed: " + cases.length + " 个默认/关闭开关组合");
} finally {
  await browser.close();
}
