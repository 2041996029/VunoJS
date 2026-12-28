// VUNO-DX-001：同级 HnDialog 的显示层级与键盘确认目标必须一致。
// 针对已安装的 @vunojs-ui/vue 包运行：node tests/audit-overlay.mjs [lab 目录] [包目录]。
// 包目录可显式传入或通过 HN_OVERLAY_PACKAGE 指定，便于在临时构建上做开发验证；
// 默认检查 lab 与 apps/vue 已安装的 @vunojs-ui/vue（与 tests/audit.mjs 一致的 page.route 方式）。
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

const SITE = "http://overlay.test/";
const HTML = [
  '<!doctype html><meta charset="utf-8">',
  "<style>html,body{margin:0}body{min-height:2400px;padding-top:8px}",
  ".hx-root .z-high{z-index:2600}.hx-root .z-low{z-index:900}</style>",
  '<link rel="stylesheet" href="/style.css">',
  '<script type="importmap">{"imports":{"vue":"/vue.js"}}</script>',
  '<main class="hx-root" id="app"></main>',
].join("");

const TITLE = { A: "编辑", B: "确认放弃" };
const TRIGGER = { A: "编辑资料", B: "直接打开确认" };
// 第二层由第一层内部的按钮打开，保证是真实点击而不是直接改状态。
const OPEN_SECOND = { B: "放弃修改", A: "打开编辑层" };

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
      "FAIL " + name + "\n  " + String(error.message).split("\n").slice(0, 5).join("\n  "),
    );
  }
}

async function openPage(browser, target, width) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, locale: "zh-CN" });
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

// 渲染两端点：A=编辑，B=确认放弃；order 决定模板中谁在前。
// 业务事件与审查报告一致：B 确认 = 放弃修改（同时关闭 A），A 确认 = 保存。
async function mount(page, options = {}) {
  await page.evaluate(async (options) => {
    const V = await import("/vue.js");
    const U = await import("/lib.js");
    const { h, ref, createApp } = V;
    const a = ref(false);
    const b = ref(false);
    const c = ref(false);
    const loading = ref(false);
    const bump = ref(0);
    const events = ref([]);
    const log = (event) => {
      events.value = [...events.value, event];
    };
    const styleFor = (spec) => {
      if (!spec) return undefined;
      if (spec.mode === "inline")
        return "z-index: " + spec.value + (spec.important ? " !important" : "");
      // 每次渲染都返回新对象，模拟宿主 :style="{ zIndex: ... }" 被重新 patch 的情况。
      if (spec.mode === "dynamic") return { zIndex: bump.value >= 0 ? spec.value : spec.value };
      return undefined;
    };
    const classFor = (spec) =>
      spec && spec.mode === "class" ? spec.cls || "z-high" : undefined;
    const app = createApp({
      setup() {
        return () => {
          const dialogA = h(
            U.HnDialog,
            {
              title: "编辑",
              modelValue: a.value,
              "onUpdate:modelValue": (value) => (a.value = value),
              onConfirm: () => {
                log("A:confirm");
                a.value = false;
              },
              onCancel: () => log("A:cancel"),
              style: styleFor(options.customA),
              class: classFor(options.customA),
            },
            {
              default: () => [
                h("p", "编辑内容"),
                h(U.HnButton, { label: "放弃修改", onClick: () => (b.value = true) }),
                ...(options.withSelect
                  ? [
                      h(U.HnSelect, {
                        label: "分类",
                        modelValue: "",
                        options: ["甲", "乙"],
                        "onUpdate:modelValue": (value) => log("select:" + value),
                      }),
                    ]
                  : []),
                ...(options.withLoading
                  ? [h(U.HnLoading, { active: loading.value, mask: true, label: "正在保存" })]
                  : []),
              ],
            },
          );
          const dialogB = h(
            U.HnDialog,
            {
              title: "确认放弃",
              modelValue: b.value,
              "onUpdate:modelValue": (value) => (b.value = value),
              onConfirm: () => {
                log("B:confirm");
                a.value = false;
                b.value = false;
              },
              onCancel: () => log("B:cancel"),
              style: styleFor(options.customB),
              class: classFor(options.customB),
            },
            {
              default: () => [
                h("p", "是否放弃？"),
                h(U.HnButton, { label: "打开编辑层", onClick: () => (a.value = true) }),
                ...(options.withThird
                  ? [
                      h(U.HnButton, {
                        label: "打开第三层",
                        onClick: () => (c.value = true),
                      }),
                    ]
                  : []),
              ],
            },
          );
          const dialogC = options.withThird
            ? h(
                U.HnDialog,
                {
                  title: "第三层",
                  modelValue: c.value,
                  "onUpdate:modelValue": (value) => (c.value = value),
                  onConfirm: () => {
                    log("C:confirm");
                    c.value = false;
                  },
                  onCancel: () => log("C:cancel"),
                },
                { default: () => [h("p", "第三层内容")] },
              )
            : null;
          return h("main", { class: "hx-root" }, [
            h("div", { class: "toolbar" }, [
              h(U.HnButton, { label: "编辑资料", onClick: () => (a.value = true) }),
              h(U.HnButton, { label: "直接打开确认", onClick: () => (b.value = true) }),
              h("output", { id: "events" }, events.value.join("|")),
              h("span", { id: "bump" }, String(bump.value)),
            ]),
            ...(options.order === "edit-first" ? [dialogA, dialogB] : [dialogB, dialogA]),
            ...(dialogC ? [dialogC] : []),
          ]);
        };
      },
    });
    app.mount("#app");
    window.__fx = { app, a, b, c, loading, bump, events };
  }, options);
}

async function readState(page) {
  return page.evaluate(() => {
    const shades = [...document.querySelectorAll(".hx-shade")].map((shade) => ({
      title: shade.querySelector("[role=dialog]")?.getAttribute("aria-label") || null,
      z: Number.parseInt(getComputedStyle(shade).zIndex, 10),
      inline: shade.style.getPropertyValue("z-index"),
      priority: shade.style.getPropertyPriority("z-index"),
    }));
    const active = document.activeElement;
    const center = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    const headings = [...document.querySelectorAll("[role=dialog]")].map((dialog) => {
      const heading = dialog.querySelector(".hx-heading");
      if (!heading) return { title: dialog.getAttribute("aria-label"), visible: null };
      const rect = heading.getBoundingClientRect();
      const hit = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      return {
        title: dialog.getAttribute("aria-label"),
        visible: hit?.closest("[role=dialog]")?.getAttribute("aria-label") || null,
      };
    });
    return {
      activeDialog: active?.closest("[role=dialog]")?.getAttribute("aria-label") || null,
      activeText: (active?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30),
      activeClass: typeof active?.className === "string" ? active.className : "",
      centerDialog: center?.closest("[role=dialog]")?.getAttribute("aria-label") || null,
      headings,
      shades,
      bodyOverflowY: document.body.style.overflowY,
      bodyOverflowX: document.body.style.overflowX,
      events: window.__fx.events.value.slice(),
      a: window.__fx.a.value,
      b: window.__fx.b.value,
      c: window.__fx.c ? window.__fx.c.value : false,
    };
  });
}

function describe(snapshot) {
  return JSON.stringify({
    shades: snapshot.shades,
    active: snapshot.activeDialog,
    activeText: snapshot.activeText,
    center: snapshot.centerDialog,
    headings: snapshot.headings,
    events: snapshot.events,
    bodyOverflowY: snapshot.bodyOverflowY,
  });
}

// 验收核心：顶层可见标题、焦点、中心命中的层必须一致；顶层层级严格高于下层。
function assertTop(snapshot, top, lower, context) {
  const topShade = snapshot.shades.find((shade) => shade.title === top);
  const lowerShade = snapshot.shades.find((shade) => shade.title === lower);
  const detail = context + " " + describe(snapshot);
  assert.ok(topShade, "缺少顶层遮罩 " + top + "：" + detail);
  assert.ok(lowerShade, "缺少下层遮罩 " + lower + "：" + detail);
  assert.ok(
    topShade.z > lowerShade.z,
    "顶层 " + top + " z=" + topShade.z + " 应高于 " + lower + " z=" + lowerShade.z + "：" + detail,
  );
  assert.equal(snapshot.activeDialog, top, "焦点应在顶层：" + detail);
  assert.equal(snapshot.centerDialog, top, "视口中心应命中顶层：" + detail);
  assert.equal(
    snapshot.headings.find((heading) => heading.title === top)?.visible,
    top,
    "顶层标题应可见：" + detail,
  );
  assert.notEqual(
    snapshot.headings.find((heading) => heading.title === lower)?.visible,
    lower,
    "下层标题不应可见：" + detail,
  );
  assert.equal(snapshot.bodyOverflowY, "hidden", "弹层打开时应锁定滚动：" + detail);
}

async function clickButton(page, name) {
  await page.getByRole("button", { name, exact: true }).first().click();
}

const waitShades = (page, count) =>
  page.waitForFunction((expected) => document.querySelectorAll(".hx-shade").length === expected, count);

async function openFirst(page, which) {
  await clickButton(page, TRIGGER[which]);
  await waitShades(page, 1);
  await page.waitForTimeout(30);
}

async function openSecond(page, which) {
  await clickButton(page, OPEN_SECOND[which]);
  await waitShades(page, 2);
  await page.waitForTimeout(50);
}

// 关闭前保存遮罩节点引用，关闭后读取被移除节点上的 inline 值，核对恢复情况。
async function captureShades(page) {
  await page.evaluate(() => {
    window.__cap = {};
    for (const shade of document.querySelectorAll(".hx-shade")) {
      const title = shade.querySelector("[role=dialog]")?.getAttribute("aria-label");
      if (title) window.__cap[title] = shade;
    }
  });
}

async function captured(page, title) {
  return page.evaluate((title) => {
    const shade = window.__cap ? window.__cap[title] : null;
    if (!shade) return null;
    return {
      connected: shade.isConnected,
      inline: shade.style.getPropertyValue("z-index"),
      priority: shade.style.getPropertyPriority("z-index"),
    };
  }, title);
}

// 1. 两种模板顺序 × 两种开启顺序 × 1280/375：焦点、可见标题、中心命中、Tab 循环、Enter 业务事件。
async function stackFlow(browser, target, width, order, openOrder) {
  const { page, errors } = await openPage(browser, target, width);
  const first = openOrder === "AB" ? "A" : "B";
  const second = first === "A" ? "B" : "A";
  try {
    await mount(page, { order });
    const before = await readState(page);
    assert.equal(before.bodyOverflowY, "", "初始页面不应被锁定滚动");
    await openFirst(page, first);
    let state = await readState(page);
    assert.equal(state.shades.length, 1, "只应打开第一层");
    assert.equal(state.activeDialog, TITLE[first], "第一层打开后焦点应在其内");
    assert.equal(state.bodyOverflowY, "hidden", "打开第一层应锁定滚动");
    await openSecond(page, second);
    state = await readState(page);
    assertTop(state, TITLE[second], TITLE[first], "双弹层 " + order + "/" + openOrder + "/" + width);
    assert.deepEqual(state.events, [], "打开两层不应触发业务事件");
    assert.equal(state.a, true);
    assert.equal(state.b, true);

    // Tab 只在顶层循环：顶层可聚焦控件顺序由模板决定。
    const focusOrder =
      second === "B" ? ["打开编辑层", "取消", "确认"] : ["放弃修改", "取消", "确认"];
    assert.equal(state.activeText, focusOrder[0], "初始焦点应为顶层首个控件");
    for (let i = 1; i <= focusOrder.length; i++) {
      await page.keyboard.press("Tab");
      state = await readState(page);
      assert.equal(state.activeDialog, TITLE[second], "Tab 后焦点仍在顶层：" + describe(state));
      assert.equal(
        state.activeText,
        focusOrder[i % focusOrder.length],
        "Tab 应在顶层内循环：" + describe(state),
      );
      assert.deepEqual(state.events, [], "Tab 不应触发业务事件");
    }
    // 循环一圈回到首个控件，Shift+Tab 到顶层的确认按钮。
    await page.keyboard.press("Shift+Tab");
    state = await readState(page);
    assert.equal(state.activeDialog, TITLE[second]);
    assert.equal(state.activeText, "确认", "Shift+Tab 应到顶层确认按钮：" + describe(state));
    await page.keyboard.press("Enter");

    if (second === "B") {
      await waitShades(page, 0);
      await page.waitForTimeout(50);
      state = await readState(page);
      assert.deepEqual(state.events, ["B:confirm"], "Enter 只确认实际可见的顶层：" + describe(state));
      assert.equal(state.a, false);
      assert.equal(state.b, false);
      assert.equal(state.activeText, "编辑资料", "全部关闭后焦点回到最外层触发控件：" + describe(state));
      assert.equal(state.bodyOverflowY, "", "全部关闭后解除滚动锁");
      assert.equal(state.bodyOverflowX, "", "全部关闭后恢复横向滚动样式");
      assert.equal(state.shades.length, 0);
    } else {
      await waitShades(page, 1);
      await page.waitForTimeout(50);
      state = await readState(page);
      assert.deepEqual(state.events, ["A:confirm"], "Enter 只确认实际可见的顶层：" + describe(state));
      assert.equal(state.a, false);
      assert.equal(state.b, true);
      assert.equal(state.activeDialog, "确认放弃", "顶层关闭后焦点回到下层：" + describe(state));
      assert.equal(state.activeText, "打开编辑层", "焦点回到打开顶层的位置：" + describe(state));
      assert.equal(state.bodyOverflowY, "hidden", "下层仍在时应保持滚动锁");
      assert.equal(state.centerDialog, "确认放弃", "下层重新成为可见顶层");
      await page.keyboard.press("Escape");
      await waitShades(page, 0);
      await page.waitForTimeout(50);
      state = await readState(page);
      assert.deepEqual(
        state.events,
        ["A:confirm", "B:cancel"],
        "Esc 只取消当前顶层：" + describe(state),
      );
      assert.equal(state.a, false);
      assert.equal(state.b, false);
      assert.equal(state.activeText, "直接打开确认", "焦点回到最外层触发控件：" + describe(state));
      assert.equal(state.bodyOverflowY, "", "全部关闭后解除滚动锁");
    }
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 2. Esc / 点击遮罩：只关闭可见顶层，焦点逐层归还，滚动锁按剩余层数保持或释放。
async function dismissFlow(browser, target, width, order, openOrder, method) {
  const { page, errors } = await openPage(browser, target, width);
  const first = openOrder === "AB" ? "A" : "B";
  const second = first === "A" ? "B" : "A";
  try {
    await mount(page, { order });
    await openFirst(page, first);
    await openSecond(page, second);
    let state = await readState(page);
    assertTop(state, TITLE[second], TITLE[first], method + " 关闭前");
    await captureShades(page);
    if (method === "mask") {
      // 点面板内部不关闭；点遮罩空白处只关顶层。
      await page.locator('[role=dialog][aria-label="' + TITLE[second] + '"] .hx-heading').click();
      await page.waitForTimeout(30);
      state = await readState(page);
      assert.equal(state.shades.length, 2, "点击顶层内部不应关闭弹层：" + describe(state));
      assert.deepEqual(state.events, [], "点击顶层内部不应触发业务事件");
      await page.mouse.click(4, 4);
    } else {
      await page.keyboard.press("Escape");
    }
    await waitShades(page, 1);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(
      state.events,
      [second + ":cancel"],
      method + " 只关闭顶层，不触发下层事件：" + describe(state),
    );
    assert.equal(state.a, second === "B");
    assert.equal(state.b, second === "A");
    assert.equal(state.activeDialog, TITLE[first], "关闭顶层后焦点回到下层：" + describe(state));
    assert.equal(
      state.activeText,
      OPEN_SECOND[second],
      "焦点应回到打开顶层的触发控件：" + describe(state),
    );
    assert.equal(state.centerDialog, TITLE[first], "下层重新成为可见顶层：" + describe(state));
    assert.equal(state.bodyOverflowY, "hidden", "仍有弹层时保持滚动锁");
    const topAfter = await captured(page, TITLE[second]);
    assert.ok(topAfter, "应能读到已关闭的顶层遮罩节点");
    assert.equal(topAfter.connected, false, "关闭的顶层应已从 DOM 移除");
    assert.equal(topAfter.inline, "", "普通遮罩解绑后移除新增的 inline z-index");
    assert.equal(topAfter.priority, "", "普通遮罩解绑后不残留 priority");

    // 再关闭下层，核对逐层归位与最终解锁。
    if (method === "mask") await page.mouse.click(4, 4);
    else await page.keyboard.press("Escape");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(
      state.events,
      [second + ":cancel", first + ":cancel"],
      method + " 关闭下层：" + describe(state),
    );
    assert.equal(state.a, false);
    assert.equal(state.b, false);
    assert.equal(state.activeText, TRIGGER[first], "全部关闭后焦点回到最外层触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "", "全部关闭后解除滚动锁");
    assert.equal(state.bodyOverflowX, "", "全部关闭后恢复横向滚动样式");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 3. 自定义 inline z-index：下层自定义高 z；顶层默认层必须仍压住它，且下层值/priority 不被破坏。
async function customHighFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, {
      order: "confirm-first",
      customA: { mode: "inline", value: 2600, important: true },
    });
    await openFirst(page, "A");
    let state = await readState(page);
    let shade = state.shades.find((item) => item.title === "编辑");
    assert.equal(shade.z, 2600, "自定义 inline z-index 应生效：" + describe(state));
    assert.equal(shade.inline, "2600");
    assert.equal(shade.priority, "important");
    await openSecond(page, "B");
    state = await readState(page);
    assertTop(state, "确认放弃", "编辑", "下层自定义 z=2600");
    await captureShades(page);
    let top = state.shades.find((item) => item.title === "确认放弃");
    let lower = state.shades.find((item) => item.title === "编辑");
    assert.equal(top.z, 2601, "后打开的默认层应压过自定义高层级：" + describe(state));
    assert.equal(top.inline, "2601");
    assert.equal(top.priority, "important");
    assert.equal(lower.z, 2600, "下层自定义层级不应被压低");
    assert.equal(lower.inline, "2600");
    assert.equal(lower.priority, "important");

    // 在顶层走到确认并 Enter：业务事件必须只来自可见的确认框。
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    state = await readState(page);
    assert.equal(state.activeText, "确认", "Tab 应到达顶层确认：" + describe(state));
    await page.keyboard.press("Enter");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["B:confirm"], "Enter 应只确认顶层：" + describe(state));
    const capTop = await captured(page, "确认放弃");
    const capLower = await captured(page, "编辑");
    assert.equal(capTop.inline, "", "后打开的层恢复绑定前的空 inline");
    assert.equal(capTop.priority, "");
    assert.equal(capLower.inline, "2600", "下层自定义 inline 值应保持");
    assert.equal(capLower.priority, "important", "下层自定义 priority 应保持");
    assert.equal(state.activeText, "编辑资料", "焦点回到最外层触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "", "解除滚动锁");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 4. 自定义 inline z-index 低于当前顶层（含 !important）：打开期间抬到顶层之上，解绑恢复原值和 priority。
async function customLowFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, {
      order: "confirm-first",
      customB: { mode: "inline", value: 900, important: true },
    });
    await openFirst(page, "A");
    let state = await readState(page);
    assert.equal(state.shades.length, 1);
    assert.equal(state.shades[0].z, 1100, "默认第一层应为基础层级");
    await openSecond(page, "B");
    state = await readState(page);
    assertTop(state, "确认放弃", "编辑", "自定义低层级 z=900");
    let top = state.shades.find((item) => item.title === "确认放弃");
    assert.equal(top.z, 1101, "自定义低层级打开期间应抬到当前顶层之上：" + describe(state));
    assert.equal(top.inline, "1101");
    assert.equal(top.priority, "important");
    await captureShades(page);
    await page.keyboard.press("Escape");
    await waitShades(page, 1);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["B:cancel"], "Esc 只取消顶层：" + describe(state));
    assert.equal(state.activeDialog, "编辑");
    assert.equal(state.activeText, "放弃修改", "焦点回到下层触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "hidden", "下层仍在时保持滚动锁");
    const capTop = await captured(page, "确认放弃");
    assert.equal(capTop.inline, "900", "解绑后恢复自定义 inline 值");
    assert.equal(capTop.priority, "important", "解绑后恢复自定义 priority");
    const lower = state.shades.find((item) => item.title === "编辑");
    assert.equal(lower.inline, "", "普通下层不应残留 inline z-index");
    assert.equal(lower.z, 1100);
    await page.keyboard.press("Escape");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["B:cancel", "A:cancel"], "逐层 Esc：" + describe(state));
    assert.equal(state.activeText, "编辑资料", "焦点回到最外层触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "", "解除滚动锁");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 5. 自定义 z-index 来自样式表 class（无 inline）：不强制写 inline，同时仍按打开顺序压住。
async function customClassFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, {
      order: "confirm-first",
      customA: { mode: "class", cls: "z-high" },
    });
    await openFirst(page, "A");
    let state = await readState(page);
    let lower = state.shades.find((item) => item.title === "编辑");
    assert.equal(lower.z, 2600, "class 自定义 z-index 应生效：" + describe(state));
    assert.equal(lower.inline, "", "未被抬高层级时不应写入 inline");
    await openSecond(page, "B");
    state = await readState(page);
    assertTop(state, "确认放弃", "编辑", "class 自定义 z=2600");
    let top = state.shades.find((item) => item.title === "确认放弃");
    lower = state.shades.find((item) => item.title === "编辑");
    assert.equal(top.z, 2601, "后打开的层应压过 class 自定义层级：" + describe(state));
    assert.equal(top.inline, "2601");
    assert.equal(top.priority, "important");
    assert.equal(lower.inline, "", "下层 class 层级不应被写成 inline");
    await captureShades(page);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["B:confirm"], "Enter 只确认顶层：" + describe(state));
    const capTop = await captured(page, "确认放弃");
    const capLower = await captured(page, "编辑");
    assert.equal(capTop.inline, "", "顶层解绑后不残留 inline z-index");
    assert.equal(capTop.priority, "");
    assert.equal(capLower.inline, "", "class 自定义层级在解绑后不应变成 inline");
    assert.equal(capLower.priority, "");
    assert.equal(state.activeText, "编辑资料");
    assert.equal(state.bodyOverflowY, "");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 6. 宿主用 :style="{ zIndex }" 绑定：父组件重渲染把 inline 刷回原值时，已打开的层级不能回落。
async function dynamicStyleFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, {
      order: "confirm-first",
      customA: { mode: "inline", value: 2600, important: true },
      customB: { mode: "dynamic", value: 1800 },
    });
    await openFirst(page, "A");
    await openSecond(page, "B");
    let state = await readState(page);
    assertTop(state, "确认放弃", "编辑", "动态 :style 初始");
    let top = state.shades.find((item) => item.title === "确认放弃");
    assert.equal(top.z, 2601, "动态自定义低层级应抬到下层之上：" + describe(state));
    assert.equal(top.inline, "2601");
    await captureShades(page);
    // 触发宿主重渲染：Vue 重新 patch style，把 B 的 inline 写回 1800；MutationObserver 应保持 2601。
    await page.evaluate(() => {
      window.__fx.bump.value++;
    });
    await page.waitForFunction(() => {
      const shades = [...document.querySelectorAll(".hx-shade")];
      const top = shades.find(
        (shade) => shade.querySelector("[role=dialog]")?.getAttribute("aria-label") === "确认放弃",
      );
      const lower = shades.find(
        (shade) => shade.querySelector("[role=dialog]")?.getAttribute("aria-label") === "编辑",
      );
      return (
        !!top &&
        !!lower &&
        Number(getComputedStyle(top).zIndex) > Number(getComputedStyle(lower).zIndex) &&
        top.style.getPropertyValue("z-index") === "2601"
      );
    });
    await page.waitForTimeout(40);
    state = await readState(page);
    assertTop(state, "确认放弃", "编辑", "宿主重渲染后");
    top = state.shades.find((item) => item.title === "确认放弃");
    assert.equal(top.z, 2601, "重渲染后层级不应回落：" + describe(state));
    assert.equal(top.inline, "2601");
    await page.keyboard.press("Escape");
    await waitShades(page, 1);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["B:cancel"], "Esc 只取消顶层：" + describe(state));
    const capTop = await captured(page, "确认放弃");
    assert.equal(capTop.inline, "1800", "动态 :style 解绑后恢复绑定前的 inline 值");
    assert.equal(capTop.priority, "");
    const lower = state.shades.find((item) => item.title === "编辑");
    assert.equal(lower.inline, "2600", "下层自定义 inline 值应保持");
    assert.equal(lower.priority, "important");
    assert.equal(state.activeDialog, "编辑");
    assert.equal(state.bodyOverflowY, "hidden");
    await page.keyboard.press("Escape");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.equal(state.bodyOverflowY, "");
    assert.equal(state.activeText, "编辑资料");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 7. 整个应用卸载：解除滚动锁、移除键盘监听、清空层级栈；重新挂载后从基础层级开始。
async function unmountFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, { order: "confirm-first" });
    await openFirst(page, "A");
    await openSecond(page, "B");
    assertTop(await readState(page), "确认放弃", "编辑", "卸载前");
    await page.evaluate(() => window.__fx.app.unmount());
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    let state = await readState(page);
    assert.equal(state.bodyOverflowY, "", "整页卸载后解除滚动锁");
    assert.equal(state.bodyOverflowX, "", "整页卸载后恢复横向滚动样式");
    const keys = await page.evaluate(() => {
      const results = {};
      for (const key of ["Escape", "Tab"]) {
        const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
        (document.activeElement || document.body).dispatchEvent(event);
        results[key] = event.defaultPrevented;
      }
      return results;
    });
    assert.deepEqual(keys, { Escape: false, Tab: false }, "卸载后不应残留键盘拦截");
    assert.deepEqual(state.events, [], "卸载不应补发业务事件");

    // 重新挂载：模块级层级栈与 outerTrigger 已清空，第一层回到基础层级且不残留 inline。
    await mount(page, { order: "confirm-first" });
    await openFirst(page, "A");
    state = await readState(page);
    assert.equal(state.shades.length, 1, "重新挂载后应只打开一层");
    assert.equal(state.shades[0].z, 1100, "重新打开应从基础层级开始：" + describe(state));
    assert.equal(state.shades[0].inline, "", "重新打开不应残留 inline z-index");
    await page.keyboard.press("Escape");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.equal(state.bodyOverflowY, "", "重新挂载后关闭应解除滚动锁");
    assert.equal(state.activeText, "编辑资料", "重新挂载后焦点应归还外层触发控件：" + describe(state));
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 8. 父层（先打开的层）被卸载、顶层仍打开：滚动锁保持、键盘仍作用于顶层，最终焦点归还最外层。
async function parentLayerFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, { order: "confirm-first" });
    await openFirst(page, "A");
    await openSecond(page, "B");
    assertTop(await readState(page), "确认放弃", "编辑", "父层卸载前");
    await captureShades(page);
    await page.evaluate(() => {
      window.__fx.a.value = false;
    });
    await page.waitForFunction(() => document.querySelectorAll("[role=dialog]").length === 1);
    await page.waitForTimeout(50);
    let state = await readState(page);
    assert.equal(state.a, false);
    assert.equal(state.b, true);
    assert.equal(state.shades.length, 1, "父层关闭后只剩顶层：" + describe(state));
    assert.equal(state.shades[0].title, "确认放弃");
    assert.equal(state.activeDialog, "确认放弃", "父层卸载后焦点仍在仍打开的顶层：" + describe(state));
    assert.equal(state.activeText, "打开编辑层");
    assert.equal(state.centerDialog, "确认放弃");
    assert.equal(state.bodyOverflowY, "hidden", "仍有弹层时保持滚动锁");
    assert.deepEqual(state.events, [], "卸载父层不应触发业务事件");
    // 键盘仍作用于仍在打开的层：Tab 两次到确认，Enter 确认。
    await page.keyboard.press("Tab");
    state = await readState(page);
    assert.equal(state.activeText, "取消", "父层卸载后 Tab 仍应在顶层循环：" + describe(state));
    await page.keyboard.press("Tab");
    state = await readState(page);
    assert.equal(state.activeText, "确认", "父层卸载后 Tab 应到顶层确认：" + describe(state));
    await page.keyboard.press("Enter");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["B:confirm"], "父层卸载后 Enter 仍只确认顶层：" + describe(state));
    assert.equal(state.activeText, "编辑资料", "全部关闭后焦点回到最初触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "", "解除滚动锁");
    const capTop = await captured(page, "确认放弃");
    assert.equal(capTop.inline, "", "父层卸载后关闭的顶层也应恢复 z-index");
    assert.equal(capTop.priority, "");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 8b. 三层叠放：关闭中间层后，顶层触发控件随父层一起消失；顶层关闭时焦点应回落到仍打开的最上层。
async function middleLayerFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, { order: "confirm-first", withThird: true });
    await openFirst(page, "A");
    await openSecond(page, "B");
    await clickButton(page, "打开第三层");
    await waitShades(page, 3);
    await page.waitForTimeout(50);
    let state = await readState(page);
    assert.equal(state.shades.length, 3, "应打开三层：" + describe(state));
    const z = Object.fromEntries(state.shades.map((item) => [item.title, item.z]));
    assert.ok(
      z["第三层"] > z["确认放弃"] && z["确认放弃"] > z["编辑"],
      "三层应按打开顺序递增：" + JSON.stringify(z),
    );
    assert.equal(state.activeDialog, "第三层", "焦点应在第三层：" + describe(state));
    assert.equal(state.centerDialog, "第三层", "视口中心应命中第三层：" + describe(state));
    assert.equal(state.activeText, "取消", "第三层初始焦点：" + describe(state));
    assert.equal(state.bodyOverflowY, "hidden");
    // 关闭中间层 B：C 仍打开，但 C 的触发按钮在 B 内，随 B 一起移除并断开。
    await page.evaluate(() => {
      window.__fx.b.value = false;
    });
    await page.waitForFunction(() => document.querySelectorAll("[role=dialog]").length === 2);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.equal(state.b, false);
    assert.equal(state.c, true);
    assert.equal(state.shades.length, 2, "中间层关闭后应还剩 A、C：" + describe(state));
    assert.equal(state.activeDialog, "第三层", "中间层关闭后焦点仍在第三层：" + describe(state));
    assert.equal(state.centerDialog, "第三层");
    assert.equal(state.bodyOverflowY, "hidden", "仍有弹层时保持滚动锁");
    // Esc 关闭 C：触发控件已断开，焦点应回落到仍打开的 A，而不是 body。
    await page.keyboard.press("Escape");
    await waitShades(page, 1);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["C:cancel"], "Esc 只取消第三层：" + describe(state));
    assert.equal(state.shades[0].title, "编辑", "应只剩编辑弹窗：" + describe(state));
    assert.equal(state.activeDialog, "编辑", "触发控件断开后焦点应回到仍打开的最上层：" + describe(state));
    assert.equal(state.activeText, "放弃修改", "焦点应落在仍打开弹层的首个控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "hidden");
    await page.keyboard.press("Escape");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["C:cancel", "A:cancel"], "最终关闭：" + describe(state));
    assert.equal(state.activeText, "编辑资料", "最终焦点回到最初触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "", "解除滚动锁");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 9. 嵌套下拉（HnSelect 在弹窗内）：遮罩层级打开顺序仍成立，Esc 只关下拉并归还焦点；父弹窗卸载清理全部层。
async function nestedSelectFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, { order: "confirm-first", withSelect: true });
    await openFirst(page, "A");
    await page.locator('[role=dialog][aria-label="编辑"] .hx-trigger').click();
    await waitShades(page, 2);
    await page.waitForTimeout(50);
    let nested = await page.evaluate(() => {
      const selectPane = document.querySelector(".hx-drop .hx-select-pane");
      const modalPane = document.querySelector(".hx-dialog-pane");
      const selectShade = selectPane?.closest(".hx-shade");
      const modalShade = modalPane?.closest(".hx-shade");
      if (!selectPane || !modalPane || !selectShade || !modalShade)
        return { missing: true };
      const rect = selectPane.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return {
        modalZ: Number.parseInt(getComputedStyle(modalShade).zIndex, 10),
        selectZ: Number.parseInt(getComputedStyle(selectShade).zIndex, 10),
        selectInline: selectShade.style.getPropertyValue("z-index"),
        selectPriority: selectShade.style.getPropertyPriority("z-index"),
        activeInSelect: !!document.activeElement.closest(".hx-select-pane"),
        hitSelect: !!hit?.closest(".hx-select-pane"),
        activeText: (document.activeElement.textContent || "").trim(),
        bodyOverflowY: document.body.style.overflowY,
        shades: document.querySelectorAll(".hx-shade").length,
      };
    });
    assert.ok(!nested.missing, "嵌套下拉应存在遮罩与面板");
    assert.equal(nested.shades, 2, "弹窗内下拉应有两层遮罩：" + JSON.stringify(nested));
    assert.ok(
      nested.selectZ > nested.modalZ,
      "嵌套下拉遮罩应高于所属弹窗：" + JSON.stringify(nested),
    );
    assert.equal(nested.selectInline, String(nested.selectZ));
    assert.equal(nested.selectPriority, "important");
    assert.equal(nested.activeInSelect, true, "焦点应进入下拉面板：" + JSON.stringify(nested));
    assert.equal(nested.hitSelect, true, "下拉面板中心应命中自身：" + JSON.stringify(nested));
    assert.equal(nested.bodyOverflowY, "hidden", "嵌套下拉打开时保持滚动锁");
    assert.equal(nested.activeText, "甲", "下拉初始焦点应在选中/首个选项：" + JSON.stringify(nested));

    // Tab 仍只在下拉内循环。
    await page.keyboard.press("Tab");
    let active = await page.evaluate(() => ({
      inSelect: !!document.activeElement.closest(".hx-select-pane"),
      text: (document.activeElement.textContent || "").trim(),
    }));
    assert.equal(active.inSelect, true, "嵌套下拉中 Tab 不应进入弹窗按钮");
    assert.equal(active.text, "乙", "Tab 应移动到下一个选项：" + JSON.stringify(active));
    await page.keyboard.press("Tab");
    active = await page.evaluate(() => ({
      inSelect: !!document.activeElement.closest(".hx-select-pane"),
      text: (document.activeElement.textContent || "").trim(),
    }));
    assert.equal(active.inSelect, true, "嵌套下拉中 Tab 应循环在面板内");
    assert.equal(active.text, "取消", "Tab 应移动到下拉取消按钮：" + JSON.stringify(active));
    await captureShades(page);
    await page.keyboard.press("Escape");
    await waitShades(page, 1);
    await page.waitForTimeout(50);
    let state = await readState(page);
    assert.equal(state.shades.length, 1);
    assert.equal(state.shades[0].title, "编辑", "Esc 应只关闭嵌套下拉：" + describe(state));
    assert.equal(state.activeDialog, "编辑", "焦点应回到弹窗内：" + describe(state));
    assert.equal(state.activeClass, "hx-control hx-trigger", "焦点应回到下拉触发控件：" + describe(state));
    assert.equal(state.bodyOverflowY, "hidden", "弹窗仍在时保持滚动锁");
    assert.deepEqual(state.events, [], "Esc 关闭下拉不应触发弹窗业务事件");
    const capSelect = await captured(page, "分类");
    assert.ok(capSelect, "应能读到已关闭的下拉遮罩节点");
    assert.equal(capSelect.connected, false, "下拉遮罩应已移除");
    assert.equal(capSelect.inline, "", "下拉遮罩解绑后应移除抬高层级");
    assert.equal(capSelect.priority, "");
    const lower = state.shades.find((item) => item.title === "编辑");
    assert.equal(lower.inline, "", "弹窗不应残留 inline z-index");
    assert.equal(lower.z, 1100);

    // 重新打开下拉后直接卸载父弹窗：下拉与弹窗一起清理，滚动解锁并归还焦点。
    await page.locator('[role=dialog][aria-label="编辑"] .hx-trigger').click();
    await waitShades(page, 2);
    await page.waitForTimeout(50);
    await captureShades(page);
    await page.evaluate(() => {
      window.__fx.a.value = false;
    });
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.equal(state.shades.length, 0, "父弹窗卸载后嵌套下拉应一并移除");
    assert.equal(state.bodyOverflowY, "", "父弹窗卸载后解除滚动锁");
    assert.equal(state.bodyOverflowX, "", "父弹窗卸载后恢复横向滚动样式");
    assert.equal(state.activeText, "编辑资料", "父弹窗卸载后焦点回到最外层触发控件：" + describe(state));
    assert.deepEqual(state.events, [], "卸载清理不应触发业务事件");
    const capNested = await captured(page, "分类");
    const capModal = await captured(page, "编辑");
    assert.equal(capNested.inline, "", "嵌套下拉遮罩卸载后应移除抬高层级");
    assert.equal(capNested.priority, "");
    assert.equal(capModal.inline, "", "父弹窗遮罩卸载后不应残留 inline z-index");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

// 10. 弹窗内嵌 HnLoading：Loading 不能被当成祖先 Dialog 遮罩的层级根。
// 旧实现用 closest(".hx-shade") 会把 Loading 的层级写到已打开的 Dialog 遮罩上，
// 与 Dialog 自己的 MutationObserver 争抢同一 inline z-index，导致页面卡死。
async function nestedLoadingFlow(browser, target, width) {
  const { page, errors } = await openPage(browser, target, width);
  try {
    await mount(page, { order: "confirm-first", withLoading: true });
    // 先开 B 再在 B 内开 A：A 作为后开层带 inline z-index（1101），复现同根争抢前提。
    await page.getByRole("button", { name: "直接打开确认", exact: true }).click();
    await waitShades(page, 1);
    await page.getByRole("button", { name: "打开编辑层", exact: true }).click();
    await waitShades(page, 2);
    await page.waitForTimeout(50);
    let state = await readState(page);
    const edit = state.shades.find((shade) => shade.title === "编辑");
    const confirm = state.shades.find((shade) => shade.title === "确认放弃");
    assert.equal(edit.inline, "1101", "后开的编辑层应带 inline z-index：" + describe(state));
    assert.equal(edit.priority, "important");
    assert.equal(confirm.inline, "", "先开的确认层不应因此写入 inline z-index");
    assert.equal(state.activeDialog, "编辑", "焦点应在后开的编辑层");

    await page.evaluate(() => {
      window.__fx.loading.value = true;
    });
    await page.waitForTimeout(150);
    // 旧实现会在这里让主线程陷入 MutationObserver 互相改写的死循环，evaluate 无法返回。
    const loadingState = await Promise.race([
      page.evaluate(() => {
        const mask = document.querySelector(".hx-loading-mask");
        const shade = [...document.querySelectorAll(".hx-shade")].find(
          (item) => item.querySelector("[role=dialog]")?.getAttribute("aria-label") === "编辑",
        );
        return {
          mask: mask
            ? {
                z: Number.parseInt(getComputedStyle(mask).zIndex, 10),
                inline: mask.style.getPropertyValue("z-index"),
                connected: mask.isConnected,
              }
            : null,
          shade: shade
            ? {
                z: Number.parseInt(getComputedStyle(shade).zIndex, 10),
                inline: shade.style.getPropertyValue("z-index"),
                priority: shade.style.getPropertyPriority("z-index"),
              }
            : null,
          activeText: (document.activeElement?.textContent || "").replace(/\s+/g, " ").trim(),
        };
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("页面在 Loading 打开后无响应（可能陷入观察器死循环）")), 2000),
      ),
    ]);
    assert.ok(loadingState.mask?.connected, "加载遮罩应已显示：" + JSON.stringify(loadingState));
    assert.ok(
      loadingState.mask.z > loadingState.shade.z,
      "加载遮罩应高于所属弹窗：" + JSON.stringify(loadingState),
    );
    assert.equal(
      loadingState.shade.z,
      1101,
      "所属弹窗自身层级不得被内嵌 Loading 改动：" + JSON.stringify(loadingState),
    );
    assert.equal(loadingState.shade.inline, "1101");
    assert.equal(loadingState.shade.priority, "important");
    assert.equal(loadingState.mask.inline, "", "计算层已足够时不为 Loading 写 inline");

    // Loading 打开期间的 Esc 只由 Loading 顶层消费，不得取消或关闭下面的 Dialog。
    await page.keyboard.press("Escape");
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.equal(state.shades.length, 2, "Esc 不应关闭加载遮罩下的弹窗：" + describe(state));
    assert.equal(state.a, true, "编辑弹窗应保持打开");
    assert.equal(state.b, true, "确认弹窗应保持打开");
    assert.deepEqual(state.events, [], "Loading 的 Esc 不应产生业务事件");

    await page.evaluate(() => {
      window.__fx.loading.value = false;
    });
    await page.waitForTimeout(80);
    state = await readState(page);
    assert.equal(state.shades.length, 2, "Loading 关闭后两个弹窗仍在：" + describe(state));
    assert.equal(await page.locator(".hx-loading-mask").count(), 0, "Loading 关闭后遮罩应移除");
    const editAfter = state.shades.find((shade) => shade.title === "编辑");
    assert.equal(editAfter.z, 1101, "Loading 关闭后不得回退/改写编辑层层级：" + describe(state));
    assert.equal(editAfter.inline, "1101");
    assert.equal(state.activeDialog, "编辑", "Loading 关闭后焦点应回到所属弹窗");
    // 页面仍可交互：后开 A 仍高于 B，Esc 逐层关闭并正常归还焦点。
    await page.keyboard.press("Escape");
    await waitShades(page, 1);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.deepEqual(state.events, ["A:cancel"], "Esc 应先取消编辑层：" + describe(state));
    assert.equal(state.shades[0].title, "确认放弃");
    assert.equal(state.activeDialog, "确认放弃", "关闭编辑层后焦点应回到其触发控件所在层");
    await page.keyboard.press("Escape");
    await waitShades(page, 0);
    await page.waitForTimeout(50);
    state = await readState(page);
    assert.equal(state.bodyOverflowY, "", "最终关闭后解除滚动锁");
    assert.equal(state.activeText, "直接打开确认", "最终焦点应回到最外层触发控件");
    assert.deepEqual(errors, [], "页面不应出现错误");
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
try {
  console.log("engine", browser.version());
  for (const target of targets) {
    const manifest = JSON.parse(readFileSync(target.dir + "/package.json", "utf8"));
    const digest = createHash("sha256")
      .update(readFileSync(target.dir + "/index.js"))
      .digest("hex");
    console.log("package", target.label, manifest.version, digest.slice(0, 16));
    for (const width of [1280, 375]) {
      for (const order of ["confirm-first", "edit-first"]) {
        for (const openOrder of ["AB", "BA"]) {
          const name = [
            target.label,
            "stack",
            order,
            openOrder,
            width,
          ].join(" / ");
          await scenario(name, () => stackFlow(browser, target, width, order, openOrder));
          for (const method of ["esc", "mask"]) {
            await scenario(
              [target.label, method, order, openOrder, width].join(" / "),
              () => dismissFlow(browser, target, width, order, openOrder, method),
            );
          }
        }
      }
      for (const [name, run] of [
        ["custom-high", customHighFlow],
        ["custom-low", customLowFlow],
        ["custom-class", customClassFlow],
        ["dynamic-style", dynamicStyleFlow],
        ["unmount", unmountFlow],
        ["parent-layer", parentLayerFlow],
        ["middle-layer", middleLayerFlow],
        ["nested-select", nestedSelectFlow],
        ["nested-loading", nestedLoadingFlow],
      ]) {
        await scenario([target.label, name, width].join(" / "), () => run(browser, target, width));
      }
    }
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error("\naudit-overlay: " + failures.length + " scenario(s) failed, " + passed + " passed");
  process.exitCode = 1;
} else {
  console.log("\naudit-overlay: all " + passed + " scenarios passed");
}
