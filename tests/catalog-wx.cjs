// 仅连接已经核实归属、由本工程以游客模式打开的示例。
const assert = require("node:assert/strict");
const automator = require("miniprogram-automator");
const names = Object.keys(require("./expected.json"));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const endpoint = process.env.HN_WX_ENDPOINT || `ws://127.0.0.1:${process.env.HN_WX_PORT || 19536}`;
const reloading = (error) => /rawPath.*getPageMetaByWebviewId/.test(error?.message || "");
async function connect() {
  const deadline = Date.now() + Number(process.env.HN_WX_CONNECT_TIMEOUT_MS || 30000);
  let last;
  while (Date.now() < deadline) {
    try {
      return await automator.connect({ wsEndpoint: endpoint });
    } catch (error) {
      last = error;
      await wait(500);
    }
  }
  throw Error(`无法连接微信开发者工具自动化端口 ${endpoint}: ${last?.message}`);
}
// 单独运行本脚本时也要等待首次编译后的页面栈，而不是直接读取空的页面元数据。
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
          return;
        }
      }
    } catch (error) {
      last = error;
    }
    await wait(500);
  }
  throw Error(
    "微信开发者工具初始页面未就绪（pageStack=" +
      (last ? last.message.slice(0, 160) : "空") +
      "）；确认工程已信任（cli auto --trust-project）、基础库可用且首次编译完成",
  );
}
async function until(check, name) {
  for (let i = 0; i < 40; i++) {
    if (await check()) return;
    await wait(100);
  }
  throw Error("未就绪 " + name);
}
async function inspect() {
  const mini = await connect();
  try {
    await waitReady(mini);
    let home;
    for (let attempt = 0; ; attempt++) {
      try {
        home = await mini.currentPage();
        break;
      } catch (error) {
        if (attempt >= 20 || !reloading(error)) throw error;
        await wait(500);
      }
    }
    if (home.path !== "pages/index/index") {
      home = await mini.reLaunch("/pages/index/index");
    }
    await home.waitFor(".lab-summary");
    await (await home.$(".lab-catalog")).tap();
    await until(async () => (await mini.currentPage()).path === "pages/catalog/Catalog", "catalog");
    const page = await mini.currentPage();
    await page.waitFor(".cat-code");
    for (const name of names) {
      await (await page.$(".cat-menu")).tap();
      await wait(120);
      await (await page.$(".cat-search")).input(name);
      await until(async () => {
        const first = await page.$(".cat-en");
        return first && (await first.text()) === name.slice(2);
      }, name);
      await (await page.$(".cat-item")).tap();
      await until(async () => (await (await page.$(".cat-name")).text()) === name, name);
      const sample = await page.$(".catalog-sample");
      assert(sample, name);
      assert(
        (await (await page.$(".cat-code")).text()).includes("@vunojs-ui/uni/" + name + ".vue"),
        name,
      );
      console.log(name, "demo mounted");
    }
    const admin = await mini.reLaunch("/pages/templates/Admin");
    await admin.waitFor(".admin-open");
    const detail = await mini.reLaunch("/pages/templates/Detail");
    await detail.waitFor(".detail-archive");
    await (await (await detail.$(".detail-archive")).$("button")).tap();
    await detail.waitFor(".hx-root");
    await until(
      async () => (await detail.$(".detail-shell")).text().then((t) => t.includes("确认归档")),
      "dialog",
    );
    console.log("Admin and Detail opened");
  } finally {
    try {
      await mini.reLaunch("/pages/index/index");
    } catch (error) {
      // 归档弹窗仍打开时 wx.reLaunch 的回调可能超时；这是清理导航，业务断言此前已全部通过。
      console.warn("清理导航未在超时内返回（不影响已通过的断言）:", error.message.slice(0, 120));
    } finally {
      mini.disconnect();
    }
  }
}
inspect().catch((e) => {
  console.error(e.message.slice(0, 200));
  process.exitCode = 1;
});
