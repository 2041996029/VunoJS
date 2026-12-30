// 组件边界回归（VUNO-BIZ-002 / VUNO-VUE-302 / VUNO-VUE-304 / VUNO-VUE-321 / VUNO-DX-301）：
// 从 lab 的已安装包构建独立消费夹具（Vue + uni H5），在真实浏览器验证交互；再用严格 vue-tsc
// 对照 Vue 根入口与 uni 单 SFC 直引的类型契约，并核对生成文档对入口差异的披露。
// 运行：在 lab 目录执行 `node tests/component-boundaries.mjs`（需已运行 pnpm run build 与 apps 安装）。
// 证据：可选 VUNO_BOUNDARIES_OUT=<dir> 写出 component-boundaries.json。
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmdirSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = process.env.VUNO_BOUNDARIES_OUT ? resolve(process.env.VUNO_BOUNDARIES_OUT) : null;
const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const report = {
  version,
  node: process.version,
  browser: null,
  installed: {},
  types: {},
  docs: {},
  behaviours: {},
  passed: [],
  failures: [],
};
const tempDirs = [];
const FIXTURE = join(lab, "tests", "fixtures", "component-boundaries");
const INSTALLED = (kind) => join(lab, "apps", kind, "node_modules", "@vunojs-ui", kind);
const MODIFIED = [
  "HnInputNumber.vue",
  "HnNotification.vue",
  "HnYearMonthPicker.vue",
  "HnSwiper.vue",
  "dates.ts",
];

function removeDir(dir) {
  if (!dir || !existsSync(dir)) return;
  const nm = join(dir, "node_modules");
  if (existsSync(nm)) {
    try {
      unlinkSync(nm);
    } catch {
      try {
        rmdirSync(nm);
      } catch {
        /* 已移除或不可移除时交给 rmSync */
      }
    }
  }
  rmSync(dir, { recursive: true, force: true });
}

// ---------------------------------------------------------------- 已安装包与源码同轮核对
function verifyInstalled() {
  for (const kind of ["vue", "uni"]) {
    const dir = INSTALLED(kind);
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.version, version, `${kind} 安装包版本应为 ${version}`);
    const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
    for (const file of MODIFIED) {
      const disk = sha256(join(lab, "packages", "components", file));
      assert.equal(sources[file], disk, `${kind} 安装包 sources.json 与源码不一致：${file}`);
      if (kind === "uni") {
        assert.equal(sha256(join(dir, file)), disk, `uni 安装包文件不是当前源码：${file}`);
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "dist", "uni", file))),
          `uni 安装包与 dist/uni 不一致：${file}`,
        );
      }
    }
    if (kind === "vue") {
      for (const file of ["index.js", "index.d.ts", "contracts.d.ts", "HnSelect.vue.d.ts", "HnDatePicker.vue.d.ts"]) {
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "dist", "vue", file))),
          `vue 安装包与 dist/vue 不一致：${file}`,
        );
      }
    }
    const tgz = join(lab, "artifacts", `vunojs-ui-${kind}-${version}.tgz`);
    assert(existsSync(tgz), `缺少 tarball：${tgz}`);
    report.installed[kind] = {
      version: pkg.version,
      tarball: `vunojs-ui-${kind}-${version}.tgz`,
      sha256: sha256(tgz),
      sourceHashes: Object.fromEntries(MODIFIED.map((file) => [file, sha256(join(lab, "packages", "components", file))])),
    };
    passed(`${kind} 安装包/源码/产物同轮核对`);
  }
  // 直引入口的实际声明基线：uni 包复制 SFC 源码，props 为 string | string[]。
  const uniSelect = readFileSync(join(INSTALLED("uni"), "HnSelect.vue"), "utf8");
  const uniDate = readFileSync(join(INSTALLED("uni"), "HnDatePicker.vue"), "utf8");
  assert(/modelValue:\s*string \| string\[\]/.test(uniSelect), "uni HnSelect.vue 的 props 声明基线变化");
  assert(/modelValue:\s*string \| string\[\]/.test(uniDate), "uni HnDatePicker.vue 的 props 声明基线变化");
  const vueIndex = readFileSync(join(INSTALLED("vue"), "index.d.ts"), "utf8");
  assert(vueIndex.includes("HnSelect: HnSelectComponent"), "vue 根入口未导出判别类型 HnSelect");
  assert(vueIndex.includes("HnDatePicker: HnDatePickerComponent"), "vue 根入口未导出判别类型 HnDatePicker");
}

// ---------------------------------------------------------------- 严格类型契约（vue-tsc）
function runTypeCheck(appKind, label, source) {
  const dir = mkdtempSync(join(lab, "apps", appKind, "__boundaries_type_"));
  tempDirs.push(dir);
  writeFileSync(join(dir, "cases.ts"), source);
  writeFileSync(
    join(dir, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          module: "ESNext",
          moduleResolution: "bundler",
          target: "ES2022",
        },
        include: ["cases.ts"],
      },
      null,
      2,
    ),
  );
  const vueTsc = join(lab, "node_modules", "vue-tsc", "bin", "vue-tsc.js");
  const run = spawnSync(process.execPath, [vueTsc, "-p", "tsconfig.json"], {
    cwd: dir,
    encoding: "utf8",
  });
  const diagnostics = ((run.stdout || "") + (run.stderr || "")).trim();
  report.types[label] = { exit: run.status, diagnostics: diagnostics.slice(0, 4000) };
  return { status: run.status, diagnostics };
}

const PROPS = `type Props<T extends abstract new (...args: any[]) => any> = InstanceType<T>["$props"];\n`;

function typeTests() {
  const vueRoot = `import { HnSelect as S, HnDatePicker as D } from "@vunojs-ui/vue";\n${PROPS}
const legalSingle: Props<typeof S> = { label: "t", options: ["A"], modelValue: "A", "onUpdate:modelValue": (v: string) => {} };
const legalMulti: Props<typeof S> = { label: "t", multiple: true, options: ["A"], modelValue: ["A"], "onUpdate:modelValue": (v: string[]) => {} };
const legalDay: Props<typeof D> = { label: "t", modelValue: "2028-02-29", "onUpdate:modelValue": (v: string) => {} };
const legalRange: Props<typeof D> = { label: "t", range: true, modelValue: ["2028-02-29", "2028-03-01"], "onUpdate:modelValue": (v: string[]) => {} };
// @ts-expect-error multiple: true 必须搭配 string[]
const wrongMulti: Props<typeof S> = { label: "t", multiple: true, options: ["A"], modelValue: "A" };
// @ts-expect-error 单选 modelValue 必须是 string
const wrongSingleArray: Props<typeof S> = { label: "t", options: ["A"], modelValue: ["A"] };
// @ts-expect-error range: true 必须搭配 string[]
const wrongRange: Props<typeof D> = { label: "t", range: true, modelValue: "2028-02-29" };
// @ts-expect-error 单日 modelValue 必须是 string
const wrongDayArray: Props<typeof D> = { label: "t", modelValue: ["2028-02-29"] };
// @ts-expect-error label 必须是 string
const badLabelS: Props<typeof S> = { label: 123, multiple: true, options: ["A"], modelValue: ["A"] };
// @ts-expect-error label 必须是 string
const badLabelD: Props<typeof D> = { label: 123, range: true, modelValue: ["2028-02-29", "2028-03-01"] };
`;
  let run = runTypeCheck("vue", "vueRoot", vueRoot);
  assert.equal(run.status, 0, "Vue 根入口严格类型正反例失败（@ts-expect-error 未命中也会失败）：\n" + run.diagnostics);
  passed("DX-301 Vue 根入口：合法单/多选与单日/范围通过，错配与坏标签被拒绝");

  // 披露文档同时说明 uni 包根入口（@vunojs-ui/uni 的 index.ts）经 contracts 收窄，这里一并验证。
  const uniRoot = `import { HnSelect as S, HnDatePicker as D } from "@vunojs-ui/uni";\n${PROPS}
const legalSingle: Props<typeof S> = { label: "t", options: ["A"], modelValue: "A" };
const legalMulti: Props<typeof S> = { label: "t", multiple: true, options: ["A"], modelValue: ["A"] };
const legalDay: Props<typeof D> = { label: "t", modelValue: "2028-02-29" };
const legalRange: Props<typeof D> = { label: "t", range: true, modelValue: ["2028-02-29", "2028-03-01"] };
// @ts-expect-error multiple: true 必须搭配 string[]
const wrongMulti: Props<typeof S> = { label: "t", multiple: true, options: ["A"], modelValue: "A" };
// @ts-expect-error 单选 modelValue 必须是 string
const wrongSingleArray: Props<typeof S> = { label: "t", options: ["A"], modelValue: ["A"] };
// @ts-expect-error range: true 必须搭配 string[]
const wrongRange: Props<typeof D> = { label: "t", range: true, modelValue: "2028-02-29" };
// @ts-expect-error 单日 modelValue 必须是 string
const wrongDayArray: Props<typeof D> = { label: "t", modelValue: ["2028-02-29"] };
// @ts-expect-error label 必须是 string
const badLabelS: Props<typeof S> = { label: 123, multiple: true, options: ["A"], modelValue: ["A"] };
// @ts-expect-error label 必须是 string
const badLabelD: Props<typeof D> = { label: 123, range: true, modelValue: ["2028-02-29", "2028-03-01"] };
`;
  run = runTypeCheck("uni", "uniRoot", uniRoot);
  assert.equal(run.status, 0, "uni 包根入口严格类型正反例失败：\n" + run.diagnostics);
  passed("DX-301 uni 包根入口（@vunojs-ui/uni index.ts）：合法样本通过，错配与坏标签被拒绝");

  const uniDirect = `import S from "@vunojs-ui/uni/HnSelect.vue";
import D from "@vunojs-ui/uni/HnDatePicker.vue";
${PROPS}
const legalSingle: Props<typeof S> = { label: "t", options: ["A"], modelValue: "A" };
const legalMulti: Props<typeof S> = { label: "t", multiple: true, options: ["A"], modelValue: ["A"] };
const legalDay: Props<typeof D> = { label: "t", modelValue: "2028-02-29" };
const legalRange: Props<typeof D> = { label: "t", range: true, modelValue: ["2028-02-29", "2028-03-01"] };
// @ts-expect-error label 必须是 string（直引的合法样本与坏标签反例）
const badLabelS: Props<typeof S> = { label: 123, multiple: true, options: ["A"], modelValue: ["A"] };
// @ts-expect-error label 必须是 string
const badLabelD: Props<typeof D> = { label: 123, range: true, modelValue: ["2028-02-29", "2028-03-01"] };
// 已披露限制：直引不按 multiple/range 判别，下面两个错配在 1.2.1 仍被接受（文档不承诺拒绝）。
const acceptedMultiMismatch: Props<typeof S> = { label: "t", multiple: true, options: ["A"], modelValue: "A" };
const acceptedRangeMismatch: Props<typeof D> = { label: "t", range: true, modelValue: "2028-02-29" };
`;
  run = runTypeCheck("uni", "uniDirect", uniDirect);
  assert.equal(run.status, 0, "uni 直引严格类型正反例失败：\n" + run.diagnostics);
  passed("DX-301 uni 直引：合法样本通过、坏标签被拒绝；错配被接受（已披露限制，不作承诺）");
}

// ---------------------------------------------------------------- 生成文档/目录披露
function docsTests() {
  const required = {
    HnSelect: [
      "经包根入口",
      "@vunojs-ui/vue",
      "整包导入 @vunojs-ui/uni",
      "multiple 与 modelValue 按判别联合收窄",
      "直接引用单组件 @vunojs-ui/uni/HnSelect.vue",
      "不按 multiple 判别",
      "错配不会在编译期报错",
    ],
    HnDatePicker: [
      "经包根入口",
      "@vunojs-ui/vue",
      "整包导入 @vunojs-ui/uni",
      "range 与 modelValue 按判别联合收窄",
      "直接引用单组件 @vunojs-ui/uni/HnDatePicker.vue",
      "不按 range 判别",
      "错配不会在编译期报错",
    ],
  };
  for (const rel of ["apps/vue/src/catalog/entries.ts", "apps/uni/src/pages/catalog/entries.ts"]) {
    const text = readFileSync(join(lab, rel), "utf8");
    const entries = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1));
    for (const [name, phrases] of Object.entries(required)) {
      const entry = entries.find((item) => item.name === name);
      assert(entry, `${rel} 缺少 ${name}`);
      for (const phrase of phrases) {
        assert(entry.platform.includes(phrase), `${rel} 的 ${name} 未披露类型入口差异（缺少：${phrase}）`);
      }
      // 不得把判别类型承诺给 uni 直引（上面 phrases 已含“错配不会在编译期报错”）。
    }
    report.docs[rel] = {
      HnSelect: entries.find((item) => item.name === "HnSelect").platform,
      HnDatePicker: entries.find((item) => item.name === "HnDatePicker").platform,
    };
  }
  // 官网组件文档读取这两个生成目录；组件中心同时读取对应端的 entries。
  // 公开导出树（CI 与发布源码）不包含官网 apps/vue/website：官网专属断言只在混合工作区执行，
  // 生成目录的 Vue/uni 披露检查在两种布局下都保留（公开构建仍会由 build/example.mjs 生成 entries）。
  const websiteDataPath = join(lab, "apps", "vue", "website", "data.js");
  if (existsSync(websiteDataPath)) {
    const websiteData = readFileSync(websiteDataPath, "utf8");
    assert(websiteData.includes("../src/catalog/entries.ts"), "官网未读取 Vue 生成目录");
    assert(websiteData.includes("../../uni/src/pages/catalog/entries.ts"), "官网未读取 uni 生成目录");
    passed("DX-301 生成目录（Vue/uni）与官网入口披露一致");
  } else {
    passed("DX-301 生成目录（Vue/uni）入口披露一致（公开导出树：跳过官网 data.js 核对）");
  }
}

// ---------------------------------------------------------------- 夹具准备与构建
function prepareFixture(kind) {
  const dir = mkdtempSync(join(tmpdir(), "vuno-boundaries-" + kind + "-"));
  tempDirs.push(dir);
  cpSync(join(FIXTURE, kind), dir, { recursive: true });
  symlinkSync(join(lab, "apps", kind, "node_modules"), join(dir, "node_modules"), process.platform === "win32" ? "junction" : "dir");
  return dir;
}
function buildFixtures(vueDir, uniDir) {
  const viteBin = join(lab, "apps", "vue", "node_modules", "vite", "bin", "vite.js");
  let run = spawnSync(process.execPath, [viteBin, "build", "--logLevel", "warn"], { cwd: vueDir, encoding: "utf8" });
  assert.equal(run.status, 0, "Vue 夹具构建失败：\n" + run.stdout + run.stderr);
  const uniBin = join(lab, "apps", "uni", "node_modules", "@dcloudio", "vite-plugin-uni", "bin", "uni.js");
  run = spawnSync(process.execPath, [uniBin, "build", "-p", "h5"], {
    cwd: uniDir,
    encoding: "utf8",
    env: { ...process.env, NODE_ENV: "production" },
  });
  assert.equal(run.status, 0, "uni H5 夹具构建失败：\n" + run.stdout + run.stderr);
  assert(existsSync(join(vueDir, "dist", "index.html")), "Vue 夹具产物缺失");
  assert(existsSync(join(uniDir, "dist", "build", "h5", "index.html")), "uni H5 夹具产物缺失");
  passed("Vue / uni H5 消费夹具构建（仅从已安装包引入）");
}

// ---------------------------------------------------------------- 行为回归
function passed(label) {
  report.passed.push(label);
  console.log("PASS", label);
}
function record(kind, name, data) {
  report.behaviours[kind][name].push(data);
}

const INC = '#case-input-number [aria-label="增加"]';
const DEC = '#case-input-number [aria-label="减少"]';
const amountOf = (page) => page.evaluate(() => window.audit.amount.value);
const amountEventsOf = (page) => page.evaluate(() => window.audit.amountEvents.slice());

async function resetAmount(page, patch = {}) {
  await page.evaluate(async (patch) => {
    const a = window.audit;
    a.amount.value = 0;
    a.amountEvents.length = 0;
    a.amountValidity.length = 0;
    a.amountDisabled.value = !!patch.disabled;
    a.amountMin.value = patch.min;
    a.amountMax.value = patch.max;
    a.amountStep.value = patch.step;
    await a.nextTick();
  }, patch);
  await page.waitForTimeout(40);
}
async function press(page, selector, { holdMs = 0, moveOut = false } = {}) {
  const button = page.locator(selector);
  await button.scrollIntoViewIfNeeded();
  const box = await button.boundingBox();
  assert(box && box.width > 0 && box.height > 0, "按钮不可见：" + selector);
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  if (holdMs) await page.waitForTimeout(holdMs);
  if (moveOut) {
    await page.mouse.move(1, 1);
    await page.waitForTimeout(40);
  }
  await page.mouse.up();
  await page.waitForTimeout(70);
  return { x, y };
}

async function testInputNumber(page, kind, browser, url) {
  const say = (name, data) => record(kind, "inputNumber", { name, ...data });

  // 1) 长按内松：重复 2 次后尾部 click 不额外步进；随后键盘 Enter / Space 各 +1。
  await resetAmount(page);
  await press(page, INC, { holdMs: 700 });
  assert.equal(await amountOf(page), 2, `${kind} 长按内松：500/630ms 两次重复应得到 2`);
  await page.waitForTimeout(180);
  assert.equal(await amountOf(page), 2, `${kind} 长按内松：尾部 click 不得额外步进`);
  await page.locator(INC).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 3, `${kind} 长按内松后首次 Enter 应恰好 +1`);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 4, `${kind} 长按内松后第二次 Enter 应恰好 +1`);
  await page.keyboard.press("Space");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 5, `${kind} 长按内松后 Space 应恰好 +1`);
  say("长按内松 + Enter/Space", { values: await amountEventsOf(page) });

  // 2) 长按移出后释放（VUNO-BIZ-002）：不额外步进；随后的独立键盘激活必须每次恰好 +1。
  await resetAmount(page);
  await press(page, INC, { holdMs: 700, moveOut: true });
  assert.equal(await amountOf(page), 2, `${kind} 长按移出：重复两次后应为 2`);
  await page.locator(INC).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 3, `${kind} 长按移出后首次 Enter 必须 +1（不得被吞）`);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 4, `${kind} 长按移出后第二次 Enter 必须 +1`);
  await page.keyboard.press("Space");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 5, `${kind} 长按移出后 Space 必须 +1`);
  say("长按移出 + Enter/Space", { values: await amountEventsOf(page) });

  // 3) 短按 / 短按移出：保持原有步长，不残留抑制。
  await resetAmount(page);
  await press(page, INC, { holdMs: 60 });
  assert.equal(await amountOf(page), 1, `${kind} 短按应 +1`);
  await page.waitForTimeout(120);
  assert.equal(await amountOf(page), 1, `${kind} 短按松手后不得重复步进`);
  await press(page, INC, { holdMs: 60, moveOut: true });
  assert.equal(await amountOf(page), 1, `${kind} 短按移出释放不应步进`);
  await page.locator(INC).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 2, `${kind} 短按移出后键盘应 +1`);
  say("短按 / 短按移出", { values: await amountEventsOf(page) });

  // 4) pointercancel：停止重复并回收抑制态。
  await resetAmount(page);
  {
    const button = page.locator(INC);
    await button.scrollIntoViewIfNeeded();
    const box = await button.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(560);
    assert.equal(await amountOf(page), 1, `${kind} pointercancel 前应已完成一次重复`);
    await page.evaluate(() => {
      document
        .querySelector('#case-input-number [aria-label="增加"]')
        .dispatchEvent(new PointerEvent("pointercancel", { bubbles: true }));
    });
    await page.waitForTimeout(320);
    assert.equal(await amountOf(page), 1, `${kind} pointercancel 后不得继续重复步进`);
    await page.mouse.move(1, 1);
    await page.waitForTimeout(40);
    await page.mouse.up();
    await page.waitForTimeout(60);
    await page.locator(INC).focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(50);
    assert.equal(await amountOf(page), 2, `${kind} pointercancel 后键盘应恰好 +1`);
  }
  say("pointercancel 回收", { values: await amountEventsOf(page) });

  // 5) 到达边界：不越界、无尾 click 多步；禁用态不响应。
  await resetAmount(page, { min: 0, max: 10 });
  await page.evaluate(async () => {
    window.audit.amount.value = 9;
    await window.audit.nextTick();
  });
  await page.waitForTimeout(40);
  await press(page, INC, { holdMs: 700 });
  assert.equal(await amountOf(page), 10, `${kind} 到上界应夹到 10`);
  await page.waitForTimeout(160);
  assert.equal(await amountOf(page), 10, `${kind} 到达上界后尾部 click 不得越界`);
  assert.equal(
    await page.locator(INC).evaluate((el) => el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true"),
    true,
    `${kind} 到达上界后增加按钮应禁用`,
  );
  await page.keyboard.press("Enter");
  await page.waitForTimeout(40);
  assert.equal(await amountOf(page), 10, `${kind} 上界禁用后键盘不得越界`);
  await resetAmount(page, { min: 0, max: 10 });
  await press(page, DEC, { holdMs: 700 });
  assert.equal(await amountOf(page), 0, `${kind} 到 0 下界长按减少应保持 0`);
  await page.waitForTimeout(120);
  assert.equal(await amountOf(page), 0, `${kind} 下界不得变成负数`);
  assert.deepEqual(await amountEventsOf(page), [], `${kind} 下界长按不应发出更新`);
  await resetAmount(page, { disabled: true });
  await page.evaluate(() => document.querySelector('#case-input-number [aria-label="增加"]').click());
  await page.waitForTimeout(80);
  assert.equal(await amountOf(page), 0, `${kind} 禁用态点击不应步进`);
  say("上界/下界/禁用", { upper: 10, lower: 0 });

  // 6) 自定义 step 在短按、长按、键盘下都保持。
  await resetAmount(page, { step: 2 });
  await press(page, INC, { holdMs: 60 });
  assert.equal(await amountOf(page), 2, `${kind} step=2 短按应 +2`);
  await press(page, INC, { holdMs: 700 });
  assert.equal(await amountOf(page), 6, `${kind} step=2 长按两次重复后应为 6`);
  await page.locator(INC).focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(50);
  assert.equal(await amountOf(page), 8, `${kind} step=2 键盘应 +2`);
  assert.deepEqual(await amountEventsOf(page), [2, 4, 6, 8], `${kind} step=2 事件序列不符`);
  say("step=2 保持", { values: await amountEventsOf(page) });

  // 7) 触摸：轻点 +1；长按重复后不额外步进（Chrome 触摸路径）。
  const context = await browser.newContext({ viewport: { width: 1000, height: 950 }, hasTouch: true });
  try {
    const touch = await context.newPage();
    touch.setDefaultTimeout(6000);
    await touch.goto(url);
    await touch.waitForFunction(() => window.audit, null, { timeout: 15000 });
    await resetAmount(touch);
    const button = touch.locator(INC);
    await button.scrollIntoViewIfNeeded();
    let box = await button.boundingBox();
    await touch.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await touch.waitForTimeout(140);
    assert.equal(await amountOf(touch), 1, `${kind} 触摸轻点应 +1`);
    await resetAmount(touch);
    box = await button.boundingBox();
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    const client = await context.newCDPSession(touch);
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y, radiusX: 2, radiusY: 2, force: 1 }],
    });
    await touch.waitForTimeout(700);
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await touch.waitForTimeout(160);
    const held = await amountOf(touch);
    assert.equal(held, 2, `${kind} 触摸长按两次重复后应为 2（实际 ${held}，尾 click 应被抑制）`);
    await touch.waitForTimeout(160);
    assert.equal(await amountOf(touch), 2, `${kind} 触摸长按松手后不得额外步进`);
    say("触摸轻点/长按", { tap: 1, held });
  } finally {
    await context.close();
  }
  passed(`${kind} HnInputNumber 长按/移出/取消/键盘/短按/边界/禁用/步长/触摸`);
}

// ---------------------------------------------------------------- HnNotification
async function noticeReset(page, items, autoRemove = true) {
  await page.evaluate(
    async ({ items, autoRemove }) => {
      const a = window.audit;
      a.noticeEvents.length = 0;
      a.noticeAutoRemove.value = autoRemove;
      a.notices.value = items;
      a.markNoticeStart();
      await a.nextTick();
    },
    { items, autoRemove },
  );
  await page.waitForTimeout(30);
}
const noticeKeys = (page) => page.evaluate(() => window.audit.noticeEvents.map((event) => event.key));
const noticeTimes = (page) => page.evaluate(() => window.audit.noticeEvents.map((event) => event.at));
const noticeBodies = (page) =>
  page.evaluate(() => [...document.querySelectorAll("#case-notification .hx-notice-body")].map((el) => el.textContent.trim()));

async function testNotification(page, kind) {
  const say = (name, data) => record(kind, "notification", { name, ...data });

  // 0 时长持续展示，不自动 close；原地 0→正 后按新时长关闭一次。
  await noticeReset(page, [{ key: "zero", title: "持续", message: "保持展示", duration: 0 }]);
  await page.waitForTimeout(420);
  assert.deepEqual(await noticeKeys(page), [], `${kind} duration=0 不应自动关闭`);
  assert.equal(await page.locator("#case-notification .hx-notice").count(), 1, `${kind} duration=0 通知应仍在列`);
  await page.evaluate(async () => {
    window.audit.notices.value[0].duration = 90;
    await window.audit.nextTick();
  });
  await page.waitForTimeout(240);
  assert.deepEqual(await noticeKeys(page), ["zero"], `${kind} 原地 0→90ms 应只关闭一次`);
  await page.waitForTimeout(220);
  assert.deepEqual(await noticeKeys(page), ["zero"], `${kind} 正时长只发一次 close`);
  say("0 持续 / 0→正", { keys: await noticeKeys(page) });

  // 正→0：原定时器必须被取消，通知保持展示。
  await noticeReset(page, [{ key: "pause", title: "处理中", message: "持续展示", duration: 220 }]);
  await page.waitForTimeout(90);
  await page.evaluate(async () => {
    window.audit.notices.value[0].duration = 0;
    await window.audit.nextTick();
  });
  await page.waitForTimeout(420);
  assert.deepEqual(await noticeKeys(page), [], `${kind} 原地正→0 后不得再自动关闭`);
  assert.equal(await page.locator("#case-notification .hx-notice").count(), 1, `${kind} 正→0 后通知应保持`);
  say("正→0", { keys: await noticeKeys(page) });

  // 正→另一正：按新时长重新计时（不是保留旧期限，也不是叠加）。
  await noticeReset(page, [{ key: "extend", title: "延长", message: "重新计时", duration: 140 }]);
  await page.waitForTimeout(70);
  await page.evaluate(async () => {
    window.audit.notices.value[0].duration = 420;
    await window.audit.nextTick();
  });
  await page.waitForTimeout(250);
  assert.deepEqual(await noticeKeys(page), [], `${kind} 正→另一正 不得按旧期限提前关闭`);
  await page.waitForTimeout(260);
  assert.deepEqual(await noticeKeys(page), ["extend"], `${kind} 正整数新时长应只关闭一次`);
  const [extendAt = 0] = await noticeTimes(page);
  assert(extendAt >= 380 && extendAt <= 700, `${kind} 正→另一正 应在新时长附近触发（实际 ${extendAt}ms）`);
  say("正→另一正", { keys: await noticeKeys(page), at: extendAt });

  // 不同 key 互不干扰：新增其它通知不重置已有通知的期限。
  await noticeReset(page, [
    { key: "a", title: "A", message: "160ms", duration: 160 },
    { key: "b", title: "B", message: "480ms", duration: 480 },
  ]);
  await page.waitForTimeout(70);
  await page.evaluate(async () => {
    window.audit.notices.value.push({ key: "c", title: "C", message: "520ms", duration: 520 });
    await window.audit.nextTick();
  });
  await page.waitForTimeout(140);
  assert.deepEqual(await noticeKeys(page), ["a"], `${kind} 新增其它 key 不得重置 a 的期限（此时 a 应已关闭，b/c 未到）`);
  await page.waitForTimeout(480);
  assert.deepEqual([...(await noticeKeys(page))].sort(), ["a", "b", "c"], `${kind} 独立期限的 b/c 应全部关闭`);
  say("不同 key 互不干扰", { keys: await noticeKeys(page), times: await noticeTimes(page) });

  // 同键保留最后一条（渲染去重）。
  await noticeReset(page, [
    { key: "dup", title: "重复", message: "第一条", duration: 360 },
    { key: "dup", title: "重复", message: "第二条", duration: 360 },
  ]);
  assert.deepEqual(await noticeBodies(page), ["第二条"], `${kind} 同键应保留最后一条内容`);
  await page.waitForTimeout(480);
  assert.deepEqual(await noticeKeys(page), ["dup"], `${kind} 同键重复项只应发出一次 close`);
  say("同键保留最后一条", { bodies: ["第二条"], keys: await noticeKeys(page) });

  // 同键对象替换：重建计时器（新对象新期限，不沿用旧期限）。
  await noticeReset(page, [{ key: "swap", title: "旧", message: "旧对象", duration: 460 }]);
  await page.waitForTimeout(90);
  await page.evaluate(async () => {
    window.audit.notices.value = [{ key: "swap", title: "新", message: "新对象", duration: 150 }];
    await window.audit.nextTick();
  });
  await page.waitForTimeout(250);
  assert.deepEqual(await noticeKeys(page), ["swap"], `${kind} 同键对象替换应按新时长触发`);
  say("同键对象替换", { keys: await noticeKeys(page) });

  // 对象替换但 duration 相同：也要按新对象重新计时。
  await noticeReset(page, [{ key: "same", title: "同", message: "旧", duration: 280 }]);
  await page.waitForTimeout(150);
  await page.evaluate(async () => {
    window.audit.notices.value = [{ key: "same", title: "同", message: "新", duration: 280 }];
    await window.audit.nextTick();
  });
  await page.waitForTimeout(170);
  assert.deepEqual(await noticeKeys(page), [], `${kind} 同键同 duration 替换后应按新对象重新计时（旧期限不应残留）`);
  await page.waitForTimeout(240);
  assert.deepEqual(await noticeKeys(page), ["same"], `${kind} 同键同 duration 替换后应在替换时刻起算关闭`);
  say("同键同 duration 替换", { keys: await noticeKeys(page) });

  // 手动 close：立即发出一次 close，且不再自动触发。
  await noticeReset(page, [{ key: "manual", title: "手动", message: "点击关闭", duration: 3000 }]);
  await page.locator("#case-notification .hx-dismiss").click();
  await page.waitForTimeout(120);
  assert.deepEqual(await noticeKeys(page), ["manual"], `${kind} 手动关闭应发出一次 close`);
  assert.equal(await page.locator("#case-notification .hx-notice").count(), 0, `${kind} 手动关闭后由宿主移除条目`);
  await page.waitForTimeout(260);
  assert.deepEqual(await noticeKeys(page), ["manual"], `${kind} 手动关闭后不得再触发自动 close`);
  say("手动 close", { keys: await noticeKeys(page) });

  // 宿主不移除条目时，正时长也只发一次；其它 key 变化不得让已触发的条目重新计时。
  await noticeReset(page, [{ key: "once", title: "一次", message: "宿主保留", duration: 130 }], false);
  await page.waitForTimeout(280);
  assert.deepEqual(await noticeKeys(page), ["once"], `${kind} 正时长即使宿主不移除也只发一次`);
  await page.evaluate(async () => {
    window.audit.notices.value.push({ key: "later", title: "后续", message: "新 key", duration: 110 });
    await window.audit.nextTick();
  });
  await page.waitForTimeout(280);
  const onceKeys = await noticeKeys(page);
  assert.equal(onceKeys.filter((key) => key === "once").length, 1, `${kind} 其它 key 变化不得让已触发的 once 重新计时`);
  assert(onceKeys.includes("later"), `${kind} 新增 key 应正常触发`);
  say("不移除宿主 + 后续 key", { keys: onceKeys });

  // 卸载：未到期的定时器必须清理，不得在卸载后发出 close。
  await noticeReset(page, [{ key: "gone", title: "卸载", message: "不应触发", duration: 220 }], false);
  await page.waitForTimeout(80);
  await page.evaluate(async () => {
    window.audit.notificationsVisible.value = false;
    await window.audit.nextTick();
  });
  await page.waitForTimeout(420);
  assert.deepEqual(await noticeKeys(page), [], `${kind} 卸载后不得再发出 close`);
  assert.equal(await page.locator("#case-notification .hx-notice").count(), 0, `${kind} 卸载后通知应移除`);
  await page.evaluate(async () => {
    window.audit.notices.value = [];
    window.audit.noticeAutoRemove.value = true;
    window.audit.notificationsVisible.value = true;
    await window.audit.nextTick();
  });
  await page.waitForTimeout(40);
  say("卸载清理", { keys: [] });
  passed(`${kind} HnNotification 逐 key 时长/定时器（0、正、改时、替换、手动、卸载）`);
}

// ---------------------------------------------------------------- HnYearMonthPicker
const monthTextsValid = /^(0[1-9]|1[0-2])月$/;
async function yearState(page) {
  return page.evaluate(() => {
    const root = document.querySelector("#case-year-month");
    const line = root.querySelector(".hx-line");
    const header = line && line.children[1] ? line.children[1].textContent.trim() : "";
    const months = [...root.querySelectorAll(".hx-month-grid > *")].map((el) => ({
      text: el.textContent.trim(),
      disabled: el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true",
      pressed: el.getAttribute("aria-pressed") === "true",
    }));
    const top = line && line.children[0];
    const bottom = line && line.children[2];
    const current = root.querySelector(".hx-inline");
    return {
      text: root.innerText,
      header,
      months,
      prevDisabled: top ? top.hasAttribute("disabled") || top.getAttribute("aria-disabled") === "true" : null,
      nextDisabled: bottom ? bottom.hasAttribute("disabled") || bottom.getAttribute("aria-disabled") === "true" : null,
      nowDisabled: current ? current.hasAttribute("disabled") || current.getAttribute("aria-disabled") === "true" : null,
    };
  });
}
async function setYear(page, patch) {
  await page.evaluate(
    async (patch) => {
      const a = window.audit;
      a.yearEvents.length = 0;
      if ("model" in patch) a.yearMonth.value = patch.model;
      if ("min" in patch) a.yearMin.value = patch.min === null ? undefined : patch.min;
      if ("max" in patch) a.yearMax.value = patch.max === null ? undefined : patch.max;
      await a.nextTick();
      await a.nextTick();
    },
    patch,
  );
  await page.waitForTimeout(35);
}
const yearEvents = (page) => page.evaluate(() => window.audit.yearEvents.slice());
async function clickMonth(page, month, force = false) {
  const target = page.locator("#case-year-month .hx-month-grid > *").nth(month - 1);
  if (force) await target.click({ force: true });
  else await target.click();
  await page.waitForTimeout(45);
}
async function clickLine(page, label, force = false) {
  const target = page.locator("#case-year-month .hx-line > *").filter({ hasText: label });
  if (force) await target.click({ force: true });
  else await target.click();
  await page.waitForTimeout(45);
}

function assertCleanYear(state, kind, label, expectedYear) {
  assert(!/NaN|undefined|null/.test(state.text), `${kind} ${label}：出现非法文本「${state.text}」`);
  assert.match(state.header, /^\d{4} 年$/, `${kind} ${label}：年份标题应为四位年份（实际「${state.header}」）`);
  if (expectedYear !== undefined) assert.equal(state.header, `${expectedYear} 年`, `${kind} ${label}：年份`);
  assert.equal(state.months.length, 12, `${kind} ${label}：应渲染 12 个月`);
  for (const [i, month] of state.months.entries()) {
    assert.match(month.text, monthTextsValid, `${kind} ${label}：第 ${i + 1} 月文本「${month.text}」畸形`);
  }
}

async function testYearMonth(page, kind) {
  const say = (name, data) => record(kind, "yearMonth", { name, ...data });

  // 非法 modelValue：不显示 NaN/畸形年月，不隐式回写；以当前年月为锚点夹到区间内，仍可选择合法边界。
  await setYear(page, { model: "bad-input", min: "2027-08", max: "2029-09" });
  let state = await yearState(page);
  assertCleanYear(state, kind, "bad-input", 2027);
  assert.deepEqual(await yearEvents(page), [], `${kind} 非法 modelValue 不得隐式发出 update:modelValue`);
  assert.deepEqual(
    state.months.map((m) => m.disabled),
    [true, true, true, true, true, true, true, false, false, false, false, false],
    `${kind} bad-input 降级后应仅启用 2027-08…2027-12`,
  );
  await clickMonth(page, 8);
  assert.deepEqual(await yearEvents(page), ["2027-08"], `${kind} 降级后应能选取合法下界 2027-08`);
  say("非法 modelValue 降级 + 可选下界", { header: state.header, event: "2027-08" });

  // 各类非法/畸形/越界/空 modelValue 均须降级且不回写。
  for (const bad of ["2027-13", "2027-00", "2024-1", "20240-01", "2024x-05", "bad-input", " 2028-02 ", "", "2028-02-01"]) {
    await setYear(page, { model: bad });
    state = await yearState(page);
    assertCleanYear(state, kind, `model=${JSON.stringify(bad)}`, 2027);
    assert.deepEqual(await yearEvents(page), [], `${kind} 非法 modelValue ${JSON.stringify(bad)} 不得隐式回写`);
    assert.equal(state.months[7].disabled, false, `${kind} model=${JSON.stringify(bad)} 仍应可选取 08 月`);
  }
  say("非法/畸形/空 modelValue 矩阵", { cases: ["2027-13", "2027-00", "2024-1", "20240-01", "2024x-05", "bad-input", " 2028-02 ", "", "2028-02-01"] });

  // 合法边界与合法切换：端点可选、越界月份禁用、上年/下年夹在年份边界。
  await setYear(page, { model: "2027-08", min: "2027-08", max: "2029-09" });
  state = await yearState(page);
  assertCleanYear(state, kind, "合法下界", 2027);
  assert.equal(state.months[7].pressed, true, `${kind} 2027-08 应高亮（aria-pressed）`);
  assert.equal(state.months[7].disabled, false, `${kind} 下界 2027-08 应可选`);
  assert.equal(state.months[6].disabled, true, `${kind} 2027-07 应禁用`);
  assert.equal(state.prevDisabled, true, `${kind} 2027 年应禁用「上年」`);
  await clickMonth(page, 12);
  assert.deepEqual(await yearEvents(page), ["2027-12"], `${kind} 合法月份切换应发出 YYYY-MM`);
  await clickLine(page, "下年");
  state = await yearState(page);
  assertCleanYear(state, kind, "下年到 2028", 2028);
  await clickLine(page, "下年");
  state = await yearState(page);
  assertCleanYear(state, kind, "下年到 2029", 2029);
  assert.equal(state.months[8].disabled, false, `${kind} 上界 2029-09 应可选`);
  assert.equal(state.months[9].disabled, true, `${kind} 2029-10 应禁用`);
  assert.equal(state.nextDisabled, true, `${kind} 2029 年应禁用「下年」`);
  await clickLine(page, "下年", true);
  state = await yearState(page);
  assertCleanYear(state, kind, "上界再点下年", 2029);
  await page.evaluate(() => {
    window.audit.yearEvents.length = 0;
  });
  await clickMonth(page, 9);
  assert.deepEqual(await yearEvents(page), ["2029-09"], `${kind} 上界 2029-09 应可选并发值`);
  await setYear(page, { model: "2029-09" });
  state = await yearState(page);
  assert.equal(state.months[8].pressed, true, `${kind} 2029-09 应高亮`);
  assert.equal(state.nextDisabled, true, `${kind} 2029-09 时「下年」应禁用`);
  say("合法边界/切换", { low: "2027-08", high: "2029-09" });

  // 逆序边界：按端点排序降级，两个合法端点仍可选，无 NaN。
  await setYear(page, { model: "2028-02", min: "2029-09", max: "2027-08" });
  state = await yearState(page);
  assertCleanYear(state, kind, "逆序边界 @2028", 2028);
  assert.equal(
    state.months.filter((m) => m.disabled).length,
    0,
    `${kind} 逆序边界应按 2027-08…2029-09 处理（2028 年全年均在区间内，12 个月可选）`,
  );
  await clickMonth(page, 2);
  assert.deepEqual(await yearEvents(page), ["2028-02"], `${kind} 逆序边界降级后仍可选取区间内月份`);
  await setYear(page, { model: "2027-08", min: "2029-09", max: "2027-08" });
  state = await yearState(page);
  assertCleanYear(state, kind, "逆序边界 @2027-08", 2027);
  assert.deepEqual(
    state.months.map((m) => m.disabled),
    [true, true, true, true, true, true, true, false, false, false, false, false],
    `${kind} 逆序边界降级后 2027 年应仅启用 08–12 月`,
  );
  assert.equal(state.prevDisabled, true, `${kind} 逆序边界降级后 2027 年禁用「上年」`);
  await clickMonth(page, 8);
  assert.deepEqual(await yearEvents(page), ["2027-08"], `${kind} 逆序边界下界应可发值`);
  await setYear(page, { model: "2029-09", min: "2029-09", max: "2027-08" });
  state = await yearState(page);
  assertCleanYear(state, kind, "逆序边界 @2029-09", 2029);
  assert.deepEqual(
    state.months.map((m) => m.disabled),
    [false, false, false, false, false, false, false, false, false, true, true, true],
    `${kind} 逆序边界降级后 2029 年应仅启用 01–09 月`,
  );
  await clickMonth(page, 9);
  assert.deepEqual(await yearEvents(page), ["2029-09"], `${kind} 逆序边界上界应可发值`);
  say("逆序边界降级", { effective: "2027-08…2029-09" });

  // 非法 min/max（坏格式、畸形月份）：回退默认边界，不出现 NaN。
  await setYear(page, { model: "2028-02", min: "bad", max: "2027-13" });
  state = await yearState(page);
  assertCleanYear(state, kind, "非法边界回退默认", 2028);
  assert.equal(state.months.filter((m) => m.disabled).length, 0, `${kind} 非法边界应回退到默认范围（12 个月均可用）`);
  await clickMonth(page, 11);
  assert.deepEqual(await yearEvents(page), ["2028-11"], `${kind} 非法边界回退后仍可正常选月`);
  say("非法 min/max 降级", { effective: "1000-01…9999-12" });

  // 模型清空 + 默认边界：锚定当前年月，不回写；本月可用并发出当前 YYYY-MM。
  await setYear(page, { model: "", min: null, max: null });
  state = await yearState(page);
  const current = new Date();
  const currentYear = current.getFullYear();
  const currentMonth = `${currentYear}-${String(current.getMonth() + 1).padStart(2, "0")}`;
  assertCleanYear(state, kind, "模型清空", currentYear);
  assert.deepEqual(await yearEvents(page), [], `${kind} 模型清空不得隐式回写`);
  assert.equal(state.nowDisabled, false, `${kind} 默认范围内「本月」应可用`);
  await page.locator("#case-year-month .hx-inline").click();
  await page.waitForTimeout(45);
  assert.deepEqual(await yearEvents(page), [currentMonth], `${kind} 点击「本月」应发出当前年月 ${currentMonth}`);
  state = await yearState(page);
  assertCleanYear(state, kind, "本月后", currentYear);
  say("模型清空 + 本月", { currentMonth, event: await yearEvents(page) });
  passed(`${kind} HnYearMonthPicker 非法/逆序边界降级与合法选值`);
}

// ---------------------------------------------------------------- HnSwiper
async function resetSwiper(page, patch = {}) {
  await page.evaluate(
    async (patch) => {
      const a = window.audit;
      a.swiperEvents.length = 0;
      a.swiperItems.value = patch.items ?? ["甲", "乙", "丙"];
      a.swiperLoop.value = patch.loop ?? true;
      a.swiperInterval.value = patch.interval ?? 0;
      a.swiperIndex.value = "index" in patch ? patch.index : 0;
      await a.nextTick();
      await a.nextTick();
    },
    patch,
  );
  await page.waitForTimeout(60);
}
async function setSwiper(page, patch) {
  await page.evaluate(async (patch) => {
    const a = window.audit;
    if ("items" in patch) a.swiperItems.value = patch.items;
    if ("loop" in patch) a.swiperLoop.value = patch.loop;
    if ("interval" in patch) a.swiperInterval.value = patch.interval;
    if ("index" in patch) a.swiperIndex.value = patch.index;
    await a.nextTick();
    await a.nextTick();
  }, patch);
  await page.waitForTimeout(70);
}
async function swiperState(page) {
  return page.evaluate(() => {
    const root = document.querySelector("#case-swiper");
    const slide = root.querySelector(".hx-slide");
    const space = root.querySelector(".hx-space");
    const prev = space.querySelector("button, uni-button");
    const buttons = [...space.querySelectorAll("button, uni-button")];
    const next = buttons.find((el) => el.textContent.includes("下一页"));
    return {
      slide: slide ? slide.innerText.trim() : "",
      counter: space ? space.innerText.replace(/\s+/g, " ").trim() : "",
      text: root.innerText,
      prevDisabled: prev ? prev.hasAttribute("disabled") || prev.getAttribute("aria-disabled") === "true" : null,
      nextDisabled: next ? next.hasAttribute("disabled") || next.getAttribute("aria-disabled") === "true" : null,
    };
  });
}
const swiperEvents = (page) => page.evaluate(() => window.audit.swiperEvents.slice());
function assertSwiperNumbers(events, kind, label) {
  for (const value of events) {
    assert(
      typeof value === "number" && Number.isInteger(value) && Number.isFinite(value),
      `${kind} ${label}：不应向外部发出非整数/非有限索引（收到 ${String(value)}）`,
    );
  }
}
function assertSwiper(state, kind, label, slide, counter) {
  assert.equal(state.slide, slide, `${kind} ${label}：当前内容`);
  assert(state.counter.includes(counter), `${kind} ${label}：页号应为 ${counter}（实际「${state.counter}」）`);
  assert(!/NaN|Infinity|undefined/.test(state.text), `${kind} ${label}：页面出现非法文本「${state.text}」`);
}
async function swiperNext(page) {
  await page
    .locator("#case-swiper .hx-space button, #case-swiper .hx-space uni-button")
    .filter({ hasText: "下一页" })
    .first()
    .click();
  await page.waitForTimeout(80);
}

async function testSwiper(page, kind) {
  const say = (name, data) => record(kind, "swiper", { name, ...data });

  // 小数：向零取整后使用合法整数页，仍可继续导航。
  await resetSwiper(page);
  await setSwiper(page, { index: 1.5 });
  let state = await swiperState(page);
  assertSwiper(state, kind, "小数 1.5", "乙", "2 / 3");
  let events = await swiperEvents(page);
  assertSwiperNumbers(events, kind, "小数 1.5");
  assert.equal(events[events.length - 1], 1, `${kind} 1.5 应归一化为 1 并回写`);
  await swiperNext(page);
  state = await swiperState(page);
  assertSwiper(state, kind, "1.5 下一页", "丙", "3 / 3");
  await swiperNext(page);
  state = await swiperState(page);
  assertSwiper(state, kind, "循环回到首页", "甲", "1 / 3");
  say("小数 1.5 + 导航", { events: await swiperEvents(page) });

  // NaN：回退到首页 0，内容可显示、下一页可继续、外部不收到 NaN。
  await resetSwiper(page);
  await setSwiper(page, { index: Number.NaN });
  state = await swiperState(page);
  assertSwiper(state, kind, "NaN", "甲", "1 / 3");
  events = await swiperEvents(page);
  assertSwiperNumbers(events, kind, "NaN");
  // 当前已是第 0 页时，NaN 归一化后索引不变，只需不发出 NaN；导航仍须可恢复。
  assert(events.every((value) => value === 0), `${kind} NaN 归一化不应发出非 0 索引`);
  await swiperNext(page);
  state = await swiperState(page);
  assertSwiper(state, kind, "NaN 后下一页", "乙", "2 / 3");
  assert.equal((await swiperEvents(page)).at(-1), 1, `${kind} NaN 后下一页应发出合法索引 1`);
  say("NaN 回退 + 导航", { events: await swiperEvents(page) });

  // Infinity / -Infinity：非有限值回退 0；负数/大数保持夹界。
  for (const [value, label, expected] of [
    [Number.POSITIVE_INFINITY, "Infinity", ["甲", "1 / 3"]],
    [Number.NEGATIVE_INFINITY, "-Infinity", ["甲", "1 / 3"]],
    [-3, "-3", ["甲", "1 / 3"]],
    [-1e9, "-1e9", ["甲", "1 / 3"]],
    [99, "99", ["丙", "3 / 3"]],
    [1e9, "1e9", ["丙", "3 / 3"]],
    [2.9, "2.9", ["丙", "3 / 3"]],
    [0.9, "0.9", ["甲", "1 / 3"]],
    [1, "合法整数 1", ["乙", "2 / 3"]],
  ]) {
    await resetSwiper(page);
    await setSwiper(page, { index: value });
    state = await swiperState(page);
    assertSwiper(state, kind, label, expected[0], expected[1]);
    events = await swiperEvents(page);
    assertSwiperNumbers(events, kind, label);
  }
  say("Infinity/负数/大数/取整矩阵", { cases: ["Infinity", "-Infinity", "-3", "-1e9", "99", "1e9", "2.9", "0.9", "1"] });

  // 非循环末页：显示合法末页，下一页禁用；异常索引降级后仍可导航。
  await resetSwiper(page, { loop: false });
  await setSwiper(page, { index: 2 });
  state = await swiperState(page);
  assertSwiper(state, kind, "非循环末页", "丙", "3 / 3");
  assert.equal(state.nextDisabled, true, `${kind} 非循环末页应禁用下一页`);
  assert.deepEqual(await swiperEvents(page), [], `${kind} 合法末页不应额外回写`);
  await page
    .locator("#case-swiper .hx-space button, #case-swiper .hx-space uni-button")
    .filter({ hasText: "下一页" })
    .first()
    .click({ force: true });
  await page.waitForTimeout(70);
  state = await swiperState(page);
  assertSwiper(state, kind, "非循环末页强行点下一页", "丙", "3 / 3");
  await setSwiper(page, { index: Number.NaN });
  state = await swiperState(page);
  assertSwiper(state, kind, "非循环 NaN", "甲", "1 / 3");
  assert.equal(state.prevDisabled, true, `${kind} 非循环首页应禁用上一页`);
  await swiperNext(page);
  state = await swiperState(page);
  assertSwiper(state, kind, "非循环 NaN 后下一页", "乙", "2 / 3");
  say("非循环末页 + NaN", { events: await swiperEvents(page) });

  // 单条：索引归一化后只显示 1 / 1，不产生 NaN，下一页无效。
  await resetSwiper(page, { items: ["甲"] });
  await setSwiper(page, { index: Number.NaN });
  state = await swiperState(page);
  assertSwiper(state, kind, "单条 NaN", "甲", "1 / 1");
  assertSwiperNumbers(await swiperEvents(page), kind, "单条 NaN");
  await swiperNext(page);
  state = await swiperState(page);
  assertSwiper(state, kind, "单条下一页", "甲", "1 / 1");
  say("单条", { events: await swiperEvents(page) });

  // 空数据：0 / 0、无 NaN、无导航事件。
  await resetSwiper(page, { items: [] });
  await setSwiper(page, { index: Number.NaN });
  state = await swiperState(page);
  assert.equal(state.slide, "暂无内容", `${kind} 空数据应显示暂无内容`);
  assert(state.counter.includes("0 / 0"), `${kind} 空数据页号应为 0 / 0（实际「${state.counter}」）`);
  assert(!/NaN|Infinity|undefined/.test(state.text), `${kind} 空数据出现非法文本「${state.text}」`);
  await swiperNext(page);
  state = await swiperState(page);
  assert.equal(state.slide, "暂无内容", `${kind} 空数据下一页后仍为空态`);
  assertSwiperNumbers(await swiperEvents(page), kind, "空数据");
  say("空数据", { events: await swiperEvents(page) });

  // 轮播自动播放：interval=1000ms 时推进到下一页；非循环末页自动暂停；事件负载始终为合法整数。
  await resetSwiper(page, { loop: false, interval: 1000 });
  await page.waitForFunction(
    () => document.querySelector("#case-swiper .hx-slide")?.innerText.trim() === "乙",
    null,
    { timeout: 2800 },
  );
  state = await swiperState(page);
  assertSwiper(state, kind, "自动播放", "乙", "2 / 3");
  events = await swiperEvents(page);
  assertSwiperNumbers(events, kind, "自动播放");
  // 到达非循环末页后自动暂停：停在 3 / 3，不再发出事件。
  await setSwiper(page, { index: 2 });
  await page.evaluate(() => {
    window.audit.swiperEvents.length = 0;
  });
  await page.waitForTimeout(1350);
  state = await swiperState(page);
  assertSwiper(state, kind, "非循环末页自动暂停", "丙", "3 / 3");
  assert.deepEqual(await swiperEvents(page), [], `${kind} 非循环末页自动播放应暂停`);
  say("自动播放 + 末页暂停", { events: events.slice(0, 3) });
  await resetSwiper(page);
  passed(`${kind} HnSwiper 非整数/NaN/Infinity/空/单条/非循环/自动播放`);
}

// ---------------------------------------------------------------- 主流程
let browser;
let exitError;
try {
  verifyInstalled();
  typeTests();
  docsTests();
  const vueDir = prepareFixture("vue");
  const uniDir = prepareFixture("uni");
  buildFixtures(vueDir, uniDir);
  browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
  report.browser = { engine: "chromium", channel: process.env.HN_BROWSER || "chrome", version: browser.version() };
  for (const kind of ["vue", "uni"]) {
    report.behaviours[kind] = { inputNumber: [], notification: [], yearMonth: [], swiper: [] };
    const dir = kind === "vue" ? vueDir : uniDir;
    const server = await preview({
      root: dir,
      configFile: false,
      ...(kind === "uni" ? { build: { outDir: "dist/build/h5" } } : {}),
      preview: { host: "127.0.0.1", port: 0 },
    });
    try {
      const url = server.resolvedUrls.local[0];
      const page = await browser.newPage({ viewport: { width: 1100, height: 960 }, locale: "zh-CN" });
      page.setDefaultTimeout(6000);
      const errors = [];
      page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push("console: " + msg.text());
      });
      await page.goto(url);
      await page.waitForFunction(() => window.audit, null, { timeout: 15000 });
      await testInputNumber(page, kind, browser, url);
      await testNotification(page, kind);
      await testYearMonth(page, kind);
      await testSwiper(page, kind);
      assert.deepEqual(errors, [], `${kind} 页面错误：${errors.join("; ")}`);
      await page.close();
    } finally {
      await new Promise((resolveClose) => server.httpServer.close(resolveClose));
    }
  }
  console.log(`component boundaries passed: ${report.passed.length} checks (Vue + uni H5, v${version})`);
} catch (error) {
  exitError = error;
  report.failures.push(String(error && error.stack ? error.stack : error));
  console.error(error && error.stack ? error.stack : error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    report.ok = !exitError;
    writeFileSync(join(outDir, "component-boundaries.json"), JSON.stringify(report, null, 2));
  }
  for (const dir of tempDirs) removeDir(dir);
}
if (exitError) process.exitCode = 1;
