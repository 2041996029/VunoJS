// 依赖安全公告门禁（VUNO-SEC-002）。
// 用法：
//   node tests/security-advisories.mjs          静态门禁（无需网络）：核对三套锁的已修项下限、保留项与 docs/dependencies.md 字段。
//   node tests/security-advisories.mjs --audit  实时模式（需网络与 npm/pnpm）：对三套锁运行 audit，命中集合必须等于由锁推导的预期保留集合。
// 说明：静态模式不能替代实时审计；网络不可用时实时模式会明确失败，不能静默当作通过。

import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const lab = fileURLToPath(new URL("../", import.meta.url));
const live = process.argv.includes("--audit");
const failures = [];
const notes = [];
const fail = (msg) => failures.push(msg);

const readJson = (rel) => JSON.parse(readFileSync(resolve(lab, rel), "utf8").replace(/^\uFEFF/, ""));
const pnpmLock = readFileSync(resolve(lab, "pnpm-lock.yaml"), "utf8");
const uniLock = readJson("apps/uni/package-lock.json");
const vueLock = readJson("apps/vue/package-lock.json");
const labPkg = readJson("package.json");
const uniPkg = readJson("apps/uni/package.json");

// 公开导出树中 lab 源码即仓库根：文档位于 docs/；混合工作区中位于 ../docs/。两种布局都要可用。
const docCandidates = [resolve(lab, "../docs/dependencies.md"), resolve(lab, "docs/dependencies.md")];
const docPath = docCandidates.find((p) => existsSync(p));
if (!docPath) {
  console.error("security-advisories: 找不到 docs/dependencies.md（已检查两种导出布局）");
  process.exit(1);
}
const doc = readFileSync(docPath, "utf8");
const docLines = doc.split(/\r?\n/);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function pnpmVersions(name) {
  const re = new RegExp("^  '?" + esc(name) + "@([^\\s:'(]+)", "gm");
  const out = new Set();
  for (const m of pnpmLock.matchAll(re)) out.add(m[1]);
  return [...out];
}
function npmVersions(lock, name) {
  const out = new Set();
  for (const [key, meta] of Object.entries(lock.packages || {})) {
    if (key.endsWith("node_modules/" + name) && meta && meta.version) out.add(meta.version);
  }
  return [...out];
}
function cmp(a, b) {
  const pa = String(a).split("-")[0].split(".").map(Number);
  const pb = String(b).split("-")[0].split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d < 0 ? -1 : 1;
  }
  return 0;
}
const atLeast = (v, floor) => cmp(v, floor) >= 0;
const inRange = (v, lo, hi) => cmp(v, lo) >= 0 && cmp(v, hi) < 0;

// 1) 已修项：锁内所有版本必须 >= 修复下限（禁止回退到受影响范围），且 overrides 必须保留安全版本。
const FIXED = [
  { lock: "lab", pkg: "minimatch", min: "11.0.8", overrides: "lab", why: "GHSA-g3hv-75wg-m249 / GHSA-c859-jr93-m5j4" },
  { lock: "uni", pkg: "@babel/core", min: "7.29.1", overrides: "uni", why: "GHSA-4x5r-pxfx-6jf8" },
  { lock: "uni", pkg: "adm-zip", min: "0.6.1", overrides: "uni", why: "adm-zip 8 项公告" },
  { lock: "uni", pkg: "body-parser", min: "1.20.9", overrides: "uni", why: "GHSA-27r3-jxmh-p828 等" },
  { lock: "uni", pkg: "cookie", min: "0.7.0", overrides: "uni", why: "GHSA-pxg6-pf52-xh8x" },
  { lock: "uni", pkg: "esbuild", min: "0.25.0", overrides: "uni", why: "GHSA-67mh-4wv8-2f99" },
  { lock: "uni", pkg: "path-to-regexp", min: "0.1.13", overrides: "uni", why: "GHSA-37ch-88jc-xwx2 等" },
  { lock: "uni", pkg: "postcss", min: "8.5.23", overrides: "uni", why: "postcss 4 项公告" },
  { lock: "uni", pkg: "postcss-selector-parser", min: "6.1.6", overrides: "uni", why: "postcss-selector-parser 3 项公告" },
  { lock: "uni", pkg: "qs", min: "6.16.1", overrides: "uni", why: "qs 5 项公告" },
  { lock: "uni", pkg: "send", min: "0.19.0", overrides: "uni", why: "GHSA-m6fv-jmcg-4jfg" },
  { lock: "uni", pkg: "source-map-js", min: "1.2.2", overrides: "uni", why: "GHSA-68fv-2mgg-jv7q" },
  { lock: "uni", pkg: "ws", min: "8.23.0", overrides: "uni", why: "ws 3 项公告" },
  { lock: "uni", pkg: "@intlify/message-resolver", min: "9.1.11", overrides: "uni", why: "GHSA-p2ph-7g93-hw3m" },
  { lock: "uni", pkg: "@intlify/core-base", min: "9.1.11", overrides: "uni", why: "GHSA-p2ph-7g93-hw3m（其余两项见保留项）" },
];
const labOverrides = (labPkg.pnpm && labPkg.pnpm.overrides) || {};
const uniOverrides = uniPkg.overrides || {};
for (const item of FIXED) {
  const versions = item.lock === "lab" ? pnpmVersions(item.pkg) : npmVersions(uniLock, item.pkg);
  if (!versions.length) {
    fail(`[已修项] ${item.lock} 锁中未找到 ${item.pkg}（预期 >=${item.min}）`);
    continue;
  }
  for (const v of versions) if (!atLeast(v, item.min)) fail(`[已修项] ${item.lock} 锁中 ${item.pkg}@${v} 低于修复下限 ${item.min}（${item.why}）`);
  const overrides = item.overrides === "lab" ? labOverrides : uniOverrides;
  const pinned = overrides[item.pkg];
  if (!pinned) fail(`[overrides] ${item.overrides}/package.json 缺少 ${item.pkg} 的安全 override（当前锁定 ${versions.join(", ")}，下限 ${item.min}）`);
  else if (!atLeast(pinned, item.min)) fail(`[overrides] ${item.overrides}/package.json 的 ${item.pkg}=${pinned} 低于修复下限 ${item.min}`);
}

// 2) 保留项：由锁推导当前仍未修复的公告，要求文档保留项表格逐项给出责任、复查频率与升级计划。
const retained = new Map(); // id -> { pkg, locks, condition }
const need = (id, pkg, lock, hit) => {
  if (!hit) return;
  if (!retained.has(id)) retained.set(id, { pkg, locks: new Set() });
  retained.get(id).locks.add(lock);
};
const labPhin = pnpmVersions("phin");
const uniPhin = npmVersions(uniLock, "phin");
need("GHSA-x565-32qp-m3vf", "phin", "lab", labPhin.some((v) => cmp(v, "3.7.1") < 0));
need("GHSA-x565-32qp-m3vf", "phin", "uni", uniPhin.some((v) => cmp(v, "3.7.1") < 0));
const labSsr = pnpmVersions("@vue/server-renderer");
const uniSsr = npmVersions(uniLock, "@vue/server-renderer");
const vueSsr = npmVersions(vueLock, "@vue/server-renderer");
need("GHSA-g2v6-rqmx-r4w6", "@vue/server-renderer", "lab", labSsr.some((v) => cmp(v, "3.5.42") < 0));
need("GHSA-g2v6-rqmx-r4w6", "@vue/server-renderer", "uni", uniSsr.some((v) => cmp(v, "3.5.42") < 0));
// Vue 普通示例宿主必须保持在修复范围（当前 3.5.46）；若回退到受影响范围直接失败。
for (const v of vueSsr) if (cmp(v, "3.5.42") < 0) fail(`[apps/vue] @vue/server-renderer@${v} 低于修复下限 3.5.42`);
const uniIntlify = npmVersions(uniLock, "@intlify/core-base");
need("GHSA-x8qp-wqqm-57ph", "@intlify/core-base", "uni", uniIntlify.some((v) => inRange(v, "9.0.0", "9.14.5")));
need("GHSA-8rc2-428q-7ww3", "@intlify/core-base", "uni", uniIntlify.some((v) => inRange(v, "9.0.0", "11.4.14")));

// 4.2 保留项表格范围
const start = docLines.findIndex((l) => /^###\s+4\.2\s+保留项/.test(l));
const end = docLines.findIndex((l, i) => i > start && /^##\s/.test(l));
if (start < 0 || end < 0) fail("[文档] 缺少 `### 4.2 保留项（未解决风险，逐项责任、范围与计划）` 表格或其后缺少下一个二级标题");
else {
  const section = docLines.slice(start, end).join("\n");
  for (const [id, info] of retained) {
    const row = docLines.slice(start, end).find((l) => l.startsWith(`| [${id}](${`https://github.com/advisories/${id}`})`));
    if (!row) {
      fail(`[文档] 保留项 ${id}（${info.pkg}，命中 ${[...info.locks].join("/")}）在 4.2 表中缺少独立行`);
      continue;
    }
    for (const field of ["责任人：", "复查频率：", "升级计划："]) if (!row.includes(field)) fail(`[文档] 保留项 ${id} 行缺少字段“${field}”`);
    if (!/(构建工具链|条件性 SSR|自动化)/.test(row)) fail(`[文档] 保留项 ${id} 行缺少可达性分级（构建工具链/条件性 SSR/自动化）`);
    if (!row.includes(info.pkg)) fail(`[文档] 保留项 ${id} 行未写明包名 ${info.pkg}`);
  }
  if (!section.includes("保留")) fail("[文档] 4.2 节未标明保留项");
}
// 若保留项已被上游修复退出命中范围，给出提醒（不失败），便于维护者同步文档与门禁。
for (const id of ["GHSA-x565-32qp-m3vf", "GHSA-g2v6-rqmx-r4w6", "GHSA-x8qp-wqqm-57ph", "GHSA-8rc2-428q-7ww3"]) {
  if (!retained.has(id)) notes.push(`保留项 ${id} 当前锁内已无命中，可评估更新 docs/dependencies.md 与保留清单`);
}
// 复查节奏与检查记录字段
if (!/每次发布前/.test(doc)) fail("[文档] 缺少“每次发布前”复查要求");
if (!/每月首个工作日/.test(doc)) fail("[文档] 缺少“每月首个工作日”复查要求");
if (!/构建发布负责人/.test(doc)) fail("[文档] 缺少责任角色“构建发布负责人”");
if (!/最近检查记录/.test(doc) || !/\d{4}-\d{2}-\d{2}/.test(doc)) fail("[文档] 缺少带日期的最近检查记录");
if (!/复查节奏与触发条件/.test(doc)) fail("[文档] 缺少“复查节奏与触发条件”章节");

// 3) 实时审计模式：命中集合必须恰好等于由锁推导的预期保留集合。
function runAudit(cmd, args, cwd, label) {
  const line = [cmd, ...args].join(" ");
  const r =
    process.platform === "win32"
      ? spawnSync("cmd.exe", ["/d", "/s", "/c", line], { cwd, encoding: "utf8", timeout: 180000, maxBuffer: 32 * 1024 * 1024, windowsHide: true })
      : spawnSync("/bin/sh", ["-c", line], { cwd, encoding: "utf8", timeout: 180000, maxBuffer: 32 * 1024 * 1024 });
  const text = (r.stdout || "").replace(/^\uFEFF/, "").trim();
  if (!text) {
    fail(`[实时审计] ${label} 未返回 JSON（可能网络/registry 不可用）：${(r.stderr || "").trim().split(/\r?\n/).slice(-3).join(" | ")}`);
    return null;
  }
  try {
    return JSON.parse(text);
  } catch {
    fail(`[实时审计] ${label} 输出不是可解析 JSON：${text.slice(0, 200)}`);
    return null;
  }
}
const idsFrom = (url) => (String(url || "").split("/").pop() || "").trim();
if (live) {
  const labAudit = runAudit("pnpm", ["audit", "--json"], lab, "lab pnpm audit");
  if (labAudit) {
    const got = new Set(Object.values(labAudit.advisories || {}).map((a) => idsFrom(a.url)));
    const want = new Set();
    for (const id of ["GHSA-x565-32qp-m3vf", "GHSA-g2v6-rqmx-r4w6"]) if (retained.get(id)?.locks.has("lab")) want.add(id);
    for (const id of got) if (!want.has(id)) fail(`[实时审计][lab] 出现未归档公告 ${id}（请更新 docs/dependencies.md、锁或处置）`);
    for (const id of want) if (!got.has(id)) fail(`[实时审计][lab] 文档保留项 ${id} 未命中，实时结果与静态预期不一致`);
    console.log(`audit lab: ${got.size} 个独立公告（预期保留 ${want.size}）`);
  }
  for (const [dir, label, want] of [
    ["apps/uni", "uni", new Set([...retained.keys()].filter((id) => retained.get(id).locks.has("uni")))],
    ["apps/vue", "vue", new Set()],
  ]) {
    const data = runAudit("npm", ["audit", "--json", "--package-lock-only", "--ignore-scripts"], resolve(lab, dir), label);
    if (!data) continue;
    const got = new Set();
    for (const v of Object.values(data.vulnerabilities || {})) for (const via of v.via || []) if (via && typeof via === "object") got.add(idsFrom(via.url));
    for (const id of got) if (!want.has(id)) fail(`[实时审计][${label}] 出现未归档公告 ${id}（请更新 docs/dependencies.md、锁或处置）`);
    for (const id of want) if (!got.has(id)) fail(`[实时审计][${label}] 文档保留项 ${id} 未命中，实时结果与静态预期不一致`);
    console.log(`audit ${label}: ${got.size} 个独立公告（预期保留 ${want.size}）`);
  }
}

// 4) 汇总。
if (failures.length) {
  console.error("security-advisories: FAIL");
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}
for (const n of notes) console.log("note: " + n);
console.log(`security-advisories: PASS（${live ? "静态 + 实时审计" : "静态"}）`);
console.log(`  已修项下限守卫 ${FIXED.length} 组；保留项 ${retained.size} 个（${[...retained.keys()].join(", ") || "无"}）；文档 ${docPath.includes("..") ? "../docs/dependencies.md" : "docs/dependencies.md"}`);
console.log(`  文档保留项字段：责任人、复查频率、升级计划、可达性分级均已核对；复查节奏：每次发布前 + 每月首个工作日`);
if (!live) console.log("  未运行实时审计；发布前请执行：node tests/security-advisories.mjs --audit");
