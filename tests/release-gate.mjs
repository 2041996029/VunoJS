// 发布门禁自测（VUNO-QA-421）：以已归档的 releases/<version> 为素材在临时副本上验证。
// 正例：同版本验收记录（vunojs-acceptance/2）齐全、runId 一致、制品摘要与证据摘要一致 → 放行。
// 负例：原有用例（缺项、门槛未通过、记录/SHA256SUMS/制品摘要不符、版本不符、证据缺失、
// 官网清单不一致、记录缺失）+ 新结构化用例（证据内容被改、evidenceDigest/证据摘要缺失或不符、
// evidenceFiles 摘要不符、证据目录出现未登记文件、runId 不一致或缺失、artifactSha256 不符或缺失、
// exitCode 非 0 或缺失、coverage 为空、toolVersions 缺失或缺少浏览器版本、旧 schema、
// 缺少必需门槛 public-source-build）。
// 证据副本复制到临时目录后修改，不触碰真实归档；依赖同版本验收记录已生成，单独运行（不接入日常 verify）：
//   node tests/release-gate.mjs [--version 1.2.1] [--release <dir>] [--keep]
import { spawnSync } from "node:child_process";
import {
  appendFileSync,
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = resolve(labRoot, "..");
const ACCEPTANCE_SCHEMA = "vunojs-acceptance/2";
const args = process.argv.slice(2);
let version = JSON.parse(readFileSync(join(labRoot, "package.json"), "utf8")).version;
let releaseArg = null;
let keep = false;
for (let index = 0; index < args.length; index++) {
  if (args[index] === "--version") version = args[++index];
  else if (args[index] === "--release") releaseArg = args[++index];
  else if (args[index] === "--keep") keep = true;
  else {
    console.error("未知参数: " + args[index]);
    process.exit(2);
  }
}
const sourceDir = releaseArg ? resolve(releaseArg) : join(repoRoot, "releases", version);
const gateScript = join(labRoot, "build", "release-gate.mjs");
if (!existsSync(join(sourceDir, "acceptance.json"))) {
  console.error("缺少验收记录 " + join(sourceDir, "acceptance.json") + "；请先完成同版本验收。");
  process.exit(2);
}
const original = JSON.parse(readFileSync(join(sourceDir, "acceptance.json"), "utf8"));
if (original.schema !== ACCEPTANCE_SCHEMA) {
  console.error(
    `验收记录 schema 为 ${JSON.stringify(original.schema)}，不是 ${ACCEPTANCE_SCHEMA}；请先运行 acceptance-finalize.mjs 重新生成同版本验收记录。`,
  );
  process.exit(2);
}
const tempRoot = mkdtempSync(join(tmpdir(), "vunojs-release-gate-"));
const workDir = join(tempRoot, "release");
cpSync(sourceDir, workDir, { recursive: true });
const recordPath = join(workDir, "acceptance.json");
// 记录里的证据基准相对原始记录目录（整改包根）；把 evidence 复制到临时基准后修改，
// 既保证路径解析与真实记录一致，也避免负例污染真实归档。
const bundleSource = original.evidenceRoot ? resolve(sourceDir, original.evidenceRoot) : sourceDir;
const bundleCopy = join(tempRoot, "bundle");
if (existsSync(join(bundleSource, "evidence"))) {
  cpSync(join(bundleSource, "evidence"), join(bundleCopy, "evidence"), { recursive: true });
} else {
  cpSync(bundleSource, bundleCopy, { recursive: true });
}
const evidenceBase = bundleCopy;
const evidenceBackups = new Map();
const extraEvidenceFiles = [];

function restore() {
  const fresh = structuredClone(original);
  fresh.evidenceRoot = evidenceBase;
  writeFileSync(recordPath, JSON.stringify(fresh, null, 2) + "\n");
  for (const name of ["SHA256SUMS"]) copyFileSync(join(sourceDir, name), join(workDir, name));
  for (const kind of ["vue", "uni"]) {
    copyFileSync(
      join(sourceDir, "artifacts", `vunojs-ui-${kind}-${version}.tgz`),
      join(workDir, "artifacts", `vunojs-ui-${kind}-${version}.tgz`),
    );
  }
  for (const [file, buffer] of evidenceBackups) writeFileSync(file, buffer);
  evidenceBackups.clear();
  for (const rel of extraEvidenceFiles) rmSync(join(evidenceBase, rel), { force: true });
  extraEvidenceFiles.length = 0;
}
function editRecord(mutate) {
  const record = JSON.parse(readFileSync(recordPath, "utf8"));
  mutate(record);
  writeFileSync(recordPath, JSON.stringify(record, null, 2) + "\n");
}
function editEvidence(rel, edit) {
  const file = join(evidenceBase, rel);
  evidenceBackups.set(file, readFileSync(file));
  edit(file);
}
function runGate(versionArg = version, dir = workDir) {
  const result = spawnSync(process.execPath, [gateScript, "--dir", dir, "--version", versionArg], {
    cwd: labRoot,
    encoding: "utf8",
    windowsHide: true,
  });
  return { code: result.status, out: (result.stdout || "") + (result.stderr || "") };
}
const cases = [];
function expectCase(name, run, expectedCode, patterns) {
  const result = run();
  const missing = patterns.filter((pattern) => !result.out.includes(pattern));
  const ok = result.code === expectedCode && !missing.length;
  cases.push({ name, ok });
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${name}  exit=${result.code}（期望 ${expectedCode}）` +
      (missing.length ? " 缺少输出: " + missing.join(" / ") : ""),
  );
  if (!ok) console.log(result.out.split(/\r?\n/).slice(-16).join("\n"));
  restore();
}
/** 从记录中找一个真实存在的证据文件/目录，供新负例定位。 */
const fresh = structuredClone(original);
fresh.evidenceRoot = evidenceBase;
function firstEvidence(predicate) {
  for (const gate of Object.values(fresh.gates || {})) {
    for (const item of gate.evidence || []) {
      const absolute = resolve(evidenceBase, item);
      if (existsSync(absolute) && predicate(absolute, item)) return item;
    }
  }
  return null;
}
const evidenceFile = firstEvidence((absolute) => statSync(absolute).isFile());
const evidenceDir = firstEvidence((absolute) => statSync(absolute).isDirectory());
if (!evidenceFile || !evidenceDir) {
  console.error("验收记录的门槛证据缺少可定位的文件或目录，无法运行证据摘要自测。");
  process.exit(2);
}

restore();

expectCase("正例：同版本验收记录齐全、同轮 runId 与摘要一致 → 放行", () => runGate(), 0, [
  "全部 14 项必需门槛通过",
  "可按发布规范放行",
]);

/* ------------------------------ 原有负例 ------------------------------ */
expectCase(
  "负例：缺少必需门槛 browser-webkit",
  () => {
    editRecord((record) => delete record.gates["browser-webkit"]);
    return runGate();
  },
  1,
  ["缺少必需门槛 browser-webkit", "只能发候选版"],
);

expectCase(
  "负例：门槛 wechat-run 未通过",
  () => {
    editRecord((record) => (record.gates["wechat-run"].status = "failed"));
    return runGate();
  },
  1,
  ["门槛 wechat-run", "未通过", "只能发候选版"],
);

expectCase(
  "负例：验收记录里的制品 sha256 错误",
  () => {
    editRecord((record) => (record.artifacts.vue.sha256 = "0".repeat(64)));
    return runGate();
  },
  1,
  ["摘要不符", "只能发候选版"],
);

expectCase(
  "负例：SHA256SUMS 摘要错误",
  () => {
    const file = join(workDir, "SHA256SUMS");
    const text = readFileSync(file, "utf8");
    const actual = original.artifacts.vue.sha256;
    if (!text.includes(actual)) throw Error("SHA256SUMS 未包含当前 vue 制品摘要");
    writeFileSync(file, text.replace(actual, "f".repeat(64)));
    return runGate();
  },
  1,
  ["SHA256SUMS", "摘要不符", "只能发候选版"],
);

expectCase(
  "负例：tgz 制品内容被替换（实际摘要变化）",
  () => {
    appendFileSync(join(workDir, "artifacts", `vunojs-ui-vue-${version}.tgz`), Buffer.from([0]));
    return runGate();
  },
  1,
  ["摘要不符", "只能发候选版"],
);

expectCase(
  "负例：验收记录版本与请求版本不符",
  () => {
    editRecord((record) => (record.version = "9.9.9"));
    return runGate();
  },
  1,
  ["版本不符", "只能发候选版"],
);

expectCase(
  "负例：请求 9.9.9 读取的是 1.2.1 记录",
  () => runGate("9.9.9"),
  1,
  ["版本不符", "只能发候选版"],
);

expectCase(
  "负例：门槛证据文件缺失",
  () => {
    editRecord((record) => (record.gates["browser-chrome"].evidence = ["evidence/gate/not-exists.log"]));
    return runGate();
  },
  1,
  ["证据不存在", "只能发候选版"],
);

expectCase(
  "负例：官网源绑定清单的产物摘要与记录不符",
  () => {
    editRecord((record) => (record.siteSource.productionSha256 = "0".repeat(64)));
    return runGate();
  },
  1,
  ["site-source-outputs", "只能发候选版"],
);

expectCase(
  "负例：同版本验收记录不存在",
  () => runGate(version, join(tempRoot, "missing-release")),
  1,
  ["缺少同版本验收记录", "只能发候选版"],
);

/* --------------------- 新负例：证据摘要与同轮绑定 --------------------- */
expectCase(
  "负例：证据文件内容被修改而记录未更新（逐个 sha256 不符）",
  () => {
    editEvidence(evidenceFile, (file) => appendFileSync(file, "\n# tampered evidence\n"));
    return runGate();
  },
  1,
  ["证据摘要不符", "只能发候选版"],
);

expectCase(
  "负例：evidenceDigest 被篡改",
  () => {
    editRecord((record) => (record.gates["browser-chrome"].evidenceDigest = "0".repeat(64)));
    return runGate();
  },
  1,
  ["evidenceDigest 不符", "只能发候选版"],
);

expectCase(
  "负例：缺证据摘要 evidenceDigest",
  () => {
    editRecord((record) => delete record.gates["browser-firefox"].evidenceDigest);
    return runGate();
  },
  1,
  ["缺少证据摘要 evidenceDigest", "只能发候选版"],
);

expectCase(
  "负例：缺逐文件证据摘要 evidenceFiles",
  () => {
    editRecord((record) => delete record.gates["browser-edge"].evidenceFiles);
    return runGate();
  },
  1,
  ["缺少证据摘要 evidenceFiles", "只能发候选版"],
);

expectCase(
  "负例：evidenceFiles 中单个文件摘要被改",
  () => {
    editRecord((record) => (record.gates["browser-webkit"].evidenceFiles[0].sha256 = "0".repeat(64)));
    return runGate();
  },
  1,
  ["证据摘要不符", "只能发候选版"],
);

expectCase(
  "负例：证据目录内新增未登记文件（目录内不得再有新文件）",
  () => {
    const rel = evidenceDir.replace(/\\/g, "/").replace(/\/+$/, "") + "/__unlisted_selftest__.tmp";
    const absolute = resolve(evidenceBase, rel);
    mkdirSync(dirname(absolute), { recursive: true });
    writeFileSync(absolute, "unlisted evidence file\n");
    extraEvidenceFiles.push(rel);
    return runGate();
  },
  1,
  ["证据缺少摘要（未登记到 evidenceFiles）", "只能发候选版"],
);

expectCase(
  "负例：证据声明与 evidenceFiles 范围不一致（evidence 指向另一门禁文件）",
  () => {
    editRecord((record) => (record.gates["site-source"].evidence = [evidenceFile]));
    return runGate();
  },
  1,
  ["evidenceFiles 条目不在 evidence 声明范围内", "只能发候选版"],
);

/* --------------------- 新负例：runId / 制品 / 退出码 --------------------- */
expectCase(
  "负例：门槛 runId 与顶层不一致",
  () => {
    editRecord((record) => (record.gates["browser-edge"].runId = "other-run-000"));
    return runGate();
  },
  1,
  ["runId 不一致", "只能发候选版"],
);

expectCase(
  "负例：验收记录缺少顶层 runId",
  () => {
    editRecord((record) => delete record.runId);
    return runGate();
  },
  1,
  ["缺少顶层 runId", "只能发候选版"],
);

expectCase(
  "负例：门槛 artifactSha256 与记录及 tgz 实际摘要不符",
  () => {
    editRecord((record) => (record.gates["site-source"].artifactSha256.uni = "0".repeat(64)));
    return runGate();
  },
  1,
  ["门槛 site-source", "制品摘要不符", "只能发候选版"],
);

expectCase(
  "负例：门槛缺少 artifactSha256",
  () => {
    editRecord((record) => delete record.gates["business-scenarios"].artifactSha256);
    return runGate();
  },
  1,
  ["缺少制品摘要 artifactSha256", "只能发候选版"],
);

expectCase(
  "负例：门槛 exitCode 非 0",
  () => {
    editRecord((record) => (record.gates["windows-build"].exitCode = 1));
    return runGate();
  },
  1,
  ["exitCode 必须为 0", "只能发候选版"],
);

expectCase(
  "负例：门槛缺少 exitCode",
  () => {
    editRecord((record) => delete record.gates["windows-test"].exitCode);
    return runGate();
  },
  1,
  ["exitCode 必须为 0", "只能发候选版"],
);

expectCase(
  "负例：门槛 coverage 为空数组",
  () => {
    editRecord((record) => (record.gates["upgrade-rollback"].coverage = []));
    return runGate();
  },
  1,
  ["覆盖范围 coverage 为空数组", "只能发候选版"],
);

expectCase(
  "负例：门槛 toolVersions 缺少浏览器版本",
  () => {
    editRecord((record) => delete record.gates["browser-firefox"].toolVersions.browser);
    return runGate();
  },
  1,
  ["工具版本 toolVersions 不合规", "缺少 browser", "只能发候选版"],
);

expectCase(
  "负例：验收记录顶层 toolVersions 缺失",
  () => {
    editRecord((record) => delete record.toolVersions);
    return runGate();
  },
  1,
  ["缺少工具版本 toolVersions", "只能发候选版"],
);

expectCase(
  "负例：缺少必需门槛 public-source-build",
  () => {
    editRecord((record) => delete record.gates["public-source-build"]);
    return runGate();
  },
  1,
  ["缺少必需门槛 public-source-build", "只能发候选版"],
);

expectCase(
  "负例：旧版 schema 记录（vunojs-acceptance/1）不被接受",
  () => {
    editRecord((record) => (record.schema = "vunojs-acceptance/1"));
    return runGate();
  },
  1,
  ["schema 不受支持", "只能发候选版"],
);

const failed = cases.filter((item) => !item.ok);
console.log("---");
console.log(
  `${cases.length - failed.length}/${cases.length} 门禁自测用例通过${keep ? "；临时副本保留在 " + tempRoot : ""}`,
);
if (!keep) rmSync(tempRoot, { recursive: true, force: true });
if (failed.length) process.exitCode = 1;
