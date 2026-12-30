import assert from "node:assert/strict";
import { setStage } from "./stage.mjs";
import { fill, settle } from "./wait.mjs";
export async function checkRecords(p, kind, width) {
  const $ = (s) => p.locator(".records " + s);
  const tap = (el) => (width < 760 ? el.tap() : el.click());
  const click = (s, i = 0) => tap($(s).nth(i));
  const total = (n) =>
    $(".rec-total")
      .filter({ hasText: new RegExp("^共 " + n + " 个项目$") })
      .waitFor();
  const fits = async () =>
    assert(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [
            ...document.querySelectorAll(
              ".records .rec-row,.records .rec-tools,.records .hx-dialog-pane",
            ),
          ].every((el) => el.scrollWidth <= el.clientWidth + 1),
      ),
    );
  setStage("records:open");
  await tap(p.locator(".lab-records"));
  await total(13);
  assert.equal(await $(".rec-row").count(), 5);
  setStage("records:filter");
  await fill(p, $(".rec-query input"), "项目 1", { label: "记录搜索" });
  await total(5);
  await click(".rec-period .hx-trigger");
  if ((await $(".hx-date-pane .hx-heading").innerText()) === "2028-03") await click(".hx-prev");
  for (const day of [29, 27]) await click(".hx-day", day);
  await click(".hx-date-pane .hx-confirm");
  await total(3);
  await click(".hx-radio", 2);
  await total(1);
  assert.equal(await $(".rec-name").innerText(), "工作区项目 12");
  await click(".rec-pick");
  await $(".rec-count").waitFor();
  await fill(p, $(".rec-query input"), "不存在", { label: "记录无结果搜索" });
  await $(".hx-empty").first().waitFor();
  assert.equal(await $(".rec-count").count(), 0);
  // uni H5 输入事件有 100ms 节流，等尾随事件到达后再重置，避免旧筛选回写。
  await settle(p);
  await click(".rec-reset");
  await total(13);
  await click(".rec-pick");
  await click(".hx-page-next");
  await click(".rec-pick", 1);
  await $(".rec-count").filter({ hasText: "已选 2 项" }).waitFor();
  await fits();
  if ([1440, 390].includes(width))
    await p.screenshot({ path: "reports/" + kind + "-" + width + "-records.png", fullPage: true });
  await click(".rec-pause");
  await $(".rec-result").filter({ hasText: "已暂停 2 项" }).waitFor();
  await click(".hx-radio", 2);
  await total(6);
  assert.match(await $(".rec-body").innerText(), /工作区项目 1\b.*工作区项目 7\b/s);
  await click(".rec-pick");
  await click(".rec-clear");
  assert.equal(await $(".rec-count").count(), 0);
  await click(".rec-pick");
  await click(".rec-enable");
  await total(5);
  await click(".rec-create");
  const field = $(".rec-input input");
  setStage("records:create");
  await fill(p, field, "   ", { label: "新记录名称（空格）" });
  assert(await $(".rec-form .hx-confirm").evaluate((el) => el.hasAttribute("disabled")));
  await fill(p, field, "夏日展览", { label: "新记录名称" });
  await click(".rec-kind .hx-trigger");
  await click(".hx-option", 2);
  await click(".hx-checkbox");
  await click(".hx-checkbox", 5);
  await fits();
  await click(".rec-form .hx-confirm");
  await total(14);
  const first = $(".rec-row").first();
  assert.match(await first.innerText(), /夏日展览.*活动.*设计 · 摄影.*已启用/s);
  await click(".rec-edit");
  await click(".hx-checkbox");
  await click(".rec-form .hx-cancel");
  assert.match(await first.innerText(), /设计 · 摄影/);
  await click(".rec-edit");
  await fill(p, field, "夏日展览修订", { label: "编辑记录名称" });
  await click(".hx-checkbox");
  await click(".rec-form .hx-confirm");
  await $(".rec-name").filter({ hasText: "夏日展览修订" }).waitFor();
  assert.doesNotMatch(await first.innerText(), /设计/);
  assert.match(await first.innerText(), /摄影/);
  await total(14);
  await click(".rec-back");
  await p.locator(".lab-records").waitFor();
}
