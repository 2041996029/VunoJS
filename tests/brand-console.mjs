// VunoJS 控制台标识验收：Vue 根引入、uni 单组件/单模块引入、H5 与微信小程序构建产物。
// 运行：在 lab 目录执行 `node tests/brand-console.mjs`（需先注入源码并重新构建安装两包与 uni 产物）。
// 可选环境变量：HN_PLAYWRIGHT_CORE / HN_ENGINE / HN_BROWSER，沿用 browser.mjs 的浏览器约定。
// 本测试不写入 apps/*/dist 或 packages/components；仅向 lab/test-results 下的临时目录写入探针后清理。
import assert from "node:assert/strict";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import vue from "@vitejs/plugin-vue";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const componentsDir = resolve(labRoot, "packages/components");
const BRAND_VERSION = JSON.parse(readFileSync(join(labRoot, "package.json"), "utf8")).version;
const BRAND_NAME = "VunoJS";
const BRAND_SITE = "VunoJS.com";
const BRAND_TEXT = BRAND_NAME + " v" + BRAND_VERSION + " · 官网：" + BRAND_SITE;
const BRAND_IMPORT = 'import "./brand-console";';
const TS_EXCLUDED = new Set(["brand-console.ts", "contracts.ts", "usage-report.ts"]);
// 与注入脚本一致：只匹配真正的 import 语句，忽略注释或字符串里的同名文本。
const BRAND_IMPORT_SOURCE =
  '(?:^\\uFEFF?|[\\r\\n])[ \\t]*import\\s+(?:["\']\\.\\/brand-console(?:\\.ts)?["\']|[^;\\r\\n]*?\\bfrom\\s+["\']\\.\\/brand-console(?:\\.ts)?["\'])';

const log = (message) => console.log("[brand-console] " + message);
const pass = (message) => console.log("[ok] " + message);

function isBrandText(text) {
  return typeof text === "string" && text.includes(BRAND_TEXT);
}

function collectEntries(dir) {
  const names = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);
  return {
    vue: names.filter((name) => /^Hn.*\.vue$/.test(name)).sort(),
    ts: names
      .filter((name) => name.endsWith(".ts") && !name.endsWith(".d.ts") && !TS_EXCLUDED.has(name))
      .sort(),
  };
}

function countBrandImports(source) {
  return [...source.matchAll(new RegExp(BRAND_IMPORT_SOURCE, "g"))].length;
}

// 断言 .vue 的导入位于 <script setup> 块内（否则不会在模块加载时执行）。
function assertVueImportInSetup(name, source) {
  const tag = /<script\b[^>]*\bsetup\b[^>]*>/i.exec(source);
  if (!tag) return;
  const start = tag.index + tag[0].length;
  const close = source.indexOf("</script>", start);
  const block = source.slice(start, close === -1 ? source.length : close);
  assert(
    countBrandImports(block) === 1,
    name + ": brand-console 导入必须位于 <script setup> 块内",
  );
}

function checkCoverage(dir, label, hint = "") {
  const { vue, ts } = collectEntries(dir);
  const entries = [
    ...vue.map((name) => ({ name, kind: "vue" })),
    ...ts.map((name) => ({ name, kind: "ts" })),
  ];
  assert(entries.length > 0, label + ": 未找到任何 Hn*.vue 或运行时 .ts");
  const missing = [];
  const duplicates = [];
  for (const { name, kind } of entries) {
    const source = readFileSync(join(dir, name), "utf8");
    const count = countBrandImports(source);
    if (count === 0) missing.push(name);
    else if (count > 1) duplicates.push(name + "（" + count + " 次）");
    else if (kind === "vue") assertVueImportInSetup(name, source);
  }
  if (missing.length) {
    console.error(
      "\n[brand-console] " + label + " 缺少 " + BRAND_IMPORT + " 的入口（" +
        missing.length + "/" + entries.length + "）:",
    );
    for (const name of missing) console.error("  - " + name);
    throw new Error(
      label + " 覆盖不完整：" + missing.length + " 个入口尚未导入 ./brand-console。" + hint,
    );
  }
  if (duplicates.length) {
    throw new Error(label + " 存在重复的 brand-console 导入: " + duplicates.join("、"));
  }
  return { vue: vue.length, ts: ts.length, total: entries.length };
}

// ---------- 1. 源码静态覆盖 ----------
log("1/5 源码静态覆盖检查...");
{
  const brandFile = join(componentsDir, "brand-console.ts");
  assert(existsSync(brandFile), "缺少 lab/packages/components/brand-console.ts");
  const brandSource = readFileSync(brandFile, "utf8");
  assert(brandSource.includes(BRAND_NAME), "brand-console.ts 未包含标识 VunoJS");
  assert(brandSource.includes(BRAND_SITE), "brand-console.ts 未包含官网域名 VunoJS.com");
  assert(
    brandSource.includes(BRAND_TEXT),
    "brand-console.ts 未包含带版本号的完整标识 " + BRAND_TEXT + "（请与 lab/package.json 同步）",
  );
  assert(
    !/\b(?:document|window)\b/.test(brandSource),
    "brand-console.ts 不应依赖 DOM（document/window）",
  );
  assert(
    !/from\s+["']vue["']/.test(brandSource),
    "brand-console.ts 不应依赖 Vue",
  );
  assert(/\bconsole\b/.test(brandSource), "brand-console.ts 未使用 console 打印标识");
  const stats = checkCoverage(
    componentsDir,
    "源码 lab/packages/components",
    "\n请先运行 node _audit_reports/remediation/add-banner-imports.mjs（由 lead 在其它源码修改完成后统一执行），再复跑本测试。",
  );
  pass(
    "源码静态覆盖: " + stats.vue + " 个 Hn*.vue + " + stats.ts + " 个运行时 .ts 均导入 ./brand-console（brand-console.ts 自检通过）",
  );
}

// ---------- 2. 已安装 @vunojs-ui/uni 包静态覆盖 ----------
log("2/5 已安装 @vunojs-ui/uni 静态覆盖检查...");
const uniInstalledDir = resolve(labRoot, "apps/uni/node_modules/@vunojs-ui/uni");
let installedUniManifest = null;
if (existsSync(uniInstalledDir)) {
  if (!existsSync(join(uniInstalledDir, "brand-console.ts"))) {
    throw new Error(
      "已安装的 @vunojs-ui/uni 缺少 brand-console.ts（很可能是旧构建）。" +
        "请先完成源码注入，再重新执行 pnpm run build 与 ./build/clients.ps1 后复跑本测试。",
    );
  }
  const stats = checkCoverage(
    uniInstalledDir,
    "已安装 @vunojs-ui/uni",
    "\n已安装包仍是旧构建：完成源码注入后请重新执行 pnpm run build 与 ./build/clients.ps1，再复跑本测试。",
  );
  installedUniManifest = JSON.parse(
    readFileSync(join(uniInstalledDir, "package.json"), "utf8"),
  );
  pass(
    "已安装 @vunojs-ui/uni 静态覆盖: " + stats.vue + " 个 Hn*.vue + " + stats.ts + " 个运行时 .ts；" +
      "sideEffects=" + JSON.stringify(installedUniManifest.sideEffects),
  );
} else {
  log("[skip] 未找到已安装的 @vunojs-ui/uni（尚未执行 pnpm run build 与 ./build/clients.ps1）");
}

// ---------- 3. Vue 安装包浏览器控制台 ----------
log("3/5 Vue 安装包浏览器控制台检查...");
const vueInstalledDir = resolve(labRoot, "apps/vue/node_modules/@vunojs-ui/vue");
if (existsSync(join(vueInstalledDir, "index.js"))) {
  const vueIndex = readFileSync(join(vueInstalledDir, "index.js"), "utf8");
  if (!vueIndex.includes(BRAND_TEXT)) {
    throw new Error(
      "已安装的 @vunojs-ui/vue/index.js 未包含带版本号的品牌标识 " + BRAND_TEXT + "（很可能是旧构建）。" +
        "请先完成源码注入，再重新执行 pnpm run build 与 ./build/clients.ps1 后复跑本测试。",
    );
  }
  const entryId = "virtual:brand-console-vue-probe";
  const resolvedEntry = "\0" + entryId;
  const result = await build({
    root: resolve(labRoot, "apps/vue"),
    configFile: false,
    logLevel: "error",
    plugins: [
      {
        name: "brand-console-vue-probe",
        resolveId(id) {
          if (id === entryId) return resolvedEntry;
        },
        load(id) {
          if (id !== resolvedEntry) return;
          return [
            'import { createApp, h } from "vue";',
            'import { HnButton, HnTag } from "@vunojs-ui/vue";',
            'const app = createApp({ render: () => h("div", [h(HnButton, { label: "VunoJS" }), h(HnTag, { label: "VunoJS" })]) });',
            'app.mount("#app");',
            "globalThis.__brandVueProbeMounted = true;",
          ].join("\n");
        },
      },
    ],
    build: {
      write: false,
      minify: false,
      rollupOptions: {
        input: entryId,
        output: {
          format: "iife",
          name: "BrandVueProbe",
          inlineDynamicImports: true,
          entryFileNames: "brand-vue-probe.js",
        },
      },
    },
  });
  const outputs = Array.isArray(result) ? result : [result];
  const chunk = outputs.flatMap((item) => item.output).find((item) => item.type === "chunk");
  assert(chunk, "Vue 探针构建没有输出 chunk");
  assert(isBrandText(chunk.code), "Vue 消费端构建产物中未包含 VunoJS 标识（可能被摇树剔除）");

  const engine = process.env.HN_ENGINE || "chromium";
  const player = process.env.HN_PLAYWRIGHT_CORE
    ? await import(pathToFileURL(process.env.HN_PLAYWRIGHT_CORE).href)
    : await import("playwright-core");
  assert(player[engine], "unknown HN_ENGINE: " + engine);
  const browser =
    engine === "chromium"
      ? await (async () => {
          try {
            return await player.chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
          } catch (first) {
            try {
              return await player.chromium.launch();
            } catch (second) {
              throw new Error(
                "无法启动 Chromium（Chrome 通道与 Playwright 自带浏览器均失败）: " +
                  first.message.split("\n")[0] + " / " + second.message.split("\n")[0],
              );
            }
          }
        })()
      : await player[engine].launch();
  try {
    const page = await browser.newPage({ locale: "zh-CN" });
    const messages = [];
    const errors = [];
    page.on("console", (message) => messages.push({ type: message.type(), text: message.text() }));
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setContent('<!doctype html><html><body><div id="app"></div></body></html>');
    await page.addScriptTag({ content: chunk.code });
    await page.waitForFunction(() => globalThis.__brandVueProbeMounted === true);
    for (let i = 0; i < 20 && !messages.some((message) => isBrandText(message.text)); i++) {
      await page.waitForTimeout(50);
    }
    const brandMessages = messages.filter((message) => isBrandText(message.text));
    assert.deepEqual(errors, [], "Vue 探针页面出现未捕获错误: " + errors.join(" | "));
    assert.equal(
      brandMessages.length,
      1,
      "Vue 根引入应打印 1 次品牌标识，实际 " + brandMessages.length + " 次: " +
        JSON.stringify(brandMessages.map((message) => message.text)),
    );
    pass(
      "Vue 安装包浏览器控制台: 捕获 " + brandMessages.length + " 次（" + brandMessages[0].type + "）" +
        JSON.stringify(brandMessages[0].text),
    );
  } finally {
    await browser.close();
  }
} else {
  log("[skip] 未找到已构建的 @vunojs-ui/vue/index.js（尚未执行构建与安装）");
}

// ---------- 4. uni H5 / 微信小程序构建产物 ----------
log("4/5 uni H5 / 微信小程序构建产物检查...");
function checkArtifactDir(dir, label) {
  if (!existsSync(dir)) {
    log("[skip] " + label + " 不存在（尚未构建）: " + relative(labRoot, dir));
    return;
  }
  const files = [];
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const target = join(current, entry.name);
      if (entry.isDirectory()) walk(target);
      else if (entry.isFile() && /\.(?:js|mjs|html)$/.test(entry.name)) files.push(target);
    }
  };
  walk(dir);
  if (!files.length) {
    log("[skip] " + label + " 暂无 JS/HTML 文件（尚未构建）: " + relative(labRoot, dir));
    return;
  }
  const hits = files.filter((file) => {
    const source = readFileSync(file, "utf8");
    return source.includes(BRAND_TEXT);
  });
  if (!hits.length) {
    throw new Error(
      label + " 构建产物中未找到带版本号的品牌标识 " + BRAND_TEXT + "（已扫描 " +
        files.length + " 个 JS/HTML 文件）。请在源码注入后重新构建 uni 产物；" +
        "uni 单组件构建还需要 @vunojs-ui/uni 的 package.json sideEffects 保留 ./brand-console.ts" +
        "（由 lab/build/pack.mjs 生成）。",
    );
  }
  pass(
    label + ": " + hits.length + "/" + files.length + " 个 JS/HTML 文件包含品牌标识（如 " +
      relative(dir, hits[0]) + "）",
  );
}
checkArtifactDir(resolve(labRoot, "apps/uni/dist/build/h5"), "uni H5 产物");
checkArtifactDir(resolve(labRoot, "apps/uni/dist/build/mp-weixin"), "uni 微信小程序产物");

// ---------- 5. 源码级最小 Vite 构建：单 SFC / 单模块运行时打印 ----------
log("5/5 源码级最小 Vite 构建（单组件/单模块副作用导入运行时验证）...");
{
  const tempRoot = resolve(labRoot, "test-results", ".brand-console-probe-" + process.pid);
  rmSync(tempRoot, { recursive: true, force: true });
  const tempPkg = resolve(tempRoot, "node_modules", "@vunojs-ui", "uni");
  mkdirSync(tempPkg, { recursive: true });
  // 复制源码快照为临时包；sideEffects 沿用已安装包的发布清单，使探针贴近真实消费端构建。
  for (const name of readdirSync(componentsDir)) {
    if (/\.(vue|ts)$/.test(name)) copyFileSync(join(componentsDir, name), join(tempPkg, name));
  }
  const sideEffects = installedUniManifest ? (installedUniManifest.sideEffects ?? true) : true;
  writeFileSync(
    join(tempPkg, "package.json"),
    JSON.stringify(
      {
        name: "@vunojs-ui/uni",
        version: "0.0.0-brand-probe",
        private: true,
        type: "module",
        main: "./index.ts",
        sideEffects,
      },
      null,
      2,
    ),
  );
  const cases = [
    {
      entry: "single-sfc.mjs",
      label: "单组件引入 HnButton.vue",
      code: 'import HnButton from "@vunojs-ui/uni/HnButton.vue";\nexport default HnButton;\n',
    },
    {
      entry: "multi-sfc.mjs",
      label: "多组件 + 双 script 块引入 HnDropdown/HnButton/HnTag",
      code:
        'import HnDropdown from "@vunojs-ui/uni/HnDropdown.vue";\n' +
        'import HnButton from "@vunojs-ui/uni/HnButton.vue";\n' +
        'import HnTag from "@vunojs-ui/uni/HnTag.vue";\n' +
        "export default [HnDropdown, HnButton, HnTag];\n",
    },
    {
      entry: "single-module.mjs",
      label: "单运行时模块引入 dates.ts",
      code: 'import { today } from "@vunojs-ui/uni/dates";\nexport default today();\n',
    },
  ];
  try {
    for (const item of cases) {
      writeFileSync(join(tempRoot, item.entry), item.code);
      const outDir = join(tempRoot, "out");
      await build({
        root: tempRoot,
        configFile: false,
        logLevel: "error",
        plugins: [vue()],
        build: {
          outDir,
          emptyOutDir: true,
          minify: false,
          lib: { entry: join(tempRoot, item.entry), formats: ["es"], fileName: () => item.entry },
          rollupOptions: { external: ["vue"] },
        },
      });
      const outFile = join(outDir, item.entry);
      assert(existsSync(outFile), "Vite 探针未生成输出: " + outFile);
      const received = [];
      const originalInfo = console.info;
      console.info = (...args) => {
        received.push(args.map((value) => String(value)).join(" "));
      };
      try {
        await import(pathToFileURL(outFile).href + "?brand-probe=" + Date.now());
      } finally {
        console.info = originalInfo;
      }
      const brand = received.filter(isBrandText);
      if (brand.length !== 1) {
        throw new Error(
          "源码级 Vite 探针（" + item.label + "）应打印 1 次品牌标识，实际 " +
            brand.length + " 次。请检查该入口的 brand-console 导入、模块是否被缓存共享；" +
            "若为 0 次，还可能是消费端按 package.json sideEffects 摇掉了裸导入，" +
            "请确认 @vunojs-ui/uni 的 sideEffects 保留 ./brand-console.ts（由 lab/build/pack.mjs 生成）" +
            "并已重新构建安装。收到控制台消息: " + JSON.stringify(received),
        );
      }
      pass(
        "源码级 Vite 探针（" + item.label + "）: 控制台打印 " + brand.length + " 次 " +
          JSON.stringify(brand[0]),
      );
    }
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
}

log("全部检查通过：带版本号的 " + BRAND_TEXT + " 已覆盖源码入口、Vue 安装包浏览器运行、uni 静态包与 H5/微信构建产物、源码级单组件/单模块运行时。");
