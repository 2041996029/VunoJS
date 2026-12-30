// 公开源码导出与发布门禁布局自测（VUNO-REL-005 / VUNO-QA-421 轻量验证）。
//
// 默认模式（无参数，可纳入 verify；不联网、不做完整安装构建）：
//   混合工作区：在临时“导出树”布局复制 build/site-source.mjs、build/release-gate.mjs 与
//     package.json（不含 lab/、apps/vue/website），验证：
//     - site-source 在公开布局打印跳过并 exit 0（--check 与生成均不写 artifacts）；
//     - release-gate --help 不依赖 package.json/上层 lab 布局；缺记录时按导出根 releases/ 报错而非 ENOENT；
//     - 合成 vunojs-acceptance/2 夹具在导出布局可放行（全部 14 项门槛），且制品摘要/缺必需要素会被拒绝；
//     - 混合工作区当前脚本 --help 正常、默认 releases 目录指向 <repo>/releases/<version>。
//   公开导出树（当前目录即导出根）：直接在当前树验证 site-source 跳过、release-gate --help 与缺记录提示，
//     并在临时副本运行合成夹具正/负例；不写入仓库。
//
// 验收模式（仅混合工作区；真实导出并构建，需在 .lab-lock 串行锁内运行）：
//   node tests/public-source.mjs --acceptance --evidence <整改包/evidence> --id <m7-id> [--keep]
//   调 build/candidate.mjs 导出 → 导出源根 `pnpm install --frozen-lockfile` → `pnpm run build` →
//   消费端离线 `pnpm install --offline` 安装导出树打出的两份 tgz → Vite 构建 → Chrome
//   HnButton 点击/品牌版本冒烟；写 evidence/gate/public-source-build.{log,json,source.json,
//   packages.sha256,consumer.json}。不修改主树 artifacts/ledger/releases，也不做对外发布。
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const labRoot = resolve(scriptDir, "..");
const parentRoot = resolve(labRoot, "..");
// 混合工作区：上层是仓库根（lab/package.json + lab/apps/vue/website），当前目录即 lab/。
const mixedWorkspace =
  existsSync(join(parentRoot, "lab", "package.json")) &&
  existsSync(join(parentRoot, "lab", "apps", "vue", "website")) &&
  existsSync(join(labRoot, "apps", "vue", "website"));
const ACCEPTANCE_SCHEMA = "vunojs-acceptance/2";
const GATE_IDS = [
  "windows-build",
  "windows-test",
  "linux-build-test",
  "linux-production-serve",
  "public-source-build",
  "browser-chrome",
  "browser-edge",
  "browser-firefox",
  "browser-webkit",
  "wechat-compile",
  "wechat-run",
  "business-scenarios",
  "upgrade-rollback",
  "site-source",
];

const cli = process.argv.slice(2);
const opt = { acceptance: false, keep: false, evidence: null, id: null };
for (let index = 0; index < cli.length; index++) {
  const arg = cli[index];
  if (arg === "--acceptance") opt.acceptance = true;
  else if (arg === "--keep") opt.keep = true;
  else if (arg === "--evidence") opt.evidence = cli[++index];
  else if (arg === "--id") opt.id = cli[++index];
  else {
    console.error("未知参数: " + arg);
    process.exit(2);
  }
}
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");
const isWin = process.platform === "win32";
/**
 * 检查公开导出树中公开文档的相对链接是否指向已导出文件。
 * 范围：README/CONTRIBUTING/SECURITY/CODE_OF_CONDUCT/CODEOWNERS、docs/**、.github/**（不含 CHANGELOG.md，
 * 其历史记录链接不随公开导出迁移）。外部 http(s)/mailto/页内锚点忽略。
 */
function findUnresolvedDocLinks(sourceRoot) {
  const files = new Set(["README.md", "CONTRIBUTING.md", "SECURITY.md", "CODE_OF_CONDUCT.md", "CODEOWNERS"]);
  const visit = (rel) => {
    const absolute = join(sourceRoot, rel);
    if (!existsSync(absolute)) return;
    for (const entry of readdirSync(absolute, { withFileTypes: true })) {
      const child = rel + "/" + entry.name;
      if (entry.isDirectory()) visit(child);
      else if (/\.(md|ya?ml)$/.test(entry.name)) files.add(child);
    }
  };
  visit("docs");
  visit(".github");
  const unresolved = [];
  let checked = 0;
  for (const file of [...files].sort()) {
    const full = join(sourceRoot, file);
    if (!existsSync(full)) {
      unresolved.push(file + "（文件缺失）");
      continue;
    }
    const text = readFileSync(full, "utf8");
    const base = dirname(full);
    for (const match of text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const link = match[1];
      if (/^(https?:|mailto:|#|<)/.test(link)) continue;
      const target = link.split("#")[0];
      if (!target) continue;
      checked++;
      const candidates = [
        resolve(base, decodeURIComponent(target)),
        join(sourceRoot, decodeURIComponent(target).replace(/^\.\//, "")),
      ];
      if (!candidates.some((candidate) => existsSync(candidate))) unresolved.push(file + " -> " + link);
    }
  }
  return { checked, docs: files.size, unresolved };
}
function shell(commandLine, cwd, extraEnv = {}) {
  const result = spawnSync(isWin ? "cmd.exe" : "/bin/sh", isWin ? ["/d", "/s", "/c", commandLine] : ["-c", commandLine], {
    cwd,
    env: { ...process.env, ...extraEnv },
    encoding: "utf8",
    windowsHide: true,
    maxBuffer: 64 * 1024 * 1024,
  });
  return {
    exit: typeof result.status === "number" ? result.status : 1,
    output: (result.stdout || "") + (result.stderr || "") + (result.error ? "\n[spawn error] " + result.error.message : ""),
  };
}

/* ============================ 验收模式：真实导出构建 ============================ */
function writeEvidenceBundle(root, version, tgzPaths) {
  const release = join(root, "releases", version);
  mkdirSync(join(release, "artifacts"), { recursive: true });
  const hashes = {};
  const bytes = {};
  for (const kind of ["vue", "uni"]) {
    const file = join(release, "artifacts", `vunojs-ui-${kind}-${version}.tgz`);
    copyFileSync(tgzPaths[kind], file);
    const buffer = readFileSync(file);
    hashes[kind] = sha256(buffer);
    bytes[kind] = buffer.length;
  }
  writeFileSync(
    join(release, "SHA256SUMS"),
    ["vue", "uni"].map((kind) => `${hashes[kind]}  artifacts/vunojs-ui-${kind}-${version}.tgz`).join("\n") + "\n",
  );
  const productionSha = sha256(Buffer.from("fixture production output " + version));
  const pagesSha = sha256(Buffer.from("fixture pages output " + version));
  const manifest = {
    schema: "vunojs-site-source/2",
    version,
    framework: {
      version,
      installed: { vue: version, uni: version },
      dist: { vue: version, uni: version },
      tarballs: { vue: { path: `lab/artifacts/vunojs-ui-vue-${version}.tgz`, bytes: bytes.vue, sha256: hashes.vue }, uni: { path: `lab/artifacts/vunojs-ui-uni-${version}.tgz`, bytes: bytes.uni, sha256: hashes.uni } },
    },
    artifacts: {
      production: { present: true, sha256: productionSha },
      pages: { present: true, sha256: pagesSha },
    },
  };
  const manifestBuffer = Buffer.from(JSON.stringify(manifest, null, 2) + "\n");
  writeFileSync(join(release, "artifacts", `site-source-${version}.json`), manifestBuffer);
  // 证据：一个文件 + 一个目录，覆盖目录递归展开与未登记文件校验。
  const bundle = join(root, "evidence-bundle");
  mkdirSync(join(bundle, "evidence", "gate", "shots"), { recursive: true });
  const logText = `fixture public-source-build evidence ${version}\n`;
  writeFileSync(join(bundle, "evidence", "gate", "smoke.log"), logText);
  writeFileSync(join(bundle, "evidence", "gate", "shots", "shot.txt"), "fixture screenshot marker\n");
  const shotMarker = Buffer.from("fixture screenshot marker\n");
  const files = [
    { path: "evidence/gate/shots/shot.txt", sha256: sha256(shotMarker), bytes: shotMarker.length },
    { path: "evidence/gate/smoke.log", sha256: sha256(Buffer.from(logText)), bytes: Buffer.byteLength(logText) },
  ].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const evidenceDigest = sha256(Buffer.from(files.map((f) => `${f.sha256}  ${f.path}\n`).join(""), "utf8"));
  const runId = "fixture-run-" + version;
  const gateTools = {
    node: "v24.19.0",
    npm: "11.17.0",
    pnpm: "9.15.4",
    platform: "win32 x64",
    browser: "159.0.0.0",
    ideExeVersion: "2.02.0",
    sdk: "3.18.3",
    image: "node:24-bookworm-slim",
    imageInfo: "sha256:fixture-image",
  };
  const gates = {};
  for (const id of GATE_IDS) {
    gates[id] = {
      status: "passed",
      command: "node tests/public-source.mjs --fixture " + id,
      runId,
      toolVersions: { ...gateTools },
      exitCode: 0,
      coverage: ["fixture coverage: " + id],
      durationSeconds: 0.1,
      artifactSha256: { vue: hashes.vue, uni: hashes.uni },
      evidence: ["evidence/gate/smoke.log", "evidence/gate/shots"],
      evidenceFiles: files.map((f) => ({ ...f })),
      evidenceDigest,
    };
  }
  const record = {
    schema: ACCEPTANCE_SCHEMA,
    version,
    runId,
    toolVersions: {
      node: "v24.19.0",
      npm: "11.17.0",
      pnpm: "9.15.4",
      platform: "win32 x64",
      browsers: { chrome: "159.0.0.0", edge: "159.0.0.0", firefox: "153.0", webkit: "26.5" },
      linux: { image: "node:24-bookworm-slim", imageInfo: "sha256:fixture-image", node: "v24.23.0", npm: "11.21.3", pnpm: "9.15.4" },
      wechat: { ideExeVersion: "2.02.0", ideLogBuild: "2.02.0", sdk: "3.18.3" },
    },
    evidenceRoot: bundle,
    artifacts: {
      vue: { file: `artifacts/vunojs-ui-vue-${version}.tgz`, sha256: hashes.vue, bytes: bytes.vue },
      uni: { file: `artifacts/vunojs-ui-uni-${version}.tgz`, sha256: hashes.uni, bytes: bytes.uni },
    },
    siteSource: {
      file: `artifacts/site-source-${version}.json`,
      sha256: sha256(manifestBuffer),
      productionSha256: productionSha,
      pagesSha256: pagesSha,
    },
    gates,
    environment: {},
  };
  writeFileSync(join(release, "acceptance.json"), JSON.stringify(record, null, 2) + "\n");
  return release;
}

async function runAcceptance() {
  if (!mixedWorkspace) {
    console.error("--acceptance 只能在混合工作区运行（需要 candidate.mjs、lab/artifacts 与官网输入）。");
    process.exit(2);
  }
  const id = opt.id;
  if (!id || !/^m[67]-[a-z0-9-]+$/.test(id)) {
    console.error("缺少合法 --id（需 m6-/m7-<identifier>）");
    process.exit(2);
  }
  const evidenceDir = opt.evidence
    ? resolve(opt.evidence)
    : resolve(parentRoot, "VunoJS-Remediation-20261230", "evidence");
  const gateDir = join(evidenceDir, "gate");
  mkdirSync(gateDir, { recursive: true });
  const logFile = join(gateDir, "public-source-build.log");
  // 只清理本脚本拥有的旧证据，避免失败重跑时留下上一次成功的 consumer/source 摘要。
  for (const name of [
    "public-source-build.log",
    "public-source-build.json",
    "public-source-build-source.json",
    "public-source-build-packages.sha256",
    "public-source-build-consumer.json",
  ]) {
    rmSync(join(gateDir, name), { force: true });
  }
  writeFileSync(logFile, "");
  const log = (line = "") => appendFileSync(logFile, line + "\n");
  const steps = [];
  const isFailure = { value: false };
  function sh(name, commandLine, cwd, extraEnv = {}) {
    log("== " + name + " :: " + commandLine + " (cwd=" + cwd + ")");
    const started = Date.now();
    const result = shell(commandLine, cwd, extraEnv);
    const seconds = Math.round(((Date.now() - started) / 1000) * 10) / 10;
    if (result.output.trim()) log(result.output.replace(/\r\n/g, "\n").trimEnd());
    log("== " + name + " EXIT=" + result.exit + " DURATION=" + seconds + "s");
    steps.push({ name, command: commandLine, exit: result.exit, seconds });
    if (result.exit !== 0) isFailure.value = true;
    return { ...result, seconds };
  }
  const version = JSON.parse(readFileSync(join(labRoot, "package.json"), "utf8")).version;
  const fromMain = (kind) => join(labRoot, "artifacts", `vunojs-ui-${kind}-${version}.tgz`);
  const fromSource = (kind) => join(sourceDir, "artifacts", `vunojs-ui-${kind}-${version}.tgz`);
  const consumerDir = resolve(labRoot, "..", "test-results", id, "candidate", "consumer");
  const candidateDir = resolve(labRoot, "..", "test-results", id, "candidate");
  const sourceDir = join(candidateDir, "source");
  const mainArtifacts = {};
  for (const kind of ["vue", "uni"]) mainArtifacts[kind] = existsSync(fromMain(kind)) ? sha256(readFileSync(fromMain(kind))) : null;
  log("== public-source-build acceptance " + new Date().toISOString());
  log("version=" + version + " id=" + id + " lab=" + labRoot);

  const exportStep = sh("candidate export", `node build/candidate.mjs ${id}`, labRoot);
  const exportedFiles = Number((exportStep.output.match(/^(\d+) source files/m) || [])[1] || 0);
  if (exportStep.exit !== 0 || !existsSync(sourceDir)) isFailure.value = true;

  let installStep = { exit: 1, seconds: 0 };
  let buildStep = { exit: 1, seconds: 0 };
  let consumerInstall = { exit: 1, seconds: 0 };
  let consumerBuild = { exit: 1, seconds: 0 };
  const rebuiltArtifactSha256 = { vue: null, uni: null };
  let artifactMatch = false;
  let consumerReport = { ok: false, errors: ["skipped"] };
  let linkReport = { checked: 0, docs: 0, unresolved: [] };
  const consumerPkgPath = join(consumerDir, "package.json");

  if (!isFailure.value) {
    // 证据来源清单（导出文件逐个摘要 + 候选包校验值），随证据归档。
    copyFileSync(join(candidateDir, "source-sha256.json"), join(gateDir, "public-source-build-source.json"));
    copyFileSync(join(candidateDir, "SHA256SUMS"), join(gateDir, "public-source-build-packages.sha256"));
    installStep = sh("exported source: pnpm install --frozen-lockfile", "pnpm install --frozen-lockfile", sourceDir, { CI: "true" });
    buildStep = sh("exported source: pnpm run build", "pnpm run build", sourceDir, { CI: "true" });
    for (const kind of ["vue", "uni"]) {
      rebuiltArtifactSha256[kind] = existsSync(fromSource(kind)) ? sha256(readFileSync(fromSource(kind))) : null;
    }
    artifactMatch =
      Boolean(mainArtifacts.vue) &&
      Boolean(mainArtifacts.uni) &&
      rebuiltArtifactSha256.vue === mainArtifacts.vue &&
      rebuiltArtifactSha256.uni === mainArtifacts.uni;
    log("artifact match=" + artifactMatch + " main=" + JSON.stringify(mainArtifacts) + " rebuilt=" + JSON.stringify(rebuiltArtifactSha256));
    if (!artifactMatch) {
      log("ERROR: 导出树重建的 tgz 摘要与主树最终制品不一致");
      isFailure.value = true;
    }
  }

  if (!isFailure.value) {
    mkdirSync(consumerDir, { recursive: true });
    writeFileSync(join(consumerDir, ".npmrc"), "auto-install-peers=false\n");
    writeFileSync(
      consumerPkgPath,
      JSON.stringify(
        {
          name: "vunojs-public-source-consumer",
          private: true,
          type: "module",
          dependencies: {
            "@vunojs-ui/vue": `file:../source/artifacts/vunojs-ui-vue-${version}.tgz`,
            "@vunojs-ui/uni": `file:../source/artifacts/vunojs-ui-uni-${version}.tgz`,
            vue: "3.4.21",
          },
          devDependencies: { vite: "6.4.6" },
        },
        null,
        2,
      ) + "\n",
    );
    writeFileSync(
      join(consumerDir, "index.html"),
      [
        "<!doctype html>",
        '<html lang="zh-CN">',
        '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
        "<title>VunoJS public source consumer smoke</title></head>",
        '<body><div id="app"></div><script type="module" src="/main.js"></script></body>',
        "</html>",
        "",
      ].join("\n"),
    );
    // 只导入已安装包的构建产物与公共样式（不依赖源码、alias 或本地路径）。
    writeFileSync(
      join(consumerDir, "main.js"),
      [
        'import { createApp, h, ref } from "vue";',
        'import { HnButton } from "@vunojs-ui/vue";',
        'import "@vunojs-ui/vue/style.css";',
        "",
        "const app = createApp({",
        "  setup() {",
        "    const count = ref(0);",
        "    return () =>",
        '      h("div", { id: "smoke" }, [',
        '        h(HnButton, {',
        '          id: "smoke-btn",',
        '          label: "离线消费端计数",',
        "          primary: true,",
        "          onClick: () => {",
        "            count.value += 1;",
        "          },",
        "        }),",
        '        h("span", { id: "count" }, String(count.value)),',
        "      ]);",
        "  },",
        "});",
        'app.mount("#app");',
        "",
      ].join("\n"),
    );
    consumerInstall = sh(
      "consumer: pnpm install --offline（本地 tgz）",
      "pnpm install --offline --ignore-scripts --no-frozen-lockfile",
      consumerDir,
      { CI: "true" },
    );
    const installed = {};
    for (const kind of ["vue", "uni"]) {
      try {
        installed[kind] = JSON.parse(readFileSync(join(consumerDir, "node_modules", "@vunojs-ui", kind, "package.json"), "utf8")).version;
      } catch {
        installed[kind] = null;
      }
    }
    log("consumer installed @vunojs-ui/vue=" + installed.vue + " @vunojs-ui/uni=" + installed.uni + " expected=" + version);
    if (consumerInstall.exit === 0 && (installed.vue !== version || installed.uni !== version)) {
      log("ERROR: 离线安装后的 @vunojs-ui/vue 或 @vunojs-ui/uni 版本与放行版本不一致");
      isFailure.value = true;
    }
    if (consumerInstall.exit !== 0) isFailure.value = true;
  }

  if (!isFailure.value) {
    consumerBuild = sh("consumer: vite build（使用已安装 tgz）", "node node_modules/vite/bin/vite.js build", consumerDir, { CI: "true" });
    const distIndex = join(consumerDir, "dist", "index.html");
    if (consumerBuild.exit !== 0 || !existsSync(distIndex)) {
      log("ERROR: 消费端 Vite 构建失败或缺少 dist/index.html");
      isFailure.value = true;
    }
  }

  if (!isFailure.value) {
    consumerReport = await runConsumerSmoke(consumerDir, version, log);
    if (!consumerReport.ok) {
      log("ERROR: 消费端 Chrome 冒烟失败: " + JSON.stringify(consumerReport.errors));
      isFailure.value = true;
    }
    writeFileSync(join(gateDir, "public-source-build-consumer.json"), JSON.stringify(consumerReport, null, 2) + "\n");
  }

  // 公开导出树的公开文档相对链接必须有效（README/SECURITY/docs/telemetry.md/docs/dependencies.md/.github 等）。
  if (existsSync(sourceDir)) {
    linkReport = findUnresolvedDocLinks(sourceDir);
    log(
      "doc links: checked=" + linkReport.checked + " docs=" + linkReport.docs + " unresolved=" + linkReport.unresolved.length,
    );
    for (const item of linkReport.unresolved) log("  UNRESOLVED DOC LINK: " + item);
    if (linkReport.unresolved.length) {
      log("ERROR: 公开导出树文档存在未解析相对链接（公开链接必须有效）");
      isFailure.value = true;
    }
  }

  const totalSeconds = Math.round(steps.reduce((sum, step) => sum + step.seconds, 0) * 10) / 10;
  const exitCode = isFailure.value ? 1 : 0;
  const coverage = [
    `公开导出：node build/candidate.mjs ${id}（${exportedFiles} 个源文件，exit ${exportStep.exit}）`,
    `导出源根：pnpm install --frozen-lockfile（exit ${installStep.exit}）`,
    `导出源根：pnpm run build（exit ${buildStep.exit}；重建双包 tgz 摘要与主树一致=${artifactMatch}）`,
    `消费端：离线 pnpm install --offline 安装两份 tgz（exit ${consumerInstall.exit}）`,
    `消费端：Vite 生产构建（exit ${consumerBuild.exit}）`,
    `消费端：Chrome 打开页面、点击 HnButton 计数 0→1、品牌版本输出断言（exit ${consumerReport.ok ? 0 : 1}）`,
    `公开文档相对链接检查（${linkReport.docs} 个文档、${linkReport.checked} 条链接，未解析 ${linkReport.unresolved.length} 条）`,
  ];
  const toolVersions = {
    node: process.version,
    npm: shell("npm --version", labRoot).output.trim().split(/\r?\n/).pop(),
    pnpm: shell("pnpm --version", labRoot).output.trim().split(/\r?\n/).pop(),
    platform: `${process.platform} ${process.arch}`,
    browser: consumerReport.browserVersion || "",
    engine: "chromium",
  };
  const summary = {
    ok: !isFailure.value,
    gate: "public-source-build",
    version,
    exportId: id,
    exportedFiles,
    candidateDir: `test-results/${id}/candidate`,
    sourceDir: `test-results/${id}/candidate/source`,
    steps,
    exitCode,
    durationSeconds: totalSeconds,
    toolVersions,
    artifactSha256: mainArtifacts,
    rebuiltArtifactSha256,
    artifactMatch,
    consumer: consumerReport,
    docLinks: linkReport,
    coverage,
    log: "evidence/gate/public-source-build.log",
    finishedAt: new Date().toISOString(),
  };
  writeFileSync(join(gateDir, "public-source-build.json"), JSON.stringify(summary, null, 2) + "\n");
  console.log(
    `${summary.ok ? "PASS" : "FAIL"}  public-source-build ${version}（导出 ${exportedFiles} 文件；安装 ${installStep.exit}；构建 ${buildStep.exit}；消费安装 ${consumerInstall.exit}；消费构建 ${consumerBuild.exit}；冒烟 ${consumerReport.ok ? 0 : 1}；${totalSeconds}s）`,
  );
  console.log("evidence:", join(gateDir, "public-source-build.json"));
  if (!summary.ok) {
    console.log("步骤：", JSON.stringify(steps.map((step) => ({ name: step.name, exit: step.exit }))));
  }
  process.exit(exitCode);
}

/** 消费端冒烟：本地静态服务 + 已安装的 playwright-core 启动本机 Chrome，点击 HnButton 并核对品牌版本输出。 */
async function runConsumerSmoke(consumerDir, version, log) {
  const report = {
    ok: false,
    version,
    browserVersion: null,
    checks: [],
    brandLines: [],
    errors: [],
    screenshot: null,
  };
  const dist = join(consumerDir, "dist");
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
  };
  const server = createServer((request, response) => {
    try {
      const url = new URL(request.url, "http://127.0.0.1");
      let file = join(dist, decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname));
      if (!file.startsWith(dist)) {
        response.writeHead(403).end();
        return;
      }
      if (!existsSync(file) || !statSync(file).isFile()) {
        if (existsSync(join(dist, "index.html")) && !extname(url.pathname)) file = join(dist, "index.html");
        else {
          response.writeHead(404).end("not found");
          return;
        }
      }
      response.writeHead(200, { "content-type": mime[extname(file).toLowerCase()] || "application/octet-stream" });
      response.end(readFileSync(file));
    } catch (error) {
      response.writeHead(500).end(String(error.message));
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = "http://127.0.0.1:" + server.address().port + "/";
  let browser;
  try {
    const playwrightPath = resolve(labRoot, "node_modules", "playwright-core", "index.mjs");
    if (!existsSync(playwrightPath)) throw Error("缺少 playwright-core: " + playwrightPath);
    const { chromium } = await import(pathToFileURL(playwrightPath).href);
    browser = await chromium.launch({ channel: "chrome" });
    report.browserVersion = browser.version();
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, locale: "zh-CN" });
    const consoleLines = [];
    page.on("console", (message) => consoleLines.push(message.text()));
    page.on("pageerror", (error) => report.errors.push(error.message));
    const check = (id, ok, detail) => {
      report.checks.push({ id, ok: Boolean(ok), detail });
      if (!ok) report.errors.push(id + ": " + detail);
    };
    await page.goto(base, { waitUntil: "load" });
    await page.waitForSelector("#smoke-btn", { timeout: 20000 });
    check("page-title", (await page.title()) === "VunoJS public source consumer smoke", await page.title());
    const before = await page.locator("#count").innerText();
    await page.locator("#smoke-btn").click();
    await page.waitForFunction(() => document.querySelector("#count")?.textContent === "1", null, { timeout: 10000 });
    const after = await page.locator("#count").innerText();
    check("button-click", before === "0" && after === "1", `#count ${before} → ${after}`);
    report.brandLines = consoleLines.filter((line) => /VunoJS/.test(line) && /官网：VunoJS\.com/.test(line));
    const brandOk = report.brandLines.some((line) => line.includes(`VunoJS v${version} · 官网：VunoJS.com`));
    check("console-brand-version", brandOk, `品牌输出: ${JSON.stringify(report.brandLines)}`);
    check("page-errors", report.errors.filter((item) => !item.includes(":")).length === 0, JSON.stringify(report.errors));
    const screenshot = join(consumerDir, "smoke.png");
    await page.screenshot({ path: screenshot, fullPage: false });
    report.screenshot = screenshot;
  } catch (error) {
    report.errors.push("FATAL " + error.message);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
  report.ok = report.errors.length === 0 && report.checks.length > 0 && report.checks.every((item) => item.ok);
  log("consumer smoke ok=" + report.ok + " browser=" + report.browserVersion + " checks=" + report.checks.length + " errors=" + JSON.stringify(report.errors));
  return report;
}

/* ============================ 默认模式：轻量布局自测 ============================ */
function runLightweight() {
  const version = JSON.parse(readFileSync(join(labRoot, "package.json"), "utf8")).version;
  const tempRoot = mkdtempSync(join(tmpdir(), "vunojs-public-source-"));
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
    if (!ok) console.log(result.out.split(/\r?\n/).slice(-14).join("\n"));
  }
  const run = (cwd, args) => {
    const result = spawnSync(process.execPath, args, { cwd, encoding: "utf8", windowsHide: true });
    return { code: result.status, out: (result.stdout || "") + (result.stderr || "") };
  };
  try {
    // 1) 导出布局：混合工作区时在临时目录复制脚本与 package.json；公开树直接使用当前根（只读）。
    let exportRoot = labRoot;
    if (mixedWorkspace) {
      exportRoot = join(tempRoot, "export");
      mkdirSync(join(exportRoot, "build"), { recursive: true });
      for (const name of ["site-source.mjs", "release-gate.mjs"]) {
        copyFileSync(join(labRoot, "build", name), join(exportRoot, "build", name));
      }
      copyFileSync(join(labRoot, "package.json"), join(exportRoot, "package.json"));
      // 只带公开树布局（无上层 lab/、无 apps/vue/website）。
    }
    const manifestInExport = join(exportRoot, "artifacts", `site-source-${version}.json`);
    expect("导出布局：site-source --check 打印跳过并 exit 0", () => run(exportRoot, ["build/site-source.mjs", "--check"]), 0, [
      "skip",
      "公开源码导出树",
      "--check 同样跳过",
    ]);
    expect("导出布局：site-source 生成模式同样跳过且不写 artifacts", () => run(exportRoot, ["build/site-source.mjs"]), 0, [
      "skip",
      "公开源码导出树",
    ]);
    expect(
      "导出布局：site-source 跳过时不写清单/不创建 artifacts（公开树构建产物 artifacts 可已存在）",
      () => {
        const created = existsSync(manifestInExport) || (mixedWorkspace && existsSync(join(exportRoot, "artifacts")));
        return { code: created ? 1 : 0, out: created ? "site-source 在导出布局写了清单或创建了 artifacts 目录" : "ok" };
      },
      0,
      ["ok"],
    );
    expect("导出布局：release-gate --help 在无上层 lab/ 布局时可用", () => run(exportRoot, ["build/release-gate.mjs", "--help"]), 0, [
      "用法:",
      "vunojs-acceptance/2",
    ]);
    const bareRoot = join(tempRoot, "bare");
    mkdirSync(join(bareRoot, "build"), { recursive: true });
    copyFileSync(join(labRoot, "build", "release-gate.mjs"), join(bareRoot, "build", "release-gate.mjs"));
    expect("帮助先于任何 I/O：缺少 package.json 的裸目录 --help 仍 exit 0", () => run(bareRoot, ["build/release-gate.mjs", "--help"]), 0, [
      "用法:",
    ]);
    expect(
      "导出布局：默认 releases 目录位于导出根，缺记录时报错而非 ENOENT",
      () => run(exportRoot, ["build/release-gate.mjs", "--version", version]),
      1,
      ["缺少同版本验收记录", "releases"],
      ["ENOENT", "Cannot find module", "ERR_MODULE_NOT_FOUND"],
    );
    if (!mixedWorkspace) {
      expect(
        "公开导出树：README/SECURITY/CONTRIBUTING/docs 与 .github 的相对链接均可解析",
        () => {
          const links = findUnresolvedDocLinks(exportRoot);
          return {
            code: links.unresolved.length ? 1 : 0,
            out: links.unresolved.length
              ? "unresolved: " + links.unresolved.join("; ")
              : `links ok（${links.docs} 文档 / ${links.checked} 链接）`,
          };
        },
        0,
        ["links ok"],
      );
    }

    // 2) 合成 v2 验收夹具：导出布局下正例放行 + 负例拒绝（使用临时副本，不写仓库）。
    const fixtureRoot = join(tempRoot, "fixture-export");
    mkdirSync(join(fixtureRoot, "build"), { recursive: true });
    for (const name of ["site-source.mjs", "release-gate.mjs"]) {
      copyFileSync(join(labRoot, "build", name), join(fixtureRoot, "build", name));
    }
    copyFileSync(join(labRoot, "package.json"), join(fixtureRoot, "package.json"));
    const tgzPaths = {
      vue: join(labRoot, "artifacts", `vunojs-ui-vue-${version}.tgz`),
      uni: join(labRoot, "artifacts", `vunojs-ui-uni-${version}.tgz`),
    };
    if (!existsSync(tgzPaths.vue) || !existsSync(tgzPaths.uni)) {
      console.error("缺少构建制品 " + tgzPaths.vue + "；请先运行 pnpm run build 再运行本测试。");
      process.exit(2);
    }
    const release = writeEvidenceBundle(fixtureRoot, version, tgzPaths);
    expect(
      "导出布局：合成 v2 验收夹具（runId/制品/证据摘要齐全）全部 14 项门槛通过",
      () => run(fixtureRoot, ["build/release-gate.mjs", "--version", version]),
      0,
      ["全部 14 项必需门槛通过", "可按发布规范放行"],
    );
    const recordPath = join(release, "acceptance.json");
    const pristine = readFileSync(recordPath, "utf8");
    expect(
      "导出布局：门槛 artifactSha256 不符被拒绝",
      () => {
        const record = JSON.parse(pristine);
        record.gates["public-source-build"].artifactSha256.vue = "0".repeat(64);
        writeFileSync(recordPath, JSON.stringify(record, null, 2) + "\n");
        const result = run(fixtureRoot, ["build/release-gate.mjs", "--version", version]);
        writeFileSync(recordPath, pristine);
        return result;
      },
      1,
      ["制品摘要不符", "只能发候选版"],
    );
    expect(
      "导出布局：缺少 public-source-build 门槛被拒绝",
      () => {
        const record = JSON.parse(pristine);
        delete record.gates["public-source-build"];
        writeFileSync(recordPath, JSON.stringify(record, null, 2) + "\n");
        const result = run(fixtureRoot, ["build/release-gate.mjs", "--version", version]);
        writeFileSync(recordPath, pristine);
        return result;
      },
      1,
      ["缺少必需门槛 public-source-build", "只能发候选版"],
    );

    // 3) 混合工作区当前脚本与默认目录。
    if (mixedWorkspace) {
      expect("混合工作区：release-gate --help 正常", () => run(labRoot, ["build/release-gate.mjs", "--help"]), 0, ["用法:"]);
      expect(
        "混合工作区：默认验收记录目录为 <repo>/releases/<version>",
        () => run(labRoot, ["build/release-gate.mjs", "--version", "0.0.0-nonexistent"]),
        1,
        ["缺少同版本验收记录", "0.0.0-nonexistent"],
      );
    } else {
      console.log("PASS  公开导出树：跳过混合工作区专属检查（当前树即导出布局，已在上方验证）");
    }
  } finally {
    const failed = cases.filter((item) => !item.ok);
    console.log("---");
    console.log(
      `${cases.length - failed.length}/${cases.length} 公开源码/布局自测用例通过${opt.keep ? "；临时目录保留在 " + tempRoot : ""}`,
    );
    if (!opt.keep) rmSync(tempRoot, { recursive: true, force: true });
    if (failed.length) process.exitCode = 1;
  }
}

if (opt.acceptance) await runAcceptance();
else runLightweight();
