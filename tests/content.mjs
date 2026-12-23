import assert from "node:assert/strict";
export async function checkContent(p, kind, width) {
  const $ = (s) => p.locator(".content-page " + s);
  const tap = (el) => (width < 760 ? el.tap() : el.click());
  const click = (s, i = 0) => tap($(s).nth(i));
  const has = (s, msg) => $(s).filter({ hasText: msg }).waitFor();
  async function shot(name) {
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if ([1440, 390].includes(width))
      await p.screenshot({
        path: "reports/" + kind + "-" + width + "-" + name + ".png",
        fullPage: true,
      });
  }
  const open = async (name) => {
    await tap(p.locator(".lab-" + name));
    await $("." + (name === "editor" ? "article-title" : "media-count")).waitFor();
  };
  async function back() {
    await click(".content-back");
    await p.locator(".lab-editor").waitFor();
    await p.locator(".content-page").waitFor({ state: "hidden" });
  }
  await open("editor");
  const title = $(".article-title input"),
    body = $("textarea");
  await title.fill(" ");
  await $(".article-publish[disabled]").waitFor();
  await title.fill("山野日记");
  await body.fill("  ");
  await $(".article-publish[disabled]").waitFor();
  await body.fill("山🌄\n<正文>");
  await has(".char-count", "7 字符");
  await click(".article-kind .hx-trigger");
  await click(".hx-option", 1);
  await click(".article-date .hx-trigger");
  await tap($(".hx-day:not(.hx-muted)").filter({ hasText: /^15$/ }));
  await click(".hx-date-pane .hx-confirm");
  const date = await $(".article-date .hx-value").innerText();
  assert.match(date, /-15$/);
  await click(".hx-switch");
  await click(".hx-segments .hx-btn", 1);
  await click(".article-preview");
  await has(".article-copy .article-cover", "山野日记");
  for (const msg of ["山野日记", "<正文>", "旅行", date, "评论已关闭"])
    await has(".article-copy", msg);
  await click(".hx-popup-cancel");
  if (width === 320) {
    await p.evaluate(() => {
      window.restoreSet = Storage.prototype.setItem;
      Storage.prototype.setItem = () => {
        throw new Error("quota");
      };
    });
    await click(".draft-save");
    await has(".draft-notice", "保存失败");
    await p.evaluate(() => {
      Storage.prototype.setItem = window.restoreSet;
      delete window.restoreSet;
    });
  }
  await click(".draft-save");
  await has(".draft-notice", "已保存");
  await click(".article-publish");
  await has(".article-state", "已模拟发布");
  await click(".hx-switch");
  await has(".article-state", "草稿");
  await title.fill("未保存");
  await back();
  await open("editor");
  await has(".draft-notice", "已恢复");
  assert.equal(await title.inputValue(), "山野日记");
  assert.equal(await body.inputValue(), "山🌄\n<正文>");
  await has(".article-kind", "旅行");
  await has(".article-date", date);
  assert.equal(await $(".hx-on").count(), 0);
  await shot("editor");
  const fixture = await $(".editor-layout").screenshot();
  await back();
  await open("media");
  await $(".hx-empty").waitFor();
  const pick = async (files) => {
    const chooser = p.waitForEvent("filechooser");
    await click(".media-pick");
    await (await chooser).setFiles(files);
  };
  const image = {
    name: "photo.png",
    mimeType: "image/png",
    buffer: fixture,
  };
  const count = async (n) => has(".media-count", new RegExp("^已选 " + n + " / 10$"));
  await pick([]);
  await has(".media-message", "已取消");
  await pick({ ...image, buffer: image.buffer.subarray(0, 20) });
  await has(".media-message", "无法读取");
  await count(0);
  if (width === 320) {
    await pick({ ...image, buffer: Buffer.alloc(5242881) });
    await has(".media-message", "5 MB");
  }
  const limit = width === 320 ? 10 : 2;
  for (let i = 1; i <= limit; i++) {
    await pick(image);
    await count(i);
  }
  if (limit === 10) await $(".media-pick[disabled]").waitFor();
  await shot("media");
  await click(".media-thumb");
  await has(".hx-popup-body", "1 / " + limit);
  await click(".media-next");
  await has(".hx-popup-body", "2 / " + limit);
  await click(".media-prev");
  await has(".hx-popup-body", "1 / " + limit);
  await click(".hx-popup-cancel");
  await click(".media-remove");
  await count(limit - 1);
  await $(".media-pick:not([disabled])").waitFor();
  await back();
  await open("media");
  await count(0);
  await back();
}
