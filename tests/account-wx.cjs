const assert = require("node:assert/strict");
const path = require("node:path");
module.exports = async function checkAccount(mini, tap) {
  async function route(name) {
    for (let i = 0; i < 40; i++) {
      const current = await mini.currentPage();
      if (current?.path === name) return current;
      await new Promise((done) => setTimeout(done, 150));
    }
    throw Error("页面切换超时 " + name);
  }
  const home = () => route("pages/index/index");
  for (const name of ["Login", "Settings"]) {
    const project = await home();
    await project.waitFor(".lab-" + name.toLowerCase());
    // 微信返回动画结束前，页面栈已更新，但 navigator 仍会忽略点击。
    await new Promise((done) => setTimeout(done, 600));
    await tap(project, ".lab-" + name.toLowerCase());
    const page = await route("pages/account/" + name);
    await page.waitFor(".account-form");
    const form = await page.$(".account-form");
    const input = async (host) => (await page.$(host)).$("input");
    const locked = async () => String(await (await form.$(".hx-confirm")).attribute("disabled"));
    const login = name === "Login";
    const field = login ? ".code" : ".email";
    await (await input(field)).input(login ? "1111" : "bad");
    await page.waitFor(async () => !!(await (await page.$(field)).$(".hx-error")));
    assert.equal(await locked(), "true");
    await (await input(field)).input(login ? "1234" : "test@example.com");
    if (!login) {
      await tap(await page.$(".weekly"), ".hx-switch");
      await tap(await page.$(".notify"), ".hx-switch");
      await tap(await page.$(".charts"), ".hx-checkbox");
    }
    await tap(await page.$(".simulate"), ".hx-switch");
    assert.equal(await locked(), "false");
    await tap(form, ".hx-confirm");
    assert.equal(await locked(), "true");
    await page.waitFor(".hx-error");
    assert.match(await (await page.$(".hx-error")).text(), /失败/);
    assert.equal(await locked(), "false");
    await tap(form, ".hx-confirm");
    if (!login) {
      await page.waitFor(".saved");
      assert.match(
        await (await page.$(".saved")).text(),
        /test@example.com.*每周摘要已关闭.*发布提醒已开启.*不含统计图表/s,
      );
      await mini.screenshot({ path: path.resolve("reports/weixin-settings.png") });
      await tap(form, ".hx-reset");
      assert.equal(await (await input(".email")).value(), "hello@example.com");
      await tap(await page.$(".account-back"), "button");
    }
    await home();
  }
};
