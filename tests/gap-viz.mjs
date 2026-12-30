// VUNO-06 通用数据可视化回归：HnSparkline / HnAreaChart / HnDonut / HnBarRank。
// 默认对“已安装的 @vunojs-ui/vue”运行：先核对 4 个 SFC 与 _gap-viz.scss 和源码同轮、
// 入口/声明/style.css/base.css 已接入，再构建独立 Vite 夹具，用 Playwright + Chrome 检查：
// 空态、单点、多系列、全零、aria 摘要、零值、非法颜色回退、1440/390 无溢出、暗色 token、
// 0 外部请求、无页面错误，并验证宿主切换 series/labels 的 1h/24h 场景。
// 运行（lab 目录）：node tests/gap-viz.mjs
//   需先完成 index.ts / style.scss / base.scss 接入并执行 pnpm run build 与 ./build/clients.ps1。
// 构建前源级自检：VUNO_GAP_VIZ_SOURCE=1 node tests/gap-viz.mjs（直接编译本层源码与 _gap-viz.scss，
//   只证明源码行为，不替代安装包/双包/微信编译验收）。
// 证据：VUNO_GAP_VIZ_OUT=<dir> 写出 gap-viz.json 与 1440 / 390 / 暗色截图。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";
import { chromium } from "playwright-core";
import { build, preview } from "vite";
import vue from "@vitejs/plugin-vue";
import { webTags } from "../build/web-tags.mjs";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(lab, "packages", "components");
const sourceMode = process.env.VUNO_GAP_VIZ_SOURCE === "1" || process.argv.includes("--source");
const channel = process.env.HN_BROWSER || "chrome";
const outDir = process.env.VUNO_GAP_VIZ_OUT ? resolve(process.env.VUNO_GAP_VIZ_OUT) : null;
const COMPONENTS = ["HnSparkline", "HnAreaChart", "HnDonut", "HnBarRank"];
const FILES = [...COMPONENTS.map((name) => name + ".vue"), "_gap-viz.scss"];
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const report = {
  findings: ["VUNO-06"],
  mode: sourceMode ? "source" : "installed",
  version: null,
  browser: null,
  installed: {},
  viewports: {},
  requests: [],
  passed: [],
  failures: [],
};
const passed = (label) => {
  report.passed.push(label);
  console.log(`PASS ${label}`);
};

// ---------------------------------------------------------------- 已安装包与源码同轮核对
function verifyInstalled() {
  const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
  report.version = version;
  for (const kind of ["vue", "uni"]) {
    const dir = join(lab, "apps", kind, "node_modules", "@vunojs-ui", kind);
    assert(existsSync(join(dir, "package.json")), `缺少 ${kind} 已安装包：先运行 pnpm run build 与 ./build/clients.ps1`);
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.version, version, `${kind} 安装包版本应为 ${version}`);
    const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
    for (const file of FILES) {
      const disk = sha256(join(source, file));
      assert.equal(sources[file], disk, `${kind} 安装包 sources.json 与源码不一致：${file}（请重新构建并安装）`);
      if (kind === "uni" && file.endsWith(".vue")) {
        assert.equal(sha256(join(dir, file)), disk, `uni 安装包文件不是当前源码：${file}`);
      }
    }
    for (const css of ["style.css", "base.css"]) {
      const text = readFileSync(join(dir, css), "utf8");
      for (const cls of [".hx-viz-spark-layer", ".hx-viz-area-layer", ".hx-viz-donut-ring", ".hx-viz-rank-bar"]) {
        assert(text.includes(cls), `${kind} ${css} 缺少 ${cls}：请在 style.scss 与 base.scss 中 @use "./gap-viz" 后重建`);
      }
    }
    if (kind === "vue") {
      const entry = readFileSync(join(dir, "index.js"), "utf8");
      const types = readFileSync(join(dir, "index.d.ts"), "utf8");
      for (const name of COMPONENTS) {
        assert(entry.includes(name), `vue 入口 index.js 未导出 ${name}（index.ts 未接入）`);
        assert(types.includes(name), `vue 入口 index.d.ts 未声明 ${name}`);
        assert(existsSync(join(dir, name + ".vue.d.ts")), `vue 安装包缺少 ${name}.vue.d.ts`);
      }
    } else {
      for (const name of COMPONENTS) assert(existsSync(join(dir, name + ".vue")), `uni 安装包缺少 ${name}.vue`);
    }
    report.installed[kind] = {
      version: pkg.version,
      hashes: Object.fromEntries(FILES.map((file) => [file, sha256(join(source, file))])),
    };
  }
  passed("已安装 vue/uni 包与当前源码同轮：4 个 SFC + _gap-viz.scss 哈希、入口、声明、style/base CSS");
}

// ---------------------------------------------------------------- 独立 Vite 夹具
const fixtureApp = (imports) => `<template>
  <div id="root" class="hx-root" :class="{ 'hx-dark': dark }">
    <div class="wrap">
      <section id="spark-multi" class="case">
        <HnSparkline label="请求量趋势" :values="traffic" tone="success" :height="44" unit="次/秒" :precision="1" show-last />
      </section>
      <section id="spark-single" class="case">
        <HnSparkline label="单点数据" :values="[42]" tone="warning" :height="40" unit="次" :precision="0" show-last />
      </section>
      <section id="spark-dirty" class="case">
        <HnSparkline label="含非有限值" :values="dirty" tone="danger" :height="40" unit="次" :precision="0" show-last />
      </section>
      <section id="spark-empty" class="case">
        <HnSparkline label="空趋势" :values="emptySpark" :height="40" />
      </section>
      <section id="spark-invalid" class="case">
        <HnSparkline label="全无效" :values="allBad" :height="40" />
      </section>
      <section id="spark-sized" class="case">
        <HnSparkline label="固定宽度" :values="[1, 3, 2, 4]" :width="120" :height="36" />
      </section>
      <section id="area-main" class="case">
        <HnAreaChart label="流量与拦截趋势" :series="mainSeries" :labels="mainLabels" :height="220" unit="次" :precision="0" />
      </section>
      <section id="area-zero" class="case">
        <HnAreaChart label="全零流量" :series="zeroSeries" :labels="zeroLabels" :height="160" unit="次" :precision="0" />
      </section>
      <section id="area-single" class="case">
        <HnAreaChart label="单点流量" :series="singleSeries" :labels="singleLabels" :height="160" unit="次" :precision="0" />
      </section>
      <section id="area-empty" class="case">
        <HnAreaChart label="空趋势图" :series="emptySeries" :height="160" />
      </section>
      <section id="area-bad" class="case">
        <HnAreaChart label="全无效趋势" :series="badSeries" :height="160" />
      </section>
      <section id="area-range" class="case">
        <HnAreaChart label="范围切换" :series="range === '1h' ? range1h : range24h" :labels="range === '1h' ? labels1h : labels24h" :height="160" unit="次" :precision="0" />
      </section>
      <section id="donut-main" class="case">
        <HnDonut label="处置结果分布" :segments="donutSegments" unit="次" :size="148" />
      </section>
      <section id="donut-zero" class="case">
        <HnDonut label="全零分段" :segments="zeroSegments" unit="次" :size="128" :precision="0" />
      </section>
      <section id="donut-empty" class="case">
        <HnDonut label="空占比" :segments="[]" />
      </section>
      <section id="rank-main" class="case">
        <HnBarRank label="命中规则排行" :items="rankItems" unit="次" :precision="0" :max="100" :limit="4" />
      </section>
      <section id="rank-zero" class="case">
        <HnBarRank label="零值排行" :items="zeroRankItems" unit="次" :precision="0" />
      </section>
      <section id="rank-empty" class="case">
        <HnBarRank label="空排行" :items="[]" />
      </section>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
${imports}
const dark = ref(false);
const traffic = ref([18.2, 21.4, 19.8, 24.1, 22.6, 27.3, 25.8, 29.4]);
const dirty = ref([3, NaN, Infinity, 5, 2]);
const emptySpark = ref([]);
const allBad = ref([NaN, Infinity]);
const mainSeries = ref([
  { name: "流量", values: [820, 640, 520, 980, 1680, 1520, 1180, 900] },
  { name: "拦截", values: [42, 28, 20, 66, 112, 96, 70, 48] },
]);
const mainLabels = ref(["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"]);
const zeroLabels = ref(["00:00", "06:00", "12:00", "18:00"]);
const zeroSeries = ref([{ name: "流量", values: [0, 0, 0, 0] }]);
const singleLabels = ref(["21:00"]);
const singleSeries = ref([{ name: "流量", values: [640] }]);
const emptySeries = ref([]);
const badSeries = ref([{ name: "坏数据", values: [NaN, Infinity] }]);
const range = ref("1h");
const labels1h = ref(["20:00", "21:00"]);
const range1h = ref([{ name: "流量", values: [800, 900] }]);
const labels24h = ref(["00:00", "06:00", "12:00", "18:00", "24:00"]);
const range24h = ref([{ name: "流量", values: [400, 600, 900, 700, 500] }]);
const donutSegments = ref([
  { label: "放行", value: 8240, tone: "success" },
  { label: "拦截", value: 1860, tone: "danger" },
  { label: "观察", value: 420, tone: "warning" },
  { label: "限流", value: 0, tone: "info" },
  { label: "自定义色", value: 280, color: "#ff8800" },
  { label: "注入色", value: 100, color: "url(javascript:alert(1))" },
]);
const zeroSegments = ref([
  { label: "放行", value: 0 },
  { label: "拦截", value: 0 },
]);
const rankItems = ref([
  { label: "SQL 注入特征", value: 30, tag: "自定义" },
  { label: "数据库口令探测", value: 50, tag: "内置" },
  { label: "CC 频率限制", value: 40, tag: "CC", color: "#ff8800" },
  { label: "待观察规则", value: 0, tag: "自定义" },
  { label: "敏感文件探测", value: 20, tag: "自定义" },
]);
const zeroRankItems = ref([
  { label: "零命中规则", value: 0, tag: "自定义", color: "url(javascript:alert(1))" },
  { label: "正常规则", value: 8 },
]);
window.viz = {
  setRange(value) {
    range.value = value;
  },
  setDark(value) {
    dark.value = value;
  },
};
</script>
<style>
html,
body {
  margin: 0;
  background: #fff;
}
.hx-root {
  min-height: 100vh;
  padding: 16px 0;
  box-sizing: border-box;
}
.wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 16px;
  box-sizing: border-box;
}
.case {
  min-width: 0;
}
</style>`;

async function prepareFixture() {
  const dir = mkdtempSync(join(tmpdir(), "vuno-gap-viz-"));
  const installed = join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue");
  const imports = sourceMode
    ? COMPONENTS.map((name) => `import ${name} from "@src/${name}.vue";`).join("\n")
    : `import { ${COMPONENTS.join(", ")} } from "@vunojs-ui/vue";`;
  writeFileSync(join(dir, "package.json"), JSON.stringify({ private: true, type: "module" }));
  writeFileSync(
    join(dir, "index.html"),
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,"><title>gap-viz</title></head><body><div id="app"></div><script type="module" src="/main.js"></script></body></html>',
  );
  writeFileSync(join(dir, "main.js"), 'import { createApp } from "vue";\nimport App from "./App.vue";\nimport "./style.css";\ncreateApp(App).mount("#app");\n');
  writeFileSync(join(dir, "App.vue"), fixtureApp(imports));
  if (sourceMode) {
    const themePath = existsSync(join(lab, "theme", "theme.css"))
      ? join(lab, "theme", "theme.css")
      : join(lab, "..", "uni", "src", "styles", "theme.css");
    const theme = readFileSync(themePath, "utf8")
      .replaceAll(".hn-root", ".hx-root")
      .replaceAll(".hn-dark", ".hx-dark");
    const viz = sass.compile(join(source, "_gap-viz.scss")).css.replace(/^@charset "UTF-8";\s*/, "");
    const base =
      '.hx-root { --hx-control-height: calc(var(--hn-input) + 2px); --hx-focus-color: var(--hn-accent); --hx-disabled-opacity: 0.48; --hx-day-radius: calc(var(--hn-radius-control) - 2px); background: var(--hn-canvas); color: var(--hn-ink); font: 14px/1.55 system-ui, "Microsoft YaHei", sans-serif; }\n';
    writeFileSync(join(dir, "style.css"), theme + base + viz);
  } else {
    copyFileSync(join(installed, "style.css"), join(dir, "style.css"));
  }
  const alias = { vue: join(lab, "node_modules", "vue") };
  if (sourceMode) alias["@src"] = source;
  else alias["@vunojs-ui/vue"] = join(installed, "index.js");
  // 源级自检直接编译本层 SFC，需要与 build/pack.mjs 相同的 view/text → div/span 映射；
  // 安装包模式下 dist/vue 已经映射过，无需再转换。
  const vuePlugin = sourceMode
    ? vue({
        template: {
          compilerOptions: {
            nodeTransforms: [
              (node) => {
                if (node.type !== 1 || !Object.hasOwn(webTags, node.tag)) return;
                node.tag = webTags[node.tag];
                node.tagType = 0;
              },
            ],
          },
        },
      })
    : vue();
  await build({
    root: dir,
    configFile: false,
    logLevel: "warn",
    plugins: [vuePlugin],
    resolve: { alias },
    build: { outDir: "dist", emptyOutDir: true },
  });
  return dir;
}

// ---------------------------------------------------------------- 页面探针
const section = (page, id) => page.locator("#" + id);
const clean = (text) => (text || "").replace(/\s+/g, " ").trim();
const textOf = async (locator) => clean(await locator.innerText());
const styleOf = async (locator) => (await locator.getAttribute("style")) || "";
const colorOf = (locator) => locator.evaluate((el) => getComputedStyle(el).color);
const bgOf = (locator) => locator.evaluate((el) => getComputedStyle(el).backgroundColor);
const barWidths = (root) => root.locator(".hx-viz-rank-bar").evaluateAll((els) => els.map((el) => parseFloat(el.style.width)));
const visibleTexts = (locator) =>
  locator.evaluateAll((els) =>
    els.filter((el) => getComputedStyle(el).display !== "none").map((el) => (el.textContent || "").trim()),
  );

async function overflowAt(page, label) {
  const info = await page.evaluate(() => {
    const vw = window.innerWidth;
    const doc = document.scrollingElement || document.documentElement;
    const roots = [...document.querySelectorAll(".hx-viz")].map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        id: el.closest("section")?.id || "",
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
      };
    });
    return { vw, docScrollWidth: doc.scrollWidth, bodyScrollWidth: document.body.scrollWidth, roots };
  });
  report.viewports[label] = info;
  assert.ok(info.docScrollWidth <= info.vw + 1, `${label}：文档无横向溢出（scrollWidth=${info.docScrollWidth}, vw=${info.vw}）`);
  assert.ok(info.bodyScrollWidth <= info.vw + 1, `${label}：body 无横向溢出`);
  assert.equal(info.roots.length, 18, `${label}：18 个可视化根节点`);
  for (const root of info.roots) {
    assert.ok(root.left >= -1 && root.right <= info.vw + 1, `${label}：${root.id} 根节点在视口内（${root.left}–${root.right}/${info.vw}）`);
    assert.ok(root.scrollWidth <= root.clientWidth + 1, `${label}：${root.id} 内部无横向滚动（${root.scrollWidth}/${root.clientWidth}）`);
  }
  passed(`${label}：全部 18 个图表无横向溢出、无内部横向滚动`);
}

async function checkDesktop(page) {
  // ---- HnSparkline
  const spark = section(page, "spark-multi");
  const sparkRoot = spark.locator(".hx-viz-spark");
  assert.equal(await sparkRoot.getAttribute("role"), "img");
  assert.equal(
    await sparkRoot.getAttribute("aria-label"),
    "请求量趋势：8 个有效数据点，最新 29.4 次/秒，最低 18.2 次/秒，最高 29.4 次/秒",
    "Sparkline aria-label 文本摘要",
  );
  assert.equal(await textOf(spark.locator(".hx-viz-spark-last")), "29.4 次/秒", "show-last 显示最新值");
  assert.equal(await textOf(spark.locator(".hx-viz-label")), "请求量趋势");
  assert.equal(await spark.locator(".hx-viz-dot").count(), 1, "Sparkline 末端圆点");
  const layer = spark.locator(".hx-viz-spark-layer");
  const layerStyle = await styleOf(layer);
  assert.match(layerStyle, /data:image\/svg\+xml,/, "折线/面积经内联 SVG mask 绘制");
  assert.doesNotMatch(layerStyle, /url\((?!["']?data:image\/svg\+xml)/i, "mask 仅使用内联 data URI");
  assert.doesNotMatch(layerStyle, /javascript:/i);
  assert.equal(await bgOf(layer), "rgb(8, 115, 84)", "tone=success 映射 --hn-success");
  const bodyBox = await spark.locator(".hx-viz-spark-body").boundingBox();
  assert.ok(bodyBox && Math.abs(bodyBox.height - 44) <= 1, "Sparkline height 生效");
  passed("HnSparkline：多系列容器的折线/面积 mask、tone 着色、show-last 与 aria 摘要");

  const single = section(page, "spark-single");
  assert.equal(await single.locator(".hx-viz-spark").getAttribute("aria-label"), "单点数据：仅 1 个有效数据点，42 次");
  assert.equal(await single.locator(".hx-viz-dot").count(), 1, "单点渲染圆点");
  const dotBox = await single.locator(".hx-viz-dot").boundingBox();
  const singleBody = await single.locator(".hx-viz-spark-body").boundingBox();
  assert.ok(Math.abs(dotBox.x + dotBox.width / 2 - (singleBody.x + singleBody.width / 2)) <= 1.5, "单点圆点水平居中");
  assert.equal(await textOf(single.locator(".hx-viz-spark-last")), "42 次");
  assert.equal(await single.locator(".hx-viz-spark-layer").count(), 0, "单点不渲染空 mask 层（避免整块主题色）");
  passed("HnSparkline：单点安全渲染为圆点并给出单点摘要");

  const dirty = section(page, "spark-dirty");
  assert.equal(
    await dirty.locator(".hx-viz-spark").getAttribute("aria-label"),
    "含非有限值：3 个有效数据点，最新 2 次，最低 2 次，最高 5 次",
    "NaN/Infinity 被跳过且不参与极值",
  );
  assert.equal(await textOf(dirty.locator(".hx-viz-spark-last")), "2 次");
  assert.equal(await dirty.locator(".hx-viz-dot").count(), 2, "孤立点与末点都标出圆点，不丢数据点");
  assert.equal((await dirty.textContent()).includes("NaN"), false);
  assert.equal((await dirty.textContent()).includes("Infinity"), false);
  passed("HnSparkline：NaN/Infinity 安全跳过，孤立点与末点仍可见");

  for (const [id, name, why] of [
    ["spark-empty", "空趋势", "空数组"],
    ["spark-invalid", "全无效", "全非有限值"],
  ]) {
    const box = section(page, id);
    assert.equal(await box.locator(".hx-viz-spark").getAttribute("aria-label"), `${name}：暂无数据`);
    assert.equal(await textOf(box.locator(".hx-viz-empty")), "暂无数据", `Sparkline ${why} 显示空态`);
    assert.equal(await box.locator(".hx-viz-spark-layer").count(), 0);
  }
  passed("HnSparkline：空数组与全非有限值显示空态");

  const sized = section(page, "spark-sized");
  const sizedBox = await sized.locator(".hx-viz-spark").boundingBox();
  assert.ok(Math.abs(sizedBox.width - 120) <= 1, "width=120 限制宽度且不撑破容器");
  const sizedBody = await sized.locator(".hx-viz-spark-body").boundingBox();
  assert.ok(Math.abs(sizedBody.height - 36) <= 1, "height=36 生效");
  assert.equal(await bgOf(sized.locator(".hx-viz-spark-layer")), "rgb(37, 91, 204)", "缺省 tone 取 --hn-accent");
  passed("HnSparkline：width/height 尺寸约束与默认 tone");

  // ---- HnAreaChart
  const area = section(page, "area-main");
  const areaRoot = area.locator(".hx-viz-area");
  assert.equal(await areaRoot.getAttribute("role"), "img");
  assert.equal(
    await areaRoot.getAttribute("aria-label"),
    "流量与拦截趋势：共 8 个数据点。流量最新 900 次，最高 1,680 次；拦截最新 48 次，最高 112 次",
    "AreaChart aria-label 文本摘要",
  );
  const layers = area.locator(".hx-viz-area-layer");
  assert.equal(await layers.count(), 2, "两个系列各一层 mask");
  for (let i = 0; i < 2; i++) {
    const style = await styleOf(layers.nth(i));
    assert.match(style, /data:image\/svg\+xml,/, "面积图层使用内联 SVG mask");
    assert.doesNotMatch(style, /url\((?!["']?data:image\/svg\+xml)/i, "面积图层不引用外部 URL");
    assert.doesNotMatch(style, /javascript:/i);
  }
  assert.equal(await bgOf(layers.nth(0)), "rgb(37, 91, 204)", "第一系列默认 --hn-accent");
  assert.equal(await bgOf(layers.nth(1)), "rgb(117, 65, 186)", "第二系列默认 --hn-violet");
  assert.deepEqual(await area.locator(".hx-viz-ytick").allInnerTexts(), ["0", "500", "1,000", "1,500", "2,000"], "y 轴整齐刻度");
  assert.equal(await area.locator(".hx-viz-gridline").count(), 5, "每个 y 刻度一条网格线");
  assert.deepEqual(await area.locator(".hx-viz-legend-text").allInnerTexts(), ["流量", "拦截"], "图例含系列名");
  assert.equal(await area.locator(".hx-viz-legend .hx-viz-swatch").count(), 2);
  assert.equal(await bgOf(area.locator(".hx-viz-legend .hx-viz-swatch").nth(1)), "rgb(117, 65, 186)", "图例色块与系列同色");
  assert.deepEqual(
    await visibleTexts(area.locator(".hx-viz-xtick")),
    ["00:00", "06:00", "12:00", "15:00", "21:00"],
    "x 轴按 labels 抽稀为 5 个刻度",
  );
  const plotBox = await area.locator(".hx-viz-plot").boundingBox();
  assert.ok(Math.abs(plotBox.height - 220) <= 1, "AreaChart height=220 生效");
  const legendBox = await area.locator(".hx-viz-legend").boundingBox();
  assert.ok(legendBox.y >= plotBox.y + plotBox.height - 1, "图例位于绘图区下方");
  passed("HnAreaChart：多系列面积/折线、网格与坐标轴、图例、默认色板与 aria 摘要");

  const zero = section(page, "area-zero");
  assert.equal(await zero.locator(".hx-viz-area").getAttribute("aria-label"), "全零流量：共 4 个数据点。流量最新 0 次，最高 0 次");
  assert.deepEqual(await zero.locator(".hx-viz-ytick").allInnerTexts(), ["0", "1"], "全零数据使用 0–1 刻度");
  assert.equal(await zero.locator(".hx-viz-area-layer").count(), 1, "全零仍绘制贴底折线");
  assert.equal(await zero.locator(".hx-viz-dot").count(), 0);
  assert.equal((await zero.textContent()).includes("NaN"), false);
  passed("HnAreaChart：全零 series 安全渲染（0–1 刻度与贴底折线）");

  const areaSingle = section(page, "area-single");
  assert.equal(
    await areaSingle.locator(".hx-viz-area").getAttribute("aria-label"),
    "单点流量：共 1 个数据点。流量最新 640 次，最高 640 次",
  );
  assert.equal(await areaSingle.locator(".hx-viz-dot").count(), 1, "单点用圆点标记");
  assert.equal(await areaSingle.locator(".hx-viz-area-layer").count(), 0, "单点不画无长度的折线/面积层");
  const marker = await styleOf(areaSingle.locator(".hx-viz-dot"));
  assert.match(marker, /left: 50(\.0+)?%/, "单点圆点水平居中");
  assert.match(marker, /top: 20\.9%/, "单点圆点按数值映射到 y 轴（640/800）");
  passed("HnAreaChart：单点渲染为圆点，坐标与刻度一致");

  for (const [id, name, why] of [
    ["area-empty", "空趋势图", "series 为空数组"],
    ["area-bad", "全无效趋势", "series 无有效点"],
  ]) {
    const box = section(page, id);
    assert.equal(await box.locator(".hx-viz-area").getAttribute("aria-label"), `${name}：暂无数据`);
    assert.equal(await textOf(box.locator(".hx-viz-empty")), "暂无数据", `AreaChart ${why} 显示空态`);
    assert.equal(await box.locator(".hx-viz-area-layer").count(), 0);
    assert.equal(await box.locator(".hx-viz-legend").count(), 0);
  }
  passed("HnAreaChart：空 series 与全无效值显示空态");

  const range = section(page, "area-range");
  const rangeRoot = range.locator(".hx-viz-area");
  assert.equal(await rangeRoot.getAttribute("aria-label"), "范围切换：共 2 个数据点。流量最新 900 次，最高 900 次");
  await page.evaluate(() => window.viz.setRange("24h"));
  await page.waitForFunction(() => document.querySelector("#area-range .hx-viz-area")?.getAttribute("aria-label")?.includes("共 5 个数据点"));
  assert.equal(await rangeRoot.getAttribute("aria-label"), "范围切换：共 5 个数据点。流量最新 500 次，最高 900 次");
  assert.equal(await range.locator(".hx-viz-area-layer").count(), 1);
  assert.deepEqual(await range.locator(".hx-viz-xtick").allInnerTexts(), ["00:00", "06:00", "12:00", "18:00", "24:00"]);
  await page.evaluate(() => window.viz.setRange("1h"));
  await page.waitForFunction(() => document.querySelector("#area-range .hx-viz-area")?.getAttribute("aria-label")?.includes("共 2 个数据点"));
  passed("HnAreaChart：宿主切换 series/labels（1h→24h→1h）后重算并更新 aria");

  // ---- HnDonut
  const donut = section(page, "donut-main");
  const donutRoot = donut.locator(".hx-viz-donut");
  assert.equal(await donutRoot.getAttribute("role"), "img");
  assert.equal(
    await donutRoot.getAttribute("aria-label"),
    "处置结果分布：总计 10,900 次。放行 8,240 次，占 75.6%；拦截 1,860 次，占 17.1%；观察 420 次，占 3.9%；限流 0 次，占 0%；自定义色 280 次，占 2.6%；注入色 100 次，占 0.9%",
    "Donut aria-label 汇总每段数值与占比",
  );
  const ring = donut.locator(".hx-viz-donut-ring");
  const ringStyle = await styleOf(ring);
  assert.match(ringStyle, /conic-gradient\(from 0deg,/, "环形为 conic-gradient");
  assert.doesNotMatch(ringStyle, /url\(|javascript:/i, "环形样式无外部 URL");
  const ringBox = await ring.boundingBox();
  assert.ok(Math.abs(ringBox.width - 148) <= 1 && Math.abs(ringBox.height - 148) <= 1, "size=148 生效");
  assert.equal(await textOf(donut.locator(".hx-viz-donut-total")), "10,900");
  assert.equal(await textOf(donut.locator(".hx-viz-donut-unit")), "次");
  assert.equal(await textOf(donut.locator(".hx-viz-donut-caption")), "总计");
  assert.deepEqual(await donut.locator(".hx-viz-donut-name").allInnerTexts(), ["放行", "拦截", "观察", "限流", "自定义色", "注入色"]);
  assert.deepEqual(await donut.locator(".hx-viz-donut-value").allInnerTexts(), ["8,240 次", "1,860 次", "420 次", "0 次", "280 次", "100 次"]);
  assert.deepEqual(await donut.locator(".hx-viz-donut-pct").allInnerTexts(), ["75.6%", "17.1%", "3.9%", "0%", "2.6%", "0.9%"]);
  const items = donut.locator(".hx-viz-donut-item");
  assert.equal(await items.nth(3).evaluate((el) => el.classList.contains("hx-viz-zero")), true, "零值分段带 hx-viz-zero");
  assert.equal(await colorOf(items.nth(3).locator(".hx-viz-donut-name")), "rgb(88, 104, 126)", "零值分段名称弱化为 muted");
  assert.equal(await colorOf(items.nth(0).locator(".hx-viz-donut-name")), "rgb(17, 24, 39)", "非零分段名称为正文色");
  const swatches = donut.locator(".hx-viz-donut-legend .hx-viz-swatch");
  assert.equal(await bgOf(swatches.nth(0)), "rgb(8, 115, 84)", "tone=success → --hn-success");
  assert.equal(await bgOf(swatches.nth(1)), "rgb(179, 41, 68)", "tone=danger → --hn-danger");
  assert.equal(await bgOf(swatches.nth(2)), "rgb(144, 80, 12)", "tone=warning → --hn-warning");
  assert.equal(await bgOf(swatches.nth(4)), "rgb(255, 136, 0)", "安全自定义色 #ff8800 生效");
  assert.equal(await bgOf(swatches.nth(5)), "rgb(37, 91, 204)", "url(javascript:) 颜色回退 --hn-accent");
  assert.equal((await donut.innerHTML()).toLowerCase().includes("javascript"), false, "非法颜色不出现在 DOM");
  const dLegendBox = await donut.locator(".hx-viz-donut-legend").boundingBox();
  assert.ok(dLegendBox.x >= ringBox.x + ringBox.width - 1, "桌面图例位于环形右侧");
  passed("HnDonut：conic-gradient 环形、计数/占比图例、零值弱化、安全色回退与 aria 汇总");

  const donutZero = section(page, "donut-zero");
  const track = donutZero.locator(".hx-viz-donut-ring");
  assert.equal(await track.evaluate((el) => el.classList.contains("hx-viz-donut-track")), true, "全零分段使用中性轨道");
  assert.equal(await track.evaluate((el) => getComputedStyle(el).backgroundImage), "none", "全零分段不画扇区");
  assert.equal(await donutZero.locator(".hx-viz-donut-item.hx-viz-zero").count(), 2, "全零分段图例全部弱化");
  assert.equal(await textOf(donutZero.locator(".hx-viz-donut-total")), "0");
  assert.equal(await donutZero.locator(".hx-viz-donut").getAttribute("aria-label"), "全零分段：总计 0。放行 0 次，占 0%；拦截 0 次，占 0%");
  passed("HnDonut：全零分段显示中性轨道环与弱化图例，不误报空态");

  const donutEmpty = section(page, "donut-empty");
  assert.equal(await donutEmpty.locator(".hx-viz-donut").getAttribute("aria-label"), "空占比：暂无数据");
  assert.equal(await textOf(donutEmpty.locator(".hx-viz-empty")), "暂无数据");
  assert.equal(await donutEmpty.locator(".hx-viz-donut-ring").count(), 0);
  passed("HnDonut：空 segments 显示空态");

  // ---- HnBarRank
  const rank = section(page, "rank-main");
  const list = rank.locator(".hx-viz-rank-list");
  assert.equal(await list.getAttribute("role"), "list", "排行使用列表语义");
  assert.equal(await list.getAttribute("aria-label"), "命中规则排行");
  const rows = rank.locator(".hx-viz-rank-row");
  assert.equal(await rows.count(), 4, "limit=4 截取前 4 条");
  assert.equal(await rows.first().getAttribute("role"), "listitem");
  assert.deepEqual(await rank.locator(".hx-viz-rank-name").allInnerTexts(), ["数据库口令探测", "CC 频率限制", "SQL 注入特征", "敏感文件探测"], "默认按数值降序");
  assert.deepEqual(await rank.locator(".hx-viz-rank-no").allInnerTexts(), ["1", "2", "3", "4"]);
  assert.deepEqual(await rank.locator(".hx-viz-rank-value").allInnerTexts(), ["50 次", "40 次", "30 次", "20 次"]);
  assert.deepEqual(await rank.locator(".hx-viz-rank-tag").allInnerTexts(), ["内置", "CC", "自定义", "自定义"]);
  assert.equal(await rank.locator(".hx-viz-rank-top").count(), 3, "前三名序号高亮且不靠颜色单独表达");
  assert.deepEqual(await barWidths(rank), [50, 40, 30, 20], "max=100 固定比例上限");
  assert.equal(await bgOf(rank.locator(".hx-viz-rank-bar").nth(1)), "rgb(255, 136, 0)", "条目自定义色生效");
  assert.equal((await rank.textContent()).includes("待观察规则"), false, "limit 截掉零值条目");
  const listBox = await list.boundingBox();
  assert.ok(listBox.width > 0 && listBox.height > 0);
  passed("HnBarRank：降序/limit/排名/标签/数值/max 比例/自定义色与列表语义");

  const rankZero = section(page, "rank-zero");
  const zeroRows = rankZero.locator(".hx-viz-rank-row");
  assert.equal(await zeroRows.count(), 2);
  assert.equal(await textOf(zeroRows.nth(0).locator(".hx-viz-rank-name")), "正常规则");
  assert.equal(await zeroRows.nth(1).evaluate((el) => el.classList.contains("hx-viz-zero")), true, "零值行带 hx-viz-zero");
  assert.equal(await textOf(zeroRows.nth(1).locator(".hx-viz-rank-name")), "零命中规则");
  assert.equal(await textOf(zeroRows.nth(1).locator(".hx-viz-rank-value")), "0 次", "零值显示为数值 0 而非隐藏");
  assert.equal(await zeroRows.nth(1).locator(".hx-viz-rank-bar").evaluate((el) => parseFloat(el.style.width)), 0, "零值横条宽度 0");
  assert.equal(await bgOf(zeroRows.nth(1).locator(".hx-viz-rank-bar")), "rgb(37, 91, 204)", "非法颜色回退 --hn-accent");
  assert.equal((await rankZero.innerHTML()).toLowerCase().includes("javascript"), false, "非法颜色不出现在 DOM");
  passed("HnBarRank：零值保留行并弱化（0 宽横条 + muted 数值），非法颜色回退");

  const rankEmpty = section(page, "rank-empty");
  assert.equal(await textOf(rankEmpty.locator(".hx-viz-empty")), "暂无数据");
  assert.equal(await rankEmpty.locator(".hx-viz-rank-list").count(), 0);
  passed("HnBarRank：空 items 显示空态");
}

async function checkDark(page) {
  const beforeArea = await bgOf(section(page, "area-main").locator(".hx-viz-area-layer").first());
  assert.equal(beforeArea, "rgb(37, 91, 204)", "浅色下第一系列为 --hn-accent");
  await page.evaluate(() => window.viz.setDark(true));
  await page.waitForFunction(() => document.querySelector("#root")?.classList.contains("hx-dark"));
  assert.equal(await bgOf(section(page, "spark-multi").locator(".hx-viz-spark-layer")), "rgb(131, 234, 198)", "暗色下 success 取暗色 --hn-success");
  assert.equal(await bgOf(section(page, "area-main").locator(".hx-viz-area-layer").first()), "rgb(167, 200, 255)", "暗色下面积图取暗色 --hn-accent");
  assert.equal(await colorOf(section(page, "area-main").locator(".hx-viz-title")), "rgb(241, 245, 255)", "暗色标题使用 --hn-ink");
  assert.equal(await colorOf(section(page, "area-main").locator(".hx-viz-ytick").first()), "rgb(179, 192, 216)", "暗色刻度使用 --hn-muted");
  assert.equal(await section(page, "donut-main").locator(".hx-viz-donut-ring").evaluate((el) => getComputedStyle(el).backgroundImage.includes("conic-gradient")), true, "暗色下环形仍为 conic-gradient");
  passed("暗色主题：折线/面积/标题/刻度/环形随 --hn-* 变量切换（非硬编码颜色）");
}

async function checkNarrow(page) {
  await page.waitForFunction(() => window.innerWidth === 390);
  assert.deepEqual(await visibleTexts(section(page, "area-main").locator(".hx-viz-xtick")), ["00:00", "12:00", "21:00"], "390 下隐藏奇数位 x 轴刻度，仅保留首/中/尾 3 个");
  const donut = section(page, "donut-main");
  const ringBox = await donut.locator(".hx-viz-donut-ring").boundingBox();
  const legendBox = await donut.locator(".hx-viz-donut-legend").boundingBox();
  assert.ok(legendBox.y >= ringBox.y + ringBox.height - 1, "390 下图例换行到环形下方");
  const bodyBox = await section(page, "area-main").locator(".hx-viz-area-body").boundingBox();
  assert.ok(bodyBox.width <= 358 + 1, "390 下绘图区宽度适配内容宽度");
  await overflowAt(page, "390");
  passed("390 响应式：x 轴刻度抽稀、环形图例换行、全部图表无横向溢出");
}

// ---------------------------------------------------------------- 主流程
let browser;
let exitError;
let fixtureDir;
try {
  if (sourceMode) {
    report.version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
    console.log("注意：--source 仅做构建前源码自检，不替代安装包/双包/微信编译验收。");
  } else {
    verifyInstalled();
  }
  fixtureDir = await prepareFixture();
  browser = await chromium.launch({ channel, headless: true });
  report.browser = { channel, version: browser.version() };
  const server = await preview({
    root: fixtureDir,
    configFile: false,
    build: { outDir: "dist" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  const url = server.resolvedUrls.local[0];
  const origin = new URL(url).origin;
  let page;
  try {
    page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, locale: "zh-CN" });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push("console: " + message.text());
    });
    page.on("request", (request) => report.requests.push(request.url()));
    await page.goto(url);
    await page.waitForFunction(() => !!window.viz && document.querySelectorAll(".hx-viz").length === 18, null, { timeout: 15000 });
    await checkDesktop(page);
    await overflowAt(page, "1440");
    if (outDir) {
      mkdirSync(outDir, { recursive: true });
      await page.screenshot({ path: join(outDir, "gap-viz-1440.png"), fullPage: true });
    }
    await checkDark(page);
    if (outDir) await page.screenshot({ path: join(outDir, "gap-viz-dark-1440.png"), fullPage: true });
    await page.evaluate(() => window.viz.setDark(false));
    await page.waitForFunction(() => !document.querySelector("#root")?.classList.contains("hx-dark"));
    await page.setViewportSize({ width: 390, height: 844 });
    await checkNarrow(page);
    if (outDir) await page.screenshot({ path: join(outDir, "gap-viz-390.png"), fullPage: true });

    const visible = await page.locator("#root").innerText();
    const visibleClean = clean(visible);
    for (const bad of ["NaN", "undefined", "Infinity", "javascript:"]) {
      assert.equal(visibleClean.includes(bad), false, `可见文本不应包含 ${bad}`);
    }
    passed("文案扫描：可见文本不含 NaN / undefined / Infinity / javascript:");
    const external = report.requests.filter((item) => !item.startsWith(origin) && !item.startsWith("data:"));
    assert.deepEqual(external, [], "页面发起 0 个外部请求（仅同源夹具资源）");
    assert.ok(report.requests.length >= 2, "夹具资源已加载（脚本与样式）");
    passed(`网络：0 外部请求（同源请求 ${report.requests.length} 个）`);
    assert.deepEqual(errors, [], "页面无 pageerror / console.error：" + errors.join(" | "));
    passed("运行：无 pageerror、无 console.error");
    report.ok = true;
    console.log(`gap-viz passed: ${report.passed.length} checks (${report.mode}${sourceMode ? "，非安装包验收" : "，安装包同轮"}，v${report.version})`);
  } finally {
    await page?.close();
    await new Promise((resolveClose) => server.httpServer.close(resolveClose));
  }
} catch (error) {
  exitError = error;
  report.failures.push(String(error?.stack || error));
  console.error(error?.stack || error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (fixtureDir) rmSync(fixtureDir, { recursive: true, force: true });
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    report.ok = !exitError;
    writeFileSync(join(outDir, "gap-viz.json"), JSON.stringify(report, null, 2));
  }
}
if (exitError) process.exitCode = 1;
