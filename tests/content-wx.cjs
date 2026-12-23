const assert = require("node:assert/strict");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
module.exports = async function checkContent(mini, tap, sleep) {
  async function route(name) {
    for (let i = 0; i < 40; i++) {
      const current = await mini.currentPage();
      if (current?.path === name) return current;
      await sleep(150);
    }
    throw Error("页面切换超时 " + name);
  }
  const home = () => route("pages/index/index");
  async function open(name, direct = false) {
    const start = await home();
    await start.waitFor(".lab-editor");
    await sleep(650);
    if (direct) await mini.navigateTo("/pages/content/" + name);
    else await tap(start, ".lab-" + name.toLowerCase());
    const page = await route("pages/content/" + name);
    await page.waitFor(".content-back");
    await sleep(650);
    return page;
  }
  const action = async (page, selector, button = "button", index = 0) =>
    tap(await page.$(selector), button, index);
  const text = async (page, selector) => (await page.$(selector)).text();
  const key = "hn.lab.editor.v1";
  const title = "旅行样本-" + randomUUID().slice(0, 8);
  const free = await mini.evaluate((k) => !wx.getStorageInfoSync().keys.includes(k), key);
  assert(free, "示例已有本机草稿，禁止覆盖");
  try {
    let page = await open("Editor");
    const input = async () => (await page.$(".article-title")).$("input");
    await (await input()).input(title);
    await action(page, ".article-kind", ".hx-trigger");
    await action(page, ".article-kind", ".hx-option", 1);
    await action(page, ".article-comments", ".hx-switch");
    await action(page, ".article-preview");
    assert.match(await text(page, ".article-copy"), /旅行.*评论已关闭/s);
    await action(page, ".article-popup", ".hx-popup-cancel");
    await action(page, ".draft-save");
    assert.match(await text(page, ".draft-notice"), /已保存/);
    await action(page, ".article-publish");
    assert.match(await text(page, ".article-state"), /已模拟发布/);
    await action(page, ".content-back");
    page = await open("Editor", true);
    await page.waitFor(".draft-notice");
    assert.match(await text(page, ".draft-notice"), /已恢复/);
    assert.equal(await (await input()).value(), title);
    assert.match(await text(page, ".article-kind"), /旅行/);
    await sleep(800);
    await mini.screenshot({ path: path.resolve("reports/weixin-editor.png") });
    await mini.navigateBack();
    await home();
  } finally {
    await mini.evaluate(
      (k, t) => {
        const value = wx.getStorageSync(k);
        if (typeof value === "string" && value && JSON.parse(value).title === t)
          wx.removeStorageSync(k);
      },
      key,
      title,
    );
  }
  const page = await open("Media");
  const pick = () => action(page, ".media-pick");
  const mock = async (response) => {
    await mini.mockWxMethod("chooseImage", response);
    try {
      await pick();
    } finally {
      await mini.restoreWxMethod("chooseImage");
    }
  };
  await mock({ errMsg: "chooseImage:fail cancel" });
  assert.match(await text(page, ".media-message"), /取消/);
  await mock({ errMsg: "chooseImage:fail auth deny" });
  assert.match(await text(page, ".media-message"), /权限/);
  await mock({ tempFiles: [{ size: 5242881 }], tempFilePaths: ["sample.png"] });
  assert.match(await text(page, ".media-message"), /5 MB/);
  assert.match(await text(page, ".media-count"), /0 \/ 10/);
  const file = await mini.evaluate((id) => {
    const file = wx.env.USER_DATA_PATH + "/hn-test-" + id + ".png";
    wx.getFileSystemManager().writeFileSync(
      file,
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
      "base64",
    );
    return file;
  }, randomUUID());
  try {
    await mock({ tempFiles: [{ size: 68, path: file }], tempFilePaths: [file] });
    await page.waitFor(".media-thumb");
    assert.match(await text(page, ".media-count"), /1 \/ 10/);
    await mini.mockWxMethod("previewImage", { errMsg: "previewImage:fail" });
    try {
      await tap(page, ".media-thumb");
    } finally {
      await mini.restoreWxMethod("previewImage");
    }
    assert.match(await text(page, ".media-message"), /无法预览/);
    await mini.screenshot({ path: path.resolve("reports/weixin-media.png") });
    await action(page, ".media-remove");
    assert.match(await text(page, ".media-count"), /0 \/ 10/);
    await mini.navigateBack();
    await home();
  } finally {
    await mini.evaluate((f) => wx.getFileSystemManager().unlinkSync(f), file);
  }
};
