const assert = require("node:assert/strict");
const path = require("node:path");
module.exports = async function checkDashboard(mini, tap, sleep) {
  const home = await mini.currentPage();
  assert.equal(home.path, "pages/index/index");
  await home.waitFor(".lab-dashboard");
  await sleep(600);
  await tap(home, ".lab-dashboard");
  async function route(name) {
    for (let i = 0; i < 40; i++) {
      const current = await mini.currentPage();
      if (current?.path === name) return current;
      await sleep(150);
    }
    throw Error("页面切换超时 " + name);
  }
  const page = await route("pages/dashboard/Dashboard");
  const action = async (s, button = "button", index = 0) => tap(await page.$(s), button, index);
  const labels = async (s) => Promise.all((await page.$$(s)).map((el) => el.text()));
  const expected = [
    "25",
    "52",
    "37",
    "44",
    "70",
    "53",
    "84",
    "48",
    "54",
    "43",
    "76",
    "69",
    "81",
    "92",
  ];
  async function chart(count) {
    await page.waitFor(".dash-chart");
    assert.deepEqual(await labels(".dash-value"), expected.slice(-count));
    assert.match(
      await (await page.$(".dash-bottom")).text(),
      count === 14 ? /828 百次/ : /463 百次/,
    );
  }
  await chart(14);
  assert.deepEqual(await labels(".dash-number"), ["326", "8,639", "13", "6"]);
  await mini.screenshot({ path: path.resolve("reports/weixin-dashboard.png") });
  await action(".dash-period", ".hx-radio");
  await chart(7);
  await action(".dash-toggle");
  const days = await labels(".dash-day");
  assert.equal(days.length, 7);
  assert.match(days[6], /今天.*9200 次/s);
  for (const [trigger, state, message] of [
    [".dash-empty", ".dash-none", "暂无概览数据"],
    [".dash-fail", ".dash-error", "概览加载失败"],
  ]) {
    await action(trigger);
    await page.waitFor(".dash-loading");
    assert.equal((await page.$$(".dash-chart")).length, 0);
    await page.waitFor(state);
    assert((await (await page.$(state)).text()).includes(message));
    await action(state, ".hx-recover");
    await chart(7);
    assert.equal((await labels(".dash-day")).length, 7);
  }
  await action(".dash-period", ".hx-radio", 1);
  await chart(14);
  await action(".dash-refresh");
  await page.waitFor(".dash-loading");
  await chart(14);
  await action(".dash-back");
  await route("pages/index/index");
};
