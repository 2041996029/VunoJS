const automator = require("miniprogram-automator");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
// 自动化端口由验收环境指定（避免占用其他工程正在使用的 19536）；未设置时沿用旧默认值。
const endpoint = process.env.HN_WX_ENDPOINT || `ws://127.0.0.1:${process.env.HN_WX_PORT || 19536}`;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
// 开发者工具首次编译/重编译期间 pageStack 可能为空，currentPage 会读取失败的页面元数据。
const reloading = (error) => /rawPath.*getPageMetaByWebviewId/.test(error?.message || "");
async function connect() {
  const deadline = Date.now() + Number(process.env.HN_WX_CONNECT_TIMEOUT_MS || 30000);
  let last;
  while (Date.now() < deadline) {
    try {
      return await automator.connect({ wsEndpoint: endpoint });
    } catch (error) {
      last = error;
      await sleep(500);
    }
  }
  throw Error(`无法连接微信开发者工具自动化端口 ${endpoint}: ${last?.message}`);
}
async function waitReady(mini) {
  const deadline = Date.now() + Number(process.env.HN_WX_READY_TIMEOUT_MS || 90000);
  let last;
  while (Date.now() < deadline) {
    try {
      const stack = await mini.pageStack();
      if (stack.length) {
        const current = await mini.currentPage();
        if (current?.path) {
          console.log(
            "微信开发者工具已就绪",
            endpoint,
            "页面栈",
            stack.map((page) => page.path).join(" > "),
          );
          try {
            const info = await mini.systemInfo();
            console.log(
              "微信运行环境",
              JSON.stringify({
                mode: "devtools-touristappid",
                SDKVersion: info.SDKVersion,
                platform: info.platform,
                model: info.model,
                version: info.version,
                system: info.system,
                windowWidth: info.windowWidth,
              }),
            );
          } catch (error) {
            console.warn("未能读取基础库信息:", error.message.slice(0, 120));
          }
          return;
        }
      }
    } catch (error) {
      last = error;
    }
    await sleep(500);
  }
  throw Error(
    "微信开发者工具初始页面未就绪（pageStack=" +
      (last ? last.message.slice(0, 160) : "空") +
      "）；确认工程已信任（cli auto --trust-project）、基础库可用且首次编译完成",
  );
}
async function openExample(mini) {
  // 开发者工具重编译时可能已开放端口，但旧 WebView 的页面信息已经失效。
  for (let attempt = 0; ; attempt++) {
    try {
      let current = await mini.currentPage();
      if (["pages/content/Editor", "pages/content/Media"].includes(current?.path)) {
        await current.waitFor(".content-brand");
        assert.equal(await (await current.$(".content-brand")).text(), "Vuno JS 工作区");
        current = await mini.reLaunch("/pages/index/index");
      }
      if (["pages/account/Login", "pages/account/Settings"].includes(current?.path)) {
        await current.waitFor(".account-brand");
        assert.match(
          await (await current.$(".account-brand")).text(),
          /^Vuno JS · (演示登录|设置)$/,
        );
        current = await mini.reLaunch("/pages/index/index");
      }
      if (current?.path === "pages/dashboard/Dashboard") {
        await current.waitFor(".dash-brand");
        assert.equal(await (await current.$(".dash-brand")).text(), "Vuno JS 工作区");
        current = await mini.reLaunch("/pages/index/index");
      }
      if (current?.path === "pages/records/Records") {
        await current.waitFor(".rec-brand");
        assert.equal(await (await current.$(".rec-brand")).text(), "Vuno JS 工作区");
        current = await mini.reLaunch("/pages/index/index");
      }
      if (current?.path === "pages/catalog/Catalog") {
        await current.waitFor(".cat-brand");
        assert.equal(await (await current.$(".cat-brand")).text(), "Vuno JS");
        current = await mini.reLaunch("/pages/index/index");
      }
      assert.equal(current?.path, "pages/index/index");
      await current.waitFor(".lab-brand");
      assert.match((await (await current.$(".lab-brand"))?.text()) || "", /Vuno JS/);
      const page = await mini.reLaunch("/pages/index/index");
      await page.waitFor(".lab-summary");
      return page;
    } catch (error) {
      if (attempt >= 20 || !reloading(error)) throw error;
      console.warn("微信页面正在重载，重新核对示例页面", attempt + 1);
      await sleep(1000);
    }
  }
}
async function check() {
  fs.mkdirSync("reports", { recursive: true });
  const mini = await connect();
  try {
    await waitReady(mini);
    await openExample(mini);
    const tap = async (root, selector, index = 0) => {
      const el = (await root.$$(selector))[index];
      assert(el, selector + "[" + index + "]");
      await el.tap();
      await sleep(350);
    };
    await require("./content-wx.cjs")(mini, tap, sleep);
    await sleep(650);
    const project = await openExample(mini);
    await checkCatalog(mini, project, tap);
    await require("./account-wx.cjs")(mini, tap);
    await require("./records-wx.cjs")(mini, tap, sleep);
    await require("./dashboard-wx.cjs")(mini, tap, sleep);
    const page = await mini.currentPage();
    await page.waitFor(".lab-summary");
    const component = async (selector) => {
      const node = await page.$(selector);
      assert(node, "找不到组件 " + selector);
      return node;
    };
    const input = await component(".filter-name");
    const select = await component(".filter-state");
    const date = await component(".filter-period");
    const dialog = await component(".details");
    const table = await component(".projects");
    const reset = await component(".reset");
    const summary = async (n) => {
      const label = "共 " + n + " 个项目";
      for (let i = 0; i < 30; i++) {
        if ((await (await page.$(".lab-summary")).text()) === label) return;
        await sleep(100);
      }
      throw Error("Expected " + label);
    };
    await summary(4);
    await (await input.$("input")).input("山间");
    await summary(1);
    await tap(reset, "button");
    await summary(4);
    await tap(select, ".hx-trigger");
    const search = async () => select.$(".hx-search");
    await (await search()).input("不存在");
    await sleep(350);
    assert.equal(await (await select.$(".hx-no-results")).text(), "没有匹配的选项");
    await (await search()).input("完成");
    await sleep(350);
    assert.equal((await select.$$(".hx-option")).length, 1);
    assert.equal(await (await select.$(".hx-option")).text(), "已完成");
    await mini.screenshot({ path: path.resolve("reports/weixin-search.png") });
    await tap(select, ".hx-cancel");
    await summary(4);
    await tap(select, ".hx-trigger");
    assert.equal(await (await search()).value(), "");
    await tap(select, ".hx-option", 2);
    await summary(2);
    await tap(date, ".hx-trigger");
    if ((await (await date.$(".hx-heading")).text()) === "2028-03") await tap(date, ".hx-prev");
    const days = await date.$$(".hx-day");
    assert.equal(days.length, 42);
    // 2028-02-01 是周二，月历按周一开头。
    for (const index of [29, 16]) {
      assert.equal(await days[index].text(), String(index));
      await days[index].tap();
      await sleep(300);
    }
    await mini.screenshot({ path: path.resolve("reports/weixin-range.png") });
    await tap(date, ".hx-confirm");
    await summary(1);
    await tap(table, ".hx-link");
    await tap(dialog, ".hx-cancel");
    assert.equal((await page.$$(".lab-notice")).length, 0);
    await tap(table, ".hx-link");
    await tap(dialog, ".hx-confirm");
    assert.match(await (await page.$(".lab-notice")).text(), /山间相册/);
    await tap(reset, "button");
    await summary(4);
    await tap(await component(".theme"), "button");
    await page.waitFor(".hx-dark");
    await mini.screenshot({ path: path.resolve("reports/weixin-dark.png") });
    const listTheme = await component(".list-theme");
    assert.equal((await page.$$(".lab-list.hx-dark")).length, 1);
    await tap(listTheme, "button");
    assert.equal((await page.$$(".lab-list.hx-dark")).length, 0);
    assert.equal((await page.$$(".lab.hx-dark")).length, 1);
    await tap(table, ".hx-link");
    await mini.screenshot({ path: path.resolve("reports/weixin-scopes.png") });
    await tap(dialog, ".hx-cancel");
    await tap(listTheme, "button");
    assert.equal((await page.$$(".lab-list.hx-dark")).length, 1);
    await tap(await component(".theme"), "button");
    assert.equal((await page.$$(".hx-dark")).length, 0);
    const create = await component(".create");
    const form = () => component(".project-form");
    await tap(create, "button");
    const name = async () => (await component(".draft-name")).$("input");
    const locked = async () => (await (await form()).$(".hx-confirm")).attribute("disabled");
    assert.equal(String(await locked()), "true");
    await (await name()).input("春日手账");
    await sleep(350);
    const draft = await component(".draft-name");
    assert.equal(await (await draft.$(".hx-error")).text(), "项目名称已存在");
    assert.equal(String(await locked()), "true");
    await mini.screenshot({ path: path.resolve("reports/weixin-validation.png") });
    await tap(await form(), ".hx-reset");
    assert.equal(await (await name()).value(), "");
    assert.equal((await (await component(".draft-name")).$$(".hx-error")).length, 0);
    await tap(await form(), ".hx-cancel");
    await summary(4);
    await tap(create, "button");
    assert.equal(await (await name()).value(), "");
    await (await name()).input("云海图册");
    const state = await component(".draft-state");
    await tap(state, ".hx-trigger");
    await tap(state, ".hx-option", 1);
    assert.equal(String(await locked()), "true");
    const single = await component(".draft-date");
    await tap(single, ".hx-trigger");
    await tap(single, ".hx-clear");
    assert.equal(await (await single.$(".hx-error")).text(), "更新日期不能为空");
    assert.equal(String(await locked()), "true");
    await tap(await form(), ".hx-reset");
    assert.equal((await single.$$(".hx-error")).length, 0);
    assert.equal(await (await name()).value(), "");
    await (await name()).input("云海图册");
    await tap(state, ".hx-trigger");
    await tap(state, ".hx-option", 1);
    await tap(single, ".hx-trigger");
    if ((await (await single.$(".hx-heading")).text()) === "2028-03") await tap(single, ".hx-prev");
    await tap(single, ".hx-day", 29);
    await tap(single, ".hx-confirm");
    assert.equal(String(await locked()), "false");
    assert.equal((await single.$$(".hx-error")).length, 0);
    const option = async (host, selector, index = 0) => tap(await component(host), selector, index);
    const change = async () => {
      await option(".draft-priority", ".hx-radio");
      await option(".draft-tags", ".hx-checkbox");
      await option(".draft-remind", ".hx-switch");
    };
    await option(".draft-priority", ".hx-radio", 2);
    await option(".draft-tags", ".hx-checkbox");
    await option(".draft-tags", ".hx-checkbox", 1);
    const archived = (await (await component(".draft-tags")).$$(".hx-checkbox"))[2];
    assert.equal(String(await archived.attribute("disabled")), "true");
    await option(".draft-remind", ".hx-switch");
    await mini.screenshot({ path: path.resolve("reports/weixin-create.png") });
    const toast = async (expected) => {
      const root = await component(".feedback");
      for (let i = 0; i < 32; i++) {
        const el = await root.$(".hx-toast-text");
        if (el && (await el.text()) === expected) return;
        await sleep(100);
      }
      throw Error("未显示提示 " + expected);
    };
    await option(".simulation", "button");
    await mini.screenshot({ path: path.resolve("reports/weixin-popup.png") });
    await option(".scenario", ".hx-popup-cancel");
    assert.equal(await (await name()).value(), "云海图册");
    await option(".simulation", "button");
    await option(".mode-timeout", "button");
    await tap(await form(), ".hx-confirm");
    assert.equal(String(await locked()), "true");
    assert(await (await component(".saving")).$(".hx-loading-mask"));
    await mini.screenshot({ path: path.resolve("reports/weixin-loading.png") });
    await toast("保存超时，请重试");
    assert.equal(String(await locked()), "false");
    await summary(4);
    assert.equal(await (await name()).value(), "云海图册");
    await mini.screenshot({ path: path.resolve("reports/weixin-retry.png") });
    await tap(await form(), ".hx-confirm");
    await summary(5);
    await toast("已创建 云海图册");
    await tap(table, ".hx-link");
    assert.match(await (await component(".lab-detail")).text(), /云海图册 · 已完成 · 2028-02-29/);
    const saved = async () =>
      assert.match(
        await (await component(".lab-meta")).text(),
        /高优先级.*设计、开发.*提醒已开启/s,
      );
    await saved();
    await option(".edit-project", "button");
    await change();
    await tap(await form(), ".hx-reset");
    assert.equal(await (await name()).value(), "云海图册");
    assert.equal((await (await component(".draft-tags")).$$(".hx-checked")).length, 2);
    assert.equal((await (await component(".draft-remind")).$$(".hx-on")).length, 1);
    await change();
    await tap(await form(), ".hx-cancel");
    await tap(table, ".hx-link");
    await saved();
    await option(".edit-project", "button");
    await (await name()).input("云海图册修订");
    await change();
    await mini.screenshot({ path: path.resolve("reports/weixin-edit.png") });
    await option(".simulation", "button");
    await option(".mode-error", "button");
    await tap(await form(), ".hx-confirm");
    await toast("保存失败，请重试");
    assert.equal(await (await name()).value(), "云海图册修订");
    await tap(await form(), ".hx-confirm");
    await toast("已更新 云海图册修订");
    await summary(5);
    await tap(table, ".hx-link");
    assert.match(await (await component(".lab-detail")).text(), /云海图册修订/);
    assert.match(await (await component(".lab-meta")).text(), /低优先级.*开发.*提醒已关闭/s);
    await tap(dialog, ".hx-cancel");
    await checkList({ component, tap, option, summary, select, dialog, mini, host: page });
    console.log("WeChat IDE: project interactions and catalog passed");
  } finally {
    mini.disconnect();
  }
}
async function checkList({ component, tap, option, summary, select, dialog, mini, host }) {
  const text = async (host, selector) => (await (await component(host)).$(selector)).text();
  const page = async (expected) => assert.equal(await text(".pager", ".hx-page-count"), expected);
  const pick = () => option(".projects", ".hx-pick");
  const next = () => option(".pager", ".hx-page-next");
  await tap(select, ".hx-trigger");
  await tap(select, ".hx-option", 1);
  await summary(2);
  await option(".pager", ".hx-size", 0);
  await page("第 1 页，共 2 页");
  await pick();
  await next();
  await pick();
  assert.equal(await text(".selection-count", ".hx-tag"), "已选 2 项");
  await mini.callWxMethod("pageScrollTo", { scrollTop: 500, duration: 0 });
  await sleep(250);
  await mini.screenshot({ path: path.resolve("reports/weixin-selection.png") });
  await option(".batch-simulate", "button");
  await summary(1);
  await page("第 1 页，共 1 页");
  assert.equal(await text(".selection-count", ".hx-tag"), "已选 1 项");
  await option(".batch-retry", "button");
  await summary(0);
  await option(".list-empty", ".hx-recover");
  await summary(5);
  await option(".pager", ".hx-size", 1);
  await next();
  await option(".projects", ".hx-link", 1);
  assert.match(await (await component(".lab-detail")).text(), /拾光日历 · 已完成/);
  await tap(dialog, ".hx-cancel");
  await next();
  await page("第 3 页，共 3 页");
  await pick();
  await option(".batch-delete", "button");
  await option(".delete-dialog", ".hx-confirm");
  await summary(4);
  await page("第 2 页，共 2 页");
  await option(".load-error", "button");
  assert.equal((await (await component(".list-loading")).$$(".hx-placeholder")).length, 3);
  await host.waitFor(".list-error");
  await option(".list-error", ".hx-recover");
  await host.waitFor(".pager");
  await page("第 2 页，共 2 页");
  await mini.callWxMethod("pageScrollTo", { scrollTop: 500, duration: 0 });
  await sleep(250);
  await mini.screenshot({ path: path.resolve("reports/weixin-list.png") });
}
async function checkCatalog(mini, project, tap) {
  async function waitPage(path) {
    for (let attempt = 0; attempt < 40; attempt++) {
      const current = await mini.currentPage();
      if (current?.path === path) return current;
      await sleep(150);
    }
    throw Error("页面切换超时 " + path);
  }
  await tap(project, ".lab-catalog");
  const page = await waitPage("pages/catalog/Catalog");
  assert.equal(page.path, "pages/catalog/Catalog");
  await page.waitFor(".cat-code");
  const text = async (selector) => (await page.$(selector)).text();
  assert.equal(await text(".cat-name"), "HnButton");
  // 组件中心展示的源码已随包名迁移为 @vunojs-ui/uni；此处只校正过期的包名断言。
  assert.match(await text(".cat-code"), /@vunojs-ui\/uni\/HnButton\.vue/);
  await tap(page, ".cat-menu");
  const search = await page.$(".cat-search");
  await search.input("不存在");
  await page.waitFor(".cat-reset");
  await tap(page, ".cat-reset");
  assert.equal((await page.$$(".cat-item")).length, Object.keys(require("./expected.json")).length);
  await search.input("HnDatePicker");
  await sleep(350);
  assert.equal((await page.$$(".cat-item")).length, 1);
  await tap(page, ".cat-item");
  assert.equal(await text(".cat-name"), "HnDatePicker");
  const preview = await page.$(".catalog-sample");
  // 自动化宿主把嵌套自定义标签统一暴露为 component，分别核对两个日期实例的可见值。
  assert.match(await preview.text(), /发布日期\s*2028-02-29\s*统计周期\s*2028-02-16 至 2028-02-29/);
  await mini.screenshot({ path: path.resolve("reports/weixin-catalog.png") });
  await tap(page, ".cat-api");
  await page.waitFor(".cat-contract");
  assert.match(await text(".cat-contract"), /update:modelValue/);
  await tap(page, ".cat-theme");
  await page.waitFor(".catalog.hx-dark");
  await tap(page, ".cat-back");
  assert.equal((await waitPage("pages/index/index")).path, "pages/index/index");
}
check().catch((err) => {
  console.error(
    err.message.slice(0, 260),
    err.stack
      ?.split("\n")
      .filter(
        (line) =>
          line.includes("weixin.cjs") ||
          line.includes("account-wx.cjs") ||
          line.includes("records-wx.cjs") ||
          line.includes("dashboard-wx.cjs") ||
          line.includes("content-wx.cjs"),
      )
      .slice(0, 4),
  );
  process.exitCode = 1;
});
