const assert = require("node:assert/strict");
const path = require("node:path");
module.exports = async function checkRecords(mini, tap, sleep) {
  const home = await mini.currentPage();
  assert.equal(home.path, "pages/index/index");
  await home.waitFor(".lab-records");
  await sleep(600);
  await tap(home, ".lab-records");
  async function route(name) {
    for (let i = 0; i < 40; i++) {
      const current = await mini.currentPage();
      if (current?.path === name) return current;
      await sleep(150);
    }
    throw Error("页面切换超时 " + name);
  }
  const page = await route("pages/records/Records");
  const el = (s) => page.$(s);
  const text = async (s) => (await el(s)).text();
  const action = async (s, button = "button", index = 0) => tap(await el(s), button, index);
  const fill = async (s, value) => {
    await (await (await el(s)).$("input")).input(value);
    await sleep(350);
  };
  const total = async (n) => assert.equal(await text(".rec-total"), "共 " + n + " 个项目");
  await page.waitFor(".rec-total");
  await total(13);
  await fill(".rec-query", "项目 1");
  await total(5);
  const date = await el(".rec-period");
  await tap(date, ".hx-trigger");
  if ((await (await date.$(".hx-heading")).text()) === "2028-03") await tap(date, ".hx-prev");
  for (const day of [27, 29]) await tap(date, ".hx-day", day);
  await tap(date, ".hx-confirm");
  await total(3);
  await action(".rec-status", ".hx-radio", 2);
  await total(1);
  assert.equal(await text(".rec-name"), "工作区项目 12");
  await action(".rec-reset");
  await tap(page, ".rec-pick");
  await action(".rec-pager", ".hx-page-next");
  await tap(page, ".rec-pick", 1);
  assert.equal(await text(".rec-count"), "已选 2 项");
  await mini.screenshot({ path: path.resolve("reports/weixin-records.png") });
  await action(".rec-pause");
  await action(".rec-status", ".hx-radio", 2);
  await total(6);
  await tap(page, ".rec-pick");
  await action(".rec-enable");
  await total(5);
  await action(".rec-create");
  await fill(".rec-input", "夏日展览");
  await action(".rec-kind", ".hx-trigger");
  await action(".rec-kind", ".hx-option", 2);
  await action(".rec-tags", ".hx-checkbox");
  await action(".rec-tags", ".hx-checkbox", 5);
  await action(".rec-form", ".hx-confirm");
  await total(14);
  assert.match(await text(".rec-row"), /夏日展览.*活动.*设计 · 摄影/s);
  await action(".rec-edit");
  await fill(".rec-input", "夏日展览修订");
  await action(".rec-tags", ".hx-checkbox");
  await action(".rec-form", ".hx-confirm");
  assert.match(await text(".rec-row"), /夏日展览修订.*摄影/s);
  assert.doesNotMatch(await text(".rec-row"), /设计/);
  await total(14);
  await action(".rec-back");
  await route("pages/index/index");
};
