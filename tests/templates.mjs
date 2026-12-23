import assert from "node:assert/strict";
export async function checkTemplates(p, width) {
  const click = async (selector) => {
    const item = p.locator(selector).first();
    if (width < 760) await item.tap();
    else await item.click();
  };
  const fits = async () =>
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await click(".lab-admin");
  await p.locator(".admin-open").waitFor();
  await fits();
  if (width < 760) await click(".admin-nav .hx-side > .hx-btn");
  await p
    .locator(".admin-nav .hx-side-body .hx-btn")
    .filter({ hasText: "项目详情" })
    .first()
    .click();
  await p.locator(".admin-open").filter({ hasText: "打开项目详情" }).waitFor();
  await click(".admin-back .hx-inline");
  await click(".lab-detail-page");
  await p.locator(".detail-archive").waitFor();
  await fits();
  await click(".detail-shell .hx-switch");
  await click(".detail-archive");
  await click(".detail-shell .hx-cancel");
  await click(".detail-archive");
  await click(".detail-shell .hx-confirm");
  await p.locator(".detail-shell .hx-alert").waitFor();
  await click(".detail-archive");
  await click(".detail-shell .hx-confirm");
  await p.locator(".detail-shell .hx-event").filter({ hasText: "项目已归档" }).waitFor();
  await click(".detail-back .hx-inline");
  await p.locator(".lab-admin").waitFor();
}
