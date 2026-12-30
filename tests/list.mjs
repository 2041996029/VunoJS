import assert from "node:assert/strict";
import { setStage } from "./stage.mjs";
import { fill } from "./wait.mjs";

export async function checkList(p, { click, tap, shot, expectRows }) {
  const $ = (s) => p.locator(s);
  const button = (name) => click("." + name + ".hx-btn,." + name + " .hx-btn");
  const count = async (n) =>
    assert.equal(await $(".selection-count").innerText(), "已选 " + n + " 项");
  const page = async (index, total) =>
    assert.equal(await $(".hx-page-count").innerText(), "第 " + index + " 页，共 " + total + " 页");
  setStage("list:filter");
  await click(".hx-trigger");
  await tap($(".hx-option").nth(1));
  await expectRows(2);
  await tap($(".hx-size").first());
  await expectRows(1);
  await page(1, 2);
  assert(await $(".hx-page-prev").evaluate((el) => el.hasAttribute("disabled")));
  await click(".hx-pick");
  await click(".hx-page-next");
  await page(2, 2);
  assert(await $(".hx-page-next").evaluate((el) => el.hasAttribute("disabled")));
  assert.equal(await $(".hx-picked").count(), 0);
  await click(".hx-pick");
  await count(2);
  const layout = await $(".hx-table").evaluate((table) => {
    const positions = (selector) =>
      Array.from(table.querySelectorAll(selector), (el) => el.getBoundingClientRect().x);
    return {
      desktop: innerWidth >= 760,
      headers: positions('[role="columnheader"]'),
      cells: positions('.hx-picked [role="cell"]'),
      fits: document.documentElement.scrollWidth <= innerWidth,
    };
  });
  assert(layout.fits);
  if (layout.desktop) {
    assert.equal(layout.headers.length, 5);
    assert.deepEqual(layout.cells, layout.headers);
  }
  await click(".hx-page-prev");
  assert.equal(
    await $(".hx-picked .hx-link").getAttribute("aria-label"),
    "查看详情：春日手账（1）",
  );
  await click(".hx-page-next");
  assert.equal(
    await $(".hx-picked .hx-link").getAttribute("aria-label"),
    "查看详情：拾光日历（3）",
  );
  await shot("selection");
  await button("batch-simulate");
  await page(1, 1);
  await count(1);
  assert.equal(await $(".batch-result").innerText(), "已完成 1 项，失败 1 项");
  assert.match(await $(".hx-picked").innerText(), /拾光日历[\s\S]*进行中/);
  await button("batch-retry");
  await $(".hx-empty").waitFor();
  assert.equal(await $(".batch-result").innerText(), "已完成 1 项");
  await click(".hx-recover");
  await page(1, 5);
  await tap($(".hx-size").nth(1));
  await page(1, 3);
  await click(".hx-page-next");
  await tap($(".hx-link").nth(1));
  assert.match(await $(".lab-detail").innerText(), /拾光日历 · 已完成/);
  await $(".hx-tag-success").waitFor();
  await click(".hx-cancel");
  await click(".hx-page-next");
  await page(3, 3);
  await expectRows(1);
  await click(".hx-pick");
  await button("batch-delete");
  await click(".hx-cancel");
  await count(1);
  await button("batch-delete");
  await click(".hx-confirm");
  await expectRows(2);
  await page(2, 2);
  assert.equal(await $(".lab-summary").innerText(), "共 4 个项目");
  await button("load-error");
  await $(".hx-skeleton").waitFor();
  assert.equal(await $(".hx-placeholder").count(), 3);
  await $(".hx-recover").waitFor();
  await shot("load-error");
  await click(".hx-recover");
  await expectRows(2);
  await page(2, 2);
  await click(".hx-pick");
  await fill(p, $("input").first(), "春日", { label: "项目列表筛选" });
  await expectRows(1);
  await count(0);
  await page(1, 1);
  assert.match(await $(".hx-table").innerText(), /春日手账[\s\S]*已完成/);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}
