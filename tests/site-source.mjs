// 官网源绑定清单自测（VUNO-REL-004 / VUNO-REL-006）。
// 混合工作区（lab 位于 <repo>/lab，存在官网输入 apps/vue/website）：
//   正例：默认同参 `node build/site-source.mjs --check` 通过；
//   负例：仅切换 VUNO_BUILD_ENV=preview、仅更换 VUNO_BUILD_ID、仅更换 VUNO_SITE_CONFIG 外部快照，
//         均必须非零退出并由 --check 指出对应 buildInputs 差异字段；且不得改写已归档清单。
//   清单结构：schema=vunojs-site-source/2；buildInputs 记录 buildEnv/buildId/siteConfig；
//   environment 只保留机器与平台工具元数据（不含影响产物的字段）。
// 公开源码导出树（无官网输入）：跳过并 exit 0（公开树由 build/site-source.mjs 自行跳过；
//   布局行为另由 tests/public-source.mjs 覆盖）。
// 运行前提：混合工作区已执行 `pnpm run build`（或 `pnpm run site-source`）生成当前清单。
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const parentRoot = resolve(labRoot, "..");
const mixedWorkspace =
  existsSync(join(parentRoot, "lab", "package.json")) &&
  existsSync(join(parentRoot, "lab", "apps", "vue", "website")) &&
  existsSync(join(labRoot, "apps", "vue", "website"));
if (!mixedWorkspace) {
  console.log(
    "site-source tests: skip（当前不是混合工作区：公开源码导出树不含官网输入与上层 lab 布局；site-source --check 在公开树由 tests/public-source.mjs 覆盖）",
  );
  process.exit(0);
}

const lab = labRoot;
const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
const manifestPath = join(lab, "artifacts", `site-source-${version}.json`);
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");
const cases = [];
function expect(name, run, expectedCode, patterns = [], forbidden = []) {
  const result = run();
  const missing = patterns.filter((pattern) => !result.out.includes(pattern));
  const unwanted = forbidden.filter((pattern) => result.out.includes(pattern));
  const ok = result.code === expectedCode && !missing.length && !unwanted.length;
  cases.push({ name, ok });
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${name}  exit=${result.code}（期望 ${expectedCode}）` +
      (missing.length ? " 缺少输出: " + missing.join(" / ") : "") +
      (unwanted.length ? " 出现不应有的输出: " + unwanted.join(" / ") : ""),
  );
  if (!ok) console.log(result.out.split(/\r?\n/).slice(-16).join("\n"));
  return result;
}
function cleanEnv() {
  const env = { ...process.env };
  delete env.VUNO_BUILD_ENV;
  delete env.VUNO_BUILD_ID;
  delete env.VUNO_SITE_CONFIG;
  return env;
}
function runCheck(extraEnv = {}) {
  const result = spawnSync(process.execPath, ["build/site-source.mjs", "--check"], {
    cwd: lab,
    env: { ...cleanEnv(), ...extraEnv },
    encoding: "utf8",
    windowsHide: true,
  });
  return { code: result.status, out: (result.stdout || "") + (result.stderr || "") };
}

if (!existsSync(manifestPath)) {
  console.error("缺少官网源绑定清单 " + manifestPath + "；请先运行 pnpm run site-source（或 pnpm run build）。");
  process.exit(2);
}
const manifestBufferBefore = readFileSync(manifestPath);
const manifest = JSON.parse(manifestBufferBefore.toString("utf8"));
const tempDir = mkdtempSync(join(tmpdir(), "vunojs-site-source-"));
try {
  // ---- 结构：schema v2 与 buildInputs / environment 划分 ----
  expect(
    "清单结构：schema 为 vunojs-site-source/2",
    () => ({ code: manifest.schema === "vunojs-site-source/2" ? 0 : 1, out: "schema=" + manifest.schema }),
    0,
    ["schema=vunojs-site-source/2"],
  );
  const inputs = manifest.buildInputs || {};
  expect(
    "清单结构：buildInputs 独立记录 buildEnv/buildId 与 siteConfig 摘要",
    () => {
      const problems = [];
      if (!["production", "preview"].includes(inputs.buildEnv)) problems.push("buildEnv=" + JSON.stringify(inputs.buildEnv));
      if (typeof inputs.buildId !== "string" || !inputs.buildId.trim()) problems.push("buildId 缺失");
      const config = inputs.siteConfig || {};
      if (typeof config.source !== "string" || !config.source) problems.push("siteConfig.source 缺失");
      if (typeof config.path !== "string" || !config.path) problems.push("siteConfig.path 缺失");
      if (!/^[0-9a-f]{64}$/.test(String(config.configSha256 || ""))) problems.push("siteConfig.configSha256 缺失");
      const ok = problems.length === 0;
      return { code: ok ? 0 : 1, out: ok ? "buildInputs ok" : problems.join("；") };
    },
    0,
    ["buildInputs ok"],
  );
  expect(
    "清单结构：environment 只保留机器/平台工具元数据（不含 buildEnv/buildId/siteConfig）",
    () => {
      const env = manifest.environment || {};
      const leaked = ["buildEnv", "buildId", "siteConfig"].filter((key) => key in env);
      return { code: leaked.length ? 1 : 0, out: leaked.length ? "environment 仍含: " + leaked.join(", ") : "environment clean" };
    },
    0,
    ["environment clean"],
  );

  // ---- 正例：默认同参 ----
  expect("正例：默认同参 site-source --check 通过", () => runCheck(), 0, ["site-source up to date"]);

  // ---- 负例 1：仅切换构建模式 ----
  expect(
    "负例：仅切换 VUNO_BUILD_ENV=preview（产物不变）→ 非零退出并指出 buildInputs.buildEnv",
    () => runCheck({ VUNO_BUILD_ENV: "preview" }),
    1,
    ["buildInputs.buildEnv", "preview", "清单与当前输入/产物不一致"],
  );

  // ---- 负例 2：仅切换构建标识 ----
  expect(
    "负例：仅切换 VUNO_BUILD_ID → 非零退出并指出 buildInputs.buildId",
    () => runCheck({ VUNO_BUILD_ID: "m7-site-source-selftest" }),
    1,
    ["buildInputs.buildId", "m7-site-source-selftest", "清单与当前输入/产物不一致"],
  );

  // ---- 负例 3：仅更换外部配置快照（首页标题）----
  const configPath = join(tempDir, "site-config-selftest.json");
  const defaultConfigPath = join(lab, "apps", "vue", "website", "content", "default-config.json");
  const config = JSON.parse(readFileSync(defaultConfigPath, "utf8"));
  config.home = config.home || {};
  config.home.heroTitle = "VunoJS 源清单校验负例标题（仅自测）";
  writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
  expect(
    "负例：仅更换 VUNO_SITE_CONFIG 外部快照（home.heroTitle 变化）→ 非零退出并指出 buildInputs.siteConfig 差异",
    () => runCheck({ VUNO_SITE_CONFIG: configPath }),
    1,
    ["buildInputs.siteConfig.configSha256", "buildInputs.siteConfig.source", "snapshot", "清单与当前输入/产物不一致"],
    ["无法计算站点配置摘要"],
  );

  // ---- 清单不被负例改写 ----
  expect(
    "稳定性：负例校验不改写已归档清单（逐字节一致）",
    () => {
      const after = readFileSync(manifestPath);
      const ok = sha256(after) === sha256(manifestBufferBefore);
      return { code: ok ? 0 : 1, out: ok ? "manifest unchanged" : "manifest 被改写" };
    },
    0,
    ["manifest unchanged"],
  );

  // ---- 负例后同参仍通过 ----
  expect("正例：负例后默认同参 site-source --check 仍通过", () => runCheck(), 0, ["site-source up to date"]);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

const failed = cases.filter((item) => !item.ok);
console.log("---");
console.log(`${cases.length - failed.length}/${cases.length} site-source 自测用例通过`);
if (failed.length) process.exitCode = 1;
