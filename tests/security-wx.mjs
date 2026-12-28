// VUNO-SEC-001 / VUNO-WX-001 回归守卫。
// SEC-001：GHSA-93m4-6634-74q7（CVE-2025-62522）在 Windows 且开发服务器对外暴露时，
//   可经反斜杠绕过 server.fs.deny 读取敏感文件。Vite 5.x 受影响区间为 >=5.2.6 <=5.4.20，
//   修复版 5.4.21。DCloud 插件仍精确 peer 要求 vite@5.2.8，因此 uni 宿主用 overrides
//   强制 5.4.21（DCloud 包保持原版本）；两个宿主开发服务器默认只绑定回环地址。
// WX-001：HnBreadcrumb 当前项/分隔符、HnStatistic 趋势文本改用语义类，宿主样式不再用
//   span / uni-text 标签选择器；编译后的 Admin/AdminPro.wxss 不得再含这类规则。
// 注意：编译产物检查要求先执行 `pnpm run build` 与 `./build/clients.ps1`，避免读到旧产物误判通过。
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => readFileSync(resolve(lab, relative), "utf8");
const readJson = (relative) => JSON.parse(read(relative));
const exists = (relative) => existsSync(resolve(lab, relative));

// ---------- 版本与公告范围 ----------
// 公告范围取自 GitHub Advisory API（2026-12-28 核对），5.x 修复版为 5.4.21。
const VITE_PATCHED = "5.4.21";
const VULNERABLE_RANGES = [
  { min: "5.2.6", minInclusive: true, max: "5.4.20", maxInclusive: true, patched: "5.4.21" },
  { min: "4.5.3", minInclusive: true, max: "5.0.0", maxInclusive: false, patched: "5.4.21" },
  { min: "3.2.9", minInclusive: true, max: "4.0.0", maxInclusive: false, patched: "5.4.21" },
  { min: "2.9.18", minInclusive: true, max: "3.0.0", maxInclusive: false, patched: "5.4.21" },
  { min: "6.0.0", minInclusive: true, max: "6.4.0", maxInclusive: true, patched: "6.4.1" },
  { min: "7.0.0", minInclusive: true, max: "7.0.7", maxInclusive: true, patched: "7.0.8" },
  { min: "7.1.0", minInclusive: true, max: "7.1.10", maxInclusive: true, patched: "7.1.11" },
];
const parseVersion = (version) => {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/.exec(String(version).trim());
  assert(match, `无法解析版本号：${version}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};
const compareVersions = (a, b) => {
  const left = parseVersion(a);
  const right = parseVersion(b);
  for (let i = 0; i < 3; i++) if (left[i] !== right[i]) return left[i] - right[i];
  return 0;
};
const isVulnerableVite = (version) =>
  VULNERABLE_RANGES.some((range) => {
    const low = compareVersions(version, range.min);
    const high = compareVersions(version, range.max);
    return (range.minInclusive ? low >= 0 : low > 0) && (range.maxInclusive ? high <= 0 : high < 0);
  });

const APPS = ["vue", "uni"];
for (const app of APPS) {
  const pkg = readJson(`apps/${app}/package.json`);
  const lock = readJson(`apps/${app}/package-lock.json`);
  const locked = lock.packages?.["node_modules/vite"]?.version;
  assert(locked, `${app}：package-lock.json 缺少 node_modules/vite`);
  assert(!isVulnerableVite(locked), `${app}：锁定的 vite@${locked} 仍落在 GHSA-93m4-6634-74q7 受影响区间`);
  assert.equal(pkg.devDependencies?.vite, locked, `${app}：package.json 的 vite 声明应锁定为 ${locked}`);
  assert.equal(lock.packages?.[""]?.devDependencies?.vite, locked, `${app}：锁文件根 devDependencies.vite 应为 ${locked}`);
  const installedFile = `apps/${app}/node_modules/vite/package.json`;
  if (exists(installedFile)) {
    const installed = JSON.parse(read(installedFile)).version;
    assert.equal(installed, locked, `${app}：已安装 vite@${installed} 与锁文件 vite@${locked} 不一致，请重新安装依赖`);
    assert(!isVulnerableVite(installed), `${app}：已安装 vite@${installed} 仍落在 GHSA-93m4-6634-74q7 受影响区间`);
  }
}

// ---------- DCloud 兼容记录 ----------
// 实测记录：Windows / Node 24.19.0 / npm 11.17.0；@dcloudio/vite-plugin-uni 保持
// 3.0.0-5030420261029002（peerDependencies.vite 精确要求 5.2.8），根 overrides 强制 vite 5.4.21 后
// npm install 正常完成，H5 与 mp-weixin 构建均 DONE。DCloud 最新预览版仍要求 5.2.8，故不升级大版本。
const DCLOUD_COMPAT = {
  version: "3.0.0-5030420261029002",
  pluginPeerVite: "5.2.8",
  overrideVite: VITE_PATCHED,
  verifiedAt: "2026-12-28",
};
const uniPkg = readJson("apps/uni/package.json");
for (const name of ["@dcloudio/uni-app", "@dcloudio/uni-components", "@dcloudio/uni-h5", "@dcloudio/uni-mp-weixin"]) {
  assert.equal(uniPkg.dependencies?.[name], DCLOUD_COMPAT.version, `uni：${name} 应保持 ${DCLOUD_COMPAT.version}`);
}
for (const name of ["@dcloudio/uni-cli-shared", "@dcloudio/vite-plugin-uni"]) {
  assert.equal(uniPkg.devDependencies?.[name], DCLOUD_COMPAT.version, `uni：${name} 应保持 ${DCLOUD_COMPAT.version}`);
}
assert.equal(uniPkg.overrides?.vite, DCLOUD_COMPAT.overrideVite, `uni：overrides.vite 必须强制为 ${DCLOUD_COMPAT.overrideVite} 才能越过精确 peer`);
const uniLock = readJson("apps/uni/package-lock.json");
const pluginLock = uniLock.packages?.["node_modules/@dcloudio/vite-plugin-uni"];
assert.equal(pluginLock?.version, DCLOUD_COMPAT.version, "uni：锁文件的 DCloud 插件版本与兼容记录不一致");
assert.equal(
  pluginLock?.peerDependencies?.vite,
  DCLOUD_COMPAT.pluginPeerVite,
  "uni：DCloud 插件 peer 要求已变化，请重新验证 Vite 兼容性并更新本记录",
);
const installedPlugin = "apps/uni/node_modules/@dcloudio/vite-plugin-uni/package.json";
if (exists(installedPlugin)) {
  assert.equal(JSON.parse(read(installedPlugin)).version, DCLOUD_COMPAT.version, "uni：已安装 DCloud 插件版本与记录不一致");
}

// ---------- 开发服务器默认非外放 ----------
// 真实加载 vite.config.js（而非只匹配文本），确认默认 serve 配置的 host 与 fs.strict。
const { loadConfigFromFile } = await import("vite");
const originalCwd = process.cwd();
for (const app of APPS) {
  const root = resolve(lab, "apps", app);
  const pkg = readJson(`apps/${app}/package.json`);
  for (const [name, script] of Object.entries(pkg.scripts || {})) {
    if (!/^(dev|serve|preview)/.test(name)) continue;
    assert(!/--host\b|(?:^|\s)-H(?:\s|=)|0\.0\.0\.0|(?:^|\s)::/.test(script), `${app}：脚本 ${name} 不得把开发服务器暴露到网络（${script}）`);
  }
  process.chdir(root);
  try {
    const loaded = await loadConfigFromFile({ command: "serve", mode: "development" }, resolve(root, "vite.config.js"), root);
    assert(loaded?.config, `${app}：无法加载 vite.config.js`);
    assert.equal(loaded.config.server?.host, "127.0.0.1", `${app}：开发服务器默认 host 必须为回环地址 127.0.0.1`);
    assert.equal(loaded.config.server?.fs?.strict, true, `${app}：应启用 server.fs.strict`);
  } finally {
    process.chdir(originalCwd);
  }
}

// ---------- WX-001：组件语义类 ----------
const crumbSource = read("packages/components/HnBreadcrumb.vue");
assert.match(crumbSource, /<text\b[^>]*\bclass="hx-breadcrumb-current"[^>]*\baria-current="page"/, "HnBreadcrumb 当前项需同时带 hx-breadcrumb-current 与 aria-current=page");
assert.match(crumbSource, /<text\b[^>]*\bclass="hx-breadcrumb-sep"[^>]*\baria-hidden="true"/, "HnBreadcrumb 分隔符需带 hx-breadcrumb-sep 与 aria-hidden=true");
const statSource = read("packages/components/HnStatistic.vue");
assert.match(statSource, /<text\b[^>]*\bclass="hx-stat-trend"/, "HnStatistic 趋势文本需带 hx-stat-trend");

// ---------- WX-001：样式选择器 ----------
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");
const cssRules = (css) =>
  [...stripComments(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
    selector: match[1].replace(/\s+/g, " ").trim(),
    body: match[2],
  }));
// 标签选择器：选择器片段里出现独立标签名 span 或 uni-text（非类名/属性名的一部分）。
const TAG_SELECTOR = /(?:^|[\s,>+~()])(?:span|uni-text)(?=$|[\s,.:#\[>+~)])/;

const assertNoTagSelectors = (relative, css) => {
  const offenders = cssRules(css)
    .map((rule) => rule.selector)
    .filter((selector) => TAG_SELECTOR.test(selector));
  assert.equal(offenders.length, 0, `${relative} 仍含标签选择器：${offenders.join(" | ")}`);
};
const assertRule = (relative, css, selector, patterns) => {
  const matches = cssRules(css).filter((rule) =>
    rule.selector.split(",").map((part) => part.trim()).includes(selector),
  );
  assert(matches.length > 0, `${relative} 缺少选择器 ${selector}`);
  for (const pattern of patterns) {
    assert(matches.some((rule) => pattern.test(rule.body)), `${relative} 的 ${selector} 缺少样式 ${pattern}`);
  }
};

const adminCss = read("example/admin.css");
const adminProCss = read("example/admin-pro.css");
for (const [file, css] of [["example/admin.css", adminCss], ["example/admin-pro.css", adminProCss]]) {
  assertNoTagSelectors(file, css);
}
// 面包屑当前项加粗/截断、分隔符字号与不换行保持原样（Vue 端）。
assertRule("example/admin.css", adminCss, ".va-crumb .hx-breadcrumb-current", [
  /color:\s*var\(--hn-ink\)/,
  /font-weight:\s*600/,
  /overflow:\s*hidden/,
  /text-overflow:\s*ellipsis/,
]);
assertRule("example/admin.css", adminCss, ".va-crumb .hx-breadcrumb-sep", [
  /font-size:\s*13px/,
  /line-height:\s*1\.4/,
  /white-space:\s*nowrap/,
]);
// uni H5 的 :deep 作用域规则同样按语义类匹配。
assertRule("example/admin.css", adminCss, ".va :deep(.va-crumb .hx-breadcrumb-current)", [
  /color:\s*var\(--hn-ink\)/,
  /font-weight:\s*600/,
  /overflow:\s*hidden/,
  /text-overflow:\s*ellipsis/,
]);
assertRule("example/admin.css", adminCss, ".va :deep(.va-crumb .hx-breadcrumb-sep)", [
  /font-size:\s*13px/,
  /line-height:\s*1\.4/,
  /white-space:\s*nowrap/,
]);
assertRule("example/admin-pro.css", adminProCss, ".ap-crumb .hx-breadcrumb-current", [/font-weight:\s*600/]);
assertRule("example/admin-pro.css", adminProCss, ".ap-crumb .hx-breadcrumb-sep", [
  /font-size:\s*13px/,
  /line-height:\s*1\.4/,
]);
assertRule("example/admin-pro.css", adminProCss, ".ap-kpi-stat .hx-stat-trend", [
  /color:\s*var\(--kpi-tone\)/,
  /font-size:\s*12px/,
  /font-weight:\s*600/,
]);
assertRule("example/admin-pro.css", adminProCss, ".ap :deep(.ap-kpi .hx-stat-trend)", [
  /color:\s*var\(--kpi-tone\)/,
  /font-size:\s*12px/,
  /font-weight:\s*600/,
]);

// 构建生成的两端副本必须与上游同步（build/example.mjs 产出），避免只改上游却让产物残留标签选择器。
const GENERATED_COPIES = [
  "apps/vue/src/templates/admin.css",
  "apps/vue/src/templates/admin-pro.css",
  "apps/uni/src/pages/templates/admin.css",
  "apps/uni/src/pages/templates/admin-pro.css",
];
for (const file of GENERATED_COPIES) {
  assert(exists(file), `${file} 缺失；请先执行 pnpm run build 生成示例工程`);
  assertNoTagSelectors(file, read(file));
}

// 编译后的微信 WXSS：被审查报告点名的 Admin / AdminPro 两个页面不得再出现 span/uni-text 规则。
const COMPILED_WXSS = [
  { file: "apps/uni/dist/build/mp-weixin/pages/templates/Admin.wxss", classes: ["hx-breadcrumb-current", "hx-breadcrumb-sep"] },
  { file: "apps/uni/dist/build/mp-weixin/pages/templates/AdminPro.wxss", classes: ["hx-breadcrumb-current", "hx-breadcrumb-sep", "hx-stat-trend"] },
];
for (const { file, classes } of COMPILED_WXSS) {
  assert(exists(file), `${file} 缺失；请先执行 pnpm run build 与 ./build/clients.ps1 重建微信产物`);
  const css = read(file);
  assertNoTagSelectors(file, css);
  for (const name of classes) assert(css.includes(name), `${file} 缺少语义类 .${name} 的样式`);
}

// 编译后的组件 WXML 必须把语义类带到小程序节点上，否则样式规则不会命中。
const COMPILED_WXML = [
  { file: "apps/uni/dist/build/mp-weixin/node-modules/@vunojs-ui/uni/HnBreadcrumb.wxml", classes: ["hx-breadcrumb-current", "hx-breadcrumb-sep"] },
  { file: "apps/uni/dist/build/mp-weixin/node-modules/@vunojs-ui/uni/HnStatistic.wxml", classes: ["hx-stat-trend"] },
];
for (const { file, classes } of COMPILED_WXML) {
  assert(exists(file), `${file} 缺失；请先执行 ./build/clients.ps1 装入最新组件包并重建微信产物`);
  const wxml = read(file);
  for (const name of classes) assert(wxml.includes(name), `${file} 未包含语义类 ${name}；组件包可能未更新`);
}

console.log(
  "SEC-001/WX-001 guard passed: vue+uni vite " +
    VITE_PATCHED +
    " (overrides past DCloud peer 5.2.8), dev hosts loopback-only, " +
    "breadcrumb/statistic use semantic classes, compiled Admin/AdminPro WXSS free of span/uni-text tag selectors",
);
