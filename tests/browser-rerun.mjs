// QA-001 一键复跑：读取最近一轮 browser.mjs 的失败记录（reports/browser-failures.json），
// 只重跑失败的「端 × 视口」组合，沿用同一引擎（需本机已装对应浏览器）；`--all` 全量复跑。
//   pnpm run verify:browser:rerun                 # 复跑最近失败项；无失败项时直接退出 0
//   node tests/browser-rerun.mjs --all            # 按默认 10 视口全量复跑（HN_ENGINE 可覆盖引擎）
//   node tests/browser-rerun.mjs --engine firefox # 指定引擎
// 失败时仍由 browser.mjs 保留 trace / 截图 / 诊断 JSON 并更新 reports/browser-failures.json。
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const all = args.includes("--all");
const engineIndex = args.indexOf("--engine");
const engineOverride = engineIndex >= 0 ? args[engineIndex + 1] : null;
const failuresFile = resolve(lab, "reports/browser-failures.json");

const env = { ...process.env };
let plan;
if (all) {
  plan = { engine: engineOverride || process.env.HN_ENGINE || "chromium", kinds: null, widths: null };
} else {
  if (!existsSync(failuresFile)) {
    console.error(
      "browser-rerun: 找不到 " +
        failuresFile +
        "；先运行一次 node tests/browser.mjs，或加 --all 全量复跑",
    );
    process.exit(2);
  }
  const report = JSON.parse(readFileSync(failuresFile, "utf8"));
  const failures = Array.isArray(report.failures) ? report.failures : [];
  if (!failures.length) {
    console.log(
      "browser-rerun: 最近一轮（" +
        (report.runId || "?") +
        "，" +
        (report.engine || "?") +
        "）没有失败项；如需全量复跑加 --all",
    );
    process.exit(0);
  }
  plan = {
    engine: engineOverride || report.engine || "chromium",
    kinds: [...new Set(failures.map((item) => item.kind))].join(","),
    widths: [...new Set(failures.map((item) => String(item.width)))].join(","),
  };
}

env.HN_ENGINE = plan.engine;
if (plan.kinds) env.HN_KINDS = plan.kinds;
if (plan.widths) env.HN_WIDTHS = plan.widths;
const command =
  "HN_ENGINE=" +
  plan.engine +
  (plan.kinds ? " HN_KINDS=" + plan.kinds + " HN_WIDTHS=" + plan.widths : " (默认全量 10 视口)") +
  " node tests/browser.mjs";
console.log("browser-rerun: " + command);
const result = spawnSync(process.execPath, ["tests/browser.mjs"], {
  cwd: lab,
  env,
  stdio: "inherit",
});
if (result.error) {
  console.error("browser-rerun: 启动失败: " + result.error.message);
  process.exit(1);
}
if (result.signal) {
  console.error("browser-rerun: 被信号终止: " + result.signal);
  process.exit(1);
}
process.exit(result.status ?? 1);
