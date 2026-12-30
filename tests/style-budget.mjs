// 样式预算与按需拆分边界门禁（VUNO-DX-002）。
//
// 三个入口共用 build/pack.mjs 的同一条 Sass 编译链：
//   style.css  = 主题 + 基础分片 + 可选动效分片 + _core（保留旧版顺序与全部规则）
//   base.css   = 主题 + 基础分片 + _core（不含 Moments / 动效 / MotionIcon）
//   motion.css = 可选动效分片（不含主题与核心规则），按需在 base.css 之后引入
//
// 本脚本直接从源码编译并断言分层、顺序与预算，不依赖 dist；因此可在 build 前后重复运行：
//   在 lab 目录执行 `node tests/style-budget.mjs`
//   构建后追加 `--dist`，同时核对 dist/vue、dist/uni 的 style/base/motion.css 与包文件清单。
// 退出码：通过 0；任一断言失败 1。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requireFromLab = createRequire(resolve(lab, "package.json"));
const sass = requireFromLab("sass");
const components = resolve(lab, "packages/components");
const checkDist = process.argv.includes("--dist");

// 分片归属：与 style.scss / base.scss / motion.scss 的 @use 顺序一一对应。
const BASIC = [
  "feedback",
  "list",
  "layout",
  "controls",
  "data",
  "navigation",
  "business",
  "mobile",
  "palette",
];
// 缺口补齐分片晚于 core 加载：既保留旧基础分片顺序，又让公开的 --hn-z-* / 密度 token
// 能覆盖 core、feedback、navigation 中的历史字面值；motion.css 不包含这些分片。
const GAP = [
  "gap-inputs",
  "gap-forms",
  "gap-tables",
  "gap-viz",
  "gap-overlays",
  "gap-selection",
  "gap-feedback",
  "gap-extras",
  "gap-theme",
];
const MOTION = [
  "moments",
  "motion-icons",
  "motion-icons-shapes",
  "moments-forms-a",
  "moments-forms-b",
  "moments-forms-c",
  "moments-switches",
  "moments-actions",
  "moments-gestures-a",
  "moments-gestures-b",
  "moments-visual",
];

// 每个分片至少有一个只属于它的选择器/标记：用于证明 base 不含可选动效、motion 不含主题与核心。
const BASIC_MARKERS = {
  feedback: ".hx-popup.hx-bottom",
  list: ".hx-pagination",
  layout: ".hx-split-row",
  controls: ".hx-control.hx-area",
  data: ".hx-badge-wrap",
  navigation: ".hx-tour",
  business: ".hx-transfer",
  mobile: ".hx-tabbar",
  palette: ".hx-palette",
  "gap-inputs": ".hx-input-wrap",
  "gap-forms": ".hx-form-group",
  "gap-tables": ".hx-table.hx-grid",
  "gap-viz": ".hx-viz",
  "gap-overlays": ".hx-dialog-close",
  "gap-selection": ".hx-trigger-row",
  "gap-feedback": ".hx-empty-description",
  "gap-extras": ".hx-upload-native",
  "gap-theme": ".hx-root.hx-compact",
  core: "--hx-control-height:",
};
const MOTION_MARKERS = {
  moments: ".hx-switch-ink",
  "motion-icons": ".hx-motion > .hx-motion-part",
  "motion-icons-shapes": ".hx-motion-clock-hands .hx-mp-face",
  "moments-forms-a": ".hx-dial {",
  "moments-forms-b": ".hx-notch",
  "moments-forms-c": ".hx-chips",
  "moments-switches": ".hx-bell",
  "moments-actions": ".hx-like",
  "moments-gestures-a": ".hx-swipe-confirm",
  "moments-gestures-b": ".hx-snap",
  "moments-visual": ".hx-magnet",
};
// 基础组件自身的默认关键帧（Spinner / 进度条流光 / 跑马灯 / 骨架流光），不属于可选 Moments 动效；
// 它们各自已带 prefers-reduced-motion 降级，保留在 base.css 中。
const BASIC_KEYFRAMES = ["hx-turn", "hx-move", "hx-marquee", "hx-skeleton-shimmer"];

// 预算（字节；改动样式时请同步更新测量值与这里的上限）。
// 2026-12-30 补齐 VunoJS 缺口清单：新增 9 个 gap-* 基础分片（输入/表单/表格/可视化/浮层/选择/
// 反馈/扩展/主题密度），实测 full 264,802 B / gzip 43,506 B、base 101,496 B / gzip 18,637 B，
// motion 未变（163,305 B / 25,306 B）；据此上调完整与基础预算及 base 占比，不再以旧基线强行压缩。
const BUDGET = {
  full: { raw: 280 * 1024, gzip: 46 * 1024 },
  base: { raw: 108 * 1024, gzip: 20 * 1024 },
  motion: { raw: 176 * 1024, gzip: 28 * 1024 },
  baseRawShare: 0.4,
  baseGzipShare: 0.45,
};

const read = (path) => readFileSync(path, "utf8");
const stripCharset = (css) => css.replace(/^@charset "UTF-8";\s*/, "");
const sha256 = (text) => createHash("sha256").update(text).digest("hex");
const gzip = (text) => gzipSync(text).length;
const useList = (entry) =>
  [...read(resolve(components, entry)).matchAll(/^@use\s+"\.\/([^"]+)";/gm)].map((m) => m[1]);
const compileEntry = (entry) => stripCharset(sass.compile(resolve(components, entry)).css);
// 按分组重新组合 @use，验证入口文件确实等于「基础 → 可选 → 核心」的模块拼接，而非仅靠源码注释。
const compileGroup = (names) =>
  stripCharset(
    sass.compileString(names.map((name) => `@use "./${name}";`).join("\n"), {
      loadPaths: [components],
      url: pathToFileURL(resolve(components, "__style-budget.scss")),
    }).css,
  );
const keyframes = (css) => [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);

// 1. 主题快照（与 build/pack.mjs 完全一致的重命名与拼接方式）。
const themePath = existsSync(resolve(lab, "theme/theme.css"))
  ? resolve(lab, "theme/theme.css")
  : resolve(lab, "../uni/src/styles/theme.css");
const theme = read(themePath).replaceAll(".hn-root", ".hx-root").replaceAll(".hn-dark", ".hx-dark");

// 2. 入口结构：@use 顺序必须与约定的分层一致，不能把动效分片混入基础入口。
assert.deepEqual(
  useList("style.scss"),
  [...BASIC, ...MOTION, "core", ...GAP],
  "style.scss @use order",
);
assert.deepEqual(useList("base.scss"), [...BASIC, "core", ...GAP], "base.scss @use order");
assert.deepEqual(useList("motion.scss"), MOTION, "motion.scss @use order");

// 3. 编译三个入口，并用分组编译交叉验证分层/顺序。
const fullBody = compileEntry("style.scss");
const baseBody = compileEntry("base.scss");
const motion = compileEntry("motion.scss");
const full = theme + fullBody;
const base = theme + baseBody;

assert.equal(
  fullBody,
  compileGroup([...BASIC, ...MOTION, "core", ...GAP]),
  "style.css = 基础+可选+核心+缺口分片",
);
assert.equal(baseBody, compileGroup([...BASIC, "core", ...GAP]), "base.css = 基础+核心+缺口分片");
assert.equal(motion, compileGroup(MOTION), "motion.css = 可选动效");
assert(!/^@charset/.test(full) && !/^@charset/.test(base) && !/^@charset/.test(motion), "@charset 应已剥离");

// 4. 拆分边界：base 保留主题与全部基础分片、不含任何可选动效；motion 不含主题与核心规则。
assert(base.startsWith(theme), "base.css 必须以主题快照开头");
assert(base.includes("--hn-canvas: #f7f8fb"), "base.css 含浅色主题变量");
assert(base.includes("--hn-canvas: #101521"), "base.css 含深色主题变量");
assert(base.includes(".hx-root.hx-dark"), "base.css 含深色主题选择器");
for (const [name, marker] of Object.entries(BASIC_MARKERS)) {
  assert(base.includes(marker), `base.css 缺少基础分片 ${name} 的规则（${marker}）`);
}
for (const [name, marker] of Object.entries(MOTION_MARKERS)) {
  assert(!base.includes(marker), `base.css 不应包含可选动效分片 ${name} 的规则（${marker}）`);
  assert(motion.includes(marker), `motion.css 缺少可选动效分片 ${name} 的规则（${marker}）`);
}
assert(!motion.startsWith(theme), "motion.css 不应带主题");
assert(!motion.includes("--hn-canvas:"), "motion.css 不应定义主题变量");
assert(!motion.includes("--hx-control-height:"), "motion.css 不应包含 _core 规则");
for (const marker of [".hx-card {", ".hx-pagination", ".hx-palette", ".hx-transfer"]) {
  assert(!motion.includes(marker), `motion.css 不应包含基础/核心规则（${marker}）`);
}

// 5. 关键帧分层与完整入口的级联顺序：完整 style.css 仍是「可选动效在 _core 之前」。
const baseKeyframes = keyframes(base);
assert.deepEqual(baseKeyframes.sort(), [...BASIC_KEYFRAMES].sort(), "base.css 关键帧仅限基础组件默认动效");
const motionKeyframes = keyframes(motion);
assert(motionKeyframes.length > 0, "motion.css 应包含关键帧");
assert(
  motionKeyframes.every((name) => !BASIC_KEYFRAMES.includes(name)),
  "motion.css 不应重复基础关键帧",
);
const motionIndex = full.indexOf(".hx-switch-ink");
// _gap-theme 在 core 之前也会声明紧凑密度下的 --hx-control-height；核心标记从动效之后开始找。
const coreIndex = full.indexOf("--hx-control-height:", motionIndex);
assert(motionIndex > 0 && coreIndex > 0 && motionIndex < coreIndex, "完整 style.css 必须保持 可选动效 → _core 的旧顺序");
assert(!base.includes(".hx-switch-ink") && base.includes("--hx-control-height:"), "base.css 仅保留核心规则");

// 6. 预算：实测字节与 gzip，按需按钮只引 base.css 时不得接近全量。
const sizes = {
  theme: { raw: Buffer.byteLength(theme), gzip: gzip(theme) },
  full: { raw: Buffer.byteLength(full), gzip: gzip(full) },
  base: { raw: Buffer.byteLength(base), gzip: gzip(base) },
  motion: { raw: Buffer.byteLength(motion), gzip: gzip(motion) },
};
for (const key of ["full", "base", "motion"]) {
  assert(sizes[key].raw <= BUDGET[key].raw, `${key} 原始字节 ${sizes[key].raw} 超出预算 ${BUDGET[key].raw}`);
  assert(sizes[key].gzip <= BUDGET[key].gzip, `${key} gzip ${sizes[key].gzip} 超出预算 ${BUDGET[key].gzip}`);
}
assert(sizes.base.raw < sizes.motion.raw, "base.css 必须明显小于 motion.css");
assert(
  sizes.base.raw <= sizes.full.raw * BUDGET.baseRawShare,
  `base.css 原始字节应 ≤ 完整入口的 ${BUDGET.baseRawShare * 100}%`,
);
assert(
  sizes.base.gzip <= sizes.full.gzip * BUDGET.baseGzipShare,
  `base.css gzip 应 ≤ 完整入口的 ${BUDGET.baseGzipShare * 100}%`,
);
// base + motion 与完整入口只差各入口独立的 @charset/拼接换行（当前 1 B）。
const partitionDelta = sizes.full.raw - sizes.base.raw - sizes.motion.raw;
assert(Math.abs(partitionDelta) <= 8, `full ≈ base + motion 偏差过大：${partitionDelta} B`);
assert(sha256(full) === sha256(theme + fullBody), "full 哈希自校验");

// 7. 构建产物核对（--dist）：dist 必须由同一份源码与打包逻辑产生，且两包清单包含三个样式入口。
if (checkDist) {
  const hashes = Object.fromEntries(
    readdirScss().map((file) => [file, sha256(readFileSync(resolve(components, file)))]),
  );
  for (const kind of ["vue", "uni"]) {
    const dir = resolve(lab, "dist", kind);
    const meta = JSON.parse(read(dir + "/package.json"));
  assert.equal(meta.name, "@vunojs-ui/" + kind, kind + " 包名");
    for (const entry of ["style.css", "base.css", "motion.css"]) {
      assert(meta.files.includes(entry), `${kind} package.json files 缺少 ${entry}`);
    }
    assert(meta.sideEffects?.includes("*.css"), `${kind} sideEffects 应覆盖 *.css`);
    assert.equal(read(dir + "/style.css"), full, `${kind}/style.css 必须与源码编译结果一致`);
    assert.equal(read(dir + "/base.css"), base, `${kind}/base.css 必须与源码编译结果一致`);
    assert.equal(read(dir + "/motion.css"), motion, `${kind}/motion.css 必须与源码编译结果一致`);
    const sources = JSON.parse(read(dir + "/sources.json"));
    for (const entry of Object.keys(hashes)) {
      assert.equal(sources[entry], hashes[entry], `${kind}/sources.json 缺少或哈希不符：${entry}`);
    }
  }
  console.log("style-budget --dist: dist/vue 与 dist/uni 的 style.css / base.css / motion.css 及 files 清单一致");
}

function readdirScss() {
  return [
    "style.scss",
    "base.scss",
    "motion.scss",
    "_core.scss",
    ...BASIC.map((n) => (existsSync(resolve(components, "_" + n + ".scss")) ? "_" + n + ".scss" : n + ".scss")),
    ...MOTION.map((n) => "_" + n + ".scss"),
  ];
}

const pct = (part, whole) => ((part / whole) * 100).toFixed(1) + "%";
console.log(
  `style-budget: full ${sizes.full.raw} B / gzip ${sizes.full.gzip} B · base ${sizes.base.raw} B / gzip ${sizes.base.gzip} B · motion ${sizes.motion.raw} B / gzip ${sizes.motion.gzip} B · theme ${sizes.theme.raw} B`,
);
console.log(
  `style-budget: base = ${pct(sizes.base.raw, sizes.full.raw)} raw / ${pct(sizes.base.gzip, sizes.full.gzip)} gzip of full; base+motion 与 full 差 ${partitionDelta} B; base 关键帧 [${baseKeyframes.join(", ")}]; motion 关键帧 ${motionKeyframes.length} 个`,
);
console.log(
  "style-budget: PASS — 完整入口保留旧顺序与全部规则；base 仅基础+核心（11 个可选动效分片全部排除）；预算检查通过" +
    (checkDist ? "；--dist 构建产物检查通过" : "（未加 --dist，未核对构建产物）"),
);
