// VUNO-03 / VUNO-04 回归：类型化动态字段、HnProForm 动作/错误/并发、HnRepeatable 增删行与校验、旧文本表单兼容。
// 默认验证已安装的 @vunojs-ui/vue（apps/vue/node_modules/@vunojs-ui/vue/index.js + style.css），
// 并校对该安装包的 sources.json 与当前源码逐文件一致（须先构建并 ./build/clients.ps1 安装当前包）。
// 传 `--source`（或 GAP_FORMS_SOURCE=1，或安装包缺失）时改用源码模式：用 Vite + @vitejs/plugin-vue
// 直接打包 packages/components，样式按 pack.mjs 相同方式拼接主题与 style.scss；用于重建前预验。
// 浏览器用 Playwright 打开本地路由并读取真实 DOM、事件与样式。
// 运行：在 lab 目录执行 `node tests/gap-forms.mjs`（安装包）或 `node tests/gap-forms.mjs --source`。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import vue from "@vitejs/plugin-vue";
import * as sass from "sass";
import { chromium } from "playwright-core";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const components = resolve(lab, "packages/components");
const installedDir = resolve(lab, "apps/vue/node_modules/@vunojs-ui/vue");
const installedIndex = resolve(installedDir, "index.js");
const useSource =
  process.argv.includes("--source") ||
  process.env.GAP_FORMS_SOURCE === "1" ||
  !existsSync(installedIndex);
const mode = useSource ? "source" : "installed";
let bundle;
let css;
if (useSource) {
const entry = [
  'import { createApp, h, ref, computed, nextTick, reactive } from "vue";',
  'import HnDynamicForm from "../packages/components/HnDynamicForm.vue";',
  'import HnProForm from "../packages/components/HnProForm.vue";',
  'import HnRepeatable from "../packages/components/HnRepeatable.vue";',
  'import HnSearchForm from "../packages/components/HnSearchForm.vue";',
  'import { problems, shown, allowed, applyDefaults, materializeDefaults, defaultRecord, normalizeOptions, optionGroups } from "../packages/components/schema.ts";',
  "export { createApp, h, ref, computed, nextTick, reactive, HnDynamicForm, HnProForm, HnRepeatable, HnSearchForm, problems, shown, allowed, applyDefaults, materializeDefaults, defaultRecord, normalizeOptions, optionGroups };",
].join("\n");
mkdirSync(resolve(lab, ".cache"), { recursive: true });
const entryFile = resolve(lab, ".cache/gap-forms-fixture-entry.mjs");
writeFileSync(entryFile, entry + "\n", "utf8");

let output;
try {
  output = await build({
    configFile: false,
    root: lab,
    logLevel: "error",
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    plugins: [vue()],
    build: {
      write: false,
      minify: false,
      lib: { entry: entryFile, formats: ["es"], fileName: () => "gap-forms.js" },
    },
  });
} catch (error) {
  console.error("Vite 构建 gap-forms 夹具失败：", error);
  process.exit(1);
} finally {
  try {
    unlinkSync(entryFile);
  } catch {}
}
const chunk = output[0].output.find((item) => item.type === "chunk");
assert.ok(chunk, "Vite 未产出夹具 chunk");
bundle = chunk.code;

// 与 build/pack.mjs 相同的主题重命名与样式拼接；兼容 lead 把 gap-forms 接入 style.scss 前后的两种状态。
const themePath = existsSync(resolve(lab, "theme/theme.css"))
  ? resolve(lab, "theme/theme.css")
  : resolve(lab, "../uni/src/styles/theme.css");
const theme = readFileSync(themePath, "utf8")
  .replaceAll(".hn-root", ".hx-root")
  .replaceAll(".hn-dark", ".hx-dark");
const styleSource = readFileSync(resolve(components, "style.scss"), "utf8");
const styleHasGap = /@use\s+"\.\/gap-forms"/.test(styleSource);
const cssBody = sass
  .compileString(styleHasGap ? '@use "./style";' : '@use "./style";\n@use "./gap-forms";', {
    loadPaths: [components],
    url: pathToFileURL(resolve(components, "__gap-forms-fixture.scss")),
  })
  .css.replace(/^@charset "UTF-8";\s*/, "");
css = theme + cssBody;
} else {
  // 安装包模式：先确认 tarball 与当前源码同一轮，再验证真实构建产物。
  const sources = JSON.parse(readFileSync(resolve(installedDir, "sources.json"), "utf8"));
  for (const file of [
    "schema.ts",
    "HnDynamicForm.vue",
    "HnProForm.vue",
    "HnSearchForm.vue",
    "HnRepeatable.vue",
    "_gap-forms.scss",
  ]) {
    const disk = createHash("sha256").update(readFileSync(resolve(components, file))).digest("hex");
    assert.equal(sources[file], disk, `已安装包与源码不一致：${file}（请重建并安装当前包）`);
  }
  bundle = readFileSync(installedIndex, "utf8");
  css = readFileSync(resolve(installedDir, "style.css"), "utf8");
}
console.log(
  "gap-forms fixture mode:",
  mode,
  useSource ? "(source Vite bundle)" : "(installed @vunojs-ui/vue)",
);

const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(8000);
  await page.route("https://fixture.invalid/**", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/ui") return route.fulfill({ contentType: "text/javascript", body: bundle });
    if (path === "/vue")
      return route.fulfill({
        path: resolve(lab, "apps/vue/node_modules/vue/dist/vue.esm-browser.prod.js"),
      });
    if (path === "/css") return route.fulfill({ contentType: "text/css", body: css });
    return route.fulfill({
      contentType: "text/html",
      body: '<meta name="vunojs-usage-report" content="off"><link rel="stylesheet" href="/css"><script type="importmap">{"imports":{"vue":"/vue"}}</script><div class="hx-root" id="app"></div>',
    });
  });
  await page.goto("https://fixture.invalid/");

  // ---------------------------------------------------------------- 页面内通用夹具
  await page.evaluate(async () => {
    const U = await import("/ui");
    // 源码模式把 Vue 一起打进 /ui；安装包模式外部化 vue，经 importmap 从 /vue 取同一运行时。
    const V = typeof U.createApp === "function" ? U : await import("vue");
    const { createApp, nextTick } = V;
    let active = null;
    const tick = (ms = 5) => new Promise((resolve) => setTimeout(resolve, ms));
    const q = (selector) => document.querySelector(selector);
    const qa = (selector) => [...document.querySelectorAll(selector)];
    const text = () => q("#app").innerText;
    const drop = () => {
      if (active) {
        active();
        active = null;
      }
    };
    const mount = (render) => {
      drop();
      const app = createApp({ render });
      app.mount("#app");
      active = () => app.unmount();
    };
    const wait = async (predicate, label, timeout = 5000) => {
      const start = Date.now();
      for (;;) {
        let ok = false;
        try {
          ok = !!predicate();
        } catch {}
        if (ok) return;
        if (Date.now() - start > timeout) {
          throw new Error("等待超时: " + label + " | " + text().replace(/\n/g, " / ").slice(0, 500));
        }
        await tick(10);
      }
    };
    const settle = async () => {
      await nextTick();
      await tick(5);
    };
    const fill = async (target, value) => {
      const el = typeof target === "string" ? q(target) : target;
      if (!el) throw new Error("缺少输入元素: " + String(target));
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      await settle();
    };
    window.__gap = {
      U,
      h: V.h,
      ref: V.ref,
      computed: V.computed,
      reactive: V.reactive,
      nextTick,
      tick,
      q,
      qa,
      text,
      mount,
      drop,
      wait,
      settle,
      fill,
    };
  });

  // ================================================================ 1. schema 纯函数
  // installed 包 index.js 只再导出 allowed；纯函数断言只在源码模式运行，组件行为两种模式都覆盖。
  if (mode === "source") {
  const schemaReport = await page.evaluate(() => {
    const { U } = window.__gap;
    const { problems, shown, allowed, applyDefaults, materializeDefaults, defaultRecord } = U;
    const legacy = [
      { key: "name", label: "项目名称", required: true },
      { key: "approver", label: "审批人", required: true, when: { field: "kind", equals: "approval" } },
    ];
    const typedReq = [
      { key: "count", label: "数量", type: "number", required: true },
      { key: "enabled", label: "启用", type: "switch", required: true },
      { key: "tags", label: "标签", type: "multiselect", options: ["a"], required: true },
      { key: "text", label: "文本", required: true },
      { key: "flags", label: "标记", type: "checkbox", options: ["x"], required: true },
      { key: "agree", label: "同意", type: "checkbox", required: true },
    ];
    const seen = [];
    const cross = [
      { key: "min", label: "最小值", type: "number", required: true },
      {
        key: "max",
        label: "最大值",
        type: "number",
        required: true,
        validate: (value, values) => {
          seen.push([typeof value, value, values.min]);
          return value >= values.min ? "" : "最大值不能小于最小值";
        },
      },
    ];
    const cond = [
      { key: "mode", label: "模式", defaultValue: "proxy" },
      {
        key: "upstream",
        label: "源站",
        required: true,
        when: (values) => values.mode === "proxy",
      },
    ];
    let hiddenCalls = 0;
    const hiddenValidate = [
      { key: "a", label: "A" },
      {
        key: "b",
        label: "B",
        when: { field: "a", equals: "on" },
        validate: () => {
          hiddenCalls++;
          return "隐藏校验错误";
        },
      },
    ];
    const order = [
      { key: "a", label: "A", required: true, validate: () => "validate 错误" },
      { key: "b", label: "B", required: true, validate: () => "validate 错误" },
    ];
    const fnWatch = { calls: 0 };
    const fnFields = [
      { key: "kind", label: "类型" },
      {
        key: "approver",
        label: "审批人",
        required: true,
        when: (values) => {
          fnWatch.calls++;
          return values.kind === "approval";
        },
      },
    ];
    return {
      legacyBlank: problems(legacy, { name: "  " }),
      legacyShown: problems(legacy, { name: "ok", kind: "approval" }),
      constructorErr: problems([{ key: "constructor", label: "C", required: true }], {})["constructor"],
      typedZero: problems(typedReq, { count: 0, enabled: true, tags: ["a"], text: "x", flags: ["x"], agree: true }),
      typedMissing: problems(typedReq, { count: 0 }),
      numberEmpty: problems([{ key: "n", label: "N", type: "number", required: true }], { n: "" }).n,
      numberNaN: problems([{ key: "n", label: "N", type: "number", required: true }], { n: Number.NaN }).n,
      crossValid: problems(cross, { min: 0, max: 0 }).max,
      crossInvalid: problems(cross, { min: 10, max: 5 }).max,
      crossSeen: seen.at(-1),
      condShown: shown(cond, {}).map((field) => field.key),
      condProblems: problems(cond, {}),
      condHidden: problems(cond, { mode: "static" }).upstream === undefined,
      defaultsApplied: applyDefaults(cond, {}),
      materialized: materializeDefaults(cond, { mode: "static" }),
      defaultRecord: defaultRecord(cond),
      hiddenNotCalled: { result: problems(hiddenValidate, { a: "off" }).b, calls: hiddenCalls },
      hiddenCalled: { result: problems(hiddenValidate, { a: "on" }).b, calls: hiddenCalls },
      requiredBeforeValidate: problems(order, { a: "  ", b: "x" }),
      predicateCalls: { result: problems(fnFields, { kind: "approval", approver: "" }).approver, calls: fnWatch.calls },
      allowed: [
        allowed(["read"], ["edit"]),
        allowed(["read", "edit"], ["edit", "read"]),
        allowed(["read"], ["edit", "read"], true),
        allowed(["read"], ["edit", "x"], true),
      ],
    };
  });
  {
    assert.deepEqual(schemaReport.legacyBlank, { name: "项目名称不能为空" }, "隐藏条件字段不参与校验");
    assert.deepEqual(schemaReport.legacyShown, { name: "", approver: "审批人不能为空" });
    assert.equal(schemaReport.constructorErr, "C不能为空", "字段 key 为 constructor 时不读原型链");
    assert.equal(schemaReport.typedZero.count, "", "数值 0 不算空");
    assert.equal(schemaReport.typedZero.enabled, "", "true 通过必填");
    assert.equal(schemaReport.typedZero.tags, "");
    assert.equal(schemaReport.typedZero.flags, "");
    assert.equal(schemaReport.typedZero.agree, "");
    assert.equal(schemaReport.typedZero.text, "");
    assert.equal(schemaReport.typedMissing.count, "");
    assert.equal(schemaReport.typedMissing.enabled, "启用不能为空", "布尔 false/缺失按空处理");
    assert.equal(schemaReport.typedMissing.tags, "标签不能为空", "空数组按空处理");
    assert.equal(schemaReport.typedMissing.flags, "标记不能为空");
    assert.equal(schemaReport.typedMissing.agree, "同意不能为空");
    assert.equal(schemaReport.typedMissing.text, "文本不能为空");
    assert.equal(schemaReport.numberEmpty, "N不能为空", "数字空字符串算空");
    assert.equal(schemaReport.numberNaN, "N不能为空", "NaN 算空");
    assert.equal(schemaReport.crossValid, "");
    assert.equal(schemaReport.crossInvalid, "最大值不能小于最小值");
    assert.deepEqual(schemaReport.crossSeen, ["number", 5, 10], "validate 收到类型化值与完整 values");
    assert.deepEqual(schemaReport.condShown, ["mode", "upstream"], "显式默认值参与谓词条件");
    assert.equal(schemaReport.condProblems.upstream, "源站不能为空");
    assert.equal(schemaReport.condHidden, true, "谓词为 false 时隐藏字段不校验");
    assert.deepEqual(schemaReport.defaultsApplied, { mode: "proxy" });
    assert.deepEqual(schemaReport.materialized, { mode: "static" }, "隐藏字段的默认值不写入提交数据");
    assert.deepEqual(schemaReport.defaultRecord, { mode: "proxy", upstream: "" });
    assert.deepEqual(schemaReport.hiddenNotCalled, { result: undefined, calls: 0 }, "隐藏字段 validate 不被调用");
    assert.deepEqual(schemaReport.hiddenCalled, { result: "隐藏校验错误", calls: 1 });
    assert.deepEqual(schemaReport.requiredBeforeValidate, { a: "A不能为空", b: "validate 错误" }, "必填优先于 validate");
    assert.deepEqual(schemaReport.predicateCalls, { result: "审批人不能为空", calls: 1 }, "谓词 when 在选择显示字段时生效");
    assert.deepEqual(schemaReport.allowed, [false, true, true, false], "allowed 旧行为保留");
    console.log("PASS [schema] 值域/必填/默认值/条件/跨字段校验纯函数");
  }
  } else {
    const allowedLegacy = await page.evaluate(() => {
      const U = window.__gap.U;
      return [
        U.allowed(["read"], ["edit"]),
        U.allowed(["read", "edit"], ["edit", "read"]),
        U.allowed(["read"], ["edit", "read"], true),
        U.allowed(["read"], ["edit", "x"], true),
      ];
    });
    assert.deepEqual(allowedLegacy, [false, true, true, false], "allowed 旧行为保留");
    console.log("SKIP [schema] 安装包只导出 allowed；纯函数断言由 --source 模式覆盖");
  }

  // ================================================================ 2. HnDynamicForm 类型化控件 + 新旧兼容
  const typed = await page.evaluate(async () => {
    const { U, h, ref, q, qa, mount, drop, wait, settle, fill } = window.__gap;
    const out = {};
    const values = ref({});
    const changes = [];
    let formRef = null;
    const resetKey = ref(0);
    const disabled = ref(false);
    const groups = [
      { key: "g1", title: "基础" },
      { key: "g2", title: "选择", description: "单选与多选" },
      { key: "g3", title: "其他" },
      { key: "g4", title: "高级", collapsible: true, defaultOpen: false },
    ];
    const fields = [
      { key: "name", label: "名称", required: true, placeholder: "输入名称", hint: "名称提示", group: "g1" },
      { key: "pass", label: "密码", type: "password", hint: "密码提示", group: "g1" },
      { key: "bio", label: "简介", type: "textarea", rows: 2, showCount: true, maxlength: 20, span: "full", group: "g1" },
      { key: "port", label: "端口", type: "number", min: 1, max: 65535, defaultValue: 8080, group: "g1" },
      {
        key: "mode",
        label: "模式",
        type: "select",
        group: "g2",
        placeholder: "请选择模式",
        options: [
          { value: "proxy", label: "反向代理", description: "转发到源站", group: "常用" },
          { value: "static", label: "静态站点", group: "常用" },
          { value: 3, label: "数字选项", group: "其它" },
          { value: "off", label: "禁用项", disabled: true },
        ],
      },
      {
        key: "tags",
        label: "标签",
        type: "multiselect",
        group: "g2",
        options: [
          { value: "a", label: "甲" },
          { value: "b", label: "乙" },
        ],
      },
      {
        key: "level",
        label: "级别",
        type: "radio",
        group: "g2",
        defaultValue: 1,
        options: [
          { value: 1, label: "一级" },
          { value: 2, label: "二级", description: "更严格" },
        ],
      },
      { key: "agree", label: "启用开关", type: "switch", defaultValue: true, group: "g2" },
      { key: "flags", label: "标记", type: "checkbox", group: "g3", options: ["x", "y"] },
      { key: "remember", label: "记住我", type: "checkbox", group: "g3" },
      { key: "day", label: "日期", type: "date", group: "g3" },
      { key: "clock", label: "时间", type: "time", group: "g3" },
      { key: "code", label: "验证码", type: "otp", length: 4, numeric: true, group: "g3" },
      { key: "extra", label: "附加说明", group: "g3", when: (v) => v.mode === "proxy" },
      { key: "custom", label: "自定义", type: "custom", defaultValue: "x", group: "g4" },
      { key: "lock", label: "只读项", readonly: true, defaultValue: "ro", group: "g4" },
      { key: "off", label: "禁用项", disabled: true, group: "g4" },
    ];
    mount(() =>
      h(
        U.HnDynamicForm,
        {
          ref: (el) => {
            formRef = el;
          },
          fields,
          modelValue: values.value,
          showErrors: true,
          groups,
          columns: 2,
          resetKey: resetKey.value,
          disabled: disabled.value,
          "onUpdate:modelValue": (next) => {
            values.value = next;
            changes.push(next);
          },
        },
        {
          field: (scope) =>
            h(
              "button",
              { class: "custom-widget", onClick: () => scope.setValue("from-slot") },
              "custom:" + String(scope.value) + ":" + (scope.error || ""),
            ),
        },
      ),
    );
    await settle();

    // 分组标题、折叠区、栅格
    const headings = qa(".hx-form-group .hx-heading").map((el) => el.textContent.trim());
    const toggle = q(".hx-form-group-toggle");
    const advancedItem = q('[data-field="custom"]');
    const grid = advancedItem ? advancedItem.closest(".hx-form-grid") : null;
    const g1Grid = q('[data-field="name"]').closest(".hx-form-grid");
    out.layout = {
      headings,
      toggleLabel: toggle ? toggle.getAttribute("aria-label") : "",
      toggleExpanded: toggle ? toggle.getAttribute("aria-expanded") : "",
      collapsedDisplay: grid ? getComputedStyle(grid).display : "",
      g1Columns: getComputedStyle(g1Grid).gridTemplateColumns.split(" ").filter(Boolean).length,
      desc: q(".hx-form-group-desc")?.textContent || "",
      nameTop: q('[data-field="name"]').getBoundingClientRect().top,
      passTop: q('[data-field="pass"]').getBoundingClientRect().top,
      bioTop: q('[data-field="bio"]').getBoundingClientRect().top,
      bioClass: q('[data-field="bio"]').className,
    };
    // 控件真实形态
    const nameInput = q('[data-field="name"] input');
    const passInput = q('[data-field="pass"] input');
    const bioArea = q('[data-field="bio"] textarea');
    const portInput = q('[data-field="port"] input');
    const dateInput = q('[data-field="day"] input');
    const timeInput = q('[data-field="clock"] input');
    const otpInput = q('[data-field="code"] input');
    out.controls = {
      nameTag: nameInput.tagName,
      nameType: nameInput.getAttribute("type"),
      namePlaceholder: nameInput.getAttribute("placeholder"),
      nameLabel: nameInput.getAttribute("aria-label"),
      nameHint: q('[data-field="name"] .hx-hint')?.textContent || "",
      nameError: q('[data-field="name"] .hx-error')?.textContent || "",
      passType: passInput.getAttribute("type"),
      bioTag: bioArea.tagName,
      bioRows: bioArea.getAttribute("rows"),
      bioMax: bioArea.getAttribute("maxlength"),
      bioCount: q('[data-field="bio"] .hx-form-count')?.textContent || "",
      portType: portInput.getAttribute("type"),
      portValue: portInput.value,
      portMin: portInput.getAttribute("min"),
      portMax: portInput.getAttribute("max"),
      dateType: dateInput.getAttribute("type"),
      timeType: timeInput.getAttribute("type"),
      otpMax: otpInput.getAttribute("maxlength"),
      otpAutocomplete: otpInput.getAttribute("autocomplete"),
      otpInputmode: otpInput.getAttribute("inputmode"),
      readOnly: q('[data-field="lock"] input').readOnly,
      offDisabled: q('[data-field="off"] input').disabled,
      extraBefore: !!q('[data-field="extra"]'),
      switchChecked: q('[data-field="agree"] [role="switch"]').getAttribute("aria-checked"),
      radioChecked: qa('[data-field="level"] [role="radio"]').map((el) => el.getAttribute("aria-checked")),
      customScope: q(".custom-widget")?.textContent || "",
    };

    // 必填错误 → 输入后消失、hint 恢复
    await fill(nameInput, "路由");
    out.nameFilled = {
      errorCount: qa('[data-field="name"] .hx-error').length,
      hint: q('[data-field="name"] .hx-hint')?.textContent || "",
      value: values.value.name,
      lastChange: changes.at(-1),
    };

    // select：占位、分组、描述、禁用、数字与字符串值
    const trigger = q('[data-field="mode"] .hx-form-select-trigger');
    const selectBefore = {
      hasp: trigger.getAttribute("aria-haspopup"),
      expanded: trigger.getAttribute("aria-expanded"),
      text: trigger.querySelector(".hx-form-select-value")?.textContent.trim() || "",
      placeholderClass: trigger.classList.contains("hx-form-placeholder"),
    };
    trigger.click();
    await settle();
    const pane = q('[data-field="mode"] [role="listbox"]');
    const optionTexts = qa('[data-field="mode"] [role="option"]').map((el) => el.textContent.trim());
    const groupLabels = qa('[data-field="mode"] .hx-form-option-group-label').map((el) => el.textContent.trim());
    const disabledOption = qa('[data-field="mode"] [role="option"]').find((el) => el.textContent.includes("禁用项"));
    const desc = q('[data-field="mode"] .hx-form-option-desc')?.textContent || "";
    disabledOption.click();
    await settle();
    const afterDisabledPick = values.value.mode;
    qa('[data-field="mode"] [role="option"]').find((el) => el.textContent.includes("数字选项")).click();
    await settle();
    const afterNumberPick = {
      mode: values.value.mode,
      modeType: typeof values.value.mode,
      triggerText:
        q('[data-field="mode"] .hx-form-select-value')?.textContent.trim() || "",
      paneOpen: !!q('[data-field="mode"] [role="listbox"]'),
      extraVisible: !!q('[data-field="extra"]'),
    };
    q('[data-field="mode"] .hx-form-select-trigger').click();
    await settle();
    qa('[data-field="mode"] [role="option"]').find((el) => el.textContent.includes("反向代理")).click();
    await settle();
    out.select = {
      selectBefore,
      hasPane: !!pane,
      optionTexts,
      groupLabels,
      desc,
      afterDisabledPick,
      afterNumberPick,
      proxy: { mode: values.value.mode, extraVisible: !!q('[data-field="extra"]') },
    };

    // multiselect / radio / checkbox / switch
    const tagChecks = qa('[data-field="tags"] [role="checkbox"]');
    tagChecks[0].click();
    await settle();
    const tags1 = [...values.value.tags];
    tagChecks[1].click();
    await settle();
    const tags2 = [...values.value.tags];
    tagChecks[0].click();
    await settle();
    const tags3 = [...values.value.tags];
    const levelRadios = qa('[data-field="level"] [role="radio"]');
    levelRadios[1].click();
    await settle();
    const level2 = values.value.level;
    const switchBtn = q('[data-field="agree"] [role="switch"]');
    switchBtn.click();
    await settle();
    const agreeOff = values.value.agree;
    const flagBtns = qa('[data-field="flags"] [role="checkbox"]');
    flagBtns[0].click();
    flagBtns[1].click();
    await settle();
    const flags = [...values.value.flags];
    const rememberBtn = q('[data-field="remember"] [role="checkbox"]');
    rememberBtn.click();
    await settle();
    out.choices = {
      tags1,
      tags2,
      tags3,
      level2,
      levelType: typeof level2,
      radioChecked: qa('[data-field="level"] [role="radio"]').map((el) => el.getAttribute("aria-checked")),
      agreeOff,
      switchChecked: q('[data-field="agree"] [role="switch"]').getAttribute("aria-checked"),
      flags,
      remember: values.value.remember,
      levelDesc: q('[data-field="level"] .hx-form-option-desc')?.textContent || "",
    };

    // date / time / otp 输入
    await fill(dateInput, "2026-12-31");
    await fill(timeInput, "09:30");
    await fill(otpInput, "12ab34");
    out.datetime = {
      day: values.value.day,
      clock: values.value.clock,
      code: values.value.code,
      otpDom: q('[data-field="code"] input').value,
    };

    // custom 插槽：展开高级组后点击 setValue；resetKey 清理内部展开状态
    toggle.click();
    await settle();
    const expanded = {
      aria: q(".hx-form-group-toggle").getAttribute("aria-expanded"),
      display: getComputedStyle(q('[data-field="custom"]').closest(".hx-form-grid")).display,
    };
    q(".custom-widget").click();
    await settle();
    const customValue = values.value.custom;
    resetKey.value += 1;
    await settle();
    const afterResetKey = {
      aria: q(".hx-form-group-toggle").getAttribute("aria-expanded"),
      display: getComputedStyle(q('[data-field="custom"]').closest(".hx-form-grid")).display,
    };
    out.custom = { expanded, customValue, afterResetKey };

    // flush：直接改 DOM 不派发 input，读取各字段当前真实文本（文本/多行/数字/时间/OTP）
    const domSet = (selector, value) => {
      const el = q(selector);
      el.value = value;
    };
    domSet('[data-field="name"] input', "未派发文本");
    domSet('[data-field="bio"] textarea', "多行草稿");
    domSet('[data-field="port"] input', "9000");
    domSet('[data-field="clock"] input', "10:30");
    domSet('[data-field="code"] input', "56cd78");
    const flushReturn = formRef.flush();
    await settle();
    out.flush = {
      isFunction: typeof formRef.flush,
      ret: String(flushReturn),
      name: values.value.name,
      bio: values.value.bio,
      port: values.value.port,
      portType: typeof values.value.port,
      clock: values.value.clock,
      code: values.value.code,
      otpDom: q('[data-field="code"] input').value,
      errorCount: qa('[data-field="name"] .hx-error').length,
    };

    // 禁用表单：控件全部不可用
    disabled.value = true;
    await settle();
    out.disabled = {
      text: q('[data-field="name"] input').disabled,
      switch: q('[data-field="agree"] [role="switch"]').disabled,
      select: q('[data-field="mode"] .hx-form-select-trigger').disabled,
      remove: q('[data-field="custom"]') ? true : false,
    };
    drop();
    return out;
  });
  {
    assert.deepEqual(typed.layout.headings, ["基础", "选择", "其他", "高级"]);
    assert.equal(typed.layout.toggleLabel, "展开高级");
    assert.equal(typed.layout.toggleExpanded, "false");
    assert.equal(typed.layout.collapsedDisplay, "none", "折叠组默认收起");
    assert.equal(typed.layout.g1Columns, 2, "columns=2 渲染两列栅格");
    assert.equal(typed.layout.desc, "单选与多选");
    assert.equal(typed.layout.nameTop, typed.layout.passTop, "两列布局下 name 与 pass 同行");
    assert.ok(typed.layout.bioTop > typed.layout.nameTop, "span=full 的字段换到下一行");
    assert.match(typed.layout.bioClass, /hx-form-span-full/);
    assert.equal(typed.controls.nameTag, "INPUT");
    assert.equal(typed.controls.nameType, "text", "未声明 type 时保留文本输入");
    assert.equal(typed.controls.namePlaceholder, "输入名称");
    assert.equal(typed.controls.nameLabel, "名称");
    assert.equal(typed.controls.nameHint, "", "有错误时 hint 隐藏（优先显示错误）");
    assert.equal(typed.controls.nameError, "名称不能为空", "showErrors 时显示必填错误");
    assert.equal(typed.controls.passType, "password", "password 渲染真实密码框");
    assert.equal(typed.controls.bioTag, "TEXTAREA", "textarea 渲染多行输入");
    assert.equal(typed.controls.bioRows, "2");
    assert.equal(typed.controls.bioMax, "20");
    assert.equal(typed.controls.bioCount, "0 / 20");
    assert.equal(typed.controls.portType, "number");
    assert.equal(typed.controls.portValue, "8080", "defaultValue 回显");
    assert.equal(typed.controls.portMin, "1");
    assert.equal(typed.controls.portMax, "65535");
    assert.equal(typed.controls.dateType, "date");
    assert.equal(typed.controls.timeType, "time");
    assert.equal(typed.controls.otpMax, "4");
    assert.equal(typed.controls.otpAutocomplete, "one-time-code");
    assert.equal(typed.controls.otpInputmode, "numeric");
    assert.equal(typed.controls.readOnly, true, "字段级 readonly 生效");
    assert.equal(typed.controls.offDisabled, true, "字段级 disabled 生效");
    assert.equal(typed.controls.extraBefore, false, "谓词条件不满足时字段不渲染");
    assert.equal(typed.controls.switchChecked, "true", "switch 默认值回显");
    assert.deepEqual(typed.controls.radioChecked, ["true", "false"]);
    assert.equal(typed.controls.customScope, "custom:x:", "custom 类型渲染 #field 作用域插槽");
    assert.equal(typed.nameFilled.errorCount, 0, "输入后必填错误消失");
    assert.equal(typed.nameFilled.hint, "名称提示", "无错误时显示 hint");
    assert.equal(typed.nameFilled.value, "路由");
    assert.equal(typed.nameFilled.lastChange.name, "路由");
    assert.equal(typed.nameFilled.lastChange.port, 8080, "显式默认值在回写中物化且保持数字类型");
    assert.equal(typed.select.selectBefore.hasp, "listbox");
    assert.equal(typed.select.selectBefore.expanded, "false");
    assert.equal(typed.select.selectBefore.placeholderClass, true);
    assert.equal(typed.select.hasPane, true, "点击触发器展开 listbox");
    assert.deepEqual(
      typed.select.optionTexts,
      ["反向代理转发到源站", "静态站点", "数字选项", "禁用项"],
      "下拉选项渲染 label + description 与禁用项",
    );
    assert.deepEqual(typed.select.groupLabels, ["常用", "其它"]);
    assert.equal(typed.select.desc, "转发到源站");
    assert.equal(typed.select.afterDisabledPick, undefined, "禁用选项点击无效");
    assert.equal(typed.select.afterNumberPick.mode, 3, "select 保留 number 选项值");
    assert.equal(typed.select.afterNumberPick.modeType, "number");
    assert.equal(typed.select.afterNumberPick.triggerText, "数字选项");
    assert.equal(typed.select.afterNumberPick.paneOpen, false, "选中后关闭下拉");
    assert.equal(typed.select.afterNumberPick.extraVisible, false);
    assert.equal(typed.select.proxy.mode, "proxy");
    assert.equal(typed.select.proxy.extraVisible, true, "谓词条件满足后字段出现");
    assert.deepEqual(typed.choices.tags1, ["a"]);
    assert.deepEqual(typed.choices.tags2, ["a", "b"]);
    assert.deepEqual(typed.choices.tags3, ["b"], "再次点击取消勾选");
    assert.equal(typed.choices.level2, 2, "radio 保留 number 选项值");
    assert.equal(typed.choices.levelType, "number");
    assert.deepEqual(typed.choices.radioChecked, ["false", "true"]);
    assert.equal(typed.choices.agreeOff, false);
    assert.equal(typed.choices.switchChecked, "false");
    assert.deepEqual(typed.choices.flags, ["x", "y"]);
    assert.equal(typed.choices.remember, true, "无 options 的 checkbox 为单布尔");
    assert.equal(typed.choices.levelDesc, "更严格");
    assert.equal(typed.datetime.day, "2026-12-31");
    assert.equal(typed.datetime.clock, "09:30");
    assert.equal(typed.datetime.code, "1234", "otp 过滤非数字并截断到位数");
    assert.equal(typed.datetime.otpDom, "1234");
    assert.equal(typed.custom.expanded.aria, "true");
    assert.notEqual(typed.custom.expanded.display, "none");
    assert.equal(typed.custom.customValue, "from-slot", "插槽 setValue 写回模型");
    assert.equal(typed.custom.afterResetKey.aria, "false", "resetKey 清理折叠展开状态");
    assert.equal(typed.custom.afterResetKey.display, "none");
    assert.equal(typed.flush.isFunction, "function");
    assert.equal(typed.flush.ret, "undefined");
    assert.equal(typed.flush.name, "未派发文本", "flush 读取未派发 input 的当前文本");
    assert.equal(typed.flush.bio, "多行草稿", "flush 读取 textarea");
    assert.equal(typed.flush.port, 9000);
    assert.equal(typed.flush.portType, "number", "flush 将数字文本转成 number");
    assert.equal(typed.flush.clock, "10:30");
    assert.equal(typed.flush.code, "5678", "flush 读取 otp 并清洗");
    assert.equal(typed.flush.otpDom, "5678");
    assert.equal(typed.flush.errorCount, 0);
    assert.equal(typed.disabled.text, true, "表单 disabled 作用于文本输入");
    assert.equal(typed.disabled.switch, true);
    assert.equal(typed.disabled.select, true);
    console.log("PASS [dynamic] 类型化控件/分组折叠/两列栅格/槽位/flush/禁用");
  }

  // ================================================================ 3. 旧文本表单 + HnSearchForm
  const legacy = await page.evaluate(async () => {
    const { U, h, ref, q, qa, mount, drop, wait, settle, fill } = window.__gap;
    const out = {};
    // 3a. 旧 HnDynamicForm：字符串字段、错误、editable 上移/移除/添加
    const localFields = ref([
      { key: "name", label: "项目名称", required: true },
      { key: "owner", label: "负责人" },
    ]);
    const values = ref({});
    const changes = [];
    const fieldUpdates = [];
    let added = 0;
    let formRef = null;
    mount(() =>
      h(U.HnDynamicForm, {
        ref: (el) => {
          formRef = el;
        },
        fields: localFields.value,
        modelValue: values.value,
        showErrors: true,
        editable: true,
        "onUpdate:modelValue": (next) => {
          values.value = next;
          changes.push(next);
        },
        "onUpdate:fields": (next) => {
          localFields.value = next;
          fieldUpdates.push(next.map((field) => field.key));
        },
        onAdd: () => added++,
      }),
    );
    await settle();
    const inputs = qa("#app input");
    await fill(inputs[0], "交付");
    await settle();
    const afterFill = {
      value: values.value.name,
      keys: Object.keys(changes.at(-1)),
      errorCount: qa(".hx-error").length,
      inputs: qa("#app input").length,
      labelText: qa(".hx-label")[0]?.textContent || "",
    };
    const upButtons = qa("#app button").filter((el) => el.textContent.trim() === "上移");
    upButtons[1].click();
    await settle();
    const afterMove = { keys: fieldUpdates.at(-1), firstInput: qa("#app input")[0].value };
    const removeButtons = qa("#app button").filter((el) => el.textContent.trim() === "移除");
    removeButtons[0].click();
    await settle();
    const afterRemove = { keys: fieldUpdates.at(-1), inputs: qa("#app input").length };
    qa("#app button").find((el) => el.textContent.trim() === "添加字段").click();
    await settle();
    const afterAdd = { added, updates: fieldUpdates.length };
    out.dynamic = { afterFill, afterMove, afterRemove, afterAdd };
    drop();

    // 3b. HnSearchForm：默认显示 2 项、展开、查询 flush/serialize、重置、类型化默认值
    const searchFields = [
      { key: "name", label: "项目名称", required: true },
      { key: "port", label: "端口", type: "number", defaultValue: 8080 },
      { key: "mode", label: "模式", type: "select", options: ["a", "b"], defaultValue: "a" },
      { key: "owner", label: "负责人" },
    ];
    const searches = [];
    const resets = [];
    mount(() =>
      h(U.HnSearchForm, {
        fields: searchFields,
        initial: { name: "月报", mode: "a" },
        limit: 2,
        serialize: (data) => ({ ...data, name: String(data.name) + "!" }),
        onSearch: (data) => searches.push(data),
        onReset: (data) => resets.push(data),
      }),
    );
    await settle();
    const before = {
      fields: qa(".hx-form-item").length,
      name: q("#app input[name='name']")?.value,
      port: q("#app input[name='port']")?.value,
      expand: qa(".hx-inline").map((el) => el.textContent.trim()),
    };
    qa(".hx-inline").find((el) => el.textContent.trim() === "展开").click();
    await settle();
    const expanded = { fields: qa(".hx-form-item").length, toggle: qa(".hx-inline").map((el) => el.textContent.trim()) };
    await fill("#app input[name='name']", "日报");
    q("#app .hx-primary").click();
    await settle();
    const searched = { count: searches.length, data: searches[0] };
    qa("#app .hx-btn").filter((el) => el.textContent.trim() === "重置").at(-1).click();
    await settle();
    const reset = {
      count: resets.length,
      data: resets[0],
      name: q("#app input[name='name']")?.value,
      port: q("#app input[name='port']")?.value,
    };
    out.search = { before, expanded, searched, reset };
    drop();

    // 3c. 旧 ProForm 隐藏字段不参与、无额外键；静态文本错误仍按旧行为
    const fields = [
      { key: "name", label: "项目名称", required: true },
      { key: "approver", label: "审批人", required: true, when: { field: "kind", equals: "approval" } },
    ];
    let stored = { name: "记录1" };
    const saves = [];
    mount(() =>
      h(U.HnProForm, {
        fields,
        read: async () => ({ ...stored }),
        save: async (data) => {
          saves.push({ ...data });
          stored = { ...data };
        },
        recordKey: "legacy",
      }),
    );
    await wait(() => q("#app input[name='name']")?.value === "记录1" && q(".hx-primary") && !q(".hx-primary").disabled, "legacy ProForm 初始载入");
    q(".hx-primary").click();
    await wait(() => q("[role=status]")?.textContent === "已保存并回读", "legacy ProForm 保存回读");
    await settle();
    out.proformLegacy = {
      saves: saves.map((item) => ({ ...item })),
      status: q("[role=status]")?.textContent || "",
      inputs: qa("#app .hx-schema input").length,
      resetLabel: qa(".hx-space .hx-btn").map((el) => el.textContent.trim()),
    };
    drop();
    return out;
  });
  {
    assert.equal(legacy.dynamic.afterFill.value, "交付");
    assert.deepEqual(legacy.dynamic.afterFill.keys, ["name"], "旧用法回写不新增键");
    assert.equal(legacy.dynamic.afterFill.errorCount, 0);
    assert.equal(legacy.dynamic.afterFill.inputs, 2);
    assert.equal(legacy.dynamic.afterFill.labelText.trim(), "项目名称 *");
    assert.deepEqual(legacy.dynamic.afterMove.keys, ["owner", "name"], "editable 上移字段");
    assert.equal(legacy.dynamic.afterMove.firstInput, "");
    assert.deepEqual(legacy.dynamic.afterRemove.keys, ["name"], "editable 移除字段");
    assert.equal(legacy.dynamic.afterRemove.inputs, 1);
    assert.deepEqual(legacy.dynamic.afterAdd, { added: 1, updates: 2 }, "添加字段只发 add，由宿主回写 fields");
    assert.equal(legacy.search.before.fields, 2, "SearchForm 默认只显示前 2 项");
    assert.equal(legacy.search.before.name, "月报");
    assert.equal(legacy.search.before.port, "8080");
    assert.deepEqual(legacy.search.before.expand, ["展开"]);
    assert.equal(legacy.search.expanded.fields, 4);
    assert.deepEqual(legacy.search.expanded.toggle, ["收起"]);
    assert.equal(legacy.search.searched.count, 1);
    assert.deepEqual(legacy.search.searched.data, { name: "日报!", port: 8080, mode: "a" }, "SearchForm 查询物化默认值并序列化");
    assert.equal(typeof legacy.search.searched.data.port, "number");
    assert.equal(legacy.search.reset.count, 1);
    assert.deepEqual(legacy.search.reset.data, { name: "月报", port: 8080, mode: "a" }, "SearchForm 重置回到 initial（含默认值）");
    assert.equal(legacy.search.reset.name, "月报");
    assert.deepEqual(legacy.proformLegacy.saves, [{ name: "记录1" }], "隐藏条件字段与空默认值不写入旧提交载荷");
    assert.equal(legacy.proformLegacy.status, "已保存并回读");
    assert.deepEqual(legacy.proformLegacy.resetLabel, ["保存", "重置"], "默认按钮文案保持旧值");
    console.log("PASS [legacy] 旧文本动态表单/可编辑字段/SearchForm/旧 ProForm 载荷兼容");
  }

  // ================================================================ 4. HnRepeatable
  const repeatable = await page.evaluate(async () => {
    const { U, h, ref, q, qa, mount, drop, settle, fill } = window.__gap;
    const out = {};
    // 4a. fields 渲染、min/max、稳定行键、逐行错误、事件
    const fields = [
      { key: "field", label: "字段", type: "select", options: ["path", "method"], defaultValue: "path", required: true },
      { key: "op", label: "运算符", type: "radio", options: ["等于", "包含"], defaultValue: "等于" },
      { key: "value", label: "值", required: true },
    ];
    const rows = ref([{ field: "path", op: "包含", value: "/a" }]);
    const events = { models: [], adds: [], removes: [] };
    window.__gap.repRows = rows;
    window.__gap.repEvents = events;
    mount(() =>
      h("div", { class: "rep-wrap" }, [
        h(U.HnRepeatable, {
          fields,
          modelValue: rows.value,
          min: 1,
          max: 2,
          title: "条件",
          rowTitle: "条件",
          addLabel: "添加条件",
          showErrors: true,
          "onUpdate:modelValue": (next) => {
            rows.value = next;
            events.models.push(next);
          },
          onAdd: (index, row) => events.adds.push([index, row]),
          onRemove: (index, row) => events.removes.push([index, row]),
        }),
        h("text", { class: "row-count" }, String(rows.value.length)),
      ]),
    );
    await settle();
    const initial = {
      title: q(".hx-repeatable-head .hx-heading")?.textContent || "",
      count: q(".hx-repeatable-count")?.textContent || "",
      rowTitle: q(".hx-repeatable-title")?.textContent || "",
      index: q(".hx-repeatable-index")?.textContent || "",
      addLabel: q(".hx-repeatable-add")?.textContent.trim() || "",
      addDisabled: q(".hx-repeatable-add")?.disabled,
      removeLabel: q(".hx-repeatable-remove")?.getAttribute("aria-label") || "",
      removeDisabled: q(".hx-repeatable-remove")?.disabled,
      value: q('.hx-repeatable-row [data-field="value"] input')?.value,
      selectText:
        q('.hx-repeatable-row [data-field="field"] .hx-form-select-value')?.textContent.trim() || "",
      checkedOp: q('.hx-repeatable-row [data-field="op"] [role="radio"][aria-checked="true"]')?.textContent.trim() || "",
      errors: qa(".hx-repeatable-row .hx-error").length,
      rowCount: qa(".hx-repeatable-row").length,
      tag: q(".hx-repeatable-add")?.tagName,
    };
    const firstRow = q(".hx-repeatable-row");
    q(".hx-repeatable-add").click();
    await settle();
    const afterAdd = {
      rowCount: qa(".hx-repeatable-row").length,
      titles: qa(".hx-repeatable-title").map((el) => el.textContent.trim()),
      indexes: qa(".hx-repeatable-index").map((el) => el.textContent.trim()),
      firstRowSame: q(".hx-repeatable-row") === firstRow,
      addDisabled: q(".hx-repeatable-add").disabled,
      removeLabels: qa(".hx-repeatable-remove").map((el) => el.getAttribute("aria-label")),
      removeDisabled: qa(".hx-repeatable-remove").map((el) => el.disabled),
      row2Errors: qa(".hx-repeatable-row")[1] ? qa(".hx-repeatable-row")[1].querySelectorAll(".hx-error").length : -1,
      row2ErrorText: qa(".hx-repeatable-row")[1]?.querySelector(".hx-error")?.textContent || "",
      newRow: { ...rows.value[1] },
      adds: events.adds.map(([index, row]) => [index, { ...row }]),
      models: events.models.length,
      countText: q(".row-count")?.textContent || "",
    };
    const row2 = qa(".hx-repeatable-row")[1];
    await fill(row2.querySelector('[data-field="value"] input'), "x");
    await settle();
    const row2Filled = {
      value: rows.value[1].value,
      errors: qa(".hx-repeatable-row")[1].querySelectorAll(".hx-error").length,
      domValue: qa(".hx-repeatable-row")[1].querySelector('[data-field="value"] input').value,
    };
    const secondRow = qa(".hx-repeatable-row")[1];
    q(".hx-repeatable-remove").click();
    await settle();
    const afterRemove = {
      rowCount: qa(".hx-repeatable-row").length,
      title: q(".hx-repeatable-title")?.textContent || "",
      index: q(".hx-repeatable-index")?.textContent || "",
      remainingSame: q(".hx-repeatable-row") === secondRow,
      addDisabled: q(".hx-repeatable-add").disabled,
      removeDisabled: q(".hx-repeatable-remove").disabled,
      value: rows.value[0].value,
      removes: events.removes.map(([index, row]) => [index, { ...row }]),
      countText: q(".row-count")?.textContent || "",
    };
    // 达到 max 后禁用添加；删除到 min 后禁用删除
    q(".hx-repeatable-add").click();
    await settle();
    const atMax = { rows: rows.value.length, addDisabled: q(".hx-repeatable-add").disabled };
    q(".hx-repeatable-add").click();
    await settle();
    const atMaxAfterClick = rows.value.length;
    qa(".hx-repeatable-remove")[1].click();
    await settle();
    const backToMin = { rows: rows.value.length, removeDisabled: q(".hx-repeatable-remove").disabled, addDisabled: q(".hx-repeatable-add").disabled };
    q(".hx-repeatable-remove").click();
    await settle();
    const minGuard = rows.value.length;
    out.main = { initial, afterAdd, row2Filled, afterRemove, atMax, atMaxAfterClick, backToMin, minGuard };
    drop();

    // 4b. 空态、min 错误、外部 errors 覆盖、行级 _row、validate
    const emptyRows = ref([]);
    const externalErrors = ref({});
    const validateCalls = [];
    const validate = (row, index) => {
      validateCalls.push(index);
      return row.value === "" ? { value: "第" + (index + 1) + "行本地校验" } : {};
    };
    mount(() =>
      h(U.HnRepeatable, {
        fields: [{ key: "value", label: "值", required: true }],
        modelValue: emptyRows.value,
        min: 1,
        max: 3,
        addLabel: "添加",
        emptyText: "还没有行",
        showErrors: true,
        errors: externalErrors.value,
        validate,
        "onUpdate:modelValue": (next) => {
          emptyRows.value = next;
        },
      }),
    );
    await settle();
    const empty = {
      emptyText: q(".hx-repeatable-empty")?.textContent.trim() || "",
      emptyShown: !!q(".hx-repeatable-empty"),
      minError: qa(".hx-error").map((el) => el.textContent.trim()),
      rows: qa(".hx-repeatable-row").length,
      addDisabled: q(".hx-repeatable-add")?.disabled,
    };
    q(".hx-repeatable-add").click();
    await settle();
    const added = {
      rows: qa(".hx-repeatable-row").length,
      emptyShown: !!q(".hx-repeatable-empty"),
      value: emptyRows.value[0]?.value,
      error: q(".hx-repeatable-row .hx-error")?.textContent || "",
      minErrorCount: qa(".hx-repeatable-limit-error").length,
    };
    externalErrors.value = { 0: { value: "服务端：值重复" } };
    await settle();
    const externalOverride = q(".hx-repeatable-row .hx-error")?.textContent || "";
    externalErrors.value = { 0: { _row: "整行错误" } };
    await settle();
    const rowLevel = {
      text: q(".hx-repeatable-row > .hx-error")?.textContent || "",
      invalidClass: q(".hx-repeatable-row")?.classList.contains("hx-form-item-invalid"),
      fieldErrors: qa(".hx-repeatable-row .hx-form-item .hx-error").length,
      fieldErrorText: qa(".hx-repeatable-row .hx-form-item .hx-error").map((el) => el.textContent),
    };
    externalErrors.value = {};
    await fill('.hx-repeatable-row [data-field="value"] input', "ok");
    await settle();
    const afterFill = {
      value: emptyRows.value[0].value,
      errorCount: qa(".hx-repeatable-row .hx-error").length,
      validateCalls: validateCalls.length,
    };
    out.emptyAndErrors = { empty, added, externalOverride, rowLevel, afterFill };
    drop();

    // 4c. row 作用域插槽 + id 行键稳定性 + defaultRow 工厂
    const slotRows = ref([
      { id: "first", name: "甲" },
      { id: "second", name: "乙" },
    ]);
    const factoryRows = [];
    mount(() =>
      h(
        U.HnRepeatable,
        {
          modelValue: slotRows.value,
          min: 0,
          addLabel: "加行",
          "onUpdate:modelValue": (next) => {
            slotRows.value = next;
          },
        },
        {
          row: (scope) =>
            h("div", { class: "custom-row" }, [
              h("input", {
                class: "custom-row-input",
                value: scope.row.name,
                onInput: (event) => scope.setValue({ ...scope.row, name: event.target.value }),
              }),
              h("text", { class: "custom-row-title" }, scope.title),
              h("text", { class: "custom-row-error" }, (scope.errors && scope.errors.name) || ""),
              h("button", { class: "custom-row-remove", onClick: () => scope.remove() }, "删"),
            ]),
        },
      ),
    );
    await settle();
    const slotInitial = {
      rows: qa(".custom-row").length,
      titles: qa(".custom-row-title").map((el) => el.textContent.trim()),
      inputs: qa(".custom-row-input").map((el) => el.value),
      dynamicForms: qa(".hx-repeatable-row .hx-schema").length,
    };
    const firstCustom = q(".custom-row");
    await fill(qa(".custom-row-input")[0], "丙");
    await settle();
    const slotEdited = { first: { ...slotRows.value[0] }, dom: qa(".custom-row-input")[0].value };
    qa(".custom-row-remove")[1].click();
    await settle();
    const slotRemoved = {
      rows: slotRows.value.map((row) => row.id),
      domRows: qa(".custom-row").length,
      firstSame: q(".custom-row") === firstCustom,
    };
    slotRows.value = [
      { id: "first", name: "丙" },
      { id: "third", name: "丁" },
    ];
    await settle();
    const slotReplaced = {
      domRows: qa(".custom-row").length,
      titles: qa(".custom-row-title").map((el) => el.textContent.trim()),
      firstSame: q(".custom-row") === firstCustom,
    };
    drop();

    // defaultRow 工厂
    mount(() =>
      h(U.HnRepeatable, {
        fields: [{ key: "name", label: "名称" }],
        modelValue: factoryRows,
        defaultRow: () => ({ name: "工厂行" }),
        addLabel: "工厂添加",
        "onUpdate:modelValue": (next) => {
          factoryRows.splice(0, factoryRows.length, ...next);
        },
      }),
    );
    await settle();
    // 直接用普通数组不触发渲染时，至少验证事件载荷
    let emitted = null;
    mount(() =>
      h(U.HnRepeatable, {
        fields: [{ key: "name", label: "名称" }],
        modelValue: [],
        defaultRow: () => ({ name: "工厂行" }),
        addLabel: "工厂添加",
        "onUpdate:modelValue": (next) => {
          emitted = next;
        },
      }),
    );
    await settle();
    q(".hx-repeatable-add").click();
    await settle();
    out.slot = { slotInitial, slotEdited, slotRemoved, slotReplaced, factory: emitted ? { ...emitted[0] } : null };
    drop();
    return out;
  });
  {
    const r = repeatable.main;
    assert.equal(r.initial.title, "条件");
    assert.equal(r.initial.count, "1 行");
    assert.equal(r.initial.rowTitle, "条件 1");
    assert.equal(r.initial.index, "1");
    assert.equal(r.initial.addLabel, "添加条件");
    assert.equal(r.initial.tag, "BUTTON", "添加/删除使用原生 button，可键盘激活");
    assert.equal(r.initial.addDisabled, false);
    assert.equal(r.initial.removeLabel, "删除第 1 行", "删除按钮有可访问名称");
    assert.equal(r.initial.removeDisabled, true, "min=1 时首行删除禁用");
    assert.equal(r.initial.value, "/a");
    assert.equal(r.initial.selectText, "path");
    assert.equal(r.initial.checkedOp, "包含");
    assert.equal(r.initial.errors, 0);
    assert.equal(r.afterAdd.rowCount, 2);
    assert.deepEqual(r.afterAdd.titles, ["条件 1", "条件 2"], "行号/标题随增删更新");
    assert.deepEqual(r.afterAdd.indexes, ["1", "2"]);
    assert.equal(r.afterAdd.firstRowSame, true, "新增行不重建已有行");
    assert.equal(r.afterAdd.addDisabled, true, "达到 max 禁用添加");
    assert.deepEqual(r.afterAdd.removeLabels, ["删除第 1 行", "删除第 2 行"]);
    assert.deepEqual(r.afterAdd.removeDisabled, [false, false]);
    assert.equal(r.afterAdd.row2Errors, 1);
    assert.equal(r.afterAdd.row2ErrorText, "值不能为空", "新行必填错误逐行可见");
    assert.deepEqual(r.afterAdd.newRow, { field: "path", op: "等于", value: "" }, "新行按字段默认值生成");
    assert.equal(r.afterAdd.adds.length, 1);
    assert.equal(r.afterAdd.adds[0][0], 1);
    assert.equal(r.afterAdd.models, 1);
    assert.equal(r.afterAdd.countText, "2");
    assert.equal(r.row2Filled.value, "x");
    assert.equal(r.row2Filled.errors, 0, "补齐后逐行错误消失");
    assert.equal(r.row2Filled.domValue, "x");
    assert.equal(r.afterRemove.rowCount, 1);
    assert.equal(r.afterRemove.title, "条件 1");
    assert.equal(r.afterRemove.index, "1", "删除后剩余行重新编号");
    assert.equal(r.afterRemove.remainingSame, true, "删除首行不重建剩余行");
    assert.equal(r.afterRemove.addDisabled, false);
    assert.equal(r.afterRemove.removeDisabled, true, "回到 min 禁用删除");
    assert.equal(r.afterRemove.value, "x", "剩余行保留编辑值");
    assert.equal(r.afterRemove.removes[0][0], 0);
    assert.equal(r.afterRemove.countText, "1");
    assert.deepEqual(r.atMax, { rows: 2, addDisabled: true });
    assert.equal(r.atMaxAfterClick, 2, "max 处添加点击无效");
    assert.deepEqual(r.backToMin, { rows: 1, removeDisabled: true, addDisabled: false });
    assert.equal(r.minGuard, 1, "min 处删除点击无效");
    const e = repeatable.emptyAndErrors;
    assert.equal(e.empty.emptyShown, true);
    assert.equal(e.empty.emptyText, "还没有行");
    assert.ok(e.empty.minError.includes("至少需要 1 行"), "空列表低于 min 且 showErrors 时提示");
    assert.equal(e.empty.addDisabled, false);
    assert.equal(e.added.rows, 1);
    assert.equal(e.added.emptyShown, false);
    assert.equal(e.added.value, "");
    assert.equal(e.added.error, "第1行本地校验", "行级 validate 错误逐行显示");
    assert.equal(e.added.minErrorCount, 0);
    assert.equal(e.externalOverride, "服务端：值重复", "外部 errors 覆盖同名本地错误");
    assert.equal(e.rowLevel.text, "整行错误", "_row 显示为行级错误");
    assert.equal(e.rowLevel.invalidClass, true);
    assert.equal(e.rowLevel.fieldErrors, 1, "行级错误与字段级 validate 错误可同时显示");
    assert.deepEqual(e.rowLevel.fieldErrorText, ["第1行本地校验"]);
    assert.equal(e.afterFill.value, "ok");
    assert.equal(e.afterFill.errorCount, 0);
    assert.ok(e.afterFill.validateCalls >= 3);
    const s = repeatable.slot;
    assert.equal(s.slotInitial.rows, 2);
    assert.deepEqual(s.slotInitial.titles, ["第 1 行", "第 2 行"]);
    assert.deepEqual(s.slotInitial.inputs, ["甲", "乙"]);
    assert.equal(s.slotInitial.dynamicForms, 0, "row 插槽替换默认字段渲染");
    assert.equal(s.slotEdited.first.name, "丙", "row 插槽 setValue 写回行");
    assert.equal(s.slotEdited.dom, "丙");
    assert.deepEqual(s.slotRemoved.rows, ["first"], "row 插槽 remove 回调删除对应行");
    assert.equal(s.slotRemoved.domRows, 1);
    assert.equal(s.slotRemoved.firstSame, true, "id 行键在删除其它行时保持稳定");
    assert.equal(s.slotReplaced.domRows, 2);
    assert.deepEqual(s.slotReplaced.titles, ["第 1 行", "第 2 行"]);
    assert.equal(s.slotReplaced.firstSame, true, "外部替换行数组时按 id 复用首行");
    assert.deepEqual(s.factory, { name: "工厂行" }, "defaultRow 工厂生成新行");
    console.log("PASS [repeatable] 增删行/min-max/稳定键/逐行错误/外部 errors/row 插槽/空态");
  }

  // ---------------------------------------------------------------- 4d. 键盘可达（真实 Enter/Space）
  await page.evaluate(() => {
    const { U, h, ref, mount, settle } = window.__gap;
    const kbRows = ref([{ value: "一" }]);
    window.__gap.kbCount = () => kbRows.value.length;
    mount(() =>
      h(U.HnRepeatable, {
        fields: [{ key: "value", label: "值", required: true }],
        modelValue: kbRows.value,
        min: 0,
        max: 2,
        addLabel: "键盘添加",
        "onUpdate:modelValue": (next) => {
          kbRows.value = next;
        },
      }),
    );
  });
  await page.waitForTimeout(80);
  const addButton = page.getByRole("button", { name: "键盘添加", exact: true });
  await addButton.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => window.__gap.kbCount() === 2);
  assert.equal(await page.evaluate(() => window.__gap.kbCount()), 2, "Enter 激活添加按钮");
  const removeButton = page.getByRole("button", { name: "删除第 2 行", exact: true });
  await removeButton.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => window.__gap.kbCount() === 1);
  assert.equal(await page.evaluate(() => window.__gap.kbCount()), 1, "Enter 激活删除按钮");
  await addButton.focus();
  await page.keyboard.press("Space");
  await page.waitForFunction(() => window.__gap.kbCount() === 2);
  assert.equal(await page.evaluate(() => window.__gap.kbCount()), 2, "Space 激活添加按钮");
  assert.equal(await removeButton.count(), 1, "删除按钮可通过可访问名称定位");
  console.log("PASS [repeatable] 键盘 Enter/Space 增删行与可访问名称");

  // ================================================================ 5. HnProForm
  const proform = await page.evaluate(async () => {
    const { U, h, ref, q, qa, mount, drop, wait, settle, fill } = window.__gap;
    const out = {};
    const defer = () => {
      let done;
      const promise = new Promise((resolve) => (done = resolve));
      return { promise, done };
    };
    const buttonLabels = () => qa(".hx-form-actions .hx-btn").map((el) => el.textContent.trim());

    // 5a. 提交锁 / 提交中禁用 / 保存后回读 / 重置 / 无效提交
    {
      const fields = [
        { key: "name", label: "项目名称", required: true },
        { key: "port", label: "端口", type: "number", defaultValue: 8080 },
        { key: "tls", label: "TLS", type: "switch", defaultValue: true },
      ];
      let stored = { name: "周报", port: 8080, tls: true };
      const saves = [];
      let reads = 0;
      const gate = defer();
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const save = async (data) => {
        saves.push(data);
        await gate.promise;
        stored = { ...data, name: data.name + "·回读" };
      };
      mount(() => h(U.HnProForm, { fields, read, save, recordKey: "lock" }));
      await wait(() => q('#app input[name="name"]')?.value === "周报" && q(".hx-primary") && !q(".hx-primary").disabled && q(".hx-primary").textContent.trim() === "保存", "5a 初始载入");
      await fill('#app input[name="name"]', "草稿");
      const saveBtn = q(".hx-primary");
      saveBtn.click();
      await wait(() => saves.length === 1, "5a 保存开始");
      await settle();
      const whileBusy = {
        label: q(".hx-primary").textContent.trim(),
        disabled: q(".hx-primary").disabled,
        inputDisabled: q('#app input[name="name"]').disabled,
        resetDisabled: qa(".hx-form-actions .hx-btn").find((el) => el.textContent.trim() === "重置")?.disabled,
      };
      q(".hx-primary").click();
      await window.__gap.tick(20);
      const savesWhileBusy = saves.length;
      gate.done();
      await wait(() => q("[role=status]")?.textContent === "已保存并回读", "5a 回读完成");
      await settle();
      const after = {
        name: q('#app input[name="name"]').value,
        saves: saves.map((item) => ({ ...item })),
        reads,
        status: q("[role=status]").textContent,
        text: q("#app").innerText,
      };
      await fill('#app input[name="name"]', "临时");
      qa(".hx-form-actions .hx-btn").find((el) => el.textContent.trim() === "重置").click();
      await wait(() => q('#app input[name="name"]').value === "草稿·回读", "5a 重置恢复回读基线");
      await settle();
      const afterReset = {
        name: q('#app input[name="name"]').value,
        status: q("[role=status]")?.textContent || "",
        saves: saves.length,
      };
      await fill('#app input[name="name"]', "   ");
      q(".hx-primary").click();
      await settle();
      const invalid = {
        saves: saves.length,
        error: q('[data-field="name"] .hx-error')?.textContent || "",
        status: q("[role=status]")?.textContent || "",
      };
      out.lock = { whileBusy, savesWhileBusy, after, afterReset, invalid };
      drop();
    }

    // 5b. 保存失败保留草稿与输入；重试成功
    {
      const fields = [{ key: "name", label: "项目名称", required: true }];
      let stored = { name: "基线" };
      const saves = [];
      let fail = true;
      const read = async () => ({ ...stored });
      const save = async (data) => {
        saves.push({ ...data });
        if (fail) throw new Error("模拟离线");
        stored = { ...data };
      };
      mount(() => h(U.HnProForm, { fields, read, save, recordKey: "fail" }));
      await wait(() => q('#app input[name="name"]')?.value === "基线" && q(".hx-primary") && !q(".hx-primary").disabled, "5b 初始");
      await fill('#app input[name="name"]', "失败草稿");
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "保存失败，草稿已保留", "5b 失败提示");
      await settle();
      const failed = {
        name: q('#app input[name="name"]').value,
        status: q("[role=status]").textContent,
        disabled: q(".hx-primary").disabled,
        saveCount: saves.length,
      };
      fail = false;
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "已保存并回读", "5b 重试成功");
      await settle();
      out.failure = {
        failed,
        retried: {
          name: q('#app input[name="name"]').value,
          status: q("[role=status]").textContent,
          saves: saves.length,
          second: { ...saves[1] },
        },
      };
      drop();
    }

    // 5c. validate 返回 { message, fields } 回填；编辑字段清除；旧字符串返回值；save 抛结构化错误
    {
      const fields = [
        { key: "name", label: "名称", required: true },
        { key: "code", label: "编码", required: true },
      ];
      let stored = { name: "A", code: "B" };
      let mode = "fields";
      const saves = [];
      const read = async () => ({ ...stored });
      const validate = async () => {
        if (mode === "fields") return { message: "服务端校验未通过", fields: { code: "编码已被占用" } };
        if (mode === "string") return "表单级拒绝";
        return "";
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      mount(() => h(U.HnProForm, { fields, read, save, validate, recordKey: "validate" }));
      await wait(() => q('#app input[name="name"]')?.value === "A" && q(".hx-primary") && !q(".hx-primary").disabled, "5c 初始");
      await fill('#app input[name="name"]', "新名称");
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "服务端校验未通过" && q('[data-field="code"] .hx-error')?.textContent === "编码已被占用", "5c 字段错误回填");
      await settle();
      const rejected = {
        saves: saves.length,
        status: q("[role=status]").textContent,
        name: q('#app input[name="name"]').value,
        codeError: q('[data-field="code"] .hx-error').textContent,
        canSave: !q(".hx-primary").disabled,
      };
      await fill('#app input[name="code"]', "C");
      await wait(() => !q('[data-field="code"] .hx-error'), "5c 编辑后清除回填错误");
      mode = "string";
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "表单级拒绝", "5c 旧字符串校验");
      await settle();
      const legacyRejected = { saves: saves.length, status: q("[role=status]").textContent };
      mode = "ok";
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "已保存并回读", "5c 通过后保存回读");
      await settle();
      out.validation = {
        rejected,
        legacyRejected,
        saved: {
          saves: saves.map((item) => ({ ...item })),
          name: q('#app input[name="name"]').value,
          status: q("[role=status]").textContent,
        },
      };
      drop();
    }
    {
      const fields = [{ key: "name", label: "名称", required: true }];
      const save = async () => {
        throw { fields: { name: "服务端名称冲突" } };
      };
      mount(() => h(U.HnProForm, { fields, read: async () => ({ name: "原值" }), save, recordKey: "save-fields" }));
      await wait(() => q('#app input[name="name"]')?.value === "原值" && q(".hx-primary") && !q(".hx-primary").disabled, "5c2 初始");
      await fill('#app input[name="name"]', "草稿");
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "保存失败，草稿已保留" && q('[data-field="name"] .hx-error')?.textContent === "服务端名称冲突", "5c2 结构化保存失败回填");
      await settle();
      out.saveFields = {
        name: q('#app input[name="name"]').value,
        error: q('[data-field="name"] .hx-error').textContent,
        status: q("[role=status]").textContent,
      };
      drop();
    }

    // 5d. serverErrors 回填与编辑清除、宿主更新错误
    {
      const fields = [
        { key: "name", label: "名称", required: true },
        { key: "memo", label: "备注" },
      ];
      const serverErrors = ref({ name: "名称已存在" });
      const stored = { name: "旧名称", memo: "" };
      mount(() =>
        h(U.HnProForm, {
          fields,
          read: async () => ({ ...stored }),
          save: async (data) => {
            Object.assign(stored, data);
          },
          serverErrors: serverErrors.value,
          recordKey: "server-errors",
        }),
      );
      await wait(() => q('#app input[name="name"]')?.value === "旧名称" && q(".hx-primary") && !q(".hx-primary").disabled, "5d 初始");
      await wait(() => q('[data-field="name"] .hx-error')?.textContent === "名称已存在", "5d 服务端错误显示");
      await fill('#app input[name="name"]', "新名称");
      await wait(() => !q('[data-field="name"] .hx-error'), "5d 编辑字段清除服务端错误");
      serverErrors.value = { memo: "备注不合规" };
      await wait(() => q('[data-field="memo"] .hx-error')?.textContent === "备注不合规", "5d 宿主更新服务端错误");
      await settle();
      out.serverErrors = {
        name: q('#app input[name="name"]').value,
        memoError: q('[data-field="memo"] .hx-error').textContent,
        nameErrorCount: qa('[data-field="name"] .hx-error').length,
      };
      drop();
    }

    // 5e. 自定义文案 / cancelable / actions 与 field 插槽透传 / 载入中文案
    {
      const fields = [
        { key: "name", label: "名称", defaultValue: "初始" },
        { key: "seg", label: "自定义字段", type: "custom", defaultValue: "甲" },
      ];
      const gate = defer();
      let cancelled = 0;
      let saved = null;
      mount(() =>
        h(
          U.HnProForm,
          {
            fields,
            read: async () => {
              await gate.promise;
              return { name: "初始", seg: "甲" };
            },
            save: async (data) => {
              saved = data;
            },
            submitLabel: "提交",
            savingLabel: "提交中",
            resetLabel: "还原",
            loadingLabel: "载入中",
            readLabel: "重试读取",
            cancelLabel: "关闭",
            cancelable: true,
            onCancel: () => cancelled++,
          },
          {
            field: (scope) =>
              h(
                "button",
                { class: "slot-widget", onClick: () => scope.setValue("乙") },
                "slot:" + String(scope.value) + ":" + (scope.error || ""),
              ),
            actions: (scope) =>
              h(
                "button",
                { class: "extra-action", onClick: () => scope.reset() },
                "额外动作:" + String(scope.busy),
              ),
          },
        ),
      );
      await settle();
      const loading = {
        label: q(".hx-pro-form > .hx-btn")?.textContent.trim() || "",
        disabled: q(".hx-pro-form > .hx-btn")?.disabled,
        saveVisible: !!q(".hx-primary"),
      };
      gate.done();
      await wait(() => q(".hx-primary") && q(".hx-primary").textContent.trim() === "提交" && !q(".hx-primary").disabled, "5e 载入完成");
      await settle();
      const ready = {
        buttons: buttonLabels(),
        widget: q(".slot-widget")?.textContent || "",
        action: q(".extra-action")?.textContent || "",
        inputValue: q('#app input[name="name"]').value,
      };
      q(".slot-widget").click();
      await settle();
      const afterSlot = { widget: q(".slot-widget").textContent };
      qa(".hx-form-actions .hx-btn").find((el) => el.textContent.trim() === "关闭").click();
      await settle();
      const cancelledCount = cancelled;
      q(".extra-action").click();
      await settle();
      const afterResetByAction = { widget: q(".slot-widget").textContent };
      q(".slot-widget").click();
      await settle();
      q(".hx-primary").click();
      await wait(() => q("[role=status]")?.textContent === "已保存并回读", "5e 保存回读");
      await settle();
      out.labels = {
        loading,
        ready,
        afterSlot,
        cancelledCount,
        afterResetByAction,
        saved: saved ? { ...saved } : null,
        status: q("[role=status]")?.textContent || "",
      };
      drop();
    }

    // 5f. 默认/隐藏重置/读取失败/readLabel/showCancel
    {
      const fields = [{ key: "name", label: "名称" }];
      let failRead = true;
      let stored = { name: "回读值" };
      const read = async () => {
        if (failRead) throw new Error("read fail");
        return { ...stored };
      };
      mount(() => h(U.HnProForm, { fields, read, save: async (data) => (stored = { ...data }), recordKey: "labels" }));
      await wait(() => q("[role=status]")?.textContent === "读取失败，请重试", "5f 读取失败");
      const failedRead = {
        label: q(".hx-pro-form > .hx-btn")?.textContent.trim() || "",
        disabled: q(".hx-pro-form > .hx-btn")?.disabled,
        status: q("[role=status]").textContent,
      };
      failRead = false;
      q(".hx-pro-form > .hx-btn").click();
      await wait(() => q('#app input[name="name"]')?.value === "回读值" && q(".hx-primary")?.textContent.trim() === "保存", "5f 重新读取成功");
      await settle();
      const defaults = { buttons: buttonLabels() };
      drop();
      mount(() =>
        h(U.HnProForm, {
          fields,
          read: async () => ({ name: "隐藏重置" }),
          save: async () => {},
          hideReset: true,
          showCancel: true,
        }),
      );
      await wait(() => q('#app input[name="name"]')?.value === "隐藏重置" && q(".hx-primary") && !q(".hx-primary").disabled, "5f 隐藏重置载入");
      await settle();
      const hidden = {
        buttons: buttonLabels(),
        resetCount: buttonLabels().filter((label) => label === "重置").length,
        cancelCount: buttonLabels().filter((label) => label === "取消").length,
      };
      out.defaults = { failedRead, defaults, hidden };
      drop();
    }
    return out;
  });
  {
    const lock = proform.lock;
    assert.equal(lock.whileBusy.label, "保存中", "提交中按钮显示 savingLabel");
    assert.equal(lock.whileBusy.disabled, true, "提交中保存按钮禁用");
    assert.equal(lock.whileBusy.inputDisabled, true, "提交中字段禁用");
    assert.equal(lock.whileBusy.resetDisabled, true, "提交中重置禁用");
    assert.equal(lock.savesWhileBusy, 1, "提交中重复点击不会重复保存");
    assert.equal(lock.after.name, "草稿·回读", "保存成功后回读并回填");
    assert.equal(lock.after.status, "已保存并回读");
    assert.equal(lock.after.reads, 2, "保存成功后回读一次");
    assert.deepEqual(lock.after.saves, [{ name: "草稿", port: 8080, tls: true }], "保存载荷物化显式默认值并保持类型");
    assert.equal(lock.afterReset.name, "草稿·回读", "重置恢复回读基线");
    assert.equal(lock.afterReset.status, "", "重置清除成功提示");
    assert.equal(lock.afterReset.saves, 1);
    assert.deepEqual(lock.invalid, { saves: 1, error: "项目名称不能为空", status: "" }, "无效表单禁止保存并显示字段错误");
    assert.equal(proform.failure.failed.name, "失败草稿", "保存失败保留输入");
    assert.equal(proform.failure.failed.status, "保存失败，草稿已保留");
    assert.equal(proform.failure.failed.disabled, false, "失败后恢复可提交");
    assert.equal(proform.failure.failed.saveCount, 1);
    assert.equal(proform.failure.retried.name, "失败草稿");
    assert.equal(proform.failure.retried.status, "已保存并回读");
    assert.deepEqual(proform.failure.retried.second, { name: "失败草稿" });
    const v = proform.validation;
    assert.equal(v.rejected.saves, 0, "validate 回填字段错误时不保存");
    assert.equal(v.rejected.status, "服务端校验未通过");
    assert.equal(v.rejected.name, "新名称", "校验拒绝保留输入");
    assert.equal(v.rejected.codeError, "编码已被占用");
    assert.equal(v.rejected.canSave, true);
    assert.equal(v.legacyRejected.saves, 0, "旧字符串 validate 继续阻止保存");
    assert.equal(v.legacyRejected.status, "表单级拒绝");
    assert.deepEqual(v.saved.saves, [{ name: "新名称", code: "C" }]);
    assert.equal(v.saved.status, "已保存并回读");
    assert.deepEqual(proform.saveFields, { name: "草稿", error: "服务端名称冲突", status: "保存失败，草稿已保留" }, "save 抛结构化错误回填字段且保留草稿");
    assert.deepEqual(proform.serverErrors, { name: "新名称", memoError: "备注不合规", nameErrorCount: 0 }, "serverErrors 回填、编辑清除、宿主更新");
    const labels = proform.labels;
    assert.deepEqual(labels.loading, { label: "载入中", disabled: true, saveVisible: false });
    assert.deepEqual(labels.ready.buttons, ["提交", "还原", "关闭"], "自定义按钮文案与顺序（保存/重置/取消）");
    assert.equal(labels.ready.widget, "slot:甲:", "ProForm 透传 #field 插槽并携带 setValue/error");
    assert.equal(labels.ready.action, "额外动作:false", "actions 插槽获得 busy 状态");
    assert.equal(labels.ready.inputValue, "初始");
    assert.equal(labels.afterSlot.widget, "slot:乙:", "透传插槽 setValue 写回 ProForm 模型");
    assert.equal(labels.cancelledCount, 1, "取消按钮发出 cancel 事件");
    assert.equal(labels.afterResetByAction.widget, "slot:甲:", "actions 插槽 reset 恢复初值");
    assert.deepEqual(labels.saved, { name: "初始", seg: "乙" }, "自定义字段值随保存提交");
    assert.equal(labels.status, "已保存并回读");
    const d = proform.defaults;
    assert.deepEqual(d.failedRead, { label: "重新读取", disabled: false, status: "读取失败，请重试" }, "读取失败保留旧 default 文案与重试按钮");
    assert.deepEqual(d.defaults.buttons, ["保存", "重置"], "默认按钮文案保持旧值");
    assert.deepEqual(d.hidden.buttons, ["保存", "取消"], "hideReset 隐藏重置、showCancel 显示取消");
    assert.equal(d.hidden.resetCount, 0);
    assert.equal(d.hidden.cancelCount, 1);
    console.log("PASS [proform] 提交锁/失败保留/回读/重置/validate 回填/serverErrors/文案/取消/插槽");
  }

  // ================================================================ 6. 1440 / 390 布局不溢出
  await page.evaluate(() => {
    const { U, h, ref, mount, settle } = window.__gap;
    const fields = [
      { key: "a", label: "字段 A", group: "g" },
      { key: "b", label: "字段 B", group: "g" },
      { key: "c", label: "字段 C", group: "g", span: "full" },
      { key: "d", label: "字段 D", group: "g" },
      { key: "e", label: "字段 E", group: "g" },
      { key: "f", label: "很长的字段标签用于检查换行与溢出", group: "g", placeholder: "长占位符", hint: "以 390 宽度检查提示文字与控件不会撑破容器" },
    ];
    const rows = ref([
      { name: "第一行", extra: "包含一段较长但仍应换行的中文说明文本用于检查溢出" },
      { name: "第二行", extra: "y" },
    ]);
    const rowFields = [
      { key: "name", label: "名称" },
      { key: "extra", label: "附加" },
    ];
    window.__gap.layoutRows = rows;
    mount(() =>
      h("div", { class: "layout-wrap", style: "max-width:760px;margin:0 auto;padding:12px;box-sizing:border-box;" }, [
        h(U.HnDynamicForm, {
          fields,
          modelValue: { a: "1", b: "2", c: "3", d: "4", e: "5", f: "6" },
          columns: 2,
          groups: [{ key: "g", title: "两列表单" }],
        }),
        h(U.HnRepeatable, {
          fields: rowFields,
          modelValue: rows.value,
          columns: 2,
          title: "重复行",
          addLabel: "添加行",
          rowTitle: "行",
          "onUpdate:modelValue": (next) => {
            rows.value = next;
          },
        }),
      ]),
    );
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(120);
  const wide = await page.evaluate(() => {
    const q = (selector) => document.querySelector(selector);
    const qa = (selector) => [...document.querySelectorAll(selector)];
    const rect = (el) => {
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
    };
    const grid = q(".layout-wrap .hx-form-grid");
    const rowGrid = q(".layout-wrap .hx-repeatable-row .hx-form-grid");
    const wrap = q(".layout-wrap");
    return {
      vw: innerWidth,
      columns: getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length,
      rowColumns: getComputedStyle(rowGrid).gridTemplateColumns.split(" ").filter(Boolean).length,
      a: rect(q('[data-field="a"]')),
      b: rect(q('[data-field="b"]')),
      c: rect(q('[data-field="c"]')),
      d: rect(q('[data-field="d"]')),
      rowFields: [...q(".layout-wrap .hx-repeatable-row").querySelectorAll(".hx-form-item")].map(rect),
      scroll: document.documentElement.scrollWidth,
      wrap: { scroll: wrap.scrollWidth, client: wrap.clientWidth },
    };
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);
  const narrow = await page.evaluate(() => {
    const q = (selector) => document.querySelector(selector);
    const qa = (selector) => [...document.querySelectorAll(selector)];
    const rect = (el) => {
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
    };
    const grid = q(".layout-wrap .hx-form-grid");
    const wrap = q(".layout-wrap");
    const addBtn = q(".layout-wrap .hx-repeatable-add");
    const removeBtn = q(".layout-wrap .hx-repeatable-remove");
    return {
      vw: innerWidth,
      columns: getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length,
      a: rect(q('[data-field="a"]')),
      b: rect(q('[data-field="b"]')),
      c: rect(q('[data-field="c"]')),
      d: rect(q('[data-field="d"]')),
      f: rect(q('[data-field="f"]')),
      items: qa(".layout-wrap .hx-form-item").map(rect),
      rowFields: [...q(".layout-wrap .hx-repeatable-row").querySelectorAll(".hx-form-item")].map(rect),
      rows: qa(".layout-wrap .hx-repeatable-row").map(rect),
      scroll: document.documentElement.scrollWidth,
      wrap: { scroll: wrap.scrollWidth, client: wrap.clientWidth },
      form: { scroll: q(".layout-wrap .hx-form").scrollWidth, client: q(".layout-wrap .hx-form").clientWidth },
      repeatable: { scroll: q(".layout-wrap .hx-repeatable").scrollWidth, client: q(".layout-wrap .hx-repeatable").clientWidth },
      add: rect(addBtn),
      addVisible: addBtn.getBoundingClientRect().width > 0,
      remove: rect(removeBtn),
      removeHeight: Math.round(removeBtn.getBoundingClientRect().height),
      addHeight: Math.round(addBtn.getBoundingClientRect().height),
    };
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  {
    assert.equal(wide.columns, 2, "1440 宽度两列");
    assert.equal(wide.rowColumns, 2, "重复行内两列");
    assert.equal(wide.a.top, wide.b.top, "1440 宽度 A/B 同行");
    assert.ok(wide.c.width > wide.a.width, "全宽字段跨两列");
    assert.equal(wide.d.left, wide.a.left, "换行后 D 回到首列");
    assert.ok(wide.d.top > wide.a.top);
    assert.equal(wide.rowFields[0].top, wide.rowFields[1].top, "重复行字段在宽屏并排");
    assert.ok(wide.scroll <= 1440);
    assert.ok(wide.wrap.scroll <= wide.wrap.client);
    assert.equal(narrow.columns, 1, "390 宽度折叠为单列");
    assert.ok(narrow.b.top > narrow.a.top, "390 宽度字段纵向堆叠");
    assert.ok(narrow.d.top > narrow.c.top);
    assert.ok(narrow.c.width <= narrow.vw);
    assert.ok(narrow.f.right <= narrow.vw, "390 宽度长标签字段不溢出");
    assert.ok(narrow.rowFields[1].top > narrow.rowFields[0].top, "390 宽度行内字段纵向堆叠");
    for (const item of narrow.items) {
      assert.ok(item.left >= 0 && item.right <= narrow.vw, "390 宽度字段不超出视口: " + JSON.stringify(item));
    }
    for (const row of narrow.rows) assert.ok(row.right <= narrow.vw);
    assert.ok(narrow.scroll <= 390, "390 宽度页面无横向滚动: " + narrow.scroll);
    assert.ok(narrow.wrap.scroll <= narrow.wrap.client, "390 宽度容器不横向溢出");
    assert.ok(narrow.form.scroll <= narrow.form.client, "390 宽度表单不横向溢出");
    assert.ok(narrow.repeatable.scroll <= narrow.repeatable.client, "390 宽度重复行不横向溢出");
    assert.equal(narrow.addVisible, true);
    assert.ok(narrow.add.right <= 390);
    assert.ok(narrow.remove.right <= 390);
    assert.ok(narrow.addHeight >= 44, "390 宽度添加按钮触控高度 >= 44");
    assert.ok(narrow.removeHeight >= 44, "390 宽度删除按钮触控高度 >= 44");
    console.log("PASS [layout] 1440 两列/390 单列无溢出与触控高度");
  }

  assert.deepEqual(errors, [], "页面运行错误: " + errors.join(" | "));
  console.log(
    "Gap forms (VUNO-03/04) " +
      mode +
      " harness passed: typed fields, Repeatable, ProForm, legacy, 390 layout",
  );
  await page.close();
} finally {
  await browser.close();
}
