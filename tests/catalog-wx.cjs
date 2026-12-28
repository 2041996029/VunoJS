// 仅连接已经核实归属、由本工程以游客模式打开的示例。
const assert = require("node:assert/strict");
const automator = require("miniprogram-automator");
const names = Object.keys(require("./expected.json"));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function until(check, name) {
  for (let i = 0; i < 40; i++) {
    if (await check()) return;
    await wait(100);
  }
  throw Error("未就绪 " + name);
}
async function inspect() {
  const mini = await automator.connect({ wsEndpoint: "ws://127.0.0.1:19536" });
  try {
    const home = await mini.currentPage();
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
    } finally {
      mini.disconnect();
    }
  }
}
inspect().catch((e) => {
  console.error(e.message.slice(0, 200));
  process.exitCode = 1;
});
