// VUNO-OVERLAY-401：浮层（Popover/Dropdown/Popconfirm/Tooltip）与模态（Dialog/Drawer/Select/DatePicker）
// 必须共用同一个顶层协调器：一次 Esc 只关闭实际最顶层；焦点逐层回到仍存在的触发控件；
// 方向键只在浮层内的可导航按钮上生效，textarea/contenteditable/IME 组合一律放行；
// KeepAlive 失活与卸载释放监听，激活且仍打开时重新绑定。
//
// 针对已安装的 @vunojs-ui/vue 包运行：node tests/overlay-mixed.mjs [lab 目录] [包目录]。
// 包目录可显式传入或通过 HN_OVERLAY_PACKAGE 指定；默认检查 lab 与 apps/vue 已安装的包。
// 浏览器默认 Chrome 通道；HN_BROWSER=msedge 或 HN_BROWSER=chrome,msedge 可切换/追加通道。
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const lab = resolve(process.argv[2] || ".");
const req = createRequire(lab + "/package.json");
const { chromium } = req("playwright-core");

const explicitPackage = process.argv[3] || process.env.HN_OVERLAY_PACKAGE;
const targets = explicitPackage
  ? [{ label: resolve(explicitPackage), dir: resolve(explicitPackage) }]
  : [
      { label: "node_modules/@vunojs-ui/vue", dir: lab + "/node_modules/@vunojs-ui/vue" },
      { label: "apps/vue/node_modules/@vunojs-ui/vue", dir: lab + "/apps/vue/node_modules/@vunojs-ui/vue" },
    ].filter((target) => existsSync(target.dir + "/index.js"));
assert.ok(targets.length, "找不到已安装的 @vunojs-ui/vue 包（lab 或 apps/vue）");

const vueDist = [
  lab + "/node_modules/vue/dist/vue.esm-browser.prod.js",
  lab + "/apps/vue/node_modules/vue/dist/vue.esm-browser.prod.js",
].find((file) => existsSync(file));
assert.ok(vueDist, "找不到 vue 浏览器运行时");
const fallbackCss = lab + "/apps/vue/node_modules/@vunojs-ui/vue/style.css";

const SITE = "http://overlay-mixed.test/";
const HTML = [
  '<!doctype html><meta charset="utf-8">',
  "<style>html,body{margin:0}body{min-height:2400px;padding-top:8px}",
  ".hx-root{padding:16px}</style>",
  '<link rel="stylesheet" href="/style.css">',
  '<script type="importmap">{"imports":{"vue":"/vue.js"}}</script>',
  '<main class="hx-root" id="app"></main>',
].join("");

const failures = [];
let passed = 0;
async function scenario(name, run) {
  try {
    await run();
    passed++;
    console.log("PASS " + name);
  } catch (error) {
    failures.push({ name, error });
    console.error(
      "FAIL " + name + "\n  " + String(error.message).split("\n").slice(0, 6).join("\n  "),
    );
  }
}

async function openPage(browser, target) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  const css = existsSync(target.dir + "/style.css") ? target.dir + "/style.css" : fallbackCss;
  await page.route(SITE + "**", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/") return route.fulfill({ contentType: "text/html", body: HTML });
    if (path === "/vue.js") return route.fulfill({ path: vueDist });
    if (path === "/lib.js") return route.fulfill({ path: target.dir + "/index.js" });
    if (path === "/style.css") return route.fulfill({ path: css });
    return route.abort();
  });
  await page.goto(SITE);
  return { page, errors };
}

// 三种夹具：mixed（Popover/Tooltip + Dialog）、keepAlive（缓存页内 Popover）、dialogs（Dialog/Select/Dropdown/Popconfirm 正例）。
async function mount(page, mode) {
  await page.evaluate(async (mode) => {
    const V = await import("/vue.js");
    const U = await import("/lib.js");
    const { h, ref, createApp, defineComponent, KeepAlive } = V;
    const push = (events, value) => {
      events.value = [...events.value, value];
    };
    let render;
    let extra = {};
    if (mode === "mixed") {
      const dialog = ref(false);
      const events = ref([]);
      render = () =>
        h("main", { class: "hx-root" }, [
          h("h1", {}, "混合浮层验证"),
          h(U.HnPopover, { label: "打开资料" }, () => [
            h("textarea", { "aria-label": "多行说明", id: "notes", rows: 4 }),
            h(
              "div",
              {
                id: "editable",
                contenteditable: "true",
                "aria-label": "备注编辑区",
                style: "min-height:24px;border:1px solid #999;padding:2px",
              },
              "可编辑文本",
            ),
            h(
              "button",
              {
                id: "upgrade",
                type: "button",
                onClick: () => {
                  push(events, "open:upgrade");
                  dialog.value = true;
                },
              },
              "升级操作",
            ),
            h(
              "button",
              {
                id: "secondary",
                type: "button",
                onClick: () => push(events, "secondary"),
              },
              "次级操作",
            ),
          ]),
          h(
            U.HnDialog,
            {
              modelValue: dialog.value,
              "onUpdate:modelValue": (value) => (dialog.value = value),
              title: "升级确认",
              onConfirm: () => push(events, "dialog:confirm"),
              onCancel: () => push(events, "dialog:cancel"),
            },
            () => "业务确认",
          ),
          h(U.HnTooltip, { label: "帮助提示", content: "提示内容" }),
          h("output", { id: "events" }, events.value.join("|")),
        ]);
      extra = { dialog, events };
    } else if (mode === "keepAlive") {
      const active = ref(true);
      const mounted = ref(true);
      // 与独立审查夹具一致：Popover 位于被 KeepAlive 缓存的页面组件内部。
      const Cached = defineComponent({
        name: "CachedPage",
        setup: () => () =>
          h(U.HnPopover, { label: "缓存浮层" }, () => [
            h(
              "button",
              {
                id: "leave",
                type: "button",
                onClick: () => (active.value = false),
              },
              "离开页面",
            ),
          ]),
      });
      const Next = defineComponent({
        name: "NextPage",
        setup: () => () => [
          h("h2", {}, "下一页"),
          h("textarea", { "aria-label": "未受浮层影响的输入", id: "next-input", rows: 4 }),
        ],
      });
      render = () =>
        h("main", { class: "hx-root" }, [
          h("h1", {}, "缓存放行验证"),
          mounted.value
            ? h(KeepAlive, null, { default: () => h(active.value ? Cached : Next) })
            : null,
          h(
            "button",
            { id: "back", type: "button", onClick: () => (active.value = true) },
            "回到缓存页",
          ),
        ]);
      extra = {
        active,
        mounted,
        // 模拟外侧父级直接卸载：浮层打开且未走 close，验证 onBeforeUnmount 释放监听与栈条目。
        destroy: () => {
          mounted.value = false;
        },
      };
    } else if (mode === "dialogs") {
      const modal = ref(false);
      const nested = ref(false);
      const selection = ref("");
      const events = ref([]);
      render = () =>
        h("main", { class: "hx-root" }, [
          h("h1", {}, "单栈正例"),
          h(
            "button",
            {
              id: "launch-modal",
              type: "button",
              onClick: () => {
                push(events, "open:modal");
                modal.value = true;
              },
            },
            "编辑配置",
          ),
          h(
            U.HnDialog,
            {
              modelValue: modal.value,
              "onUpdate:modelValue": (value) => (modal.value = value),
              title: "配置弹窗",
              onCancel: () => push(events, "modal:cancel"),
              onConfirm: () => push(events, "modal:confirm"),
            },
            () => [
              h(U.HnSelect, {
                label: "层内选择",
                options: ["甲", "乙"],
                modelValue: selection.value,
                "onUpdate:modelValue": (value) => {
                  selection.value = value;
                  push(events, "select:" + value);
                },
              }),
              h(U.HnDropdown, {
                label: "更多操作",
                items: [
                  { key: "copy", label: "复制" },
                  { key: "archive", label: "归档", disabled: true },
                  { key: "del", label: "删除", danger: true },
                ],
                onSelect: (key) => push(events, "dropdown:" + key),
              }),
              h(U.HnPopconfirm, {
                label: "移除成员",
                message: "确认移除？",
                onConfirmed: () => push(events, "popconfirm:confirmed"),
              }),
              h(
                "button",
                {
                  id: "launch-nested",
                  type: "button",
                  onClick: () => {
                    push(events, "open:nested");
                    nested.value = true;
                  },
                },
                "打开确认弹窗",
              ),
              h(
                U.HnDialog,
                {
                  modelValue: nested.value,
                  "onUpdate:modelValue": (value) => (nested.value = value),
                  title: "确认弹窗",
                  onCancel: () => push(events, "nested:cancel"),
                },
                () => "嵌套弹窗",
              ),
            ],
          ),
          h("output", { id: "events" }, events.value.join("|")),
          h("output", { id: "selection" }, JSON.stringify(selection.value)),
        ]);
      extra = { modal, nested, selection, events };
    } else {
      throw new Error("unknown fixture mode: " + mode);
    }
    const app = createApp({ setup: () => render });
    app.mount("#app");
    window.__fx = { ...extra, app };
  }, mode);
}

// 当前焦点与所属层。
const active = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    const text = (el?.textContent || "").replace(/\s+/g, " ").trim();
    return {
      tag: el?.tagName || "",
      id: el?.id || "",
      text: text.slice(0, 40),
      aria: el?.getAttribute?.("aria-label") || "",
      inDialog: el?.closest?.("[role=dialog]")?.getAttribute("aria-label") || null,
      inFloat: !!el?.closest?.(".hx-float"),
      inSelect: !!el?.closest?.(".hx-select-pane"),
      editable: !!el?.isContentEditable,
      type: el?.getAttribute?.("type") || "",
    };
  });

// 浮层、遮罩、滚动锁与 aria-expanded 快照。
const snap = (page) =>
  page.evaluate(() => ({
    overlays: document.querySelectorAll(".hx-shade").length,
    floats: document.querySelectorAll(".hx-float").length,
    overflowY: document.body.style.overflowY,
    overflowX: document.body.style.overflowX,
    expanded: Object.fromEntries(
      [...document.querySelectorAll("[aria-expanded]")].map((el) => [
        (el.textContent || "").replace(/\s+/g, " ").trim(),
        el.getAttribute("aria-expanded"),
      ]),
    ),
  }));

const events = (page) => page.evaluate(() => window.__fx.events.value.slice());

const openPopover = async (page) => {
  await page.getByRole("button", { name: "打开资料", exact: true }).click();
  await page.locator(".hx-float").waitFor();
  await page.waitForTimeout(30);
};

const openUpgradeDialog = async (page) => {
  await page.getByRole("button", { name: "升级操作", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "升级确认" });
  await dialog.waitFor();
  await page.waitForTimeout(40);
  return dialog;
};

// 在下一页输入框上记录 Escape 是否真正到达目标以及是否被 preventDefault。
async function installNextEscapeCounter(page) {
  await page.evaluate(() => {
    const input = document.querySelector("#next-input");
    if (!input) throw new Error("缺少数下一页输入框");
    window.escapeReached = 0;
    window.escapePrevented = [];
    if (window.__escHandler) input.removeEventListener("keydown", window.__escHandler);
    window.__escHandler = (event) => {
      if (event.key !== "Escape") return;
      window.escapeReached++;
      window.escapePrevented.push(event.defaultPrevented);
    };
    input.addEventListener("keydown", window.__escHandler);
  });
}
const nextEscape = (page) =>
  page.evaluate(() => ({ reached: window.escapeReached, prevented: window.escapePrevented.slice() }));

// 全部关闭后直接派发合成按键：不应再被任何残留监听拦截。
const residualKeys = (page) =>
  page.evaluate(() => {
    const out = {};
    for (const key of ["Escape", "Tab", "ArrowUp", "ArrowDown"]) {
      const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
      (document.activeElement || document.body).dispatchEvent(event);
      out[key] = event.defaultPrevented;
    }
    return { ...out, overflowY: document.body.style.overflowY, overflowX: document.body.style.overflowX };
  });

// ===== 验收核心 1：Popover 先开、Dialog 后开 =====
async function mixedPopoverThenDialog(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "mixed");
    let s = await snap(page);
    assert.equal(s.overflowY, "", "初始页面不应锁定滚动");

    await openPopover(page);
    let a = await active(page);
    assert.equal(a.id, "upgrade", "Popover 打开后自动聚焦面板首个按钮");
    s = await snap(page);
    assert.equal(s.overflowY, "", "单独打开浮层不锁滚动（保持既有行为）");

    const dialog = await openUpgradeDialog(page);
    s = await snap(page);
    assert.equal(s.overflowY, "hidden", "Dialog 打开后应锁定滚动");
    assert.equal(s.floats, 1, "背景 Popover 仍保持打开");
    assert.equal(s.expanded["打开资料"], "true", "背景 Popover 处于展开态");
    a = await active(page);
    assert.equal(a.inDialog, "升级确认", "Dialog 打开期间焦点应保留在其内");
    assert.equal(a.text, "取消", "Dialog 初始焦点是其首个控件（取消）");

    // 第一次 Escape：只关闭顶层 Dialog，不得关闭背景 Popover。
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    s = await snap(page);
    assert.equal(s.floats, 1, "第一次 Esc 后只剩背景 Popover");
    assert.equal(s.expanded["打开资料"], "true", "第一次 Esc 不应关闭背景 Popover");
    assert.equal(await page.getByRole("button", { name: "打开资料", exact: true }).getAttribute("aria-expanded"), "true");
    a = await active(page);
    assert.equal(a.id, "upgrade", "第一次 Esc 后焦点回到仍存在的插槽触发点「升级操作」");
    assert.equal(a.inFloat, true, "焦点应回到背景 Popover 内部");
    assert.deepEqual(await events(page), ["open:upgrade", "dialog:cancel"], "第一次 Esc 只触发 Dialog 取消");
    assert.equal(s.overflowY, "", "Dialog 关闭后释放滚动锁（Popover 自身不锁滚动）");

    // 第二次 Escape：才关闭仍打开的 Popover，并把焦点还给最外层触发器。
    await page.keyboard.press("Escape");
    await page.locator(".hx-float").waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    s = await snap(page);
    assert.equal(s.floats, 0, "第二次 Esc 后 Popover 面板已移除");
    assert.equal(s.expanded["打开资料"], "false", "第二次 Esc 关闭 Popover");
    assert.equal(s.overlays, 0, "没有残留遮罩");
    a = await active(page);
    assert.equal(a.text, "打开资料", "第二次 Esc 后焦点回到「打开资料」触发按钮");
    assert.equal(a.inFloat, false, "焦点不应留在已关闭的浮层内");
    assert.deepEqual(await events(page), ["open:upgrade", "dialog:cancel"], "关闭 Popover 不应触发 Dialog 业务事件");

    // 全部关闭后监听必须释放。
    assert.deepEqual(
      await residualKeys(page),
      { Escape: false, Tab: false, ArrowUp: false, ArrowDown: false, overflowY: "", overflowX: "" },
      "全部关闭后不应残留键盘拦截或滚动锁",
    );
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ===== 验收核心 1b：Dialog 在上时，背景 Popover 不得因外部 pointerdown 误关 =====
async function mixedBackgroundPopoverPointerdown(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "mixed");
    await openPopover(page);
    const dialog = await openUpgradeDialog(page);
    // 点击 Dialog 内部（非遮罩、非 Popover 锚点）：旧实现会因浮层自己的 outside 监听关闭背景 Popover。
    await page.locator('[role=dialog][aria-label="升级确认"] .hx-message').click();
    await page.waitForTimeout(60);
    let s = await snap(page);
    assert.equal(await dialog.isVisible(), true, "点击 Dialog 内部不应关闭 Dialog");
    assert.equal(s.floats, 1, "顶层是 Dialog 时背景 Popover 不得被外部 pointerdown 关闭");
    assert.equal(s.expanded["打开资料"], "true", "背景 Popover 仍展开");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    s = await snap(page);
    assert.equal(s.floats, 1, "Esc 只关闭 Dialog，Popover 仍打开");
    assert.equal((await active(page)).id, "upgrade", "焦点回到 Popover 内的「升级操作」");
    await page.keyboard.press("Escape");
    await page.locator(".hx-float").waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    assert.equal((await active(page)).text, "打开资料", "再按 Esc 关闭 Popover 并归焦");
    assert.equal((await snap(page)).overflowY, "", "滚动锁已释放");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ===== 验收核心 2：textarea / contenteditable / IME 放行与按钮方向键 =====
async function mixedArrowKeys(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "mixed");
    await openPopover(page);
    const notes = page.getByRole("textbox", { name: "多行说明" });
    await notes.fill("第一行\n第二行\n第三行");
    await notes.focus();
    await page.evaluate(() => {
      const el = document.querySelector("#notes");
      el.setSelectionRange(el.value.length, el.value.length);
      window.__keys = [];
      el.addEventListener("keydown", (event) =>
        window.__keys.push({
          key: event.key,
          prevented: event.defaultPrevented,
          composing: event.isComposing,
          target: event.target.id,
        }),
      );
    });
    const before = await page.evaluate(() => {
      const el = document.querySelector("#notes");
      return { value: el.value, start: el.selectionStart, end: el.selectionEnd };
    });
    assert.equal(before.value, "第一行\n第二行\n第三行");
    assert.equal(before.start, 11, "光标初始在文本末尾");

    // textarea 内 ArrowUp：焦点留在 textarea，光标上移一行，事件不得被 preventDefault。
    await page.keyboard.press("ArrowUp");
    await page.waitForTimeout(60);
    let a = await active(page);
    assert.equal(a.id, "notes", "textarea 内 ArrowUp 不应把焦点跳到按钮");
    assert.equal(a.inFloat, true, "焦点仍应在 Popover 面板内");
    let caret = await page.evaluate(() => {
      const el = document.querySelector("#notes");
      return { start: el.selectionStart, end: el.selectionEnd };
    });
    assert.equal(caret.start, 7, "textarea 光标应上移一行（保留文本方向键行为）");
    let keys = await page.evaluate(() => window.__keys);
    assert.deepEqual(
      keys.at(-1),
      { key: "ArrowUp", prevented: false, composing: false, target: "notes" },
      "Popover 不得消费 textarea 的 ArrowUp",
    );
    // ArrowDown 回到末尾，确认双向光标行为。
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(60);
    caret = await page.evaluate(() => {
      const el = document.querySelector("#notes");
      return { start: el.selectionStart, end: el.selectionEnd };
    });
    assert.equal(caret.start, 11, "textarea 光标应下移回末尾");
    assert.equal((await active(page)).id, "notes", "ArrowDown 后焦点仍在 textarea");

    // contenteditable 编辑上下文：方向键同样放行，不跳到按钮。
    await page.locator("#editable").focus();
    await page.evaluate(() => {
      const el = document.querySelector("#editable");
      el.addEventListener("keydown", (event) =>
        window.__keys.push({
          key: event.key,
          prevented: event.defaultPrevented,
          composing: event.isComposing,
          target: event.target.id,
        }),
      );
    });
    await page.keyboard.press("ArrowUp");
    await page.waitForTimeout(60);
    a = await active(page);
    assert.equal(a.id, "editable", "contenteditable 内 ArrowUp 应保留在编辑区");
    assert.equal(a.editable, true, "活动元素仍是可编辑区域");
    keys = await page.evaluate(() => window.__keys);
    assert.deepEqual(
      keys.at(-1),
      { key: "ArrowUp", prevented: false, composing: false, target: "editable" },
      "Popover 不得消费 contenteditable 的方向键",
    );

    // 可导航按钮正例：ArrowUp/ArrowDown 跳过非按钮并循环，覆盖（关闭）也在导航序列内。
    await page.locator("#upgrade").focus();
    await page.keyboard.press("ArrowDown");
    assert.equal((await active(page)).text, "次级操作", "按钮焦点上 ArrowDown 到下一个按钮");
    await page.keyboard.press("ArrowDown");
    assert.equal((await active(page)).text, "关闭", "ArrowDown 到 Popover 关闭按钮");
    await page.keyboard.press("ArrowDown");
    assert.equal((await active(page)).id, "upgrade", "ArrowDown 在浮层按钮间循环");
    await page.keyboard.press("ArrowUp");
    assert.equal((await active(page)).text, "关闭", "ArrowUp 从首个按钮循环到末尾");

    // IME 组合中的方向键：即使焦点在可导航按钮上也不得消费或移动焦点。
    await page.locator("#upgrade").focus();
    const ime = await page.evaluate(() => {
      const el = document.querySelector("#upgrade");
      const event = new KeyboardEvent("keydown", {
        key: "ArrowUp",
        isComposing: true,
        bubbles: true,
        cancelable: true,
      });
      el.dispatchEvent(event);
      return {
        composing: event.isComposing,
        prevented: event.defaultPrevented,
        activeId: document.activeElement.id,
      };
    });
    assert.equal(ime.composing, true, "合成事件应处于 isComposing 状态");
    assert.equal(ime.prevented, false, "输入法组合中的方向键必须放行");
    assert.equal(ime.activeId, "upgrade", "输入法组合中不得移动焦点");
    // 组合结束后方向键导航恢复。
    await page.keyboard.press("ArrowUp");
    assert.equal((await active(page)).text, "关闭", "组合结束后 ArrowUp 恢复浮层按钮导航");
    assert.equal((await snap(page)).overflowY, "", "浮层全程不锁滚动");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ===== 验收核心 2b：Tooltip 使用同一浮层协调器，Esc 只关闭自己并保留触发器焦点 =====
async function mixedTooltip(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "mixed");
    const trigger = page.locator('button[aria-label="帮助提示 提示内容"]');
    await trigger.focus();
    const tip = page.locator('.hx-float[role="tooltip"]');
    await tip.waitFor();
    await page.waitForTimeout(40);
    await page.keyboard.press("Escape");
    await tip.waitFor({ state: "hidden" });
    await page.waitForTimeout(40);
    const a = await active(page);
    assert.equal(a.aria, "帮助提示 提示内容", "Tooltip 关闭后焦点留在触发按钮");
    assert.equal((await snap(page)).overflowY, "", "Tooltip 不锁滚动");
    assert.equal((await snap(page)).floats, 0, "Tooltip 面板已移除");
    assert.deepEqual(
      await residualKeys(page),
      { Escape: false, Tab: false, ArrowUp: false, ArrowDown: false, overflowY: "", overflowX: "" },
      "Tooltip 关闭后监听已释放",
    );
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ===== 验收核心 3：KeepAlive 缓存页失活释放监听，激活且仍打开时重绑 =====
async function keepAliveFlow(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "keepAlive");
    await page.getByRole("button", { name: "缓存浮层", exact: true }).click();
    await page.locator(".hx-float").waitFor();
    await page.waitForTimeout(40);
    assert.equal((await active(page)).id, "leave", "缓存页 Popover 打开后聚焦面板首个按钮");
    assert.equal((await snap(page)).overflowY, "", "缓存页 Popover 不锁滚动");

    // 切到下一页：缓存组件失活，浮层监听与栈条目必须释放。
    await page.getByRole("button", { name: "离开页面", exact: true }).click();
    await page.getByRole("heading", { name: "下一页" }).waitFor();
    await page.waitForTimeout(60);
    assert.equal(await page.locator(".hx-float").count(), 0, "缓存页失活后浮层 DOM 被移出文档");
    assert.equal((await snap(page)).overflowY, "", "切页后不残留滚动锁");
    await page.locator("#next-input").focus();
    await installNextEscapeCounter(page);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(60);
    assert.deepEqual(
      await nextEscape(page),
      { reached: 1, prevented: [false] },
      "切页后首个 Esc 必须到达下一页输入框且不被吞掉",
    );
    await page.keyboard.press("Escape");
    await page.waitForTimeout(60);
    assert.deepEqual(
      await nextEscape(page),
      { reached: 2, prevented: [false, false] },
      "下一次 Esc 仍直达目标，缓存浮层不再拦截",
    );

    // 回到缓存页：浮层仍处于打开状态，应按打开状态重新登记并恢复 Esc/归焦。
    await page.getByRole("button", { name: "回到缓存页", exact: true }).click();
    await page.locator(".hx-float").waitFor();
    await page.waitForTimeout(60);
    assert.equal((await snap(page)).floats, 1, "回到缓存页后 Popover 仍打开");
    assert.equal((await active(page)).id, "leave", "重新激活且仍打开时重新绑定并聚焦面板首个按钮");
    await page.keyboard.press("Escape");
    await page.locator(".hx-float").waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    assert.equal((await active(page)).text, "缓存浮层", "重新激活后 Esc 关闭浮层并归焦到触发按钮");
    assert.equal((await snap(page)).overflowY, "", "关闭后无滚动锁");

    // 再次往返：验证重新打开后仍能正常失活/激活。
    await page.getByRole("button", { name: "缓存浮层", exact: true }).click();
    await page.locator(".hx-float").waitFor();
    await page.getByRole("button", { name: "离开页面", exact: true }).click();
    await page.getByRole("heading", { name: "下一页" }).waitFor();
    await page.waitForTimeout(60);
    await page.locator("#next-input").focus();
    await installNextEscapeCounter(page);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(60);
    assert.deepEqual(
      await nextEscape(page),
      { reached: 1, prevented: [false] },
      "二次切换缓存页后首个 Esc 仍到达目标",
    );
    await page.getByRole("button", { name: "回到缓存页", exact: true }).click();
    await page.locator(".hx-float").waitFor();
    await page.waitForTimeout(60);
    assert.equal((await active(page)).id, "leave", "再次激活仍按打开状态重绑");
    await page.keyboard.press("Escape");
    await page.locator(".hx-float").waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    assert.equal((await active(page)).text, "缓存浮层", "再次激活后 Esc 归焦到触发按钮");
    assert.deepEqual(
      await residualKeys(page),
      { Escape: false, Tab: false, ArrowUp: false, ArrowDown: false, overflowY: "", overflowX: "" },
      "重新激活并关闭后不应残留键盘监听或滚动锁",
    );

    // 卸载路径与失活共用释放流程：保持浮层打开时直接卸载父级，监听与栈条目都应清空。
    await page.getByRole("button", { name: "缓存浮层", exact: true }).click();
    await page.locator(".hx-float").waitFor();
    await page.waitForTimeout(40);
    await page.evaluate(() => window.__fx.destroy());
    await page.locator(".hx-anchor").waitFor({ state: "detached" });
    await page.waitForTimeout(60);
    assert.equal(await page.locator(".hx-float").count(), 0, "卸载后浮层 DOM 移除");
    assert.deepEqual(
      await residualKeys(page),
      { Escape: false, Tab: false, ArrowUp: false, ArrowDown: false, overflowY: "", overflowX: "" },
      "浮层打开时卸载父级应释放监听与栈条目",
    );
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ===== 正例对照 1：单栈 Dialog + 内嵌 Select + 嵌套 Dialog 的 Esc/焦点/滚动锁 =====
async function dialogsAndSelectFlow(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "dialogs");
    assert.equal((await snap(page)).overflowY, "", "初始页面不应锁定滚动");
    await page.getByRole("button", { name: "编辑配置", exact: true }).click();
    const config = page.getByRole("dialog", { name: "配置弹窗" });
    await config.waitFor();
    await page.waitForTimeout(50);
    let s = await snap(page);
    assert.equal(s.overflowY, "hidden", "单弹窗打开后锁定滚动");
    assert.equal(s.overlays, 1, "只应有一层遮罩");
    let a = await active(page);
    assert.equal(a.inDialog, "配置弹窗", "焦点进入配置弹窗");

    // 弹窗内 Select：打开、方向键、点击选择、归焦。
    await page.locator('[role=dialog][aria-label="配置弹窗"] .hx-trigger').click();
    const select = page.getByRole("dialog", { name: "层内选择" });
    await select.waitFor();
    await page.waitForTimeout(50);
    s = await snap(page);
    assert.equal(s.overlays, 2, "嵌套下拉应有两层遮罩");
    assert.equal(s.overflowY, "hidden", "嵌套下拉打开时保持滚动锁");
    a = await active(page);
    assert.equal(a.inSelect, true, "焦点应进入下拉面板");
    assert.equal(a.text, "甲", "下拉初始焦点应在首个选项");
    await page.keyboard.press("ArrowDown");
    assert.equal((await active(page)).text, "乙", "Select ArrowDown 到下一个选项");
    await page.keyboard.press("ArrowUp");
    assert.equal((await active(page)).text, "甲", "Select ArrowUp 回到上一个选项");
    await page.keyboard.press("ArrowDown");
    await page.getByRole("dialog", { name: "层内选择" }).getByRole("button", { name: "乙", exact: true }).click();
    await select.waitFor({ state: "hidden" });
    await page.waitForTimeout(50);
    assert.equal(await page.locator("#selection").textContent(), '"乙"', "点击选项应回写选择值");
    a = await active(page);
    assert.equal(a.inDialog, "配置弹窗", "下拉关闭后焦点回到配置弹窗内");
    assert.equal(a.text, "乙", "焦点回到 Select 触发控件");
    s = await snap(page);
    assert.equal(s.overlays, 1, "下拉关闭后只剩弹窗遮罩");
    assert.equal(s.overflowY, "hidden", "弹窗仍在时保持滚动锁");
    assert.deepEqual(await events(page), ["open:modal", "select:乙"], "选择下拉不应触发弹窗事件");

    // 重新打开 Select：Esc 只关下拉，焦点回到触发控件，弹窗和滚动锁保持。
    await page.locator('[role=dialog][aria-label="配置弹窗"] .hx-trigger').click();
    await page.getByRole("dialog", { name: "层内选择" }).waitFor();
    await page.waitForTimeout(40);
    await page.keyboard.press("Escape");
    await page.getByRole("dialog", { name: "层内选择" }).waitFor({ state: "hidden" });
    await page.waitForTimeout(50);
    s = await snap(page);
    assert.equal(s.overlays, 1, "Esc 只关闭嵌套下拉");
    assert.equal(await config.isVisible(), true, "配置弹窗仍打开");
    assert.equal(s.overflowY, "hidden", "弹窗仍在时保持滚动锁");
    a = await active(page);
    assert.equal(a.inDialog, "配置弹窗", "焦点回到弹窗内");
    assert.equal(a.text, "乙", "焦点回到下拉触发控件");
    assert.deepEqual(await events(page), ["open:modal", "select:乙"], "Esc 关闭下拉不应触发弹窗事件");

    // 嵌套 Dialog：Esc 逐层关闭、归焦、滚动锁保持到最后。
    await page.getByRole("button", { name: "打开确认弹窗", exact: true }).click();
    const nested = page.getByRole("dialog", { name: "确认弹窗" });
    await nested.waitFor();
    await page.waitForTimeout(50);
    s = await snap(page);
    assert.equal(s.overlays, 2, "嵌套弹窗应有两层遮罩");
    assert.equal(s.overflowY, "hidden", "嵌套弹窗打开时保持滚动锁");
    a = await active(page);
    assert.equal(a.inDialog, "确认弹窗", "焦点进入顶层嵌套弹窗");
    assert.equal(a.text, "取消", "嵌套弹窗初始焦点为其首个控件");
    await page.keyboard.press("Escape");
    await nested.waitFor({ state: "hidden" });
    await page.waitForTimeout(50);
    s = await snap(page);
    assert.equal(s.overlays, 1, "第一次 Esc 只关闭嵌套弹窗");
    assert.equal(await config.isVisible(), true, "配置弹窗仍打开");
    assert.equal(s.overflowY, "hidden", "仍有弹窗时保持滚动锁");
    a = await active(page);
    assert.equal(a.inDialog, "配置弹窗", "焦点回到配置弹窗内");
    assert.equal(a.text, "打开确认弹窗", "焦点回到打开嵌套弹窗的按钮");
    assert.deepEqual(
      await events(page),
      ["open:modal", "select:乙", "open:nested", "nested:cancel"],
      "第一次 Esc 只触发嵌套弹窗取消",
    );

    // 最后一次 Esc：关闭配置弹窗，解锁滚动并归还焦点到最外层触发器。
    await page.keyboard.press("Escape");
    await config.waitFor({ state: "hidden" });
    await page.waitForTimeout(50);
    s = await snap(page);
    assert.equal(s.overlays, 0, "全部关闭后无遮罩");
    assert.equal(s.overflowY, "", "全部关闭后解除滚动锁");
    assert.equal(s.overflowX, "", "全部关闭后恢复横向滚动样式");
    a = await active(page);
    assert.equal(a.text, "编辑配置", "全部关闭后焦点回到最外层触发控件");
    assert.deepEqual(
      await events(page),
      ["open:modal", "select:乙", "open:nested", "nested:cancel", "modal:cancel"],
      "Esc 逐层只取消实际顶层",
    );
    assert.deepEqual(
      await residualKeys(page),
      { Escape: false, Tab: false, ArrowUp: false, ArrowDown: false, overflowY: "", overflowX: "" },
      "关闭后不应残留键盘拦截或滚动锁",
    );
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// ===== 正例对照 2：浮层（Dropdown/Popconfirm）位于弹窗之上时只处理自己的 Esc 与滚动锁 =====
async function dialogWithFloatsFlow(browser, target) {
  const { page, errors } = await openPage(browser, target);
  try {
    await mount(page, "dialogs");
    await page.getByRole("button", { name: "编辑配置", exact: true }).click();
    const config = page.getByRole("dialog", { name: "配置弹窗" });
    await config.waitFor();
    await page.waitForTimeout(50);

    // Dropdown 在弹窗之上：方向键跳过禁用项并循环；Esc 只关菜单并归焦到菜单触发器。
    await page.getByRole("button", { name: "更多操作", exact: true }).click();
    const menu = page.locator('.hx-float[role="menu"]');
    await menu.waitFor();
    await page.waitForTimeout(50);
    let s = await snap(page);
    assert.equal(s.floats, 1, "菜单应打开");
    assert.equal(s.overflowY, "hidden", "浮层不得解除所属弹窗的滚动锁");
    assert.equal((await active(page)).text, "复制", "菜单初始焦点为第一项");
    await page.keyboard.press("ArrowDown");
    assert.equal((await active(page)).text, "删除", "ArrowDown 应跳过禁用项");
    await page.keyboard.press("ArrowDown");
    assert.equal((await active(page)).text, "取消", "ArrowDown 到取消项");
    await page.keyboard.press("ArrowUp");
    assert.equal((await active(page)).text, "删除", "ArrowUp 回到删除项");
    await page.keyboard.press("ArrowUp");
    assert.equal((await active(page)).text, "复制", "ArrowUp 回到首项");
    await page.keyboard.press("ArrowUp");
    assert.equal((await active(page)).text, "取消", "ArrowUp 从首项循环到取消");
    await page.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    s = await snap(page);
    assert.equal(await config.isVisible(), true, "Esc 只关闭下拉菜单，不关闭弹窗");
    assert.equal(s.floats, 0, "菜单已关闭");
    assert.equal(s.overflowY, "hidden", "弹窗仍在时保持滚动锁");
    let a = await active(page);
    assert.equal(a.text, "更多操作", "焦点回到菜单触发按钮");
    assert.equal(a.inDialog, "配置弹窗", "焦点仍在配置弹窗内");
    assert.deepEqual(await events(page), ["open:modal"], "关闭菜单不应触发弹窗业务事件");

    // Popconfirm 在弹窗之上：Esc 只关 Popconfirm 并归焦到它自己的触发器。
    await page.getByRole("button", { name: "移除成员", exact: true }).click();
    const confirm = page.locator(".hx-float").filter({ hasText: "确认移除？" });
    await confirm.waitFor();
    await page.waitForTimeout(50);
    s = await snap(page);
    assert.equal(s.floats, 1, "Popconfirm 应打开");
    assert.equal(s.overflowY, "hidden", "Popconfirm 打开期间保持弹窗滚动锁");
    assert.equal((await active(page)).text, "取消", "Popconfirm 初始焦点为其首个按钮");
    await page.keyboard.press("Escape");
    await confirm.waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    s = await snap(page);
    assert.equal(await config.isVisible(), true, "Esc 只关闭 Popconfirm，不关闭弹窗");
    assert.equal(s.floats, 0, "Popconfirm 已关闭");
    assert.equal(s.overflowY, "hidden", "弹窗仍在时保持滚动锁");
    a = await active(page);
    assert.equal(a.text, "移除成员", "焦点回到 Popconfirm 触发按钮");
    assert.equal(a.inDialog, "配置弹窗", "焦点仍在配置弹窗内");
    assert.deepEqual(await events(page), ["open:modal"], "关闭 Popconfirm 不应触发弹窗业务事件");

    // 最后一次 Esc 关闭弹窗并释放滚动锁与监听。
    await page.keyboard.press("Escape");
    await config.waitFor({ state: "hidden" });
    await page.waitForTimeout(60);
    s = await snap(page);
    assert.equal(s.overlays, 0, "弹窗关闭后无遮罩");
    assert.equal(s.floats, 0, "没有残留浮层");
    assert.equal(s.overflowY, "", "全部关闭后释放滚动锁");
    assert.equal((await active(page)).text, "编辑配置", "焦点回到最外层触发控件");
    assert.deepEqual(await events(page), ["open:modal", "modal:cancel"], "Esc 只取消弹窗");
    assert.deepEqual(
      await residualKeys(page),
      { Escape: false, Tab: false, ArrowUp: false, ArrowDown: false, overflowY: "", overflowX: "" },
      "关闭后不应残留键盘拦截或滚动锁",
    );
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

const suite = [
  ["Popover->Dialog 一次 Esc 只关顶层且焦点回到插槽触发点", mixedPopoverThenDialog],
  ["Dialog 在下时背景 Popover 不被外部 pointerdown 误关", mixedBackgroundPopoverPointerdown],
  ["浮层方向键放行 textarea/contenteditable/IME，按钮导航保留", mixedArrowKeys],
  ["Tooltip 使用同一协调器并释放监听", mixedTooltip],
  ["KeepAlive 失活/激活/卸载的释放与重绑", keepAliveFlow],
  ["正例：单栈 Dialog/Select/嵌套 Dialog 的 Esc/焦点/滚动锁", dialogsAndSelectFlow],
  ["正例：弹窗内 Dropdown/Popconfirm 的顶层 Esc 与滚动锁", dialogWithFloatsFlow],
];

const channels = (process.env.HN_BROWSER || "chrome")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);
assert.ok(channels.length, "HN_BROWSER 至少需要一个通道");

for (const channel of channels) {
  const browser = await chromium.launch({ channel });
  try {
    console.log("engine", channel, browser.version());
    for (const target of targets) {
      const manifest = JSON.parse(readFileSync(target.dir + "/package.json", "utf8"));
      const digest = createHash("sha256")
        .update(readFileSync(target.dir + "/index.js"))
        .digest("hex");
      console.log("package", target.label, manifest.version, digest.slice(0, 16));
      for (const [name, run] of suite) {
        await scenario([channel, target.label, name].join(" / "), () => run(browser, target));
      }
    }
  } finally {
    await browser.close();
  }
}

if (failures.length) {
  console.error("\noverlay-mixed: " + failures.length + " scenario(s) failed, " + passed + " passed");
  process.exitCode = 1;
} else {
  console.log("\noverlay-mixed: all " + passed + " scenarios passed");
}
