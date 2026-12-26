import assert from "node:assert/strict";

export async function checkAdmin(p, width) {
  const find = (s) => p.locator(".va " + s).first();
  const click = async (s) => (width < 760 ? find(s).tap() : find(s).click());
  const dialog = ".hx-dialog-pane";
  const name = () => find(".va-title-field input");
  const confirm = () => click(".hx-dialog-pane .hx-confirm");
  const row = async (text) =>
    p.locator(".va-item .va-name").filter({ hasText: text }).first().waitFor();
  const select = async (label) => {
    const option = p
      .locator(".va .hx-option")
      .filter({ hasText: label })
      .first();
    await option.click();
  };
  assert.equal(await p.locator(".va-stat .va-glyph .hx-icon").count(), 4, "Admin stat icons");
  await click(".va-period .hx-btn:nth-child(2)");
  assert.match(await find(".va-col").innerText(), /10/);
  await click(".va-add");
  await name().fill("官网视觉升级");
  await find(".hx-error").waitFor();
  assert(
    await find(".hx-confirm").evaluate((el) => el.hasAttribute("disabled")),
  );
  await name().fill("体验回访");
  await find(".hx-error").waitFor({ state: "hidden" });
  await click(".va-fields .hx-trigger");
  await select("周宁");
  await confirm();
  await row("体验回访");
  assert.equal(await find(".va-number").innerText(), "13");
  assert.match(await find(".va-item").innerText(), /周宁/);
  await click(".va-edit");
  await name().fill("体验回访第二期");
  await name().blur();
  await p.waitForFunction(
    () =>
      document.querySelector(".va-title-field input")?.value ===
      "体验回访第二期",
  );
  await confirm();
  await row("体验回访第二期");
  await click(".va-archive");
  await click(dialog + " .hx-cancel");
  assert.match(await find(".va-pill").innerText(), /待启动/);
  await click(".va-archive");
  await confirm();
  assert.match(await find(".va-pill").innerText(), /已归档/);
  await click(".va-filter .hx-trigger");
  await select("已归档");
  assert.equal(await p.locator(".va-item").count(), 2);
  await click(".va-archive");
  await confirm();
  await p.waitForFunction(
    () => document.querySelectorAll(".va-item").length === 1,
  );
  await click(".va-reset");
  await click(".hx-page-next");
  await row("客户反馈中心");
  await find(".va-search input").fill("没有这个项目");
  await find(".va-empty").waitFor();
  await click(".va-reset");
  await click(".va-stat-1");
  assert.equal(await find(".va-title").innerText(), "项目管理");
  await click(".va-tools .hx-btn");
  if (width < 760) await click(".admin-nav .hx-side > .hx-btn");
  await p
    .locator(".admin-nav .hx-side-body .hx-btn")
    .filter({ hasText: "团队成员" })
    .first()
    .click();
  await click(".va-owned");
  await row("官网视觉升级");
  assert.equal(await p.locator(".va-item").count(), 3);
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
}
