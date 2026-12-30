#!/usr/bin/env node
// VunoJS 正式版放行门禁：按版本读取 releases/<version>/acceptance.json、
// artifacts/*.tgz 与 SHA256SUMS，全部必需门槛通过才允许按正式版发布。
// 缺项、未通过、摘要不符或版本不符一律非零退出，并提示只能发布候选版。
//
// 用法（在 lab 目录）：
//   node build/release-gate.mjs [--version 1.2.1] [--dir releases/1.2.1] [--json]
// 默认版本取 <lab>/package.json（lab 根 = 脚本目录/..，兼容混合工作区与公开导出树）；
// 混合工作区默认记录目录为 <repo>/releases/<version>，公开导出树为 <导出根>/releases/<version>。
// 验收记录格式见 docs/testing.md「发布验收」；requirements 常量是本门禁的单一清单。
//
// 验收记录 schema vunojs-acceptance/2（VUNO-QA-421）：
// - 顶层 runId、toolVersions；每个必需门槛必须带同一 runId、toolVersions、exitCode=0、
//   非空 coverage、artifactSha256（{vue,uni}）、evidence 相对路径与 evidenceFiles 文件摘要
//   （{path,sha256,bytes}，目录递归展开）及 evidenceDigest。
// - 门禁逐项校验：记录版本与请求版本、tgz 内 package.json、tgz 实际摘要与记录及
//   SHA256SUMS、官网源绑定清单、门槛状态/退出码/命令/耗时/覆盖范围/工具版本、runId 全等、
//   每门槛制品摘要与 tgz 实际摘要、证据路径存在且逐个 sha256/bytes 与 evidenceFiles 一致、
//   证据目录不得含未登记文件、evidenceDigest 重算一致。
// VUNO-REL-005：--help 在任何 I/O 之前解析；package.json 与默认目录按脚本位置定位，
// 公开源码导出树可直接运行 `node build/release-gate.mjs --help` 或校验显式 --dir 记录。
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("用法: node build/release-gate.mjs [--version <version>] [--dir <releases/version>] [--json]");
  console.log("默认版本取 <lab>/package.json；混合工作区默认读取 <repo>/releases/<version>，公开导出树读取 <导出根>/releases/<version>。");
  console.log("门禁读取验收记录（vunojs-acceptance/2）、双包 tgz 与 SHA256SUMS，校验同轮 runId、制品摘要与证据摘要；任一失败退出 1。");
  process.exit(0);
}

// 脚本位于 <lab>/build/release-gate.mjs：lab 根 = scriptDir/..（VUNO-REL-005）。
const scriptDir = dirname(fileURLToPath(import.meta.url));
const labRoot = resolve(scriptDir, "..");
const packagePath = join(labRoot, "package.json");
if (!existsSync(packagePath)) {
  console.error("无法定位框架根 package.json: " + packagePath + "（release-gate.mjs 应位于 <lab>/build/ 下）");
  process.exit(2);
}
const packageJson = JSON.parse(readFileSync(packagePath, "utf8"));
// 混合布局的 releases 在仓库根（<repo>/releases），公开导出布局的 releases 在导出根（= lab 根）。
const parentRoot = resolve(labRoot, "..");
const mixedWorkspace =
  existsSync(join(parentRoot, "lab", "package.json")) &&
  existsSync(join(parentRoot, "lab", "apps", "vue", "website"));
const repoRoot = mixedWorkspace ? parentRoot : labRoot;

export const ACCEPTANCE_SCHEMA = "vunojs-acceptance/2";

export const REQUIRED_ARTIFACTS = [
  { key: "vue", name: "@vunojs-ui/vue" },
  { key: "uni", name: "@vunojs-ui/uni" },
];

export const REQUIRED_GATES = [
  ["windows-build", "Windows 构建与依赖安装"],
  ["windows-test", "Windows 测试（浏览器、组件与静态检查）"],
  ["linux-build-test", "Linux 构建与非浏览器测试"],
  ["linux-production-serve", "Linux 生产构建静态服务实测"],
  ["public-source-build", "公开源码导出树完整构建与消费端离线安装验证（REL-005）"],
  ["browser-chrome", "Chrome 桌面浏览器验收"],
  ["browser-edge", "Edge 桌面浏览器验收"],
  ["browser-firefox", "Firefox 桌面浏览器验收"],
  ["browser-webkit", "WebKit 桌面浏览器验收"],
  ["wechat-compile", "微信开发者工具编译（wcc/wcsc）"],
  ["wechat-run", "微信开发者工具运行与业务断言"],
  ["business-scenarios", "关键业务场景验收"],
  ["upgrade-rollback", "升级与回滚验收"],
  ["site-source", "官网与模板源绑定清单一致（REL-004）"],
];

const options = { version: packageJson.version, dir: null, json: false };
for (let index = 0; index < args.length; index++) {
  const arg = args[index];
  if (arg === "--version") options.version = args[++index];
  else if (arg === "--dir") options.dir = args[++index];
  else if (arg === "--json") options.json = true;
  else {
    console.error("未知参数: " + arg);
    process.exit(2);
  }
}
if (!options.version) {
  console.error("缺少 --version");
  process.exit(2);
}
const releaseDir = options.dir ? resolve(options.dir) : join(repoRoot, "releases", options.version);
const expectedVersion = options.version;

const checks = [];
const check = (id, ok, detail) => checks.push({ id, ok: Boolean(ok), detail });
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");
const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
/** 各必需门槛/顶层 tgz 的实际摘要（由 checkArtifacts 填充，供门槛制品绑定校验）。 */
const actualArtifacts = {};

// 从 npm tgz（gzip + ustar）读取 package/package.json，核对包名与版本确实属于本次放行版本。
function readTarJson(gzBuffer, wanted) {
  const tar = gunzipSync(gzBuffer);
  for (let offset = 0; offset + 512 <= tar.length; ) {
    const header = tar.subarray(offset, offset + 512);
    if (header.every((byte) => byte === 0)) break;
    const name = header.toString("utf8", 0, 100).replace(/\0.*$/s, "");
    const prefix = header.toString("utf8", 345, 500).replace(/\0.*$/s, "");
    const size = parseInt(header.toString("utf8", 124, 136).replace(/\0.*$/s, "").trim() || "0", 8);
    const path = prefix ? prefix + "/" + name : name;
    const body = tar.subarray(offset + 512, offset + 512 + size);
    if (path === wanted) return JSON.parse(body.toString("utf8"));
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  return null;
}

function inside(base, target) {
  const rel = relative(base, target);
  return rel === "" || (!rel.startsWith("..") && !rel.startsWith(sep) && !/^[A-Za-z]:/.test(rel));
}

/* ------------------------- 结构化字段校验辅助 ------------------------- */
/** 校验工具版本记录：非空对象，叶子为非空字符串/有限数字；requiredKeys 必须存在且非空。 */
function validateToolVersions(value, requiredKeys = []) {
  if (!isPlainObject(value) || Object.keys(value).length === 0) {
    return { ok: false, detail: "缺少工具版本 toolVersions（应为非空对象）" };
  }
  const problems = [];
  for (const key of requiredKeys) {
    if (!isNonEmptyString(value[key])) problems.push(`缺少 ${key}`);
  }
  for (const [key, item] of Object.entries(value)) {
    if (item === null || item === undefined) problems.push(`${key} 为空`);
    else if (typeof item === "string") {
      if (!item.trim()) problems.push(`${key} 为空`);
    } else if (typeof item === "number") {
      if (!Number.isFinite(item)) problems.push(`${key} 不是有效数字`);
    } else if (isPlainObject(item)) {
      const nested = validateToolVersions(item);
      if (!nested.ok) problems.push(`${key}: ${nested.detail}`);
    } else if (Array.isArray(item)) {
      if (!item.length || item.some((entry) => !isNonEmptyString(entry))) problems.push(`${key} 为空`);
    } else {
      problems.push(`${key} 类型不受支持`);
    }
  }
  return { ok: problems.length === 0, detail: problems.length ? problems.join("；") : "ok" };
}

/** coverage：非空字符串，或非空且每项为非空字符串的数组。 */
function validateCoverage(value) {
  if (isNonEmptyString(value)) return { ok: true, detail: "ok" };
  if (Array.isArray(value)) {
    if (!value.length) return { ok: false, detail: "覆盖范围 coverage 为空数组" };
    if (value.some((item) => !isNonEmptyString(item))) return { ok: false, detail: "覆盖范围 coverage 含空项" };
    return { ok: true, detail: "ok" };
  }
  return { ok: false, detail: "缺少非空覆盖范围 coverage" };
}

/** 顶层与各门槛工具版本必须包含的键（至少 node/npm/pnpm/平台；分浏览器/微信/Linux 另加）。 */
const TOP_TOOL_PATHS = [
  "node",
  "npm",
  "pnpm",
  "platform",
  "browsers.chrome",
  "browsers.edge",
  "browsers.firefox",
  "browsers.webkit",
  "linux.image",
  "linux.node",
  "linux.npm",
  "linux.pnpm",
  "wechat.ideExeVersion",
  "wechat.sdk",
];
function gateToolKeys(id) {
  const keys = ["node", "npm", "pnpm", "platform"];
  if (
    id === "windows-test" ||
    id === "browser-chrome" ||
    id === "browser-edge" ||
    id === "browser-firefox" ||
    id === "browser-webkit" ||
    id === "business-scenarios"
  ) {
    keys.push("browser");
  }
  if (id === "wechat-compile" || id === "wechat-run") keys.push("ideExeVersion", "sdk");
  if (id === "linux-build-test" || id === "linux-production-serve") keys.push("image", "imageInfo");
  return keys;
}
function readPath(value, dotted) {
  return dotted.split(".").reduce((node, key) => (node && typeof node === "object" ? node[key] : undefined), value);
}

/* ------------------------------ 证据摘要 ------------------------------ */
function normalizeRelPath(value) {
  return String(value).replace(/\\/g, "/").replace(/^\.\//, "").replace(/\/+$/, "");
}
function isSafeRelative(value) {
  if (!isNonEmptyString(value)) return false;
  if (/^(?:[A-Za-z]:|[\\/]|\.\.)/.test(value)) return false;
  return !value.split(/[\\/]/).some((part) => part === "..");
}
/** 递归列出目录内全部文件（相对 evidenceRoot 的 POSIX 路径，按路径排序）。 */
function walkEvidenceFiles(evidenceBase, relDir) {
  const out = [];
  const visit = (absolute, rel) => {
    for (const entry of readdirSync(absolute, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name, "en"),
    )) {
      const childAbsolute = resolve(absolute, entry.name);
      const childRel = rel ? rel + "/" + entry.name : entry.name;
      if (entry.isDirectory()) visit(childAbsolute, childRel);
      else if (entry.isFile()) out.push(childRel);
    }
  };
  visit(resolve(evidenceBase, relDir), relDir);
  return out.sort();
}
/** evidenceDigest 定义：对按 path 排序的 evidenceFiles 逐行 `${sha256}  ${path}\n` 取 SHA-256。 */
function evidenceDigestOf(files) {
  const sorted = files.slice().sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  return sha256(Buffer.from(sorted.map((file) => file.sha256 + "  " + file.path + "\n").join(""), "utf8"));
}

/* ------------------------------ 记录与制品 ------------------------------ */
function loadRecord() {
  const file = join(releaseDir, "acceptance.json");
  if (!existsSync(file)) {
    check("record", false, "缺少同版本验收记录 " + file);
    return null;
  }
  try {
    const record = JSON.parse(readFileSync(file, "utf8"));
    check("record", record && typeof record === "object", "读取 " + file);
    return record;
  } catch (error) {
    check("record", false, "验收记录无法解析: " + error.message);
    return null;
  }
}

function checkSchema(record) {
  const ok = record.schema === ACCEPTANCE_SCHEMA;
  check(
    "schema",
    ok,
    ok
      ? "验收记录 schema " + ACCEPTANCE_SCHEMA
      : `验收记录 schema 不受支持：${JSON.stringify(record.schema)}，需要 ${ACCEPTANCE_SCHEMA}（重新运行 acceptance-finalize 生成）`,
  );
}

function checkVersion(record) {
  const ok = record.version === expectedVersion;
  check(
    "version",
    ok,
    ok
      ? "验收记录版本 " + record.version
      : `版本不符：请求 ${expectedVersion}，验收记录为 ${JSON.stringify(record.version)}`,
  );
}

function checkRunAndTools(record) {
  const runIdOk = isNonEmptyString(record.runId);
  check(
    "run-id",
    runIdOk,
    runIdOk ? "验收记录 runId " + record.runId : "验收记录缺少顶层 runId（同轮运行标识）",
  );
  const tools = validateToolVersions(record.toolVersions);
  if (!tools.ok) {
    check("tool-versions", false, "验收记录 " + tools.detail);
    return;
  }
  const missing = TOP_TOOL_PATHS.filter((dotted) => !isNonEmptyString(readPath(record.toolVersions, dotted)));
  check(
    "tool-versions",
    missing.length === 0,
    missing.length
      ? "验收记录 toolVersions 缺少字段: " + missing.join(", ")
      : "验收记录 toolVersions 含 node/npm/pnpm/平台、浏览器、Linux 与微信版本",
  );
}

function checkArtifacts(record) {
  const artifacts = record.artifacts && typeof record.artifacts === "object" ? record.artifacts : {};
  const sumsFile = join(releaseDir, "SHA256SUMS");
  const sums = new Map();
  if (existsSync(sumsFile)) {
    for (const line of readFileSync(sumsFile, "utf8").split(/\r?\n/)) {
      const match = line.match(/^([0-9a-fA-F]{64})\s+\*?(.+?)\s*$/);
      if (match) sums.set(match[2].replace(/\\/g, "/"), match[1].toLowerCase());
    }
    check("sha256sums", true, "读取 " + sumsFile);
  } else {
    check("sha256sums", false, "缺少 SHA256SUMS: " + sumsFile);
  }
  for (const { key, name } of REQUIRED_ARTIFACTS) {
    const entry = artifacts[key];
    const filename = `vunojs-ui-${key}-${expectedVersion}.tgz`;
    if (!entry || typeof entry.file !== "string") {
      check("artifact-" + key, false, `验收记录缺少 ${name} 制品条目`);
      continue;
    }
    if (/^(?:[A-Za-z]:|[\\/]|\.\.)/.test(entry.file)) {
      check("artifact-" + key, false, `${name} 的 file 必须是记录目录内的相对路径: ${entry.file}`);
      continue;
    }
    const file = resolve(releaseDir, entry.file);
    if (!inside(releaseDir, file)) {
      check("artifact-" + key, false, `${name} 的 file 越出记录目录: ${entry.file}`);
      continue;
    }
    if (entry.file.replace(/\\/g, "/").split("/").pop() !== filename) {
      check("artifact-" + key, false, `${name} 文件名 ${entry.file} 与放行版本不符，应为 ${filename}`);
      continue;
    }
    if (!existsSync(file) || !statSync(file).isFile()) {
      check("artifact-" + key, false, `缺少制品 ${file}`);
      continue;
    }
    const bucket = readFileSync(file);
    const actual = sha256(bucket);
    actualArtifacts[key] = actual;
    const recorded = String(entry.sha256 || "").toLowerCase();
    check(
      "digest-" + key,
      recorded === actual,
      recorded === actual
        ? `${name} 实际摘要与验收记录一致 ${actual}`
        : `${name} 摘要不符：实际 ${actual}，验收记录 ${recorded || "(空)"}`,
    );
    const fromSums = sums.get(entry.file.replace(/\\/g, "/"));
    check(
      "sha256sums-" + key,
      fromSums === actual,
      fromSums === actual
        ? `${name} 实际摘要与 SHA256SUMS 一致`
        : `${name} 摘要不符：SHA256SUMS ${fromSums || "(缺失)"}，实际 ${actual}`,
    );
    try {
      const manifest = readTarJson(bucket, "package/package.json");
      const ok = manifest?.name === name && manifest?.version === expectedVersion;
      check(
        "package-" + key,
        ok,
        ok
          ? `${name} 包内 package.json 为 ${manifest.name}@${manifest.version}`
          : `${name} 包内 package.json 与放行版本不符: ${manifest?.name}@${manifest?.version}`,
      );
    } catch (error) {
      check("package-" + key, false, `${name} 无法读取包内 package.json: ${error.message}`);
    }
  }
}

/* ------------------------------ 必需门槛 ------------------------------ */
function checkGates(record) {
  const gates = record.gates && typeof record.gates === "object" ? record.gates : {};
  const evidenceBase = record.evidenceRoot ? resolve(releaseDir, record.evidenceRoot) : releaseDir;
  const recordRunId = isNonEmptyString(record.runId) ? record.runId : null;
  for (const [id, label] of REQUIRED_GATES) {
    const gate = gates[id];
    if (!gate || typeof gate !== "object") {
      check("gate-" + id, false, `缺少必需门槛 ${id}（${label}）`);
      continue;
    }

    // 1) status / exitCode / command / durationSeconds / coverage
    {
      const problems = [];
      if (gate.status !== "passed") problems.push(`未通过: status=${JSON.stringify(gate.status)}`);
      if (gate.exitCode !== 0) problems.push(`exitCode 必须为 0，实际 ${JSON.stringify(gate.exitCode)}`);
      if (!isNonEmptyString(gate.command)) problems.push("缺少可复跑命令 command");
      if (
        typeof gate.durationSeconds !== "number" ||
        !Number.isFinite(gate.durationSeconds) ||
        gate.durationSeconds < 0
      ) {
        problems.push("缺少有效耗时 durationSeconds");
      }
      const coverage = validateCoverage(gate.coverage);
      if (!coverage.ok) problems.push(coverage.detail || "缺少非空覆盖范围 coverage");
      const ok = problems.length === 0;
      check(
        "gate-" + id,
        ok,
        ok
          ? `${label} — ${gate.command.trim().split(/\r?\n/)[0].slice(0, 120)}`
          : `门槛 ${id}（${label}）` + problems.join("；"),
      );
    }

    // 2) 同轮 runId 与工具版本
    {
      const problems = [];
      if (!recordRunId) problems.push("验收记录缺少顶层 runId");
      if (!isNonEmptyString(gate.runId)) problems.push("缺少 runId");
      else if (recordRunId && gate.runId !== recordRunId) {
        problems.push(`runId 不一致：门槛 ${JSON.stringify(gate.runId)}，记录 ${JSON.stringify(recordRunId)}`);
      }
      const requiredKeys = gateToolKeys(id);
      const tools = validateToolVersions(gate.toolVersions, requiredKeys);
      if (!tools.ok) problems.push("工具版本 toolVersions 不合规: " + tools.detail);
      const ok = problems.length === 0;
      check(
        "gate-" + id + "-run",
        ok,
        ok
          ? `runId ${recordRunId} 一致；toolVersions 含 ${requiredKeys.join("/")}`
          : `门槛 ${id}（${label}）` + problems.join("；"),
      );
    }

    // 3) 每门槛制品摘要与记录及 tgz 实际摘要绑定
    {
      const problems = [];
      const map = isPlainObject(gate.artifactSha256) ? gate.artifactSha256 : null;
      if (!map) problems.push("缺少制品摘要 artifactSha256");
      else {
        for (const { key, name } of REQUIRED_ARTIFACTS) {
          const recorded = String(record.artifacts?.[key]?.sha256 || "").toLowerCase();
          const listed = String(map[key] || "").toLowerCase();
          const actual = actualArtifacts[key] || "";
          if (!/^[0-9a-f]{64}$/.test(listed)) problems.push(`${name} 缺少 artifactSha256`);
          else if (listed !== recorded || listed !== actual) {
            problems.push(
              `${name} 制品摘要不符：门槛 ${listed}，记录 ${recorded || "(缺失)"}，实际 ${actual || "(不可读)"}`,
            );
          }
        }
      }
      const ok = problems.length === 0;
      check(
        "gate-" + id + "-artifacts",
        ok,
        ok ? "制品摘要 artifactSha256 与记录及 tgz 实际摘要一致（vue/uni）" : `门槛 ${id}（${label}）` + problems.join("；"),
      );
    }

    // 4) 证据路径、逐文件摘要、目录完整性、evidenceDigest
    {
      const problems = [];
      const evidence = Array.isArray(gate.evidence) ? gate.evidence : [];
      if (!evidence.length || evidence.some((item) => !isNonEmptyString(item))) {
        problems.push("缺少证据相对路径 evidence");
      } else {
        const evidencePaths = [];
        for (const raw of evidence) {
          if (!isSafeRelative(raw)) {
            problems.push(`evidence 路径必须是 evidenceRoot 内的相对路径: ${JSON.stringify(raw)}`);
            continue;
          }
          const normalized = normalizeRelPath(raw);
          if (normalized && !evidencePaths.includes(normalized)) evidencePaths.push(normalized);
        }
        if (!problems.length) {
          const missing = evidencePaths.filter((item) => !existsSync(resolve(evidenceBase, item)));
          if (missing.length) problems.push(`证据不存在: ${missing.join(", ")}（基准 ${evidenceBase}）`);
        }
        if (!problems.length) {
          const actualFiles = [];
          for (const item of evidencePaths) {
            const absolute = resolve(evidenceBase, item);
            const stat = statSync(absolute);
            if (stat.isDirectory()) actualFiles.push(...walkEvidenceFiles(evidenceBase, item));
            else if (stat.isFile()) actualFiles.push(item);
            else problems.push(`证据不是文件或目录: ${item}`);
          }
          const actualSet = new Set(actualFiles);
          const listed = gate.evidenceFiles;
          if (!Array.isArray(listed) || !listed.length) {
            problems.push("缺少证据摘要 evidenceFiles（逐文件 path/sha256/bytes）");
          } else {
            const entries = new Map();
            for (const entry of listed) {
              if (!isPlainObject(entry) || !isSafeRelative(entry.path)) {
                problems.push(`evidenceFiles 含非法条目: ${JSON.stringify(entry)}`);
                continue;
              }
              const path = normalizeRelPath(entry.path);
              if (entries.has(path)) {
                problems.push(`evidenceFiles 重复登记 ${path}`);
                continue;
              }
              const digest = String(entry.sha256 || "").toLowerCase();
              if (!/^[0-9a-f]{64}$/.test(digest)) {
                problems.push(`evidenceFiles 缺少有效 sha256: ${path}`);
                continue;
              }
              if (!Number.isInteger(entry.bytes) || entry.bytes < 0) {
                problems.push(`evidenceFiles 缺少有效 bytes: ${path}`);
                continue;
              }
              entries.set(path, { sha256: digest, bytes: entry.bytes });
            }
            // 清单必须覆盖 evidence 声明范围内的全部真实文件，且不得越出声明范围。
            for (const path of entries.keys()) {
              if (!actualSet.has(path)) {
                problems.push(
                  existsSync(resolve(evidenceBase, path))
                    ? `evidenceFiles 条目不在 evidence 声明范围内: ${path}`
                    : `证据文件不存在（evidenceFiles）: ${path}`,
                );
              }
            }
            for (const path of [...actualSet].sort()) {
              if (!entries.has(path)) problems.push(`证据缺少摘要（未登记到 evidenceFiles）: ${path}`);
            }
            // 逐文件核对实际 sha256 与 bytes。
            for (const [path, entry] of [...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) {
              if (!actualSet.has(path)) continue;
              const buffer = readFileSync(resolve(evidenceBase, path));
              const actualSha = sha256(buffer);
              if (entry.sha256 !== actualSha || entry.bytes !== buffer.length) {
                problems.push(
                  `证据摘要不符 ${path}：记录 ${entry.sha256}/${entry.bytes}B，实际 ${actualSha}/${buffer.length}B`,
                );
              }
            }
            if (entries.size) {
              const computed = evidenceDigestOf(
                [...entries].map(([path, entry]) => ({ path, sha256: entry.sha256, bytes: entry.bytes })),
              );
              const declared = String(gate.evidenceDigest || "").toLowerCase();
              if (!/^[0-9a-f]{64}$/.test(declared)) problems.push("缺少证据摘要 evidenceDigest");
              else if (declared !== computed) {
                problems.push(`证据摘要 evidenceDigest 不符：记录 ${declared}，按 evidenceFiles 重算 ${computed}`);
              }
            }
          }
        }
      }
      const ok = problems.length === 0;
      const detail = ok
        ? `证据 ${gate.evidenceFiles.length} 个文件摘要与 evidenceDigest 一致（${gate.evidenceDigest}）`
        : `门槛 ${id}（${label}）` +
          problems.slice(0, 6).join("；") +
          (problems.length > 6 ? `；…共 ${problems.length} 项` : "");
      check("gate-" + id + "-evidence", ok, detail);
    }
  }
}

// REL-004：官网/模板源绑定清单必须与最终源码、双包摘要和双路径产物一致。
function checkSiteSource(record) {
  const meta = record.siteSource;
  if (!meta || typeof meta !== "object") {
    check("site-source-record", false, "验收记录缺少 siteSource（官网源绑定清单摘要）");
    return;
  }
  if (typeof meta.file !== "string" || /^(?:[A-Za-z]:|[\\/]|\.\.)/.test(meta.file)) {
    check("site-source-record", false, "siteSource.file 必须是记录目录内的相对路径");
    return;
  }
  const file = resolve(releaseDir, meta.file);
  if (!inside(releaseDir, file) || !existsSync(file)) {
    check("site-source-record", false, "缺少官网源绑定清单 " + file);
    return;
  }
  const actual = sha256(readFileSync(file));
  check(
    "site-source-digest",
    actual === String(meta.sha256 || "").toLowerCase(),
    actual === String(meta.sha256 || "").toLowerCase()
      ? "官网源绑定清单摘要与记录一致 " + actual
      : `官网源绑定清单摘要不符：实际 ${actual}，验收记录 ${meta.sha256 || "(空)"}`,
  );
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    check("site-source-json", false, "官网源绑定清单无法解析: " + error.message);
    return;
  }
  const framework = manifest.framework || {};
  const versions = [
    manifest.version,
    framework.version,
    framework.installed?.vue,
    framework.installed?.uni,
    framework.dist?.vue,
    framework.dist?.uni,
  ];
  const versionOk = versions.every((value) => value === expectedVersion);
  check(
    "site-source-version",
    versionOk,
    versionOk
      ? "清单、已安装与构建版本均为 " + expectedVersion
      : "清单版本与放行版本不符: " + JSON.stringify(versions),
  );
  for (const { key } of REQUIRED_ARTIFACTS) {
    const actualHash = record.artifacts?.[key]?.sha256;
    const listed = framework.tarballs?.[key]?.sha256;
    check(
      "site-source-tarball-" + key,
      listed === actualHash,
      listed === actualHash
        ? `${key} 清单制品摘要与验收记录一致`
        : `${key} 清单制品摘要不符：清单 ${listed || "(缺失)"}，记录 ${actualHash || "(缺失)"}`,
    );
  }
  const production = manifest.artifacts?.production;
  const pages = manifest.artifacts?.pages;
  const present = production?.present === true && pages?.present === true;
  check(
    "site-source-present",
    present,
    present
      ? "官网生产构建与 Pages 构建产物均 present"
      : `官网构建产物缺失：production=${production?.present}，pages=${pages?.present}`,
  );
  const outputsOk =
    production?.sha256 === meta.productionSha256 && pages?.sha256 === meta.pagesSha256;
  check(
    "site-source-outputs",
    outputsOk,
    outputsOk
      ? "官网生产构建与 Pages 产物摘要与验收记录一致"
      : "官网构建产物摘要与验收记录不符: " +
        JSON.stringify({ production: production?.sha256, pages: pages?.sha256 }),
  );
}

const record = loadRecord();
if (record) {
  checkSchema(record);
  checkVersion(record);
  checkRunAndTools(record);
  checkArtifacts(record);
  checkSiteSource(record);
  checkGates(record);
}

const failed = checks.filter((item) => !item.ok);
const result = {
  version: expectedVersion,
  releaseDir,
  passed: failed.length === 0,
  checks,
  conclusion: failed.length
    ? `不满足正式版放行条件（${failed.length} 项失败），只能发候选版。`
    : `${expectedVersion} 全部 ${REQUIRED_GATES.length} 项必需门槛通过，可按发布规范放行；本门禁不执行对外发布。`,
};
if (options.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  for (const item of checks) console.log(`${item.ok ? "PASS" : "FAIL"}  ${item.id}  ${item.detail}`);
  console.log("---");
  console.log(result.conclusion);
}
if (failed.length) process.exitCode = 1;
