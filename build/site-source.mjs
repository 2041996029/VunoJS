// 官网源绑定与可审计清单（VUNO-REL-004）。
// 目标：把「公开版本 → 官网/实时模板/内容/配置输入 → 构建命令 → 双路径产物摘要」
// 固定为一份可复跑的清单：lab/artifacts/site-source-<version>.json。
//
// 用法（在 lab 目录执行）：
//   pnpm run build              # 末尾会刷新输入清单（此时尚未构建官网，产物标记为未生成）
//   node build/site-source.mjs  # 重新生成；若 dist / dist-pages 存在则同时记录产物清单与摘要
//   node build/site-source.mjs --check   # 校验清单与当前输入/产物一致（放行门禁/CI 用）
//
// 清单只记录路径、大小与 SHA256，不内嵌站点配置正文；外部快照（VUNO_SITE_CONFIG）
// 只记录文件名与摘要，内部配置仍通过私有渠道维护。
//
// 布局（VUNO-REL-005）：脚本位于 <lab>/build/site-source.mjs。
// - 混合工作区：上层存在 <repo>/lab/package.json 且官网输入 <repo>/lab/apps/vue/website 存在，
//   此时维护完整清单并严格比较。
// - 公开源码导出树：packages/、build/、tests/ 直接位于导出根，没有官网输入和上层 lab/ 布局；
//   标准构建不应因缺少官网输入失败，此处打印说明并以 0 跳过（--check 同理）。
//
// 比较范围（VUNO-REL-006）：影响产物的构建模式、构建标识与站点配置摘要记录在顶层
// buildInputs，并参与比较；environment 只保留机器与平台工具元数据。--check 只忽略
// generatedAt 与 environment，其余字段（含 buildInputs）逐字段比较并指出差异字段。
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const lab = resolve(scriptDir, "..");
const parentRoot = resolve(lab, "..");
// 混合工作区判定：上层目录本身是一个带 lab/package.json 与官网输入的仓库根。
const mixedWorkspace =
  existsSync(resolve(parentRoot, "lab", "package.json")) &&
  existsSync(resolve(parentRoot, "lab", "apps", "vue", "website"));
const root = mixedWorkspace ? parentRoot : lab;
const check = process.argv.includes("--check");
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log(
    "用法: node build/site-source.mjs [--check]\n" +
      "混合工作区：生成或校验 lab/artifacts/site-source-<version>.json（记录公开版本、官网/模板/内容/配置输入、双路径产物摘要）。\n" +
      "公开源码导出树：不含官网输入，打印说明并以 0 跳过；--check 同理。",
  );
  process.exit(0);
}
if (!mixedWorkspace) {
  console.log(
    "site-source: skip（非混合工作区：未检测到上层 lab/package.json 与 lab/apps/vue/website 官网输入，公开源码导出树无需生成官网源绑定清单）" +
      (check ? "；--check 同样跳过" : "") +
      "。",
  );
  process.exit(0);
}
const read = (path) => readFileSync(resolve(root, path));
const readText = (path) => readFileSync(resolve(root, path), "utf8");
const posix = (path) => path.split(sep).join("/");
const rel = (absolute) => posix(relative(root, absolute));

const version = JSON.parse(readText("lab/package.json")).version;
const manifestPath = resolve(lab, "artifacts/site-source-" + version + ".json");

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

/* ------------------------------ 字段级差异 ------------------------------ */
const DIFF_LIMIT = 20;
const previewValue = (value) => {
  if (value === undefined) return "(missing)";
  const text = typeof value === "string" ? JSON.stringify(value) : JSON.stringify(value);
  return text.length > 160 ? text.slice(0, 157) + "..." : text;
};
/**
 * 递归比较两份已剔除 generatedAt/environment 的清单，输出具体差异字段。
 * 文件清单（元素含 path）按 path 对齐，模板/普通数组按下标递归，便于直接定位变化的输入。
 */
function diffFields(manifestValue, currentValue, path, out) {
  if (out.length >= DIFF_LIMIT) return out;
  if (manifestValue === currentValue) return out;
  const typeOf = (value) =>
    Array.isArray(value) ? "array" : value === null ? "null" : typeof value;
  const a = typeOf(manifestValue);
  const b = typeOf(currentValue);
  if (a !== b || (a !== "array" && a !== "object")) {
    out.push({
      path: path || "(root)",
      manifest: previewValue(manifestValue),
      current: previewValue(currentValue),
    });
    return out;
  }
  if (a === "array") {
    if (manifestValue.length !== currentValue.length) {
      out.push({
        path: path + ".length",
        manifest: String(manifestValue.length),
        current: String(currentValue.length),
      });
    }
    const keyed =
      manifestValue.length > 0 &&
      currentValue.length > 0 &&
      manifestValue.every((item) => item && typeof item === "object" && typeof item.path === "string") &&
      currentValue.every((item) => item && typeof item === "object" && typeof item.path === "string");
    if (keyed) {
      const before = new Map(manifestValue.map((item) => [item.path, item]));
      const after = new Map(currentValue.map((item) => [item.path, item]));
      for (const key of [...new Set([...before.keys(), ...after.keys()])].sort()) {
        if (out.length >= DIFF_LIMIT) break;
        const childPath = path + "[path=" + key + "]";
        if (!before.has(key)) {
          out.push({ path: childPath, manifest: "(missing)", current: previewValue(after.get(key)) });
        } else if (!after.has(key)) {
          out.push({ path: childPath, manifest: previewValue(before.get(key)), current: "(missing)" });
        } else {
          diffFields(before.get(key), after.get(key), childPath, out);
        }
      }
      return out;
    }
    const shared = Math.min(manifestValue.length, currentValue.length);
    for (let index = 0; index < shared && out.length < DIFF_LIMIT; index++) {
      diffFields(manifestValue[index], currentValue[index], path + "[" + index + "]", out);
    }
    return out;
  }
  const keys = [...new Set([...Object.keys(manifestValue), ...Object.keys(currentValue)])].sort();
  for (const key of keys) {
    if (out.length >= DIFF_LIMIT) break;
    const childPath = path ? path + "." + key : key;
    if (!(key in manifestValue)) {
      out.push({ path: childPath, manifest: "(missing)", current: previewValue(currentValue[key]) });
    } else if (!(key in currentValue)) {
      out.push({ path: childPath, manifest: previewValue(manifestValue[key]), current: "(missing)" });
    } else {
      diffFields(manifestValue[key], currentValue[key], childPath, out);
    }
  }
  return out;
}

function fileEntry(path) {
  const buffer = read(path);
  return { path: posix(path), bytes: buffer.length, sha256: sha256(buffer) };
}

/** 递归列出文件（相对 root 的 POSIX 路径），跳过依赖、缓存与产物目录；结果按路径排序。 */
function walk(start, { skip = [] } = {}) {
  const base = resolve(root, start);
  const found = [];
  const skipSet = new Set(skip.map((item) => item.replace(/\/$/, "")));
  const visit = (absolute) => {
    for (const entry of readdirSync(absolute, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name, "en"),
    )) {
      const child = resolve(absolute, entry.name);
      const relFromBase = posix(relative(base, child));
      if (skipSet.has(relFromBase) || skipSet.has(entry.name)) continue;
      if (entry.isDirectory()) visit(child);
      else if (entry.isFile()) found.push(rel(child));
    }
  };
  if (existsSync(base)) visit(base);
  return found.sort();
}

function entries(paths) {
  return paths
    .filter((path) => existsSync(resolve(root, path)))
    .sort()
    .map(fileEntry);
}

function toolVersion(args) {
  try {
    const command = process.platform === "win32" ? "cmd.exe" : args[0];
    const argv =
      process.platform === "win32" ? ["/d", "/c", args.join(" ")] : args.slice(1);
    return execFileSync(command, argv, {
      cwd: lab,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    })
      .trim()
      .split(/\r?\n/)[0];
  } catch {
    return null;
  }
}

function packageVersion(name) {
  try {
    return JSON.parse(readText("lab/node_modules/" + name + "/package.json")).version;
  } catch {
    return null;
  }
}

/** 从某个直接依赖出发解析传递依赖版本（pnpm 严格 node_modules 下 rollup 不在顶层）。 */
function transitiveVersion(from, name) {
  try {
    const requireFrom = createRequire(resolve(lab, "node_modules", from, "package.json"));
    return JSON.parse(readFileSync(requireFrom.resolve(name + "/package.json"), "utf8")).version;
  } catch {
    return null;
  }
}

function installedVersion(kind) {
  try {
    return JSON.parse(
      readText("lab/apps/" + kind + "/node_modules/@vunojs-ui/" + kind + "/package.json"),
    ).version;
  } catch {
    return null;
  }
}

function distVersion(kind) {
  try {
    return JSON.parse(readText("lab/dist/" + kind + "/package.json")).version;
  } catch {
    return null;
  }
}

function tgzEntry(kind) {
  const path = "lab/artifacts/vunojs-ui-" + kind + "-" + version + ".tgz";
  if (!existsSync(resolve(root, path))) return null;
  return fileEntry(path);
}

/* ------------------------------ 输入清单 ------------------------------ */
const websiteRoot = "lab/apps/vue/website";
const websiteFiles = walk(websiteRoot, {
  skip: ["dist", "dist-pages", "node_modules", "test-results", ".cache", ".vite"],
});
const websiteSource = websiteFiles.filter(
  (path) => !path.startsWith(websiteRoot + "/content/") && !path.startsWith(websiteRoot + "/public/"),
);
const contentFiles = [
  ...walk(websiteRoot + "/content", { skip: ["node_modules"] }),
  websiteRoot + "/data.js",
  websiteRoot + "/moments-data.js",
  websiteRoot + "/moments-originals.js",
];
const assetFiles = walk(websiteRoot + "/public", { skip: ["node_modules"] });
const exampleFiles = walk("lab/example", { skip: ["node_modules"] });
const vueHostFiles = [
  "lab/apps/vue/index.html",
  "lab/apps/vue/vite.config.js",
  ...walk("lab/apps/vue/src", { skip: ["node_modules"] }),
];
const uniHostFiles = walk("lab/apps/uni/src", { skip: ["node_modules"] });
const templateFiles = [
  ...exampleFiles,
  ...vueHostFiles,
  ...uniHostFiles,
  "lab/build/example.mjs",
  "lab/build/catalog.mjs",
  "lab/build/web-tags.mjs",
  "lab/build/registry.mjs",
];
const configFiles = [
  "lab/package.json",
  "lab/pnpm-lock.yaml",
  "lab/repository/ledger.json",
  "lab/repository/CHANGELOG.md",
  "lab/apps/vue/package.json",
  "lab/apps/vue/package-lock.json",
  "lab/apps/vue/tsconfig.json",
  "lab/apps/uni/package.json",
  "lab/apps/uni/package-lock.json",
  websiteRoot + "/content/default-config.json",
  websiteRoot + "/content/registry.mjs",
  "lab/build/pack.mjs",
  "lab/build/example.mjs",
  "lab/build/catalog.mjs",
  "lab/build/ledger.mjs",
  "lab/build/ledger-exports.mjs",
  "lab/build/site-source.mjs",
  "lab/build/clients.ps1",
  "lab/build/preview.mjs",
  "lab/build/registry.mjs",
];
const frameworkFiles = [
  "lab/packages/components/index.ts",
  "lab/repository/files.json",
  "lab/repository/ledger.json",
];

/* --------------------------- 模板 → 源文件绑定 --------------------------- */
// 8 个固定实时模板的输入来源：lab/example 的上游实现 + 生成到两个宿主的页面。
// 文件名与 content/registry.mjs 的 TEMPLATE_REGISTRY 对齐；逐项记录 SHA256。
const TEMPLATE_SOURCES = {
  admin: [
    "lab/example/Admin.vue",
    "lab/example/admin-model.ts",
    "lab/example/admin.css",
    "lab/apps/vue/src/templates/Admin.vue",
    "lab/apps/vue/src/templates/admin-model.ts",
    "lab/apps/vue/src/templates/admin.css",
    "lab/apps/vue/src/templates/navigation.ts",
  ],
  "admin-pro": [
    "lab/example/AdminPro.vue",
    "lab/example/admin-pro-data.ts",
    "lab/example/admin-pro-export.ts",
    "lab/example/admin-pro-model.ts",
    "lab/example/admin-pro-workspace.ts",
    "lab/example/admin-pro.css",
    "lab/apps/vue/src/templates/AdminPro.vue",
    "lab/apps/vue/src/templates/admin-pro-data.ts",
    "lab/apps/vue/src/templates/admin-pro-export.ts",
    "lab/apps/vue/src/templates/admin-pro-model.ts",
    "lab/apps/vue/src/templates/admin-pro-workspace.ts",
    "lab/apps/vue/src/templates/admin-pro.css",
    "lab/apps/vue/src/templates/navigation.ts",
  ],
  login: [
    "lab/example/Login.vue",
    "lab/example/account.ts",
    "lab/example/account.css",
    "lab/apps/vue/src/account/Login.vue",
    "lab/apps/vue/src/account/account.ts",
    "lab/apps/vue/src/account/account.css",
    "lab/apps/uni/src/pages/account/Login.vue",
  ],
  register: [
    "lab/example/Register.vue",
    "lab/example/account.ts",
    "lab/example/account.css",
    "lab/apps/vue/src/account/Register.vue",
    "lab/apps/vue/src/account/account.ts",
    "lab/apps/vue/src/account/account.css",
    "lab/apps/uni/src/pages/account/Register.vue",
  ],
  settings: [
    "lab/example/Settings.vue",
    "lab/example/account.ts",
    "lab/example/account.css",
    "lab/apps/vue/src/account/Settings.vue",
    "lab/apps/vue/src/account/account.ts",
    "lab/apps/vue/src/account/account.css",
    "lab/apps/uni/src/pages/account/Settings.vue",
  ],
  dashboard: [
    "lab/example/Dashboard.vue",
    "lab/example/dashboard-keyboard.ts",
    "lab/apps/vue/src/dashboard/Dashboard.vue",
    "lab/apps/vue/src/dashboard/dashboard-keyboard.ts",
    "lab/apps/vue/src/dashboard/navigation.ts",
    "lab/apps/uni/src/pages/dashboard/Dashboard.vue",
  ],
  detail: [
    "lab/example/Detail.vue",
    "lab/example/admin-model.ts",
    "lab/apps/vue/src/templates/Detail.vue",
    "lab/apps/uni/src/pages/templates/Detail.vue",
  ],
  editor: [
    "lab/example/Editor.vue",
    "lab/example/content-model.ts",
    "lab/example/content-web.ts",
    "lab/example/content.css",
    "lab/apps/vue/src/content/Editor.vue",
    "lab/apps/vue/src/content/content-model.ts",
    "lab/apps/vue/src/content/content-web.ts",
    "lab/apps/vue/src/content/content.css",
    "lab/apps/uni/src/pages/content/Editor.vue",
  ],
};

const { TEMPLATE_REGISTRY } = await import(
  new URL("../apps/vue/website/content/registry.mjs", import.meta.url).href
);
const templates = TEMPLATE_REGISTRY.map((template) => {
  const sources = TEMPLATE_SOURCES[template.id];
  if (!sources) throw new Error("site-source: 模板缺少源绑定: " + template.id);
  const missing = sources.filter((path) => !existsSync(resolve(root, path)));
  if (missing.length) throw new Error("site-source: 模板 " + template.id + " 缺少输入: " + missing.join(", "));
  return {
    id: template.id,
    route: template.route,
    shot: template.shot,
    category: template.category,
    platform: template.platform,
    sourceFiles: entries(sources),
  };
});
templates.sort((a, b) => a.id.localeCompare(b.id, "en"));

/* ------------------------------ 配置快照 ------------------------------ */
// 与 content/load.mjs 同口径：VUNO_SITE_CONFIG 存在时用其原始快照的规范化 JSON
// 计算 configSha256；清单中不写正文，只写文件名/来源/摘要。
const externalConfig = (process.env.VUNO_SITE_CONFIG || "").trim();
let configSource = { source: "defaults", path: websiteRoot + "/content/default-config.json" };
let siteConfigSha256 = null;
try {
  const { hashConfig } = await import(
    new URL("../apps/vue/website/content/load.mjs", import.meta.url).href
  );
  const rawPath = externalConfig ? resolve(externalConfig) : resolve(root, configSource.path);
  const raw = JSON.parse(readFileSync(rawPath, "utf8"));
  siteConfigSha256 = hashConfig(raw);
  if (externalConfig) {
    configSource = {
      source: "snapshot",
      path: existsSync(rawPath) && !relative(root, rawPath).startsWith("..") ? rel(rawPath) : "external/" + rawPath.split(/[\\/]/).pop(),
      external: true,
      sha256: sha256(readFileSync(rawPath)),
    };
    configFiles.push(configSource.path);
  }
} catch (error) {
  throw new Error("site-source: 无法计算站点配置摘要: " + error.message);
}

/* ------------------------------ 构建产物 ------------------------------ */
function artifactOf(displayRoot, relativeRoot) {
  const absolute = resolve(root, relativeRoot);
  if (!existsSync(absolute)) return { root: displayRoot, present: false, files: [] };
  const files = walk(relativeRoot, { skip: ["node_modules", ".vite"] });
  const list = files.map(fileEntry);
  const digest = sha256(
    list.map((item) => item.sha256 + "  " + item.path.slice(relativeRoot.length + 1) + "\n").join(""),
  );
  return {
    root: displayRoot,
    present: true,
    fileCount: list.length,
    totalBytes: list.reduce((sum, item) => sum + item.bytes, 0),
    sha256: digest,
    files: list,
  };
}

const buildEnv = process.env.VUNO_BUILD_ENV === "preview" ? "preview" : "production";
// environment 只保留机器与平台工具元数据；--check 忽略整段 environment。
const environment = {
  platform: process.platform,
  arch: process.arch,
  release: (await import("node:os")).release(),
  node: process.version,
  npm: toolVersion(["npm", "--version"]),
  pnpm: toolVersion(["pnpm", "--version"]),
  image: process.env.VUNO_BUILD_IMAGE || null,
  tools: {
    vite: packageVersion("vite"),
    rollup: transitiveVersion("vite", "rollup"),
    typescript: packageVersion("typescript"),
    vue: packageVersion("vue"),
  },
};
// buildInputs 记录写入产物的内容相关输入（构建模式、构建标识、站点配置来源与摘要）。
// 这些字段会改变 HTML/robots 等产物（见 apps/vue/website/build.mjs），因此必须参与比较。
const buildInputs = {
  buildEnv,
  buildId: process.env.VUNO_BUILD_ID || "local",
  siteConfig: { ...configSource, configSha256: siteConfigSha256 },
};

const manifest = {
  schema: "vunojs-site-source/2",
  generatedBy: "lab/build/site-source.mjs",
  generatedAt: new Date().toISOString(),
  version,
  environment,
  buildInputs,
  framework: {
    version,
    components: JSON.parse(readText("lab/repository/ledger.json")).components,
    docsPages: JSON.parse(readText("lab/repository/ledger.json")).docsPages,
    templateRoutes: JSON.parse(readText("lab/repository/ledger.json")).templateRoutes,
    moduleExports: JSON.parse(readText("lab/repository/ledger.json")).moduleCount,
    installed: { vue: installedVersion("vue"), uni: installedVersion("uni") },
    dist: { vue: distVersion("vue"), uni: distVersion("uni") },
    tarballs: { vue: tgzEntry("vue"), uni: tgzEntry("uni") },
  },
  build: {
    workingDirectory: "lab",
    commands: {
      framework: "pnpm --dir lab run build",
      clients: "./build/clients.ps1（Windows PowerShell；等价：两个 app 各自 npm ci → npm install --no-save ../../artifacts/vunojs-ui-<kind>-<version>.tgz → npm run build）",
      websiteProduction: "cd lab/apps/vue/website && node build.mjs",
      websitePages: "cd lab/apps/vue/website && node build.mjs --pages",
      verifyProduction: "cd lab/apps/vue/website && node verify.mjs",
      verifyPages: "cd lab/apps/vue/website && node verify.mjs --pages",
      checkLatest: "cd lab/apps/vue/website && node check-latest.mjs --pages",
      refreshManifest: "pnpm --dir lab run site-source",
    },
    outputs: {
      production: "lab/apps/vue/website/dist",
      pages: "lab/apps/vue/website/dist-pages/VunoJS",
    },
  },
  templates,
  inputs: {
    website: entries(websiteSource),
    templates: entries(templateFiles),
    content: entries(contentFiles),
    assets: entries(assetFiles),
    config: entries(configFiles),
    framework: entries(frameworkFiles),
  },
  artifacts: {
    production: artifactOf("lab/apps/vue/website/dist", "lab/apps/vue/website/dist"),
    pages: artifactOf("lab/apps/vue/website/dist-pages/VunoJS", "lab/apps/vue/website/dist-pages/VunoJS"),
  },
};

/* ------------------------------ 写入/校验 ------------------------------ */
const sorted = JSON.stringify(manifest, null, 2) + "\n";
if (check) {
  if (!existsSync(manifestPath)) {
    console.error("site-source: 缺少清单 " + rel(manifestPath) + "；先运行 pnpm run site-source");
    process.exit(1);
  }
  const current = JSON.parse(readFileSync(manifestPath, "utf8"));
  const strip = (value) => {
    const copy = structuredClone(value);
    delete copy.generatedAt;
    delete copy.environment;
    return copy;
  };
  if (current.schema !== manifest.schema) {
    console.error(
      "site-source: 清单 schema 不符：文件为 " +
        JSON.stringify(current.schema) +
        "，当前需要 " +
        JSON.stringify(manifest.schema) +
        "（旧版清单未记录 buildInputs，需重新运行 pnpm run site-source 迁移）",
    );
    process.exit(1);
  }
  const diffs = diffFields(strip(current), strip(manifest), "", []);
  if (diffs.length) {
    console.error(
      "site-source: 清单与当前输入/产物不一致（" + diffs.length + (diffs.length >= DIFF_LIMIT ? "+" : "") + " 处差异）；重新运行 pnpm run site-source",
    );
    for (const diff of diffs) {
      console.error("  差异字段: " + diff.path);
      console.error("    manifest(已记录): " + diff.manifest);
      console.error("    current (本次构建输入): " + diff.current);
    }
    process.exit(1);
  }
  console.log(
    "site-source up to date: " +
      version +
      " · " +
      manifest.templates.length +
      " templates · production " +
      (manifest.artifacts.production.present ? manifest.artifacts.production.fileCount + " files" : "missing") +
      " · pages " +
      (manifest.artifacts.pages.present ? manifest.artifacts.pages.fileCount + " files" : "missing"),
  );
  process.exit(0);
}

mkdirSync(dirname(manifestPath), { recursive: true });
writeFileSync(manifestPath, sorted);
console.log(
  "site-source: " +
    rel(manifestPath) +
    " · version " +
    version +
    " · " +
    manifest.templates.length +
    " templates · " +
    Object.values(manifest.inputs).reduce((sum, list) => sum + list.length, 0) +
    " input files · production " +
    (manifest.artifacts.production.present ? manifest.artifacts.production.fileCount + " files" : "not built") +
    " · pages " +
    (manifest.artifacts.pages.present ? manifest.artifacts.pages.fileCount + " files" : "not built"),
);
