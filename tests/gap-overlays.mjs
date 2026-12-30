// VUNO-07 浮层契约与 Toast 反馈回归：HnDialog / HnDrawer / HnPopconfirm / HnToast。
//
// 独立 Vite + Playwright 夹具：用 Vite 把四个 SFC 源码与 Vue 运行时装进一个 IIFE 探针页
// （不写 lab/dist、不依赖已安装包产物，不改动构建输出），样式由 sass 编译 theme + style.scss，
// 若 style.scss 尚未 @use gap-overlays 则追加 _gap-overlays.scss，保证接线前后都能验证同一套规则。
// 运行：在 lab 目录执行 `node tests/gap-overlays.mjs`。浏览器默认 Chrome，可用 HN_BROWSER 覆盖。
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import vue from "@vitejs/plugin-vue";
import * as sass from "sass";
import { chromium } from "playwright-core";
import { webTags } from "../build/web-tags.mjs";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const componentsDir = resolve(lab, "packages/components");
const fileUrl = (name) => JSON.stringify(resolve(componentsDir, name).replace(/\\/g, "/"));

// ---------------------------------------------------------------- 夹具源码（Vite 构建）
const FIXTURE = `
import { createApp, h, ref } from "vue";
import HnDialog from ${fileUrl("HnDialog.vue")};
import HnDrawer from ${fileUrl("HnDrawer.vue")};
import HnPopconfirm from ${fileUrl("HnPopconfirm.vue")};
import HnToast from ${fileUrl("HnToast.vue")};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let app = null;
const fx = {
  state: {},
  events: null,
  resolveGate() {},
  resolveBefore() {},
  resolveConfirm() {},
  rejectConfirm() {},
  mount(mode) {
    if (app) { app.unmount(); app = null; }
    let built;
    if (mode === "dialog") built = makeDialog();
    else if (mode === "drawer") built = makeDrawer();
    else if (mode === "popconfirm") built = makePopconfirm();
    else if (mode === "toast") built = makeToast();
    else throw new Error("unknown fixture mode: " + mode);
    app = createApp({ render: built.render });
    app.mount("#app");
    fx.state = built.state;
    fx.events = built.state.events;
  },
  unmount() {
    if (app) { app.unmount(); app = null; }
    fx.state = {};
  },
};
window.__fx = fx;

function makeDialog() {
  const events = ref([]);
  const log = (name) => { events.value = [...events.value, name]; };
  const open = ref(false);
  const nested = ref(false);
  const size = ref("md");
  const showClose = ref(true);
  const closeOnBackdrop = ref(true);
  const closeOnEsc = ref(true);
  const confirmDisabled = ref(false);
  const customActions = ref(false);
  const locked = ref(false);
  const confirming = ref(false);
  const footer = ref(false);
  const advanced = ref(true);
  const guardMode = ref("none");
  const errorProp = ref("");
  const confirmLabel = ref(undefined);
  const cancelLabel = ref(undefined);
  const draft = ref("草稿内容");
  const guardCalls = [];
  let pendingResolve = null;
  function beforeClose(action) {
    guardCalls.push(action);
    const mode = guardMode.value;
    if (mode === "gate") return new Promise((resolve) => { pendingResolve = resolve; });
    if (mode === "allowAsync") return delay(140).then(() => true);
    if (mode === "denyAsync") return delay(60).then(() => { throw new Error("异步校验未通过"); });
    if (mode === "false") return false;
    if (mode === "throw") throw new Error("名称已被占用");
    return true;
  }
  fx.resolveGate = (value) => { const settle = pendingResolve; pendingResolve = null; if (settle) settle(value); };
  const propsOf = () => ({
    modelValue: open.value,
    "onUpdate:modelValue": (value) => { log("model:" + value); open.value = value; },
    title: "编辑配置",
    size: size.value,
    showClose: showClose.value,
    closeOnBackdrop: closeOnBackdrop.value,
    closeOnEsc: closeOnEsc.value,
    confirmDisabled: confirmDisabled.value,
    customActions: customActions.value,
    locked: locked.value,
    confirming: confirming.value,
    confirmLabel: confirmLabel.value,
    cancelLabel: cancelLabel.value,
    error: errorProp.value,
    beforeClose: guardMode.value === "none" ? undefined : beforeClose,
    onConfirm: () => log("confirm"),
    onCancel: () => log("cancel"),
  });
  const slotsOf = () => {
    const out = {
      default: () => advanced.value
        ? [
            h("label", { for: "dialog-input" }, "名称"),
            h("input", { id: "dialog-input", value: draft.value, onInput: (event) => { draft.value = event.target.value; } }),
            h("button", { id: "open-nested", class: "hx-btn", onClick: () => { nested.value = true; } }, "打开内层"),
            customActions.value
              ? h("div", { class: "custom-actions" }, [
                  h("button", { id: "custom-action", class: "hx-btn", onClick: () => log("custom") }, "自定义操作"),
                ])
              : null,
          ]
        : [h("p", null, "发布后其他成员可见。")],
    };
    if (footer.value) {
      out.footer = (scope) => [
        h("button", { id: "footer-cancel", class: "hx-btn", disabled: scope.busy, onClick: () => scope.cancel() }, "返回"),
        h("button", { id: "footer-confirm", class: "hx-btn hx-primary", disabled: scope.disabled, onClick: () => scope.confirm() }, scope.busy ? "保存中…" : "保存"),
        h("button", { id: "footer-dismiss", class: "hx-inline", onClick: () => scope.dismiss() }, "关闭"),
        h("output", { id: "footer-state" }, JSON.stringify({ busy: scope.busy, disabled: scope.disabled, locked: scope.locked })),
      ];
    }
    return out;
  };
  const render = () => h("div", { class: "fixture" }, [
    h("button", { id: "open-dialog", class: "hx-btn", onClick: () => { open.value = true; } }, "打开弹窗"),
    h("output", { id: "events" }, events.value.join("|")),
    h(HnDialog, propsOf(), slotsOf()),
    h(HnDialog, {
      modelValue: nested.value,
      "onUpdate:modelValue": (value) => { log("nested-model:" + value); nested.value = value; },
      title: "确认放弃",
      size: "sm",
      onConfirm: () => log("nested-confirm"),
      onCancel: () => log("nested-cancel"),
    }, { default: () => [h("p", null, "内层确认内容")] }),
  ]);
  return {
    render,
    state: {
      open, nested, size, showClose, closeOnBackdrop, closeOnEsc, confirmDisabled, customActions,
      locked, confirming, footer, advanced, guardMode, errorProp, confirmLabel, cancelLabel, draft, guardCalls, events,
    },
  };
}

function makeDrawer() {
  const events = ref([]);
  const log = (name) => { events.value = [...events.value, name]; };
  const open = ref(false);
  const side = ref("right");
  const size = ref(undefined);
  const width = ref(undefined);
  const footer = ref(false);
  const render = () => {
    const out = {
      default: () => [
        h("p", { id: "drawer-text" }, "抽屉正文内容"),
        h("p", { id: "drawer-long" }, "长内容".repeat(60)),
      ],
    };
    if (footer.value) {
      out.footer = () => [
        h("button", { id: "drawer-reset", class: "hx-btn", onClick: () => log("reset") }, "重置"),
        h("button", { id: "drawer-apply", class: "hx-btn hx-primary", onClick: () => log("apply") }, "应用筛选"),
      ];
    }
    return h("div", { class: "fixture" }, [
      h("button", { id: "open-drawer", class: "hx-btn", onClick: () => { open.value = true; } }, "打开抽屉"),
      h("output", { id: "events" }, events.value.join("|")),
      h(HnDrawer, {
        modelValue: open.value,
        "onUpdate:modelValue": (value) => { log("model:" + value); open.value = value; },
        title: "筛选项目",
        side: side.value,
        size: size.value,
        width: width.value,
        onCancel: () => log("cancel"),
      }, out),
    ]);
  };
  return { render, state: { open, side, size, width, footer, events } };
}

function makePopconfirm() {
  const events = ref([]);
  const log = (name) => { events.value = [...events.value, name]; };
  const confirmMode = ref("ok");
  const beforeMode = ref("none");
  const danger = ref(true);
  const confirmDisabled = ref(false);
  const title = ref("删除站点？");
  const description = ref("删除后该站点不再接收流量。");
  const message = ref("");
  const impact = ref("将同时删除 3 条规则与 2 张证书，操作不可恢复。");
  const nodes = ref([
    { label: "站点 example.com", detail: "流量 12.4k/日" },
    { label: "绑定证书", detail: "2 张" },
  ]);
  const rich = ref(true);
  const confirmLabel = ref("删除");
  const cancelLabel = ref("保留");
  const errorMessage = ref("");
  const calls = { confirm: 0, before: 0 };
  let confirmGate = null;
  let beforeGate = null;
  function confirmFn() {
    calls.confirm++;
    const mode = confirmMode.value;
    if (mode === "ok") return delay(30);
    if (mode === "gate") return new Promise((resolve, reject) => { confirmGate = { resolve, reject }; });
    if (mode === "throw") return delay(40).then(() => { throw new Error("网络异常，删除未执行"); });
    if (mode === "syncThrow") throw new Error("权限不足");
    return undefined;
  }
  function beforeFn() {
    calls.before++;
    const mode = beforeMode.value;
    if (mode === "false") return false;
    if (mode === "gate") return new Promise((resolve) => { beforeGate = resolve; });
    return true;
  }
  fx.resolveBefore = (value) => { const settle = beforeGate; beforeGate = null; if (settle) settle(value); };
  fx.resolveConfirm = () => { const gate = confirmGate; confirmGate = null; if (gate) gate.resolve(); };
  fx.rejectConfirm = (text) => { const gate = confirmGate; confirmGate = null; if (gate) gate.reject(new Error(text)); };
  const render = () => h("div", { class: "fixture" }, [
    h("button", { id: "pc-before", class: "hx-btn" }, "前置按钮"),
    h(HnPopconfirm, {
      label: "删除站点",
      title: title.value,
      description: description.value,
      message: message.value,
      nodes: nodes.value,
      impact: impact.value,
      danger: danger.value,
      confirmLabel: confirmLabel.value,
      cancelLabel: cancelLabel.value,
      confirmDisabled: confirmDisabled.value,
      errorMessage: errorMessage.value,
      confirm: confirmMode.value === "none" ? undefined : confirmFn,
      beforeConfirm: beforeMode.value === "none" ? undefined : beforeFn,
      onConfirmed: () => log("confirmed"),
    }, rich.value ? {
      default: () => h("div", { class: "rich-slot" }, [
        h("input", { id: "pc-reason", "aria-label": "操作原因", placeholder: "填写原因" }),
        h("span", null, "自定义富内容"),
      ]),
    } : undefined),
    h("output", { id: "events" }, events.value.join("|")),
  ]);
  return {
    render,
    state: {
      confirmMode, beforeMode, danger, confirmDisabled, title, description, message, impact, nodes,
      rich, confirmLabel, cancelLabel, errorMessage, calls, events,
    },
  };
}

function makeToast() {
  const events = ref([]);
  const events2 = ref([]);
  const message = ref("");
  const kind = ref("info");
  const duration = ref(2400);
  const position = ref("top");
  const actionLabel = ref(undefined);
  const offset = ref(undefined);
  const queue = ref(false);
  const drawerOpen = ref(false);
  const second = ref("");
  const render = () => h("div", { class: "fixture" }, [
    h("button", { id: "open-drawer", class: "hx-btn", onClick: () => { drawerOpen.value = true; } }, "打开抽屉"),
    h("output", { id: "events" }, events.value.join("|")),
    h("output", { id: "events2" }, events2.value.join("|")),
    h(HnToast, {
      modelValue: message.value,
      "onUpdate:modelValue": (value) => { events.value = [...events.value, "model:" + value]; message.value = value; },
      kind: kind.value,
      duration: duration.value,
      position: position.value,
      actionLabel: actionLabel.value,
      offset: offset.value,
      queue: queue.value,
      onAction: () => { events.value = [...events.value, "action"]; },
    }),
    h(HnToast, {
      modelValue: second.value,
      "onUpdate:modelValue": (value) => { events2.value = [...events2.value, "model:" + value]; second.value = value; },
      kind: "success",
      duration: 3000,
      position: "bottom-left",
    }),
    h(HnDrawer, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": (value) => { drawerOpen.value = value; },
      title: "筛选项目",
      side: "right",
    }, { default: () => [h("p", { id: "drawer-text" }, "抽屉正文")] }),
  ]);
  return {
    render,
    state: { message, kind, duration, position, actionLabel, offset, queue, drawerOpen, second, events, events2 },
  };
}
`;

const outputs = await build({
  root: lab,
  configFile: false,
  logLevel: "error",
  define: {
    __VUE_OPTIONS_API__: "true",
    __VUE_PROD_DEVTOOLS__: "false",
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
  },
  plugins: [
    vue({
      template: {
        compilerOptions: {
          nodeTransforms: [
            (node) => {
              if (node.type !== 1) return;
              if (Object.hasOwn(webTags, node.tag)) {
                node.tag = webTags[node.tag];
                node.tagType = 0;
              }
              if (node.tag === "button") {
                node.props.push({
                  type: 6,
                  name: "type",
                  value: { type: 2, content: "button", loc: node.loc },
                  loc: node.loc,
                });
              }
            },
          ],
        },
      },
    }),
    {
      name: "gap-overlays-fixture",
      resolveId(id) {
        if (id === "virtual:gap-overlays-fixture") return "\0virtual:gap-overlays-fixture";
      },
      load(id) {
        if (id === "\0virtual:gap-overlays-fixture") return FIXTURE;
      },
    },
  ],
  build: {
    write: false,
    minify: false,
    rollupOptions: {
      input: "virtual:gap-overlays-fixture",
      output: {
        format: "iife",
        name: "GapOverlaysFixture",
        inlineDynamicImports: true,
        entryFileNames: "gap-overlays-fixture.js",
      },
    },
  },
});
const chunks = (Array.isArray(outputs) ? outputs : [outputs])
  .flatMap((item) => item.output)
  .filter((item) => item.type === "chunk");
assert.ok(chunks.length, "gap-overlays 夹具未生成 chunk");
const BUNDLE = chunks.map((chunk) => chunk.code).join("\n");
assert.match(BUNDLE, /hx-dialog-pane/, "夹具应包含 HnDialog 源码");
assert.match(BUNDLE, /hx-popconfirm/, "夹具应包含 HnPopconfirm 源码");

// ---------------------------------------------------------------- 样式：theme + style.scss (+ gap 分片兜底)
const themePath = existsSync(resolve(lab, "theme/theme.css"))
  ? resolve(lab, "theme/theme.css")
  : resolve(lab, "../uni/src/styles/theme.css");
const theme = readFileSync(themePath, "utf8")
  .replaceAll(".hn-root", ".hx-root")
  .replaceAll(".hn-dark", ".hx-dark");
const stylePath = resolve(componentsDir, "style.scss");
const styleSource = readFileSync(stylePath, "utf8");
const styleCss = sass.compile(stylePath).css.replace(/^@charset "UTF-8";\s*/, "");
const gapCss = styleSource.includes("gap-overlays")
  ? ""
  : sass.compile(resolve(componentsDir, "_gap-overlays.scss")).css.replace(/^@charset "UTF-8";\s*/, "");
const CSS = theme + styleCss + gapCss;
assert.match(CSS, /--hn-z-toast:\s*1300/, "样式应包含 _gap-overlays 的 z-index token");

const HTML = [
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">',
  "<style>html,body{margin:0}#app{padding:16px;min-height:2000px}",
  // 事件日志是夹具调试输出，不参与布局测量：长串可换行，避免把页面撑出横向滚动。
  "output{display:block;max-width:100%;overflow-wrap:anywhere;white-space:pre-wrap}</style></head>",
  '<body><main id="app" class="hx-root"></main></body></html>',
].join("");

// ---------------------------------------------------------------- Playwright 辅助
const failures = [];
let passed = 0;
async function scenario(name, run) {
  try {
    await run();
    passed++;
    console.log("PASS " + name);
  } catch (error) {
    failures.push({ name, error });
    console.error("FAIL " + name + "\n  " + String(error.message).split("\n").slice(0, 8).join("\n  "));
  }
}
const browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function openPage(width = 1280, height = 900) {
  const page = await browser.newPage({ viewport: { width, height }, locale: "zh-CN" });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  await page.setContent(HTML);
  await page.addStyleTag({ content: CSS });
  await page.addScriptTag({ content: BUNDLE });
  await page.waitForFunction(() => window.__fx && typeof window.__fx.mount === "function");
  return { page, errors };
}
async function mount(page, mode) {
  await page.evaluate((value) => window.__fx.mount(value), mode);
  await page.locator(".fixture").waitFor();
  await page.waitForTimeout(20);
}
const set = (page, values) =>
  page.evaluate((entries) => {
    const state = window.__fx.state;
    for (const [key, value] of entries) state[key].value = value;
  }, Object.entries(values));
const read = (page, key) => page.evaluate((key) => window.__fx.state[key].value, key);
const eventsText = (page, id = "events") =>
  page.evaluate((id) => document.getElementById(id)?.textContent || "", id);
async function waitEvents(page, expected, id = "events", timeout = 2500) {
  await page.waitForFunction(
    ([id, text]) => (document.getElementById(id)?.textContent || "") === text,
    [id, expected],
    { timeout },
  );
}
async function waitEventsEnd(page, suffix, id = "events", timeout = 2500) {
  await page.waitForFunction(
    ([id, text]) => (document.getElementById(id)?.textContent || "").endsWith(text),
    [id, suffix],
    { timeout },
  );
}
const callsOf = (page) => page.evaluate(() => ({ ...window.__fx.state.calls }));
const bodyOverflow = (page) => page.evaluate(() => document.body.style.overflowY);
const active = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName || "",
      id: el?.id || "",
      text: (el?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40),
      cls: typeof el?.className === "string" ? el.className : "",
      inDialog: el?.closest?.("[role=dialog]")?.getAttribute("aria-label") || null,
      inPopconfirm: !!el?.closest?.(".hx-popconfirm"),
    };
  });
const rectOf = (page, selector, index = 0) =>
  page.locator(selector).nth(index).evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
  });
const cssOf = (page, selector, prop) =>
  page.locator(selector).first().evaluate((el, name) => getComputedStyle(el).getPropertyValue(name).trim(), prop);
const noHorizontalOverflow = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
const near = (actual, expected, tolerance = 1.5) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `期望 ${expected}±${tolerance}，实际 ${actual}`,
  );

// ---------------------------------------------------------------- HnDialog
async function dialogLegacy() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "dialog");
    // 旧默认内容没有可聚焦控件：初始焦点落在取消按钮（与既有 overlay 用例一致）。
    await set(page, { advanced: false });
    await page.locator("#open-dialog").click();
    const pane = page.locator(".hx-dialog-pane");
    await pane.waitFor();
    assert.equal((await page.locator(".hx-dialog-pane .hx-heading").innerText()).trim(), "编辑配置");
    assert.equal((await page.locator(".hx-dialog-pane .hx-cancel").innerText()).trim(), "取消");
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "确认");
    assert.equal(await bodyOverflow(page), "hidden", "打开后锁定页面滚动");
    assert.equal((await active(page)).text, "取消", "旧默认初始焦点仍是取消按钮");
    // 右上角真实关闭按钮：可访问名称、位置在面板右上角、不进入 Tab 顺序。
    const close = page.locator(".hx-dialog-close");
    await close.waitFor();
    assert.equal(await close.getAttribute("aria-label"), "关闭对话框");
    assert.equal(await close.getAttribute("tabindex"), "-1");
    const paneRect = await rectOf(page, ".hx-dialog-pane");
    const closeRect = await rectOf(page, ".hx-dialog-close");
    assert.ok(closeRect.x > paneRect.x + paneRect.width * 0.7, "关闭按钮应位于面板右侧");
    assert.ok(closeRect.y < paneRect.y + 70, "关闭按钮应位于面板顶部");
    assert.ok(closeRect.right <= paneRect.right + 0.5, "关闭按钮不应溢出面板");
    // 确认自动关闭并 emit confirm；焦点回到触发按钮。
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm");
    assert.equal(await bodyOverflow(page), "", "关闭后释放滚动锁");
    assert.equal((await active(page)).text, "打开弹窗", "确认后焦点回到触发按钮");
    // 取消
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm|model:false|cancel");
    assert.equal((await active(page)).text, "打开弹窗", "取消后焦点回到触发按钮");
    // Esc
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.keyboard.press("Escape");
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm|model:false|cancel|model:false|cancel");
    assert.equal((await active(page)).text, "打开弹窗");
    // 遮罩（先点面板内部不关闭）
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator(".hx-dialog-pane .hx-message").click();
    await delay(40);
    assert.equal(await pane.isVisible(), true, "点击面板内部不关闭");
    assert.equal(await bodyOverflow(page), "hidden");
    await page.mouse.click(4, 4);
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm|model:false|cancel|model:false|cancel|model:false|cancel");
    assert.equal(await bodyOverflow(page), "");
    // 右上角关闭按钮
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator(".hx-dialog-close").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm|model:false|cancel|model:false|cancel|model:false|cancel|model:false|cancel");
    assert.equal((await active(page)).text, "打开弹窗");
    // 同一轮内连点两次确认只 emit 一次 confirm（audit.mjs syncConfirm 契约）。
    await mount(page, "dialog");
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.evaluate(() => {
      const button = document.querySelector(".hx-confirm");
      button?.click();
      button?.click();
    });
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm");
    // 关闭后不残留键盘拦截
    const residual = await page.evaluate(() => {
      const out = {};
      for (const key of ["Escape", "Tab"]) {
        const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
        (document.activeElement || document.body).dispatchEvent(event);
        out[key] = event.defaultPrevented;
      }
      return out;
    });
    assert.deepEqual(residual, { Escape: false, Tab: false }, "关闭后不应残留 Esc/Tab 拦截");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function dialogControls() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "dialog");
    const pane = page.locator(".hx-dialog-pane");
    const open = async () => {
      await page.locator("#open-dialog").click();
      await pane.waitFor();
    };
    // closeOnEsc=false / closeOnBackdrop=false：两者分别屏蔽，取消按钮仍可关闭。
    await set(page, { closeOnEsc: false, closeOnBackdrop: false });
    await open();
    await page.keyboard.press("Escape");
    await delay(40);
    assert.equal(await pane.isVisible(), true, "closeOnEsc=false 时 Esc 不关闭");
    await page.mouse.click(4, 4);
    await delay(40);
    assert.equal(await pane.isVisible(), true, "closeOnBackdrop=false 时遮罩不关闭");
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|cancel");
    // 只禁 Esc：遮罩仍可关闭。
    await set(page, { closeOnEsc: false, closeOnBackdrop: true });
    await open();
    await page.keyboard.press("Escape");
    await delay(40);
    assert.equal(await pane.isVisible(), true, "只禁 Esc 时 Esc 不关闭");
    await page.mouse.click(4, 4);
    await pane.waitFor({ state: "hidden" });
    // 只禁遮罩：Esc 仍可关闭。
    await set(page, { closeOnEsc: true, closeOnBackdrop: false });
    await open();
    await page.mouse.click(4, 4);
    await delay(40);
    assert.equal(await pane.isVisible(), true, "只禁遮罩时遮罩不关闭");
    await page.keyboard.press("Escape");
    await pane.waitFor({ state: "hidden" });
    // showClose=false 不渲染关闭按钮。
    await set(page, { closeOnEsc: true, closeOnBackdrop: true, showClose: false });
    await open();
    assert.equal(await page.locator(".hx-dialog-close").count(), 0, "showClose=false 时不显示关闭按钮");
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    // confirmDisabled：确认禁用，取消仍可关闭。
    await set(page, { showClose: true, confirmDisabled: true });
    await open();
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").isDisabled(), true);
    await page.evaluate(() => document.querySelector(".hx-confirm")?.click());
    await delay(40);
    assert.equal(await pane.isVisible(), true, "confirmDisabled 时确认不关闭");
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    // customActions 隐藏内置按钮，关闭按钮仍在。
    await set(page, { confirmDisabled: false, customActions: true });
    await open();
    assert.equal(await page.locator(".hx-dialog-pane .hx-cancel").count(), 0, "customActions 隐藏内置取消");
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").count(), 0, "customActions 隐藏内置确认");
    assert.equal(await page.locator("#custom-action").isVisible(), true, "自定义操作内容可见");
    assert.equal(await page.locator(".hx-dialog-close").isVisible(), true, "customActions 仍保留右上角关闭");
    await page.locator(".hx-dialog-close").click();
    await pane.waitFor({ state: "hidden" });
    // locked：确认、取消、关闭、Esc、遮罩全部拦截。
    await set(page, { customActions: false, locked: true });
    await open();
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").isDisabled(), true);
    assert.equal(await page.locator(".hx-dialog-pane .hx-cancel").isDisabled(), true);
    assert.equal(await page.locator(".hx-dialog-close").isDisabled(), true);
    assert.equal((await active(page)).inDialog, "编辑配置", "locked 打开时焦点收在对话框内");
    await page.keyboard.press("Escape");
    await page.mouse.click(4, 4);
    await delay(60);
    assert.equal(await pane.isVisible(), true, "locked 时 Esc 与遮罩不关闭");
    await set(page, { locked: false });
    await page.waitForFunction(() => !document.querySelector(".hx-confirm")?.disabled);
    await page.keyboard.press("Escape");
    await pane.waitFor({ state: "hidden" });
    assert.equal(await bodyOverflow(page), "");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function dialogSizes() {
  const { page, errors } = await openPage(1280, 900);
  try {
    await mount(page, "dialog");
    const pane = page.locator(".hx-dialog-pane");
    const openWith = async (values) => {
      await set(page, { ...values, open: false });
      await page.waitForTimeout(20);
      await set(page, { open: true });
      await pane.waitFor();
      await page.waitForTimeout(20);
    };
    const close = async () => {
      await page.locator(".hx-dialog-pane .hx-cancel").click();
      await pane.waitFor({ state: "hidden" });
    };
    for (const [size, width] of [["sm", 320], ["md", 400], ["lg", 560], ["wide", 840]]) {
      await openWith({ size });
      const r = await rectOf(page, ".hx-dialog-pane");
      near(r.width, width, 1);
      assert.ok(r.x >= 0 && r.right <= 1281, size + " 对话框应在视口内");
      assert.equal(
        await page.locator(".hx-dialog-pane").evaluate((el, name) => el.classList.contains("hx-dialog-" + name), size),
        true,
        size + " 尺寸类名",
      );
      await close();
    }
    // 默认 md 与旧宽度一致
    await mount(page, "dialog");
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    near((await rectOf(page, ".hx-dialog-pane")).width, 400, 1);
    // 层级 token：默认对话框 1100
    near(Number(await cssOf(page, ".hx-shade", "z-index")), 1100, 0.01);
    // 宿主覆盖 --hn-z-dialog 后立即生效（要求 gap-overlays 在 core 之后加载）。
    await page.evaluate(() => document.getElementById("app").style.setProperty("--hn-z-dialog", "1500"));
    await page.waitForTimeout(20);
    near(Number(await cssOf(page, ".hx-shade", "z-index")), 1500, 0.01);
    await page.evaluate(() => document.getElementById("app").style.removeProperty("--hn-z-dialog"));
    await page.waitForTimeout(20);
    near(Number(await cssOf(page, ".hx-shade", "z-index")), 1100, 0.01);
    await close();
    // 全屏
    await openWith({ size: "fullscreen" });
    const full = await rectOf(page, ".hx-dialog-pane");
    near(full.x, 0);
    near(full.y, 0);
    near(full.width, 1280);
    near(full.height, 900);
    assert.equal(await cssOf(page, ".hx-dialog-pane", "border-top-left-radius"), "0px", "全屏对话框无圆角");
    assert.equal(await noHorizontalOverflow(page), true, "全屏不应产生横向滚动");
    await close();
    // 移动端（390）：宽尺寸不溢出
    await page.setViewportSize({ width: 390, height: 844 });
    await openWith({ size: "wide" });
    let r = await rectOf(page, ".hx-dialog-pane");
    near(r.width, 366, 1);
    assert.ok(r.x >= 12 && r.right <= 378, "390 宽下 wide 对话框留在视口内");
    assert.equal(await noHorizontalOverflow(page), true);
    await close();
    await openWith({ size: "fullscreen" });
    r = await rectOf(page, ".hx-dialog-pane");
    near(r.width, 390);
    near(r.height, 844);
    near(r.x, 0);
    near(r.y, 0);
    await close();
    // 240 最窄：对话框不裁切、按钮与关闭按钮在视口内。
    await page.setViewportSize({ width: 240, height: 640 });
    await openWith({ size: "wide" });
    r = await rectOf(page, ".hx-dialog-pane");
    near(r.width, 216, 1);
    assert.ok(r.x >= 0 && r.right <= 241 && r.y >= 0 && r.bottom <= 641, "240 宽下对话框不裁切");
    assert.equal(await page.locator(".hx-dialog-pane").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, "正文不横向溢出");
    const confirmRect = await rectOf(page, ".hx-dialog-pane .hx-confirm");
    const closeRect = await rectOf(page, ".hx-dialog-close");
    assert.ok(confirmRect.right <= r.right + 0.5 && confirmRect.bottom <= r.bottom + 0.5, "确认按钮留在面板内");
    assert.ok(closeRect.right <= r.right + 0.5 && closeRect.x >= r.x, "关闭按钮留在面板内");
    assert.equal(await noHorizontalOverflow(page), true, "240 宽页面不横向溢出");
    await close();
    await openWith({ size: "fullscreen" });
    r = await rectOf(page, ".hx-dialog-pane");
    near(r.width, 240);
    near(r.height, 640);
    assert.equal(await page.locator(".hx-dialog-pane").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, "240 全屏不横向溢出");
    await close();
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function dialogFooterAndGuards() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "dialog");
    const pane = page.locator(".hx-dialog-pane");
    // footer 插槽替代内置按钮，并拿到可用的 confirm/cancel/dismiss 与状态。
    await set(page, { footer: true });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    assert.equal(await page.locator(".hx-dialog-pane .hx-cancel").count(), 0, "footer 插槽替代内置取消");
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").count(), 0, "footer 插槽替代内置确认");
    await page.locator(".hx-dialog-footer").waitFor();
    assert.equal((await page.locator("#footer-state").innerText()).trim(), '{"busy":false,"disabled":false,"locked":false}');
    await page.locator("#footer-confirm").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm");
    assert.equal((await active(page)).text, "打开弹窗", "footer 确认后焦点回到触发按钮");

    // beforeClose 异步 gate：等待期间禁用全部操作、保留输入；false 保留输入并报错。
    await mount(page, "dialog");
    await set(page, { guardMode: "gate" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator("#dialog-input").fill("新名称");
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.waitForFunction(() => window.__fx.state.guardCalls.length === 1);
    assert.deepEqual(await page.evaluate(() => window.__fx.state.guardCalls.slice()), ["confirm"]);
    await page.waitForFunction(() => document.querySelector(".hx-confirm")?.disabled === true);
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "处理中…");
    assert.equal(await page.locator(".hx-dialog-pane .hx-cancel").isDisabled(), true, "异步期间禁用取消");
    assert.equal(await page.locator(".hx-dialog-close").isDisabled(), true, "异步期间禁用关闭按钮");
    assert.equal(await page.locator(".hx-dialog-pane").getAttribute("aria-busy"), "true");
    // 处理中重复点击确认、Esc、遮罩都被拦截，且 beforeClose 只调用一次。
    await page.evaluate(() => {
      document.querySelector(".hx-confirm")?.click();
      document.querySelector(".hx-confirm")?.click();
    });
    await page.keyboard.press("Escape");
    await page.mouse.click(4, 4);
    await delay(60);
    assert.equal(await page.evaluate(() => window.__fx.state.guardCalls.length), 1, "异步期间不重复调用 beforeClose");
    assert.equal(await pane.isVisible(), true, "异步期间 Esc/遮罩不关闭");
    assert.equal(await page.locator("#dialog-input").inputValue(), "新名称", "异步期间保留输入");
    assert.equal(await eventsText(page), "", "异步期间尚未 emit");
    // 失败：保留输入、错误可读（role=alert）、不关闭不 emit。
    await page.evaluate(() => window.__fx.resolveGate(false));
    await page.locator(".hx-dialog-error[role=alert]").waitFor();
    assert.equal((await page.locator(".hx-dialog-error").innerText()).trim(), "操作未完成，请检查后重试");
    assert.equal(await pane.isVisible(), true, "beforeClose 返回 false 时保持打开");
    assert.equal(await page.locator("#dialog-input").inputValue(), "新名称", "失败后保留输入");
    assert.equal(await eventsText(page), "", "beforeClose 返回 false 时不 emit");
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").isDisabled(), false, "失败后恢复可重试");
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "确认");
    // 重试成功：错误清空，异步期间显示处理中，成功后关闭并 emit。
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.waitForFunction(() => window.__fx.state.guardCalls.length === 2);
    assert.equal(await page.locator(".hx-dialog-error").count(), 0, "重试开始清空旧错误");
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "处理中…");
    await page.evaluate(() => window.__fx.resolveGate(true));
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|confirm");
    assert.equal(await read(page, "draft"), "新名称", "确认期间宿主草稿保留");
    assert.equal((await active(page)).text, "打开弹窗");

    // beforeClose 抛错：显示可读错误文案并保留输入；cancel/dismiss 也经过守卫。
    await mount(page, "dialog");
    await set(page, { guardMode: "throw" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator("#dialog-input").fill("保留的输入");
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.locator(".hx-dialog-error[role=alert]").waitFor();
    assert.match(await page.locator(".hx-dialog-error").innerText(), /名称已被占用/);
    assert.equal(await pane.isVisible(), true, "beforeClose 抛错时保持打开");
    assert.equal(await page.locator("#dialog-input").inputValue(), "保留的输入", "抛错后保留输入");
    assert.equal(await eventsText(page), "", "抛错时不 emit");
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await page.waitForFunction(() => window.__fx.state.guardCalls.at(-1) === "cancel");
    assert.deepEqual(await page.evaluate(() => window.__fx.state.guardCalls.slice()), ["confirm", "cancel"], "取消按钮走 cancel 守卫");
    assert.equal(await pane.isVisible(), true, "取消被守卫阻止时保持打开");
    await set(page, { guardMode: "none" });
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|cancel");

    // beforeClose=false（同步）：阻止关闭、保留输入、显示提示；然后取消可关闭。
    await mount(page, "dialog");
    await set(page, { guardMode: "false" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator("#dialog-input").fill("同步保留");
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.locator(".hx-dialog-error[role=alert]").waitFor();
    assert.equal(await pane.isVisible(), true);
    assert.equal(await page.locator("#dialog-input").inputValue(), "同步保留");
    assert.equal(await eventsText(page), "");
    await set(page, { guardMode: "none" });
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });

    // dismiss：右上角关闭按钮 / Esc / 遮罩都走 dismiss 守卫；成功后 emit cancel。
    await mount(page, "dialog");
    await set(page, { guardMode: "gate" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator(".hx-dialog-close").click();
    await page.waitForFunction(() => window.__fx.state.guardCalls.at(-1) === "dismiss");
    await page.evaluate(() => window.__fx.resolveGate(true));
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|cancel");
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => window.__fx.state.guardCalls.length === 2);
    assert.equal(await page.evaluate(() => window.__fx.state.guardCalls.at(-1)), "dismiss", "Esc 走 dismiss 守卫");
    await page.evaluate(() => window.__fx.resolveGate(false));
    await page.locator(".hx-dialog-error[role=alert]").waitFor();
    assert.equal(await pane.isVisible(), true, "dismiss 被拒绝时保持打开");
    // 再点遮罩：仍被守卫拦住；成功后关闭。
    await page.mouse.click(4, 4);
    await page.waitForFunction(() => window.__fx.state.guardCalls.length === 3);
    assert.equal(await page.evaluate(() => window.__fx.state.guardCalls.at(-1)), "dismiss", "遮罩走 dismiss 守卫");
    await page.evaluate(() => window.__fx.resolveGate(true));
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|cancel|model:false|cancel");
    assert.equal((await active(page)).text, "打开弹窗");

    // 异步成功（allowAsync）：处理中结束后才关闭。
    await mount(page, "dialog");
    await set(page, { guardMode: "allowAsync" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator("#dialog-input").fill("异步成功");
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.waitForFunction(() => document.querySelector(".hx-confirm")?.textContent?.includes("处理中"));
    assert.equal(await pane.isVisible(), true, "异步未完成时不关闭");
    await pane.waitFor({ state: "hidden", timeout: 1200 });
    await waitEvents(page, "model:false|confirm");
    assert.equal(await read(page, "draft"), "异步成功", "异步成功不改写宿主草稿");

    // 异步确认中宿主直接关闭：迟到结果作废，重新打开不残留忙碌态。
    await mount(page, "dialog");
    await set(page, { guardMode: "gate" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.waitForFunction(() => window.__fx.state.guardCalls.length === 1);
    await set(page, { open: false });
    await pane.waitFor({ state: "hidden" });
    await page.evaluate(() => window.__fx.resolveGate(true));
    await delay(60);
    assert.equal(await eventsText(page), "", "外部关闭后迟到的 beforeClose 结果不得 emit");
    await page.evaluate(() => window.__fx.state.open.value = true);
    await pane.waitFor();
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").isDisabled(), false, "重新打开不残留处理中");
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "确认");
    await set(page, { guardMode: "none" });
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });

    // 卸载时作废迟到的异步结果。
    await mount(page, "dialog");
    await set(page, { guardMode: "gate" });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    await page.locator(".hx-dialog-pane .hx-confirm").click();
    await page.waitForFunction(() => window.__fx.state.guardCalls.length === 1);
    await page.evaluate(() => window.__fx.unmount());
    await page.evaluate(() => window.__fx.resolveGate(true));
    await delay(80);
    assert.deepEqual(await page.evaluate(() => window.__fx.events.value.slice()), [], "卸载后迟到的 beforeClose 结果不得 emit");
    assert.equal(await page.locator(".hx-dialog-pane").count(), 0, "卸载后弹窗已移除");
    assert.equal(await bodyOverflow(page), "", "卸载后释放滚动锁");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function dialogConfirmingAndError() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "dialog");
    const pane = page.locator(".hx-dialog-pane");
    await set(page, { confirming: true });
    await page.locator("#open-dialog").click();
    await pane.waitFor();
    assert.equal(await page.locator(".hx-dialog-pane").getAttribute("aria-busy"), "true");
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "处理中…");
    assert.equal(await page.locator(".hx-dialog-pane .hx-confirm").isDisabled(), true, "confirming 时禁用重复提交");
    assert.equal(await page.locator(".hx-dialog-pane .hx-cancel").isDisabled(), true, "confirming 时禁用取消");
    assert.equal(await page.locator(".hx-dialog-close").isDisabled(), true, "confirming 时禁用关闭");
    await page.keyboard.press("Escape");
    await page.mouse.click(4, 4);
    await delay(50);
    assert.equal(await pane.isVisible(), true, "confirming 时 Esc/遮罩不关闭");
    assert.equal(await eventsText(page), "");
    await set(page, { confirming: false });
    await page.waitForFunction(() => !document.querySelector(".hx-confirm")?.disabled);
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "确认");
    // 宿主错误提示（error prop）显示为 role=alert，清空后消失。
    await set(page, { errorProp: "保存失败，请稍后重试" });
    await page.locator(".hx-dialog-error[role=alert]").waitFor();
    assert.equal((await page.locator(".hx-dialog-error").innerText()).trim(), "保存失败，请稍后重试");
    await set(page, { errorProp: "" });
    await page.waitForFunction(() => !document.querySelector(".hx-dialog-error"));
    // 自定义文案
    await set(page, { confirmLabel: "保存修改", cancelLabel: "暂不保存" });
    assert.equal((await page.locator(".hx-dialog-pane .hx-confirm").innerText()).trim(), "保存修改");
    assert.equal((await page.locator(".hx-dialog-pane .hx-cancel").innerText()).trim(), "暂不保存");
    await page.locator(".hx-dialog-pane .hx-cancel").click();
    await pane.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|cancel");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function dialogNestedFocus() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "dialog");
    await page.locator("#open-dialog").click();
    const outer = page.locator(".hx-dialog-pane").first();
    await outer.waitFor();
    await page.waitForTimeout(40);
    assert.equal((await active(page)).id, "dialog-input", "初始焦点为内容首个控件");
    // 焦点陷阱：输入框 → 内容按钮 → 取消 → 确认 → 回到输入框；关闭按钮不进入 Tab 顺序。
    const order = ["dialog-input", "打开内层", "取消", "确认"];
    for (let index = 1; index <= order.length; index++) {
      await page.keyboard.press("Tab");
      const now = await active(page);
      assert.equal(now.inDialog, "编辑配置", "Tab 后焦点仍在对话框内");
      assert.equal(now.text || now.id, order[index % order.length], "Tab 顺序：" + order[index % order.length]);
    }
    await page.keyboard.press("Shift+Tab");
    assert.equal((await active(page)).text, "确认", "Shift+Tab 在顶层内反向循环");
    // 嵌套：Esc 只关内层，焦点回到内层触发点，滚动锁保持；再 Esc 关外层并释放滚动锁。
    await page.locator("#open-nested").click();
    await page.waitForFunction(() => document.querySelectorAll(".hx-shade").length === 2);
    await page.waitForTimeout(40);
    assert.equal((await active(page)).inDialog, "确认放弃", "焦点进入内层");
    assert.equal((await active(page)).text, "取消", "内层初始焦点为取消");
    assert.equal(await bodyOverflow(page), "hidden");
    // 外层遮罩点击（4,4）只关顶层内层。
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.querySelectorAll(".hx-shade").length === 1);
    assert.equal(await bodyOverflow(page), "hidden", "仍有外层时保持滚动锁");
    assert.equal((await active(page)).id, "open-nested", "关闭内层后焦点回到内层触发按钮");
    assert.equal((await active(page)).inDialog, "编辑配置");
    await waitEvents(page, "nested-model:false|nested-cancel");
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.querySelectorAll(".hx-shade").length === 0);
    assert.equal(await bodyOverflow(page), "", "全部关闭后释放滚动锁");
    assert.equal((await active(page)).text, "打开弹窗", "全部关闭后焦点回到最外层触发按钮");
    await waitEvents(page, "nested-model:false|nested-cancel|model:false|cancel");
    // 遮罩点击只关闭顶层。
    await page.locator("#open-dialog").click();
    await outer.waitFor();
    await page.locator("#open-nested").click();
    await page.waitForFunction(() => document.querySelectorAll(".hx-shade").length === 2);
    await page.mouse.click(4, 4);
    await page.waitForFunction(() => document.querySelectorAll(".hx-shade").length === 1);
    assert.equal(await page.getByRole("dialog", { name: "编辑配置" }).isVisible(), true, "点击遮罩只关内层，外层保留");
    assert.equal(await bodyOverflow(page), "hidden");
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.querySelectorAll(".hx-shade").length === 0);
    assert.equal(await bodyOverflow(page), "");
    const residual = await page.evaluate(() => {
      const out = {};
      for (const key of ["Escape", "Tab"]) {
        const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
        (document.activeElement || document.body).dispatchEvent(event);
        out[key] = event.defaultPrevented;
      }
      return { ...out, overflowY: document.body.style.overflowY, overflowX: document.body.style.overflowX };
    });
    assert.deepEqual(residual, { Escape: false, Tab: false, overflowY: "", overflowX: "" }, "全部关闭后无残留拦截与滚动锁");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ---------------------------------------------------------------- HnDrawer
async function drawerDesktop() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "drawer");
    const sheet = page.locator(".hx-drawer-sheet");
    const open = async () => {
      await page.locator("#open-drawer").click();
      await sheet.waitFor();
      await page.waitForTimeout(30);
    };
    const esc = async () => {
      await page.keyboard.press("Escape");
      await sheet.waitFor({ state: "hidden" });
    };
    // 默认宽度 420，贴右侧，全高；关闭按钮可访问名称；焦点陷阱与归还。
    await open();
    let r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 420);
    near(r.right, 1280);
    near(r.y, 0);
    near(r.height, 900);
    assert.equal((await page.getByRole("dialog", { name: "筛选项目" }).count()), 1);
    assert.equal(await page.locator(".hx-drawer-sheet .hx-dismiss").getAttribute("aria-label"), "关闭抽屉");
    assert.equal(await bodyOverflow(page), "hidden");
    assert.equal((await active(page)).cls.includes("hx-dismiss"), true, "初始焦点在关闭按钮");
    for (let index = 0; index < 5; index++) {
      await page.keyboard.press("Tab");
      assert.ok((await active(page)).inDialog === "筛选项目", "Tab 焦点留在抽屉内");
    }
    await page.locator(".hx-drawer-sheet .hx-dismiss").click();
    await sheet.waitFor({ state: "hidden" });
    await waitEvents(page, "model:false|cancel");
    assert.equal(await bodyOverflow(page), "");
    assert.equal((await active(page)).text, "打开抽屉", "关闭后焦点回到触发按钮");
    // Esc 关闭
    await open();
    await esc();
    await waitEvents(page, "model:false|cancel|model:false|cancel");
    // 遮罩关闭
    await open();
    await page.mouse.click(4, 4);
    await sheet.waitFor({ state: "hidden" });
    // 尺寸：sm / md / lg / full / 数字 / width 覆盖（含字符串）与优先级。
    for (const [values, width] of [
      [{ size: "sm" }, 320],
      [{ size: "md" }, 420],
      [{ size: "lg" }, 560],
      [{ size: "full" }, 1280],
      [{ size: 500 }, 500],
      [{ width: 640 }, 640],
      [{ width: "30rem" }, 480],
      [{ size: "sm", width: 500 }, 500],
    ]) {
      await set(page, { width: undefined, size: undefined, ...values });
      await open();
      r = await rectOf(page, ".hx-drawer-sheet");
      near(r.width, width, 1.5);
      near(r.right, 1280);
      await esc();
    }
    await set(page, { size: undefined, width: undefined });
    // 左侧抽屉
    await set(page, { side: "left" });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.x, 0);
    near(r.width, 420);
    near(r.height, 900);
    await esc();
    // 底部抽屉：默认宽 640、贴底；宽度令牌与居中。
    await set(page, { side: "bottom" });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 640);
    near(r.bottom, 900);
    near(r.x, 320, 1.5);
    assert.ok(r.height <= 900 && r.height > 0, "底部抽屉不高于视口");
    await esc();
    // footer 插槽：位于底部、在正文之后，按钮可用；sheet 带 hx-has-footer。
    await set(page, { side: "right", size: "md", footer: true });
    await open();
    await page.locator(".hx-drawer-footer").waitFor();
    assert.equal(await sheet.evaluate((el) => el.classList.contains("hx-has-footer")), true);
    const footerRect = await rectOf(page, ".hx-drawer-footer");
    const bodyRect = await rectOf(page, ".hx-drawer-body");
    near(footerRect.bottom, 900, 1.5);
    assert.ok(footerRect.y >= bodyRect.bottom - 1, "footer 在正文之后");
    const applyRect = await rectOf(page, "#drawer-apply");
    assert.ok(applyRect.bottom <= 900 && applyRect.right <= 1280, "footer 按钮在视口内");
    await page.locator("#drawer-apply").click();
    await waitEventsEnd(page, "apply");
    await page.locator(".hx-drawer-sheet .hx-dismiss").click();
    await sheet.waitFor({ state: "hidden" });
    await waitEventsEnd(page, "apply|model:false|cancel");
    // footer 内容较长时正文区可滚动、不横向溢出。
    await open();
    assert.equal(await page.locator(".hx-drawer-sheet").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, "抽屉不横向溢出");
    await esc();
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function drawerMobile() {
  const { page, errors } = await openPage(390, 844);
  try {
    await mount(page, "drawer");
    const sheet = page.locator(".hx-drawer-sheet");
    const open = async () => {
      await page.locator("#open-drawer").click();
      await sheet.waitFor();
      await page.waitForTimeout(30);
    };
    const close = async () => {
      await page.locator(".hx-drawer-sheet .hx-dismiss").click();
      await sheet.waitFor({ state: "hidden" });
    };
    // 390：右侧抽屉全宽全高。
    await open();
    let r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 390);
    near(r.x, 0);
    near(r.y, 0);
    near(r.height, 844);
    assert.equal(await page.locator(".hx-drawer-sheet").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, "移动端抽屉不横向溢出");
    await close();
    // 即使传 size=lg 也全宽。
    await set(page, { size: "lg" });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 390);
    near(r.x, 0);
    near(r.height, 844);
    await close();
    // 左侧
    await set(page, { side: "left", size: undefined });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.x, 0);
    near(r.width, 390);
    near(r.height, 844);
    await close();
    // 底部：移动端全宽全高，footer 在视口内可点。
    await set(page, { side: "bottom", footer: true });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 390);
    near(r.x, 0);
    near(r.y, 0);
    near(r.height, 844);
    await page.locator("#drawer-apply").waitFor();
    const applyRect = await rectOf(page, "#drawer-apply");
    assert.ok(applyRect.bottom <= 845 && applyRect.x >= 0 && applyRect.right <= 390, "底部抽屉 footer 按钮在视口内");
    assert.equal(await noHorizontalOverflow(page), true);
    await close();
    // 320 / 240 最窄：全宽全高且不横向溢出。
    for (const [width, height] of [[320, 640], [240, 640]]) {
      await page.setViewportSize({ width, height });
      await set(page, { side: "right", footer: true });
      await open();
      r = await rectOf(page, ".hx-drawer-sheet");
      near(r.x, 0);
      near(r.y, 0);
      near(r.width, width);
      near(r.height, height);
      assert.equal(await page.locator(".hx-drawer-sheet").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, width + " 宽抽屉不横向溢出");
      const footer = await rectOf(page, ".hx-drawer-footer");
      assert.ok(footer.x >= 0 && footer.right <= width + 0.5 && footer.bottom <= height + 0.5, width + " 宽 footer 不裁切");
      assert.equal(await noHorizontalOverflow(page), true, width + " 宽页面不横向溢出");
      await close();
    }
    // 1440 桌面：默认 420，底部默认 640。
    await page.setViewportSize({ width: 1440, height: 900 });
    await set(page, { side: "right", footer: false, size: undefined });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 420);
    await close();
    await set(page, { side: "bottom" });
    await open();
    r = await rectOf(page, ".hx-drawer-sheet");
    near(r.width, 640);
    near(r.bottom, 900);
    await close();
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ---------------------------------------------------------------- HnPopconfirm
async function popconfirmRich() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "popconfirm");
    const trigger = page.locator(".hx-popconfirm-trigger");
    assert.equal(await trigger.getAttribute("aria-haspopup"), "dialog");
    assert.equal(await trigger.getAttribute("aria-expanded"), "false");
    await trigger.click();
    const panel = page.locator(".hx-popconfirm");
    await panel.waitFor();
    await page.waitForTimeout(40);
    assert.equal(await trigger.getAttribute("aria-expanded"), "true");
    assert.equal(await panel.getAttribute("role"), "dialog");
    assert.equal(await panel.getAttribute("aria-modal"), "false");
    assert.equal(await panel.getAttribute("aria-label"), "删除站点？", "面板可访问名称取 title");
    // 富内容：标题、说明、默认插槽、nodes、impact。
    assert.equal((await page.locator(".hx-popconfirm-head .hx-heading").innerText()).trim(), "删除站点？");
    assert.equal((await page.locator(".hx-popconfirm-desc").innerText()).trim(), "删除后该站点不再接收流量。");
    assert.equal(await page.locator("#pc-reason").isVisible(), true, "默认插槽富内容可见");
    assert.match(await page.locator(".rich-slot").innerText(), /自定义富内容/);
    const nodesText = await page.locator(".hx-popconfirm-nodes").innerText();
    assert.match(nodesText, /站点 example\.com/);
    assert.match(nodesText, /流量 12\.4k\/日/);
    assert.match(nodesText, /绑定证书/);
    assert.match(nodesText, /2 张/);
    assert.equal(await page.locator(".hx-popconfirm-nodes .hx-popconfirm-node").count(), 2);
    const impact = page.locator(".hx-popconfirm-impact");
    assert.equal(await impact.evaluate((el) => el.classList.contains("hx-popconfirm-impact-danger")), true, "danger 使用危险影响说明块");
    assert.match(await impact.innerText(), /影响说明/);
    assert.match(await impact.innerText(), /将同时删除 3 条规则与 2 张证书/);
    assert.equal(await cssOf(page, ".hx-popconfirm-impact", "background-color"), "rgb(255, 240, 243)", "危险影响块使用 rose 底");
    // 危险确认：hx-destructive + 实心 danger 底。
    const confirm = page.locator(".hx-popconfirm-confirm");
    assert.equal(await confirm.evaluate((el) => el.classList.contains("hx-destructive")), true, "危险确认使用 hx-destructive");
    assert.equal(await cssOf(page, ".hx-popconfirm-confirm", "background-color"), "rgb(179, 41, 68)", "危险确认按钮实心 danger");
    assert.equal((await page.locator(".hx-popconfirm-cancel").innerText()).trim(), "保留");
    assert.equal((await confirm.innerText()).trim(), "删除");
    // 层级 token：浮层 1250。
    near(Number(await cssOf(page, ".hx-popconfirm", "z-index")), 1250, 0.01);
    // 宿主覆盖 --hn-z-dropdown 后浮层层级立即生效。
    await page.evaluate(() => document.getElementById("app").style.setProperty("--hn-z-dropdown", "1700"));
    await page.waitForTimeout(20);
    near(Number(await cssOf(page, ".hx-popconfirm", "z-index")), 1700, 0.01);
    await page.evaluate(() => document.getElementById("app").style.removeProperty("--hn-z-dropdown"));
    // 初始焦点为取消（面板内首个按钮）；取消不发 confirmed，焦点归还触发器。
    assert.equal((await active(page)).text, "保留", "Popconfirm 初始焦点为取消按钮");
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    assert.equal(await trigger.getAttribute("aria-expanded"), "false");
    await delay(40);
    assert.equal((await active(page)).text, "删除站点", "关闭后焦点回到触发按钮");
    assert.equal(await eventsText(page), "", "取消不发 confirmed");

    // 旧用法：只有 message/danger，无 title/description/nodes/impact/插槽。
    await set(page, { title: "", description: "", message: "确认移除？", nodes: [], impact: "", rich: false, danger: false, confirmLabel: "确认", cancelLabel: "取消" });
    await trigger.click();
    await panel.waitFor();
    await page.waitForTimeout(30);
    assert.match(await panel.innerText(), /确认移除？/);
    assert.equal(await page.locator(".hx-popconfirm-head").count(), 0, "无 title 不渲染标题区");
    assert.equal(await page.locator(".hx-popconfirm-nodes").count(), 0);
    assert.equal(await page.locator(".hx-popconfirm-impact").count(), 0, "非 danger 且无 impact 时不渲染影响块");
    assert.equal(await panel.getAttribute("aria-label"), "删除站点", "无 title 时以 label 作为可访问名称");
    assert.equal(await page.locator(".hx-popconfirm-confirm").evaluate((el) => el.classList.contains("hx-primary")), true, "非危险确认使用 primary");
    assert.equal(await page.locator(".hx-popconfirm-confirm").evaluate((el) => el.classList.contains("hx-destructive")), false);
    // 未提供 confirm（confirmMode=none）时确认也成功并关闭。
    await set(page, { confirmMode: "none" });
    await page.locator(".hx-popconfirm-confirm").click();
    await panel.waitFor({ state: "hidden" });
    await waitEvents(page, "confirmed");
    await delay(30);
    assert.equal((await active(page)).text, "删除站点", "确认成功后焦点回到触发按钮");

    // danger 且未传 impact：给出通用影响说明。
    await set(page, { title: "删除规则？", danger: true, impact: "", rich: false });
    await trigger.click();
    await panel.waitFor();
    await page.waitForTimeout(30);
    const auto = page.locator(".hx-popconfirm-impact");
    await auto.waitFor();
    assert.match(await auto.innerText(), /请确认影响范围后再继续/);
    assert.equal(await auto.evaluate((el) => el.classList.contains("hx-popconfirm-impact-danger")), true);
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    // 非 danger 自定义 impact 使用普通说明块。
    await set(page, { danger: false, impact: "仅影响当前筛选条件。", title: "", rich: false });
    await trigger.click();
    await panel.waitFor();
    await page.waitForTimeout(30);
    assert.match(await page.locator(".hx-popconfirm-impact").innerText(), /说明/);
    assert.equal(await page.locator(".hx-popconfirm-impact").evaluate((el) => el.classList.contains("hx-popconfirm-impact-danger")), false);
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    // confirmDisabled：确认禁用，取消仍可关闭。
    await set(page, { confirmDisabled: true, danger: true, title: "删除站点？", rich: true });
    await trigger.click();
    await panel.waitFor();
    assert.equal(await page.locator(".hx-popconfirm-confirm").isDisabled(), true);
    await page.evaluate(() => document.querySelector(".hx-popconfirm-confirm")?.click());
    await delay(40);
    assert.equal(await panel.isVisible(), true, "confirmDisabled 时确认不触发");
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    assert.equal(await eventsText(page), "confirmed", "禁用确认不产生新事件");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function popconfirmAsync() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "popconfirm");
    const trigger = page.locator(".hx-popconfirm-trigger");
    const panel = page.locator(".hx-popconfirm");
    const openPanel = async () => {
      await trigger.click();
      await panel.waitFor();
      await page.waitForTimeout(30);
    };
    // 异步抛错：处理中禁用、错误可读并保留面板；重试成功后关闭并 confirmed。
    await set(page, { confirmMode: "throw" });
    await openPanel();
    await page.locator(".hx-popconfirm-confirm").click();
    await page.waitForFunction(() => document.querySelector(".hx-popconfirm-confirm")?.disabled === true);
    assert.equal((await page.locator(".hx-popconfirm-confirm").innerText()).trim(), "处理中");
    assert.equal(await page.locator(".hx-popconfirm-cancel").isDisabled(), true, "处理中禁用取消");
    // 处理中 Esc 不关闭。
    await page.keyboard.press("Escape");
    await delay(40);
    assert.equal(await panel.isVisible(), true, "处理中 Esc 不关闭");
    await page.locator(".hx-popconfirm-error[role=alert]").waitFor();
    assert.equal((await page.locator(".hx-popconfirm-error").innerText()).trim(), "网络异常，删除未执行");
    assert.equal(await panel.isVisible(), true, "异步失败保留面板");
    assert.equal(await eventsText(page), "", "异步失败不触发 confirmed");
    assert.equal(await page.locator(".hx-popconfirm-confirm").isDisabled(), false, "失败后可重试");
    assert.equal((await page.locator(".hx-popconfirm-confirm").innerText()).trim(), "删除");
    assert.equal((await callsOf(page)).confirm, 1);
    // 重试成功：错误清空、关闭、confirmed。
    await set(page, { confirmMode: "ok" });
    await page.locator(".hx-popconfirm-confirm").click();
    await page.waitForFunction(() => !document.querySelector(".hx-popconfirm-error"));
    await panel.waitFor({ state: "hidden" });
    await waitEvents(page, "confirmed");
    await delay(40);
    assert.equal((await active(page)).text, "删除站点", "成功后焦点回到触发按钮");
    assert.equal((await callsOf(page)).confirm, 2);

    // 同步抛错 + errorMessage 覆盖。
    await mount(page, "popconfirm");
    await set(page, { confirmMode: "syncThrow", errorMessage: "请稍后重试" });
    await openPanel();
    await page.locator(".hx-popconfirm-confirm").click();
    await page.locator(".hx-popconfirm-error[role=alert]").waitFor();
    assert.equal((await page.locator(".hx-popconfirm-error").innerText()).trim(), "请稍后重试", "errorMessage 覆盖内部错误文案");
    assert.equal(await panel.isVisible(), true);
    assert.equal(await eventsText(page), "");
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    assert.equal(await eventsText(page), "");
    // 重新打开：错误已清除。
    await openPanel();
    assert.equal(await page.locator(".hx-popconfirm-error").count(), 0, "重新打开清空旧错误");
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });

    // 异步 gate：重复点击只执行一次；Esc 无效；成功后关闭。
    await mount(page, "popconfirm");
    await set(page, { confirmMode: "gate" });
    await openPanel();
    await page.evaluate(() => {
      const button = document.querySelector(".hx-popconfirm-confirm");
      button.click();
      button.click();
    });
    await page.waitForFunction(() => window.__fx && document.querySelector(".hx-popconfirm-confirm")?.disabled === true);
    assert.equal((await callsOf(page)).confirm, 1, "忙碌期间不重复提交");
    await page.keyboard.press("Escape");
    await page.mouse.click(4, 4);
    await delay(50);
    assert.equal(await panel.isVisible(), true, "忙碌期间 Esc/外部点击不关闭");
    await page.evaluate(() => window.__fx.resolveConfirm());
    await panel.waitFor({ state: "hidden" });
    await waitEvents(page, "confirmed");
    await delay(40);
    assert.equal((await active(page)).text, "删除站点", "确认成功后焦点回到触发按钮");
    // gate 拒绝（reject）显示错误并保留面板。
    await mount(page, "popconfirm");
    await set(page, { confirmMode: "gate" });
    await openPanel();
    await page.locator(".hx-popconfirm-confirm").click();
    await page.waitForFunction(() => document.querySelector(".hx-popconfirm-confirm")?.disabled === true);
    await page.evaluate(() => window.__fx.rejectConfirm("服务端拒绝删除"));
    await page.locator(".hx-popconfirm-error[role=alert]").waitFor();
    assert.equal((await page.locator(".hx-popconfirm-error").innerText()).trim(), "服务端拒绝删除");
    assert.equal(await panel.isVisible(), true);
    assert.equal(await eventsText(page), "");
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });

    // beforeConfirm：false 阻止且不调用 confirm；gate 期间忙碌；true 后调用 confirm。
    await mount(page, "popconfirm");
    await set(page, { confirmMode: "ok", beforeMode: "false" });
    await openPanel();
    await page.locator(".hx-popconfirm-confirm").click();
    await page.locator(".hx-popconfirm-error[role=alert]").waitFor();
    assert.equal((await page.locator(".hx-popconfirm-error").innerText()).trim(), "操作未完成，请检查后重试");
    assert.deepEqual(await callsOf(page), { confirm: 0, before: 1 }, "beforeConfirm=false 不调用 confirm");
    assert.equal(await eventsText(page), "");
    assert.equal(await panel.isVisible(), true, "beforeConfirm=false 保留面板");
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    await set(page, { beforeMode: "gate" });
    await openPanel();
    await page.locator(".hx-popconfirm-confirm").click();
    await page.waitForFunction(() => document.querySelector(".hx-popconfirm-confirm")?.disabled === true);
    assert.equal((await page.locator(".hx-popconfirm-confirm").innerText()).trim(), "处理中");
    await page.keyboard.press("Escape");
    await delay(40);
    assert.equal(await panel.isVisible(), true, "beforeConfirm 等待中 Esc 不关闭");
    await page.evaluate(() => window.__fx.resolveBefore(false));
    await page.locator(".hx-popconfirm-error[role=alert]").waitFor();
    assert.equal(await eventsText(page), "", "beforeConfirm 异步 false 不触发 confirmed");
    assert.equal((await callsOf(page)).confirm, 0);
    await set(page, { beforeMode: "true" });
    await page.locator(".hx-popconfirm-confirm").click();
    await panel.waitFor({ state: "hidden" });
    await waitEvents(page, "confirmed");
    assert.deepEqual(await callsOf(page), { confirm: 1, before: 3 }, "beforeConfirm=true 后才调用 confirm");

    // 键盘：Enter 打开，Esc 关闭并归还焦点，不触发 confirmed。
    await mount(page, "popconfirm");
    await trigger.focus();
    await page.keyboard.press("Enter");
    await panel.waitFor();
    await page.waitForTimeout(30);
    assert.equal((await active(page)).inPopconfirm, true, "Enter 打开后焦点进入面板");
    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "hidden" });
    await delay(40);
    assert.equal((await active(page)).text, "删除站点", "Esc 关闭后焦点归还触发按钮");
    assert.equal(await eventsText(page), "");
    // 取消按钮关闭不发事件。
    await trigger.click();
    await panel.waitFor();
    await page.locator(".hx-popconfirm-cancel").click();
    await panel.waitFor({ state: "hidden" });
    assert.equal(await eventsText(page), "");
    // 窄屏 320：不溢出且按钮可点。
    await page.setViewportSize({ width: 320, height: 640 });
    await mount(page, "popconfirm");
    await openPanel();
    let r = await rectOf(page, ".hx-popconfirm");
    assert.ok(r.x >= 0 && r.right <= 320.5 && r.y >= 0 && r.bottom <= 640.5, "320 宽 Popconfirm 不溢出视口");
    assert.equal(await page.locator(".hx-popconfirm").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, "320 宽内容不横向溢出");
    const confirmRect = await rectOf(page, ".hx-popconfirm-confirm");
    assert.ok(confirmRect.x >= r.x && confirmRect.right <= r.right + 0.5, "320 宽确认按钮在面板内");
    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "hidden" });
    // 240 最窄 + 超长不可断文本：仍不横向溢出。
    await page.setViewportSize({ width: 240, height: 640 });
    await mount(page, "popconfirm");
    await set(page, { nodes: [{ label: "a".repeat(120), detail: "b".repeat(120) }], description: "x".repeat(160) });
    await page.locator(".hx-popconfirm-trigger").click();
    await page.locator(".hx-popconfirm").waitFor();
    await page.waitForTimeout(40);
    r = await rectOf(page, ".hx-popconfirm");
    assert.ok(r.x >= 0 && r.right <= 240.5, "240 宽 Popconfirm 不溢出视口");
    assert.ok(r.y >= 0 && r.bottom <= 640.5, "240 宽 Popconfirm 不超出视口高度");
    assert.equal(await page.locator(".hx-popconfirm").evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true, "240 宽长文本换行不横向溢出");
    await page.locator(".hx-popconfirm-cancel").click();
    await page.locator(".hx-popconfirm").waitFor({ state: "hidden" });
    // 1440：常规宽度，不溢出。
    await page.setViewportSize({ width: 1440, height: 900 });
    await mount(page, "popconfirm");
    await page.locator(".hx-popconfirm-trigger").click();
    await page.locator(".hx-popconfirm").waitFor();
    await page.waitForTimeout(30);
    r = await rectOf(page, ".hx-popconfirm");
    assert.ok(r.width <= 340.5 && r.x >= 0 && r.right <= 1440, "1440 下 Popconfirm 宽度有界且在视口内");
    await page.keyboard.press("Escape");
    await page.locator(".hx-popconfirm").waitFor({ state: "hidden" });
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ---------------------------------------------------------------- HnToast
async function toastPositionsAndAria() {
  const { page, errors } = await openPage(1440, 900);
  try {
    await mount(page, "toast");
    await set(page, { duration: 0, message: "已保存设置" });
    await page.locator(".hx-toast").waitFor();
    await page.waitForTimeout(30);
    const positions = [
      ["top", (r) => near((r.x + r.right) / 2, 720, 2) || near(r.y, 18, 2)],
      ["bottom", (r) => near((r.x + r.right) / 2, 720, 2) || near(r.bottom, 900 - 24, 2)],
      ["top-left", (r) => near(r.x, 12, 2) || near(r.y, 18, 2)],
      ["top-right", (r) => near(r.right, 1440 - 12, 2) || near(r.y, 18, 2)],
      ["bottom-left", (r) => near(r.x, 12, 2) || near(r.bottom, 900 - 24, 2)],
      ["bottom-right", (r) => near(r.right, 1440 - 12, 2) || near(r.bottom, 900 - 24, 2)],
    ];
    try {
      for (const [position, check] of positions) {
        await set(page, { position });
        await page.waitForTimeout(40);
        const r = await rectOf(page, ".hx-toast");
        const classOk = await page.locator(".hx-toast").evaluate((el, name) => el.classList.contains("hx-toast-" + name), position);
        assert.equal(classOk, true, position + " 根类名");
        check(r);
        assert.ok(r.x >= 0 && r.right <= 1440 && r.y >= 0 && r.bottom <= 900, position + " 在视口内");
      }
    } catch (error) {
      throw new Error("位置断言失败：" + error.message);
    }
    // offset 叠加在默认安全距离上；0 不偏移。
    await set(page, { position: "top", offset: 40 });
    await page.waitForTimeout(40);
    near((await rectOf(page, ".hx-toast")).y, 58, 2);
    await set(page, { position: "bottom", offset: 30 });
    await page.waitForTimeout(40);
    near((await rectOf(page, ".hx-toast")).bottom, 900 - 24 - 30, 2);
    await set(page, { offset: undefined, position: "top" });
    await page.waitForTimeout(40);
    near((await rectOf(page, ".hx-toast")).y, 18, 2);

    // kind 扩展：warning/info/success/error 的类、符号与 aria 语义。
    const kinds = [
      ["info", "i", "status", "polite"],
      ["success", "✓", "status", "polite"],
      ["warning", "!", "status", "polite"],
      ["error", "!", "alert", "assertive"],
    ];
    for (const [kind, symbol, role, live] of kinds) {
      await set(page, { kind });
      await page.waitForTimeout(40);
      const toast = page.locator(".hx-toast");
      assert.equal(await toast.evaluate((el, name) => el.classList.contains("hx-toast-" + name), kind), true, kind + " 类名");
      assert.equal((await page.locator(".hx-toast-symbol").innerText()).trim(), symbol, kind + " 符号");
      assert.equal(await toast.getAttribute("role"), role, kind + " role");
      assert.equal(await toast.getAttribute("aria-live"), live, kind + " aria-live");
      assert.equal(await toast.getAttribute("aria-atomic"), "true");
      assert.equal(await page.locator(".hx-toast-symbol").getAttribute("aria-hidden"), "true");
    }
    // 多实例独立：不同位置可同时显示且不重叠（各自 v-model 独立）。
    await set(page, { kind: "info", message: "规则已更新", position: "bottom-right" });
    await set(page, { second: "后台同步完成" });
    await page.waitForFunction(() => document.querySelectorAll(".hx-toast").length === 2);
    await page.waitForTimeout(30);
    assert.equal(await page.locator(".hx-toast").count(), 2, "两个 Toast 实例可同时显示");
    const first = await rectOf(page, ".hx-toast", 0);
    const second = await page.locator(".hx-toast").nth(1).evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x, y: r.y, right: r.right, bottom: r.bottom };
    });
    assert.ok(first.x >= second.right || first.right <= second.x || first.y >= second.bottom || first.bottom <= second.y, "两个 Toast 位置不重叠");
    assert.equal((await eventsText(page, "events2")).includes("model:"), false, "多实例互不清空");
    await set(page, { message: "", second: "" });
    await page.waitForFunction(() => document.querySelectorAll(".hx-toast").length === 0);
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function toastTiming() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "toast");
    // 替换模式：新文案立即替换并重新计时，旧计时器不能提前清掉新提示。
    await set(page, { duration: 300, message: "第一条" });
    await page.locator(".hx-toast").waitFor();
    await delay(60);
    await set(page, { duration: 700, message: "第二条" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "第二条");
    await delay(320); // 此时已超过第一条的 300ms 期限，但第二条（700ms）仍在
    assert.equal((await page.locator(".hx-toast-text").innerText()).trim(), "第二条", "替换后旧计时器不得提前清掉新提示");
    assert.equal(await eventsText(page), "", "新提示期限前不 emit");
    await page.waitForFunction(() => (document.getElementById("events")?.textContent || "").includes("model:"), null, { timeout: 1600 });
    await page.locator(".hx-toast").waitFor({ state: "hidden" });
    await waitEvents(page, "model:");
    // duration=0 不自动关闭；改回正数后重新计时并清空（旧行为）。
    await set(page, { duration: 0, message: "常驻提示" });
    await page.locator(".hx-toast").waitFor();
    await delay(320);
    assert.equal(await page.locator(".hx-toast").isVisible(), true, "duration=0 不自动关闭");
    assert.equal(await eventsText(page), "model:");
    await set(page, { duration: 160 });
    await page.locator(".hx-toast").waitFor({ state: "hidden", timeout: 900 });
    await waitEvents(page, "model:|model:");

    // 同值再次赋值不触发变更、不重计时：应在首次设置的期限内清空。
    await mount(page, "toast");
    await set(page, { duration: 800, message: "同值提示" });
    await page.locator(".hx-toast").waitFor();
    await delay(380);
    const sameValueAt = Date.now();
    await page.evaluate(() => { window.__fx.state.message.value = "同值提示"; });
    // 原期限在首次设置后约 800ms；同值不重计时则剩余约 420ms，若重计时才会接近 800ms。
    await page.waitForFunction(() => (document.getElementById("events")?.textContent || "").includes("model:"), null, { timeout: 700 });
    const waited = Date.now() - sameValueAt;
    assert.equal(await eventsText(page), "model:");
    assert.ok(waited < 700, "同值再次赋值不重计时（应在原期限内清空），实际等待 " + waited + "ms");

    // 卸载清理：卸载后旧定时器不得迟到回调。
    await mount(page, "toast");
    await set(page, { duration: 220, message: "卸载前" });
    await page.locator(".hx-toast").waitFor();
    await delay(40);
    await page.evaluate(() => window.__fx.unmount());
    await delay(360);
    assert.deepEqual(await page.evaluate(() => window.__fx.events.value.slice()), [], "卸载后不应有迟到清空回调");
    assert.equal(await page.locator(".hx-toast").count(), 0, "卸载后 Toast 已移除");
    assert.equal(await bodyOverflow(page), "", "Toast 不锁滚动");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function toastQueue() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "toast");
    // queue=true：连续操作逐条展示，不互相覆盖；全部展示完只 emit 一次空字符串。
    await set(page, { queue: true, duration: 220, message: "A" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "A");
    await delay(30);
    await set(page, { message: "B" });
    await page.waitForTimeout(60);
    assert.equal((await page.locator(".hx-toast-text").innerText()).trim(), "A", "排队时当前提示不被新文案覆盖");
    await set(page, { message: "C" });
    await page.waitForTimeout(40);
    assert.equal((await page.locator(".hx-toast-text").innerText()).trim(), "A", "连续消息继续排队");
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "B", null, { timeout: 1500 });
    assert.equal(await eventsText(page), "", "队列未清空前不 emit 空字符串");
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "C", null, { timeout: 1500 });
    await page.locator(".hx-toast").waitFor({ state: "hidden", timeout: 1500 });
    await waitEvents(page, "model:");
    assert.equal(await page.locator(".hx-toast").count(), 0, "队列结束后隐藏");

    // 队列模式下 action：立即展示下一条，随后自动结束；action 只 emit 一次。
    await mount(page, "toast");
    await set(page, { queue: true, duration: 400, actionLabel: "撤销", message: "可撤销A" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "可撤销A");
    await page.locator(".hx-toast-action").waitFor();
    await set(page, { message: "后续B" });
    await page.waitForTimeout(50);
    assert.equal((await page.locator(".hx-toast-text").innerText()).trim(), "可撤销A");
    await page.locator(".hx-toast-action").click();
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "后续B", null, { timeout: 500 });
    assert.equal(await eventsText(page), "action", "点击 action 立即 emit action 并切到下一条");
    await page.locator(".hx-toast").waitFor({ state: "hidden", timeout: 1200 });
    await waitEvents(page, "action|model:");

    // 队列模式外部清空：结束当前并清空排队，之后不复活。
    await mount(page, "toast");
    await set(page, { queue: true, duration: 450, message: "X" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "X");
    await set(page, { message: "Y" });
    await delay(40);
    await set(page, { message: "" });
    await page.locator(".hx-toast").waitFor({ state: "hidden" });
    await delay(520);
    assert.equal(await page.locator(".hx-toast").count(), 0, "外部清空后排队内容不再显示");
    assert.equal(await eventsText(page), "", "外部清空不触发组件 emit 空字符串");

    // 关闭 queue 回落为替换模式：新文案立即覆盖旧提示。
    await mount(page, "toast");
    await set(page, { queue: true, duration: 600, message: "旧提示" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "旧提示");
    await set(page, { message: "排队提示" });
    await delay(40);
    await set(page, { queue: false });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "排队提示", null, { timeout: 700 });
    await set(page, { message: "新提示" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "新提示");
    assert.equal(await page.locator(".hx-toast").count(), 1, "替换模式下只显示最新一条");
    await set(page, { duration: 120 });
    await page.locator(".hx-toast").waitFor({ state: "hidden", timeout: 900 });

    // 队列模式卸载：排队与计时器一起释放，不迟到回调。
    await mount(page, "toast");
    await set(page, { queue: true, duration: 200, message: "队列一" });
    await page.waitForFunction(() => document.querySelector(".hx-toast-text")?.textContent === "队列一");
    await set(page, { message: "队列二" });
    await delay(30);
    await page.evaluate(() => window.__fx.unmount());
    await delay(320);
    assert.deepEqual(await page.evaluate(() => window.__fx.events.value.slice()), [], "队列模式卸载后无迟到回调");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

async function toastActionAndLayering() {
  const { page, errors } = await openPage();
  try {
    await mount(page, "toast");
    // action：可点击、发 action、关闭并释放计时器；按钮可 Tab 聚焦，关闭后不保留焦点。
    await set(page, { duration: 280, actionLabel: "撤销", message: "已移除规则" });
    const action = page.locator(".hx-toast-action");
    await action.waitFor();
    assert.equal(await action.getAttribute("type"), "button");
    assert.equal(await action.evaluate((el) => getComputedStyle(el).pointerEvents), "auto", "action 按钮可点击");
    await action.focus();
    assert.equal((await active(page)).cls.includes("hx-toast-action"), true, "action 按钮可聚焦");
    await action.click();
    await page.locator(".hx-toast").waitFor({ state: "hidden" });
    await waitEvents(page, "action|model:");
    const focusedInToast = await page.evaluate(() => !!document.activeElement?.closest?.(".hx-toast"));
    assert.equal(focusedInToast, false, "关闭后焦点不留在已移除的 Toast 内");
    await delay(360);
    assert.equal(await eventsText(page), "action|model:", "action 关闭后计时器已释放，不重复 emit");
    // 无 action 时根节点不拦截点击（保持旧行为）。
    await set(page, { actionLabel: undefined, duration: 0, message: "提示" });
    await page.locator(".hx-toast").waitFor();
    assert.equal(await page.locator(".hx-toast").evaluate((el) => getComputedStyle(el).pointerEvents), "none");
    assert.equal(await page.locator(".hx-toast-action").count(), 0, "无 actionLabel 不渲染操作按钮");
    await set(page, { message: "" });

    // 层级 token 与 bottom 不遮抽屉标题。
    await mount(page, "toast");
    const tokens = await page.evaluate(() => {
      const style = getComputedStyle(document.getElementById("app"));
      return {
        drawer: style.getPropertyValue("--hn-z-drawer").trim(),
        dialog: style.getPropertyValue("--hn-z-dialog").trim(),
        dropdown: style.getPropertyValue("--hn-z-dropdown").trim(),
        toast: style.getPropertyValue("--hn-z-toast").trim(),
      };
    });
    assert.deepEqual(tokens, { drawer: "1090", dialog: "1100", dropdown: "1250", toast: "1300" }, "z-index token 定义在 .hx-root");
    // 宿主覆盖 token 后抽屉层与 Toast 层立即生效（验证 gap-overlays 晚于 core/navigation/feedback 加载）。
    await page.evaluate(() => {
      const root = document.getElementById("app");
      root.style.setProperty("--hn-z-drawer", "1600");
      root.style.setProperty("--hn-z-toast", "1800");
    });
    await page.waitForTimeout(20);
    await page.locator("#open-drawer").click();
    await page.getByRole("dialog", { name: "筛选项目" }).waitFor();
    await page.waitForTimeout(40);
    await set(page, { duration: 0, position: "bottom", kind: "success", message: "站点设置已保存" });
    await page.locator(".hx-toast").waitFor();
    await page.waitForTimeout(40);
    const titleRect = await rectOf(page, ".hx-drawer-head .hx-heading");
    const toastRect = await rectOf(page, ".hx-toast");
    assert.ok(toastRect.y > titleRect.bottom + 40, "bottom Toast 位于抽屉标题下方，不遮挡标题");
    assert.ok(toastRect.bottom <= 900 && toastRect.bottom >= 900 - 40, "bottom Toast 贴底部安全区");
    const toastZ = Number(await cssOf(page, ".hx-toast", "z-index"));
    const drawerZ = Number(await cssOf(page, ".hx-shade.hx-drawer", "z-index"));
    assert.ok(toastZ > drawerZ, "Toast 层级高于抽屉（可见），但 bottom 位置避开标题");
    near(drawerZ, 1600, 0.01);
    near(toastZ, 1800, 0.01);
    await page.evaluate(() => {
      const root = document.getElementById("app");
      root.style.removeProperty("--hn-z-drawer");
      root.style.removeProperty("--hn-z-toast");
    });
    await page.waitForTimeout(20);
    // 抽屉打开时底部 Toast 的操作按钮可点击（不被遮罩拦截）。
    await set(page, { actionLabel: "查看", message: "站点设置已保存" });
    await page.locator(".hx-toast-action").waitFor();
    const actionRect = await rectOf(page, ".hx-toast-action");
    const hit = await page.evaluate(({ x, y }) => {
      const el = document.elementFromPoint(x, y);
      return !!el?.closest?.(".hx-toast-action");
    }, { x: actionRect.x + actionRect.width / 2, y: actionRect.y + actionRect.height / 2 });
    assert.equal(hit, true, "底部 Toast 的 action 按钮位于最上层可点击");
    await page.locator(".hx-toast-action").click();
    await page.locator(".hx-toast").waitFor({ state: "hidden" });
    await waitEvents(page, "action|model:");
    await page.keyboard.press("Escape");
    await page.getByRole("dialog", { name: "筛选项目" }).waitFor({ state: "hidden" });

    // 移动端 390：bottom Toast 同样不遮抽屉标题，within 视口。
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#open-drawer").click();
    await page.getByRole("dialog", { name: "筛选项目" }).waitFor();
    await page.waitForTimeout(30);
    await set(page, { actionLabel: "撤销", duration: 0, position: "bottom", message: "移动端底部提示" });
    await page.locator(".hx-toast").waitFor();
    await page.waitForTimeout(30);
    const mTitle = await rectOf(page, ".hx-drawer-head .hx-heading");
    const mToast = await rectOf(page, ".hx-toast");
    assert.ok(mToast.y > mTitle.bottom + 40, "移动端 bottom Toast 不遮挡抽屉标题");
    assert.ok(mToast.x >= 0 && mToast.right <= 390.5 && mToast.bottom <= 844.5, "移动端 bottom Toast 在视口内");
    // 移动端 top 使用旧安全距离 52px。
    await set(page, { position: "top", actionLabel: undefined, message: "移动端顶部提示" });
    await page.waitForTimeout(40);
    near((await rectOf(page, ".hx-toast")).y, 52, 2);
    await set(page, { message: "" });

    // 240 最窄：长文案 + action 不横向溢出，按钮可点。
    await page.setViewportSize({ width: 240, height: 640 });
    await set(page, { duration: 0, position: "top", actionLabel: "重试", message: "这是一条很长的提示文案用于验证最窄视口下不会横向溢出布局".repeat(2) });
    await page.locator(".hx-toast").waitFor();
    await page.waitForTimeout(40);
    const narrow = await rectOf(page, ".hx-toast");
    assert.ok(narrow.x >= 0 && narrow.right <= 240.5, "240 宽 Toast 不横向溢出");
    assert.ok(narrow.y >= 0 && narrow.bottom <= 640.5, "240 宽 Toast 不超出视口");
    const narrowAction = await rectOf(page, ".hx-toast-action");
    assert.ok(narrowAction.x >= narrow.x && narrowAction.right <= narrow.right + 0.5, "240 宽 action 按钮留在 Toast 内");
    assert.equal(await noHorizontalOverflow(page), true, "240 宽页面不横向溢出");
    await page.locator(".hx-toast-action").click();
    await page.locator(".hx-toast").waitFor({ state: "hidden" });
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ---------------------------------------------------------------- 运行
const suite = [
  ["HnDialog 旧默认用法：确认/取消/Esc/遮罩/关闭按钮/焦点归还/滚动锁", dialogLegacy],
  ["HnDialog 关闭按钮与 closeOnEsc/closeOnBackdrop/showClose/customActions/confirmDisabled/locked", dialogControls],
  ["HnDialog size 预设/全屏与 240–1440 不裁切", dialogSizes],
  ["HnDialog footer 插槽与 beforeClose 异步失败/成功/抛错/取消/dismiss/卸载", dialogFooterAndGuards],
  ["HnDialog confirming 与宿主错误提示/自定义文案", dialogConfirmingAndError],
  ["HnDialog 嵌套与焦点陷阱：Esc 逐层、滚动锁、焦点归还", dialogNestedFocus],
  ["HnDrawer 宽度/尺寸/width 覆盖/三侧/footer/关闭与焦点", drawerDesktop],
  ["HnDrawer 移动端全宽全高与 240/320 不裁切", drawerMobile],
  ["HnPopconfirm 富内容/危险影响说明/aria/旧用法兼容", popconfirmRich],
  ["HnPopconfirm 异步错误/重试/守卫/键盘/焦点归还/窄屏", popconfirmAsync],
  ["HnToast 六种位置/offset/kind 扩展/aria/多实例", toastPositionsAndAria],
  ["HnToast 替换重计时/duration=0/同值不重计时/卸载清理", toastTiming],
  ["HnToast queue 排队/action 推进/外部清空/回落替换", toastQueue],
  ["HnToast action 点击与焦点释放/层级 token/bottom 不遮抽屉标题/240 不溢出", toastActionAndLayering],
];

console.log("engine", (await browser.version?.()) || "");
// HN_OVERLAYS_ONLY 用于本地按名称筛选场景；默认跑完整套件。
const only = process.env.HN_OVERLAYS_ONLY;
for (const [name, run] of suite) {
  if (only && !name.includes(only)) continue;
  await scenario(name, run);
}
await browser.close();

if (failures.length) {
  console.error("\ngap-overlays: " + failures.length + " scenario(s) failed, " + passed + " passed");
  process.exitCode = 1;
} else {
  console.log("\ngap-overlays: all " + passed + " scenarios passed");
}
