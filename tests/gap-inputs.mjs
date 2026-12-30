// VUNO-01/02/13 输入与字段语义回归：在真实浏览器里对「已安装的 @vunojs-ui/vue 与
// @vunojs-ui/uni」运行独立夹具（不依赖 catalog），覆盖：
// - HnInput：type=password 显示/隐藏（aria-pressed、可访问名称随状态、值不变）、
//   autocomplete/name/id/readonly/autofocus/placeholder、未传 limit 不截断、长 Token / 512 字符路径；
// - HnInput label 作为可访问名称、hint/error 通过 aria-describedby 关联稳定唯一 id、aria-invalid/role=alert；
// - HnTextarea：error/required/hint 字段态、自动高度、计数、IME、防迟到、未传 limit 不限制；
// - HnInputNumber：required/error/hint/placeholder 字段态、错误优先于 hint、草稿/提交/长按入口/validate；
// - HnOtpInput：label/describedBy 语义、one-time-code、数字键盘、6 位与 complete；
// - 输入值与提交快照、键盘可达（Tab/Enter/Space）、390 宽度不溢出（含长错误换行）。
// 运行：在 lab 目录执行 `node tests/gap-inputs.mjs`（需先 pnpm run build 与 ./build/clients.ps1）。
// 证据：可选 VUNO_GAP_OUT=<dir> 写出 gap-inputs.json。浏览器默认 Chrome，可用 HN_BROWSER 覆盖。
// 只运行一端：VUNO_GAP_ONLY=vue 或 uni。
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
import { build, preview } from "vite";
import vue from "@vitejs/plugin-vue";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const channel = process.env.HN_BROWSER || "chrome";
const only = process.env.VUNO_GAP_ONLY || "";
const outDir = process.env.VUNO_GAP_OUT ? resolve(process.env.VUNO_GAP_OUT) : null;
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const SOURCES = [
  "HnInput.vue",
  "HnTextarea.vue",
  "HnInputNumber.vue",
  "HnOtpInput.vue",
  "field.ts",
  "_gap-inputs.scss",
];
const report = {
  findings: ["VUNO-01", "VUNO-02", "VUNO-13"],
  version: null,
  node: process.version,
  browser: null,
  installed: {},
  vue: { covered: false, passed: [], failures: [] },
  uni: { covered: false, passed: [], failures: [], note: "未运行" },
};
const tempDirs = [];
let browser;
let exitError;

function passed(kind, label) {
  report[kind].passed.push(label);
  console.log(`PASS [${kind}] ${label}`);
}

// ---------------------------------------------------------------- 已安装包与源码同轮核对
function verifyInstalled() {
  const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
  report.version = version;
  for (const kind of ["vue", "uni"]) {
    const dir = join(lab, "apps", kind, "node_modules", "@vunojs-ui", kind);
    assert(
      existsSync(join(dir, "package.json")),
      `缺少 ${kind} 已安装包：先运行 pnpm run build 与 ./build/clients.ps1`,
    );
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.version, version, `${kind} 安装包版本应为 ${version}`);
    const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
    for (const file of SOURCES) {
      const disk = sha256(join(lab, "packages", "components", file));
      assert.equal(sources[file], disk, `${kind} 安装包 sources.json 与源码不一致：${file}（请重新构建并安装）`);
      if (kind === "uni" && file !== "_gap-inputs.scss") {
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "dist", "uni", file))),
          `uni 安装包与 dist/uni 不一致：${file}`,
        );
      }
    }
    // 新样式分片必须经入口进入两份 CSS（style.scss / base.scss 的 @use 由构建统一维护）。
    for (const css of ["style.css", "base.css"]) {
      const text = readFileSync(join(dir, css), "utf8");
      assert(text.includes(".hx-eye"), `${kind}/${css} 缺少密码切换样式（检查 _gap-inputs.scss 是否被 @use）`);
      assert(text.includes(".hx-area-foot"), `${kind}/${css} 缺少 textarea 字段页脚样式`);
    }
    report.installed[kind] = {
      version: pkg.version,
      hashes: Object.fromEntries(SOURCES.map((file) => [file, sha256(join(lab, "packages", "components", file))])),
    };
  }
  passed("vue", "Vue / uni 已安装包与当前源码同轮一致，style.css 与 base.css 均含新样式分片");
}

// ---------------------------------------------------------------- 独立夹具源码（两端共用同一模板与状态）
export function harnessSource(kind) {
  const imports =
    kind === "vue"
      ? ['import { HnInput, HnTextarea, HnInputNumber, HnOtpInput } from "@vunojs-ui/vue";']
      : [
          'import HnInput from "@vunojs-ui/uni/HnInput.vue";',
          'import HnTextarea from "@vunojs-ui/uni/HnTextarea.vue";',
          'import HnInputNumber from "@vunojs-ui/uni/HnInputNumber.vue";',
          'import HnOtpInput from "@vunojs-ui/uni/HnOtpInput.vue";',
        ];
  return [
    "<template>",
    '  <div class="hx-root gap-harness">',
    '    <div id="case-token" class="gap-case">',
    "      <HnInput",
    '        v-model="token"',
    '        label="管理 Token"',
    '        type="password"',
    '        id="token-input"',
    '        name="token"',
    '        autocomplete="current-password"',
    "        required",
    '        hint="写-only：留空保持原值"',
    "      />",
    "    </div>",
    '    <div id="case-path" class="gap-case">',
    '      <HnInput v-model="path" label="检查路径" :limit="512" hint="必须以 / 开头，最多 512 字符" />',
    "    </div>",
    '    <div id="case-free" class="gap-case">',
    '      <HnInput v-model="free" label="长 Token" name="free-token" autocomplete="off" inputmode="text" />',
    "    </div>",
    '    <div id="case-email" class="gap-case">',
    '      <HnInput v-model="email" label="邮箱" type="email" id="email-input" name="email" autocomplete="email" />',
    "    </div>",
    '    <div id="case-readonly" class="gap-case">',
    '      <HnInput v-model="readonlyValue" label="只读字段" name="readonly-field" readonly />',
    "    </div>",
    '    <div id="case-autofocus" class="gap-case">',
    '      <HnInput v-model="autofocusValue" label="自动聚焦" autofocus placeholder="自动聚焦" />',
    "    </div>",
    '    <div id="case-note" class="gap-case">',
    '      <HnTextarea v-model="note" label="备注" required hint="请填写备注说明" :limit="120" auto-height />',
    "    </div>",
    '    <div id="case-pem" class="gap-case">',
    '      <HnTextarea v-model="pem" label="PEM 内容" hint="不需要 limit 时不截断" auto-height />',
    "    </div>",
    '    <div id="case-num" class="gap-case">',
    "      <HnInputNumber",
    '        ref="numberRef"',
    '        v-model="count"',
    '        label="数量"',
    '        :min="0"',
    '        :max="10"',
    "        required",
    '        hint="0 到 10"',
    '        placeholder="请输入数量"',
    '        :error="numberError"',
    "      />",
    "    </div>",
    '    <div id="case-otp" class="gap-case">',
    '      <HnOtpInput v-model="otp" label="验证码" :length="6" required hint="6 位数字" @complete="onComplete" />',
    "    </div>",
    '    <div class="gap-actions">',
    '      <button type="button" id="snapshot" @click="read">读取当前值</button>',
    '      <button type="button" id="num-error-toggle" @click="numberError = numberError ? \'\' : \'数量超出库存\'">',
    "        切换数量业务错误",
    "      </button>",
    "    </div>",
    '    <div id="snapshot-out">{{ snapshot }}</div>',
    "  </div>",
    "</template>",
    "<script setup>",
    'import { ref } from "vue";',
    ...imports,
    'const token = ref("");',
    'const path = ref("");',
    'const free = ref("");',
    'const email = ref("");',
    'const readonlyValue = ref("只读内容");',
    'const autofocusValue = ref("");',
    'const note = ref("");',
    'const pem = ref("");',
    "const count = ref(null);",
    'const otp = ref("");',
    'const complete = ref("");',
    'const numberError = ref("");',
    'const snapshot = ref("—");',
    "const numberRef = ref(null);",
    "function onComplete(value) {",
    "  complete.value = value;",
    "}",
    "function read() {",
    "  snapshot.value = JSON.stringify({",
    "    token: token.value,",
    "    path: path.value,",
    "    free: free.value,",
    "    email: email.value,",
    "    note: note.value,",
    "    pem: pem.value,",
    "    count: count.value,",
    "    otp: otp.value,",
    "    complete: complete.value,",
    "  });",
    "}",
    "function setNumberError(message) {",
    "  numberError.value = message;",
    "}",
    "function validateNumber() {",
    "  return numberRef.value?.validate();",
    "}",
    "function state() {",
    "  return {",
    "    token: token.value,",
    "    path: path.value,",
    "    free: free.value,",
    "    email: email.value,",
    "    readonlyValue: readonlyValue.value,",
    "    autofocusValue: autofocusValue.value,",
    "    note: note.value,",
    "    pem: pem.value,",
    "    count: count.value,",
    "    otp: otp.value,",
    "    complete: complete.value,",
    "  };",
    "}",
    "window.gap = { read, setNumberError, validateNumber, state };",
    "</script>",
    "<style>",
    ".gap-harness { padding: 16px; box-sizing: border-box; width: 100%; max-width: 560px; }",
    ".gap-case { margin-bottom: 16px; min-width: 0; }",
    ".gap-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }",
    ".gap-actions button { min-height: 36px; padding: 0 12px; }",
    "#snapshot-out { font-size: 12px; overflow-wrap: anywhere; white-space: pre-wrap; }",
    "</style>",
    "",
  ].join("\n");
}

const VUE_INDEX = [
  "<!doctype html>",
  '<html lang="zh-CN"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,">',
  "<title>gap inputs</title></head>",
  '<body style="margin:0"><div id="app"></div><script type="module" src="./main.js"></script></body></html>',
  "",
].join("\n");
const VUE_MAIN = [
  'import { createApp } from "vue";',
  'import "@vunojs-ui/vue/style.css";',
  'import App from "./App.vue";',
  'createApp(App).mount("#app");',
  "",
].join("\n");
export { VUE_INDEX, VUE_MAIN };

// ---------------------------------------------------------------- 页面内查询辅助
const stateOf = (page) => page.evaluate(() => window.gap.state());
const ctrl = (page, id) => page.locator(`${id} input:not([type="hidden"]), ${id} textarea`).first();
const waitError = (page, id, text) =>
  page.waitForFunction(
    ({ id, text }) => {
      const el = document.querySelector(id + " .hx-error");
      return !!el && (el.textContent || "").trim() === text;
    },
    { id, text },
  );
const waitHint = (page, id, text) =>
  page.waitForFunction(
    ({ id, text }) => {
      const el = document.querySelector(id + " .hx-hint:not([aria-hidden='true'])");
      return (
        !!el &&
        (el.textContent || "").trim() === text &&
        !document.querySelector(id + " .hx-error")
      );
    },
    { id, text },
  );
const waitModel = (page, key, value) =>
  page.waitForFunction(({ key, value }) => window.gap.state()[key] === value, { key, value });
const waitLength = (page, key, length) =>
  page.waitForFunction(
    ({ key, length }) => String(window.gap.state()[key] ?? "").length === length,
    { key, length },
  );

async function fieldState(page, id) {
  return page.evaluate((id) => {
    const root = document.querySelector(id);
    const control = root?.querySelector("input:not([type='hidden']), textarea");
    const err = root?.querySelector(".hx-error");
    const hint = root?.querySelector(".hx-hint:not([aria-hidden='true'])");
    const count = root?.querySelector(".hx-area-count");
    const placeholderNode = root?.querySelector(".uni-input-placeholder, .uni-textarea-placeholder");
    const placeholderAttr = control?.getAttribute("placeholder");
    const host = control?.closest?.("uni-input, uni-textarea");
    // uni H5 由 h5-a11y 把 aria-* 从包装元素镜像到内部原生控件；镜像尚未落定时回退读包装元素。
    const aria = (name) => control?.getAttribute(name) || host?.getAttribute(name) || null;
    const describedBy = aria("aria-describedby") || "";
    const refs = describedBy
      .split(/\s+/)
      .filter(Boolean)
      .map((refId) => {
        const el = document.getElementById(refId);
        return el
          ? { id: refId, text: (el.textContent || "").trim(), role: el.getAttribute("role") || "" }
          : { id: refId, missing: true };
      });
    return {
      error: err ? (err.textContent || "").trim() : null,
      errorRole: err ? err.getAttribute("role") || "" : "",
      hint: hint ? (hint.textContent || "").trim() : null,
      count: count ? (count.textContent || "").trim() : null,
      describedBy,
      refs,
      ariaInvalid: aria("aria-invalid"),
      ariaLabel: aria("aria-label"),
      ariaRequired: aria("aria-required"),
      value: control?.value ?? null,
      maxlength: control?.getAttribute("maxlength") ?? null,
      type: control?.getAttribute("type") ?? null,
      name: control?.getAttribute("name") ?? null,
      id: control?.id ?? null,
      autocomplete: control?.getAttribute("autocomplete") ?? null,
      placeholder:
        placeholderAttr != null && placeholderAttr !== ""
          ? placeholderAttr
          : (placeholderNode?.textContent || "").trim(),
      readOnly: control ? control.readOnly === true || control.hasAttribute("readonly") : null,
    };
  }, id);
}

function assertLinked(state, expectedText, label, role) {
  assert.equal(state.refs.length, 1, `${label}：aria-describedby 应只关联一个元素，实际 "${state.describedBy}"`);
  assert.equal(state.refs[0].missing, undefined, `${label}：aria-describedby 指向不存在的 id：${state.refs[0].id}`);
  assert.equal(state.refs[0].text, expectedText, `${label}：关联的描述文本不符`);
  if (role) assert.equal(state.refs[0].role, role, `${label}：关联元素 role 应为 ${role}`);
}

// ---------------------------------------------------------------- 行为场景（Vue 与 uni H5 共用）
export async function scenarios(page, kind, errors) {
  page.setDefaultTimeout(8000);

  // 自动聚焦：挂载后焦点落在原生 input（不依赖点击）。
  await page.waitForFunction(() => {
    const root = document.querySelector("#case-autofocus");
    return !!root && document.activeElement === root.querySelector("input");
  });
  passed(kind, "autofocus 挂载后聚焦到原生 input");

  // ---- HnInput：初始语义
  let s = await fieldState(page, "#case-token");
  assert.equal(s.type, "password", "type=password 应进入原生 input");
  assert.equal(s.name, "token", "name 应进入原生 input");
  assert.equal(s.id, "token-input", "id 应进入原生 input");
  assert.equal(s.autocomplete, "current-password", "autocomplete 应进入原生 input");
  assert.ok(!s.placeholder, "未传 placeholder 时不应出现占位文本");
  assert.equal(s.ariaLabel, "管理 Token", "可访问名称仅为 label，不含 hint/必填");
  assert.equal(s.ariaInvalid, "false");
  assert.equal(s.ariaRequired, "true", "required 应输出 aria-required");
  assert.equal(s.hint, "写-only：留空保持原值");
  assertLinked(s, "写-only：留空保持原值", "HnInput hint");
  const tokenHintId = s.refs[0].id;
  assert.match(tokenHintId, /^hx-field-\d+-hint$/, "hint id 应遵守稳定规则 hx-field-<n>-hint");
  const eye = page.locator("#case-token .hx-eye");
  assert.equal(await eye.count(), 1, "password 类型应渲染显示/隐藏切换按钮");
  assert.equal(await eye.getAttribute("aria-pressed"), "false", "默认不显示且 aria-pressed=false");
  assert.equal(await eye.getAttribute("aria-label"), "显示密码", "默认按钮可访问名称为显示密码");
  assert.equal(await page.locator("#case-token input").getAttribute("type"), "password", "默认 type=password");
  passed(kind, "HnInput password 默认隐藏、aria-label 仅 label、hint 走 aria-describedby");

  s = await fieldState(page, "#case-email");
  assert.equal(s.type, "email");
  assert.equal(s.name, "email");
  assert.equal(s.id, "email-input");
  assert.equal(s.autocomplete, "email");
  assert.equal(s.ariaLabel, "邮箱");
  s = await fieldState(page, "#case-readonly");
  assert.equal(s.readOnly, true, "readonly 应阻止编辑");
  assert.equal(s.value, "只读内容");
  assert.equal(s.name, "readonly-field");
  await ctrl(page, "#case-readonly").click();
  await page.keyboard.type("改动", { delay: 10 });
  await page.waitForTimeout(120);
  assert.equal((await fieldState(page, "#case-readonly")).value, "只读内容", "readonly 字段键入不得改值");
  assert.equal((await stateOf(page)).readonlyValue, "只读内容");
  passed(kind, "HnInput type=email / name / id / autocomplete / readonly 生效");

  // ---- 必填错误 → 稳定 id、aria-invalid、role=alert；hint 隐藏后恢复同一 id
  await ctrl(page, "#case-token").click();
  await ctrl(page, "#case-token").blur();
  await waitError(page, "#case-token", "管理 Token不能为空");
  s = await fieldState(page, "#case-token");
  assert.equal(s.errorRole, "alert", "错误元素应为 role=alert");
  assert.equal(s.ariaInvalid, "true", "错误时 aria-invalid=true");
  assert.equal(s.hint, null, "错误时 hint 应隐藏");
  assertLinked(s, "管理 Token不能为空", "HnInput 必填错误", "alert");
  const tokenErrorId = s.refs[0].id;
  assert.match(tokenErrorId, /^hx-field-\d+-error$/);
  assert.notEqual(tokenErrorId, tokenHintId, "hint 与 error 使用不同稳定 id");

  // ---- 长 Token（>64 字符）输入、显示/隐藏值不变、键盘可达
  const tokenValue = "ut-token-" + "A1b2C3d4".repeat(12);
  assert.ok(tokenValue.length > 64, "测试 Token 应超过旧默认 64 字符");
  await ctrl(page, "#case-token").click();
  await page.keyboard.type(tokenValue, { delay: 0 });
  await waitHint(page, "#case-token", "写-only：留空保持原值");
  await waitModel(page, "token", tokenValue);
  s = await fieldState(page, "#case-token");
  assert.equal(s.value, tokenValue, "长 Token 不应被默认 maxlength 截断");
  assert.equal(s.ariaInvalid, "false", "有值后错误清除");
  assertLinked(s, "写-only：留空保持原值", "HnInput 错误清除后 hint 恢复");
  assert.equal(s.refs[0].id, tokenHintId, "hint 恢复后 id 保持稳定");

  await eye.click();
  await page.waitForFunction(
    () => document.querySelector("#case-token input")?.getAttribute("type") === "text",
  );
  assert.equal(await eye.getAttribute("aria-pressed"), "true", "显示后 aria-pressed=true");
  assert.equal(await eye.getAttribute("aria-label"), "隐藏密码", "显示后按钮名称变为隐藏密码");
  assert.equal((await fieldState(page, "#case-token")).value, tokenValue, "切换显示不得改变值");
  assert.equal((await stateOf(page)).token, tokenValue, "切换显示不得改变 modelValue");
  await eye.click();
  await page.waitForFunction(
    () => document.querySelector("#case-token input")?.getAttribute("type") === "password",
  );
  assert.equal(await eye.getAttribute("aria-pressed"), "false", "再次点击回到隐藏");
  assert.equal(await eye.getAttribute("aria-label"), "显示密码");
  assert.equal((await fieldState(page, "#case-token")).value, tokenValue, "隐藏回来值仍不变");
  assert.equal((await stateOf(page)).token, tokenValue);

  // 键盘：Tab 到切换按钮，Enter 显示、Space 隐藏（uni H5 由 h5-a11y 提供按钮键盘激活）。
  await ctrl(page, "#case-token").focus();
  await page.keyboard.press("Tab");
  const focusInfo = await page.evaluate(() => {
    const el = document.activeElement;
    return { cls: el?.className || "", label: el?.getAttribute?.("aria-label") || "" };
  });
  assert.match(String(focusInfo.cls), /hx-eye/, "Tab 应移动到显示/隐藏按钮：" + JSON.stringify(focusInfo));
  assert.equal(focusInfo.label, "显示密码", "聚焦的按钮名称为显示密码");
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    () => document.querySelector("#case-token input")?.getAttribute("type") === "text",
  );
  await page.keyboard.press("Space");
  await page.waitForFunction(
    () => document.querySelector("#case-token input")?.getAttribute("type") === "password",
  );
  assert.equal((await stateOf(page)).token, tokenValue, "键盘切换显示不得改变密码值");
  passed(kind, "密码显示/隐藏（aria-pressed、名称随状态、默认不显示、鼠标与键盘切换）值不变");

  // ---- 512 字符路径：显式 limit 保留；未传 limit 不设置 maxlength 且不截断
  s = await fieldState(page, "#case-path");
  assert.equal(s.maxlength, "512", "显式 limit=512 应设置 maxlength");
  const pathValue = "/" + "p".repeat(511);
  assert.equal(pathValue.length, 512);
  await ctrl(page, "#case-path").click();
  await page.keyboard.type(pathValue, { delay: 0 });
  await waitLength(page, "path", 512);
  assert.equal((await fieldState(page, "#case-path")).value, pathValue, "512 字符路径应完整输入");

  s = await fieldState(page, "#case-free");
  // 普通 Vue 必须不设 maxlength；uni H5 的 input 默认 140，只能用 -1 表示不限（内部原生 input 会带 -1）。
  if (kind === "vue") {
    assert.equal(s.maxlength, null, "未传 limit 时不得设置 maxlength（尤其不能默认 64）");
  } else {
    assert.ok(
      s.maxlength === null || s.maxlength === "-1",
      "uni H5 未传 limit 时应以 -1 或省略表示不限，实际 maxlength=" + s.maxlength,
    );
  }
  const freeValue = "tk_" + "Z9x".repeat(120);
  assert.ok(freeValue.length > 64);
  await ctrl(page, "#case-free").click();
  await page.keyboard.type(freeValue, { delay: 0 });
  await waitModel(page, "free", freeValue);
  assert.equal((await fieldState(page, "#case-free")).value, freeValue, "未传 limit 的长 Token 不应被截断");
  passed(kind, "HnInput 长 Token 与 512 字符路径完整输入；未传 limit 不设置 maxlength");

  // ---- HnTextarea：字段态、自动高度、计数、IME
  s = await fieldState(page, "#case-note");
  assert.equal(s.ariaLabel, "备注", "textarea 可访问名称仅为 label");
  assert.equal(s.ariaInvalid, "false");
  assert.equal(s.ariaRequired, "true");
  assert.equal(s.hint, "请填写备注说明");
  assert.equal(s.count, "0 / 120", "初始计数应为 0 / 120");
  assert.equal(s.maxlength, "120");
  assertLinked(s, "请填写备注说明", "HnTextarea hint");
  const noteHintId = s.refs[0].id;
  const measureArea = () =>
    page.evaluate(() => {
      const el = document.querySelector("#case-note textarea");
      const wrapper = document.querySelector("#case-note .uni-textarea-wrapper");
      const outer = document.querySelector("#case-note .hx-area");
      return {
        inner: el.offsetHeight,
        inline: el.style.height,
        outer: outer ? outer.offsetHeight : 0,
        wrapper: wrapper ? wrapper.offsetHeight : 0,
        wrapperInline: wrapper ? wrapper.style.height : "",
      };
    });
  const heightBefore = await measureArea();

  await ctrl(page, "#case-note").click();
  await ctrl(page, "#case-note").blur();
  await waitError(page, "#case-note", "备注不能为空");
  s = await fieldState(page, "#case-note");
  assert.equal(s.errorRole, "alert");
  assert.equal(s.ariaInvalid, "true");
  assert.equal(s.hint, null);
  assertLinked(s, "备注不能为空", "HnTextarea 必填错误", "alert");
  const noteErrorId = s.refs[0].id;
  assert.notEqual(noteErrorId, noteHintId);

  await ctrl(page, "#case-note").click();
  await page.keyboard.type("测试", { delay: 0 });
  await waitHint(page, "#case-note", "请填写备注说明");
  await waitModel(page, "note", "测试");
  s = await fieldState(page, "#case-note");
  assert.equal(s.count, "2 / 120", "输入 2 个字符后计数应为 2 / 120");
  assert.equal(s.ariaInvalid, "false");
  assert.equal(s.refs[0].id, noteHintId, "textarea hint 恢复后 id 稳定");
  // 自动高度：继续输入 12 行（超过 CSS 最小高度 112px）后高度增长。
  // 普通 Vue 由组件按 scrollHeight 写内联高度；uni H5 交给 uni-textarea 的 auto-height
  // （内部写 .uni-textarea-wrapper 的 inline height，外层 uni-textarea 随之增高）。
  await page.keyboard.type(
    "\n第二行\n第三行\n第四行\n第五行\n第六行\n第七行\n第八行\n第九行\n第十行\n第十一行\n第十二行",
    { delay: 0 },
  );
  await page.waitForFunction(() => window.gap.state().note.includes("第十二行"));
  await page.waitForTimeout(400);
  const heightAfter = await measureArea();
  assert.ok(
    heightAfter.inner > heightBefore.inner ||
      heightAfter.inline !== heightBefore.inline ||
      heightAfter.wrapper > heightBefore.wrapper ||
      heightAfter.wrapperInline !== heightBefore.wrapperInline ||
      heightAfter.outer > heightBefore.outer,
    `auto-height 应随多行内容增高：${JSON.stringify({ heightBefore, heightAfter })}`,
  );
  assert.ok(
    heightAfter.outer > heightBefore.outer || heightAfter.inner > heightBefore.inner,
    `auto-height 应使可见输入区增高：${JSON.stringify({ heightBefore, heightAfter })}`,
  );
  await ctrl(page, "#case-note").blur();

  s = await fieldState(page, "#case-pem");
  if (kind === "vue") {
    assert.equal(s.maxlength, null, "HnTextarea 未传 limit 不设置 maxlength");
  } else {
    assert.ok(
      s.maxlength === null || s.maxlength === "-1",
      "uni H5 的 textarea 未传 limit 时应以 -1 或省略表示不限，实际 maxlength=" + s.maxlength,
    );
  }
  assert.equal(s.count, "0");
  // IME：组合输入期间不提交，compositionend 后按整段文本提交。
  await page.evaluate(() => {
    const ta = document.querySelector("#case-pem textarea");
    ta.focus();
    ta.value = "zhongwen";
    ta.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.waitForTimeout(180);
  assert.equal((await stateOf(page)).pem, "", "IME 组合期间不得提交拼写中的文本");
  await page.evaluate(() => {
    const ta = document.querySelector("#case-pem textarea");
    ta.value = "中文";
    ta.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: "中文" }));
  });
  await waitModel(page, "pem", "中文");
  assert.equal((await fieldState(page, "#case-pem")).value, "中文", "compositionend 后按整段文本提交");
  // 未传 limit 的长 PEM 文本不截断。
  await ctrl(page, "#case-pem").click();
  await page.keyboard.press("Control+a");
  const pemValue = "-----BEGIN CERTIFICATE-----\n" + "Q".repeat(900) + "\n-----END CERTIFICATE-----";
  await page.keyboard.insertText(pemValue);
  await waitLength(page, "pem", pemValue.length);
  assert.equal((await fieldState(page, "#case-pem")).value, pemValue, "长 PEM 文本应完整保留");
  passed(kind, "HnTextarea error/required/hint 字段态、计数、自动高度、IME 与长文本");

  // ---- 防迟到：失焦后迟到的 input 不得写回模型或残留在输入框
  await ctrl(page, "#case-free").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type("late-baseline", { delay: 0 });
  await waitModel(page, "free", "late-baseline");
  await ctrl(page, "#case-free").blur();
  await page.evaluate(() => {
    const input = document.querySelector("#case-free input");
    input.value = "late-after-blur";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.waitForTimeout(120);
  assert.equal((await stateOf(page)).free, "late-baseline", "失焦后迟到的 input 不得进入模型");
  await page.waitForFunction(
    () => document.querySelector("#case-free input").value === "late-baseline",
    null,
    { timeout: 2000 },
  );
  passed(kind, "HnInput 失焦后迟到的 input 被忽略并还原原生值（input-boundary 防迟到保持）");

  // ---- HnInputNumber：字段态、业务错误优先、草稿/提交/validate/键盘步进
  s = await fieldState(page, "#case-num");
  assert.equal(s.ariaLabel, "数量");
  assert.equal(s.placeholder, "请输入数量");
  assert.equal(s.hint, "0 到 10");
  assert.equal(s.ariaInvalid, "false");
  assert.equal(s.ariaRequired, "true");
  assertLinked(s, "0 到 10", "HnInputNumber hint");
  const numHintId = s.refs[0].id;

  // 业务错误优先于 hint
  await page.locator("#num-error-toggle").click();
  await waitError(page, "#case-num", "数量超出库存");
  s = await fieldState(page, "#case-num");
  assert.equal(s.errorRole, "alert");
  assert.equal(s.ariaInvalid, "true");
  assert.equal(s.hint, null, "有业务错误时 hint 必须隐藏");
  assertLinked(s, "数量超出库存", "HnInputNumber 业务错误", "alert");
  const numErrorId = s.refs[0].id;
  assert.notEqual(numErrorId, numHintId);
  await page.locator("#num-error-toggle").click();
  await waitHint(page, "#case-num", "0 到 10");
  s = await fieldState(page, "#case-num");
  assert.equal(s.ariaInvalid, "false");
  assert.equal(s.refs[0].id, numHintId, "业务错误清除后 hint id 稳定");

  // 必填：空值失焦
  await ctrl(page, "#case-num").click();
  await ctrl(page, "#case-num").blur();
  await waitError(page, "#case-num", "数量不能为空");
  s = await fieldState(page, "#case-num");
  assert.equal(s.ariaInvalid, "true");
  assert.equal(s.hint, null);
  assertLinked(s, "数量不能为空", "HnInputNumber 必填错误", "alert");

  // 非法草稿：错误显示、模型保持 null、validate()=false
  await ctrl(page, "#case-num").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type("abc", { delay: 0 });
  await ctrl(page, "#case-num").blur();
  await waitError(page, "#case-num", "请输入有效数字");
  assert.equal((await stateOf(page)).count, null, "非法草稿不得提交为模型值");
  assert.equal(await page.evaluate(() => window.gap.validateNumber()), false, "validate() 对非法草稿返回 false");
  assert.equal((await fieldState(page, "#case-num")).error, "请输入有效数字");
  s = await fieldState(page, "#case-num");
  assert.equal(s.hint, null);
  assertLinked(s, "请输入有效数字", "HnInputNumber 草稿错误", "alert");

  // 清空必填：validate() 对必填空值返回 false 并显示必填错误
  await ctrl(page, "#case-num").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.press("Backspace");
  await ctrl(page, "#case-num").blur();
  await waitError(page, "#case-num", "数量不能为空");
  assert.equal(await page.evaluate(() => window.gap.validateNumber()), false, "required 空值 validate() 返回 false");
  assert.equal((await fieldState(page, "#case-num")).error, "数量不能为空");

  // 有效草稿：validate()=true，失焦提交并回到 hint
  await ctrl(page, "#case-num").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type("5", { delay: 0 });
  // uni H5 的 input 事件有 100ms 节流：等待草稿送达组件后再调用 validate()。
  await page.waitForTimeout(220);
  assert.equal(await page.evaluate(() => window.gap.validateNumber()), true, "validate() 对有效草稿返回 true");
  assert.equal((await fieldState(page, "#case-num")).error, null, "validate 通过后不显示错误");
  await ctrl(page, "#case-num").blur();
  await waitModel(page, "count", 5);
  await waitHint(page, "#case-num", "0 到 10");
  assert.equal((await fieldState(page, "#case-num")).value, "5");
  assert.equal((await fieldState(page, "#case-num")).ariaInvalid, "false");

  // 键盘步进：聚焦“增加”，Enter 触发 click(detail=0) → 6
  const inc = page.locator('#case-num [aria-label="增加"]');
  assert.equal(await inc.count(), 1, "增加按钮保留原有 aria-label");
  await inc.focus();
  await page.keyboard.press("Enter");
  await waitModel(page, "count", 6);
  await page.waitForFunction(() => document.querySelector("#case-num input")?.value === "6");
  passed(kind, "HnInputNumber 字段态、业务错误优先、草稿/提交/validate/键盘步进保持");

  // ---- HnOtpInput：label/describedBy、one-time-code、数字键盘、6 位与 complete
  const otpInfo = await page.evaluate(() => {
    const root = document.querySelector("#case-otp");
    const inputs = [...root.querySelectorAll("input")];
    const group = root.querySelector('[role="group"]');
    const aria = (el, name) =>
      el?.getAttribute(name) || el?.closest?.("uni-input")?.getAttribute(name) || "";
    return {
      count: inputs.length,
      firstAuto: inputs[0]?.getAttribute("autocomplete") ?? null,
      firstWrapperAuto: inputs[0]?.closest("uni-input")?.getAttribute("autocomplete") ?? null,
      firstMode: inputs[0]?.getAttribute("inputmode") ?? null,
      groupLabel: group?.getAttribute("aria-label") ?? null,
      groupDescribedBy: group?.getAttribute("aria-describedby") ?? null,
      describedBy: inputs.map((el) => aria(el, "aria-describedby")),
      ariaInvalid: inputs.map((el) => aria(el, "aria-invalid")),
    };
  });
  assert.equal(otpInfo.count, 6, "默认 6 位验证码槽位");
  assert.ok(
    otpInfo.firstAuto === "one-time-code" || otpInfo.firstWrapperAuto === "one-time-code",
    "首格 autocomplete 应为 one-time-code：" + JSON.stringify({ auto: otpInfo.firstAuto, wrapper: otpInfo.firstWrapperAuto }),
  );
  assert.equal(otpInfo.firstMode, "numeric", "数字键盘 inputmode=numeric");
  assert.equal(otpInfo.groupLabel, "验证码", "分组可访问名称仅为 label");
  assert.ok(otpInfo.describedBy.every((id) => id === otpInfo.describedBy[0]), "各槽位关联同一描述 id");
  assert.equal(otpInfo.groupDescribedBy, otpInfo.describedBy[0], "分组与槽位关联同一 hint id");
  s = await fieldState(page, "#case-otp");
  assert.equal(s.hint, "6 位数字");
  assertLinked(s, "6 位数字", "HnOtpInput hint");
  const otpHintId = s.refs[0].id;
  const otpInputs = page.locator("#case-otp input");

  await otpInputs.first().focus();
  await otpInputs.first().blur();
  await waitError(page, "#case-otp", "验证码不能为空");
  s = await fieldState(page, "#case-otp");
  assert.equal(s.ariaInvalid, "true");
  assert.equal(s.hint, null);
  assertLinked(s, "验证码不能为空", "HnOtpInput 必填错误", "alert");
  assert.notEqual(s.refs[0].id, otpHintId);

  // 键盘逐格输入 6 位数字（uni H5 的 input 事件有 100ms 节流，逐格留出间隔）；触发一次 complete。
  for (let i = 0; i < 6; i++) {
    await otpInputs.nth(i).click();
    await page.keyboard.type(String(i + 1));
    await page.waitForTimeout(170);
  }
  await waitModel(page, "otp", "123456");
  await waitModel(page, "complete", "123456");
  await waitHint(page, "#case-otp", "6 位数字");
  assert.deepEqual(
    await page.evaluate(() => [...document.querySelectorAll("#case-otp input")].map((el) => el.value)),
    ["1", "2", "3", "4", "5", "6"],
    "6 个槽位应分别显示数字",
  );
  s = await fieldState(page, "#case-otp");
  assert.equal(s.ariaInvalid, "false");
  assert.equal(s.refs[0].id, otpHintId, "OTP hint 恢复后 id 稳定");
  passed(kind, "HnOtpInput label/describedBy、one-time-code、数字键盘、6 位与 complete 保持");

  // ---- 输入值与提交快照
  await page.locator("#snapshot").click();
  const snapshot = JSON.parse((await page.locator("#snapshot-out").innerText()).trim());
  assert.equal(snapshot.token, tokenValue, "提交快照含完整 Token");
  assert.equal(snapshot.path, pathValue, "提交快照含 512 字符路径");
  assert.equal(snapshot.free, "late-baseline", "提交快照为当前模型值");
  assert.equal(snapshot.email, "");
  assert.equal(
    snapshot.note,
    "测试\n第二行\n第三行\n第四行\n第五行\n第六行\n第七行\n第八行\n第九行\n第十行\n第十一行\n第十二行",
  );
  assert.equal(snapshot.pem, pemValue, "提交快照含完整长 PEM");
  assert.equal(snapshot.count, 6);
  assert.equal(snapshot.otp, "123456");
  assert.equal(snapshot.complete, "123456");
  passed(kind, "输入值与提交快照完整（Token/路径/长 PEM/数量/OTP）");

  // 密码值不得进入错误消息或控制台日志。
  const errorTexts = await page.evaluate(() =>
    [...document.querySelectorAll(".hx-error")].map((el) => el.textContent || ""),
  );
  assert.ok(
    errorTexts.every((text) => !text.includes(tokenValue) && !text.includes(pemValue)),
    "错误消息不得包含密码或长文本值",
  );
  const dirty = errors.filter((line) => line.includes(tokenValue) || line.includes("A1b2C3d4"));
  assert.deepEqual(dirty, [], "控制台/页面错误不得输出密码值");
  assert.ok(
    errors.every((line) => !line.includes(tokenValue)),
    "任何 console/page 错误都不得包含密码值",
  );

  // ---- 390 宽度：含长错误换行时不出现横向溢出
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);
  await page.evaluate(() => window.gap.setNumberError("E".repeat(240)));
  await waitError(page, "#case-num", "E".repeat(240));
  await page.waitForTimeout(120);
  const layout = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const fields = [...document.querySelectorAll(".gap-harness .hx-field")].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        right: Math.round(r.right * 10) / 10,
        left: Math.round(r.left * 10) / 10,
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
      };
    });
    const controls = [...document.querySelectorAll('.gap-harness input, .gap-harness textarea, .gap-harness .hx-eye')].map(
      (el) => {
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, cls: String(el.className), left: r.left, right: r.right };
      },
    );
    return {
      vw,
      docScroll: document.documentElement.scrollWidth,
      bodyScroll: document.body.scrollWidth,
      fieldOverflow: fields.filter(
        (f) => f.right > vw + 0.5 || f.left < -0.5 || f.scrollWidth > f.clientWidth + 1,
      ),
      controlOverflow: controls.filter((c) => c.right > vw + 0.5 || c.left < -0.5),
      fields: fields.length,
    };
  });
  assert.ok(layout.fields >= 10, "应渲染 10 个字段容器");
  assert.ok(layout.docScroll <= layout.vw + 1, `390 宽度文档横向溢出：scrollWidth=${layout.docScroll} > ${layout.vw}`);
  assert.ok(layout.bodyScroll <= layout.vw + 1, `390 宽度 body 横向溢出：${layout.bodyScroll} > ${layout.vw}`);
  assert.deepEqual(layout.fieldOverflow, [], "390 宽度下字段内部不得横向溢出：" + JSON.stringify(layout.fieldOverflow));
  assert.deepEqual(layout.controlOverflow, [], "390 宽度下控件不得超出视口：" + JSON.stringify(layout.controlOverflow));
  await page.evaluate(() => window.gap.setNumberError(""));
  assert.deepEqual(errors, [], "页面不得有未捕获错误或 console.error：" + errors.join(" | "));
  passed(kind, "390 宽度下（含 240 字符长错误）字段、控件与文档均无横向溢出");
}

// ---------------------------------------------------------------- 安装包夹具运行
async function withPage(kind, server, browser, run) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  try {
    await page.goto(server.resolvedUrls.local[0]);
    await page.locator("#case-token input").waitFor();
    await page.waitForFunction(() => !!window.gap, null, { timeout: 15000 });
    await run(page, errors);
    report[kind].ok = true;
  } catch (error) {
    report[kind].failures.push(String(error?.stack || error));
    throw error;
  } finally {
    await page.close();
    await new Promise((resolveClose) => server.httpServer.close(resolveClose));
  }
}

async function runVue(browser) {
  const dir = mkdtempSync(join(tmpdir(), "gap-inputs-vue-"));
  tempDirs.push(dir);
  symlinkSync(
    join(lab, "apps", "vue", "node_modules"),
    join(dir, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  writeFileSync(join(dir, "index.html"), VUE_INDEX, "utf8");
  writeFileSync(join(dir, "main.js"), VUE_MAIN, "utf8");
  writeFileSync(join(dir, "App.vue"), harnessSource("vue"), "utf8");
  await build({
    root: dir,
    configFile: false,
    plugins: [vue()],
    logLevel: "warn",
    build: { outDir: join(dir, "dist"), emptyOutDir: true, assetsInlineLimit: 0 },
  });
  const server = await preview({
    root: dir,
    configFile: false,
    build: { outDir: "dist" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  report.vue.covered = true;
  try {
    await withPage("vue", server, browser, (page, errors) => scenarios(page, "vue", errors));
  } catch (error) {
    report.vue.covered = true;
    throw error;
  }
}

async function runUni(browser) {
  const dir = mkdtempSync(join(tmpdir(), "gap-inputs-uni-"));
  tempDirs.push(dir);
  cpSync(join(lab, "tests", "fixtures", "component-boundaries", "uni"), dir, { recursive: true });
  symlinkSync(
    join(lab, "apps", "uni", "node_modules"),
    join(dir, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  writeFileSync(join(dir, "src", "pages", "index", "index.vue"), harnessSource("uni"), "utf8");
  const uniBin = join(lab, "apps", "uni", "node_modules", "@dcloudio", "vite-plugin-uni", "bin", "uni.js");
  const run = spawnSync(process.execPath, [uniBin, "build", "-p", "h5"], {
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, NODE_ENV: "production" },
  });
  assert.equal(run.status, 0, "uni H5 夹具构建失败：\n" + run.stdout + run.stderr);
  assert(existsSync(join(dir, "dist", "build", "h5", "index.html")), "uni H5 夹具产物缺失");
  const server = await preview({
    root: dir,
    configFile: false,
    build: { outDir: "dist/build/h5" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  report.uni.covered = true;
  report.uni.note = "uni H5 生产构建 + Chrome 真实浏览器探针（安装的 @vunojs-ui/uni 单 SFC）";
  try {
    await withPage("uni", server, browser, (page, errors) => scenarios(page, "uni", errors));
  } catch (error) {
    report.uni.covered = true;
    throw error;
  }
}

// ---------------------------------------------------------------- 主入口
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    verifyInstalled();
    browser = await chromium.launch({ channel, headless: true });
    report.browser = { channel, version: browser.version() };
    if (only !== "uni") await runVue(browser);
    if (only !== "vue") await runUni(browser);
    const total = (report.vue.passed.length || 0) + (report.uni.passed.length || 0);
    console.log(
      `gap inputs passed: ${report.vue.passed.length} Vue + ${report.uni.passed.length} uni H5 checks (${channel} ${browser.version()}, v${report.version})`,
    );
    assert.ok(total > 0, "至少应运行一端");
  } catch (error) {
    exitError = error;
    console.error(error?.stack || error);
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (outDir) {
      mkdirSync(outDir, { recursive: true });
      report.ok = !exitError;
      writeFileSync(join(outDir, "gap-inputs.json"), JSON.stringify(report, null, 2) + "\n");
    }
    for (const dir of tempDirs) {
      try {
        // 先解除临时夹具里的 node_modules junction，避免递归清理时误入 apps/*/node_modules。
        const link = join(dir, "node_modules");
        if (existsSync(link)) {
          try {
            unlinkSync(link);
          } catch {
            try {
              rmdirSync(link);
            } catch {
              /* 已解除时交给 rmSync */
            }
          }
        }
        rmSync(dir, { recursive: true, force: true });
      } catch {
        /* 临时目录清理失败不影响结果 */
      }
    }
  }
  if (exitError) process.exitCode = 1;
}
