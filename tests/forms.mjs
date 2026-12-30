import assert from "node:assert/strict";
import { setStage } from "./stage.mjs";
import { fill, settle, waitValue } from "./wait.mjs";
export async function createProject(p, { click, tap, within, shot, expectRows, day, width }) {
  const create = ".create .hx-btn,.create.hx-btn";
  const field = p.locator(".lab-form input");
  // uni H5 原生输入值的回填晚于校验提示的更新。
  const expectName = async (value) => {
    await p.waitForFunction(
      (expected) => document.querySelector(".lab-form input")?.value === expected,
      value,
    );
    assert.equal(await field.inputValue(), value);
  };
  const triggers = p.locator(".lab-form .hx-trigger");
  const confirm = ".hx-form-actions .hx-confirm";
  const disabled = () => p.locator(confirm).evaluate((el) => el.hasAttribute("disabled"));
  setStage("project:create-open");
  await click(create);
  await within(".hx-dialog-pane");
  assert(await disabled());
  const warning = p.locator(".lab-form .hx-error");
  assert.equal(await warning.count(), 0);
  setStage("project:create-validate");
  await fill(p, field, "   ", { label: "项目名称（空格）" });
  await field.blur();
  await warning.waitFor();
  assert.equal(await warning.innerText(), "项目名称不能为空");
  // uni H5 对输入回写有 100ms 节流。自动化在节流窗口内 fill→blur→重置时，
  // 旧值的回调会在重置之后回写（Firefox 实测可复现），等待事件落定再重置。
  await settle(p);
  await click(".hx-reset");
  await warning.waitFor({ state: "hidden" });
  await expectName("");
  await fill(p, field, "春日手账", { label: "项目名称（重名）" });
  await warning.filter({ hasText: "项目名称已存在" }).waitFor();
  assert.equal(await warning.innerText(), "项目名称已存在");
  assert.equal(await warning.evaluate((el) => getComputedStyle(el).color), "rgb(179, 41, 68)");
  assert.equal(
    await p.locator(".lab-form .hx-invalid").evaluate((el) => getComputedStyle(el).borderTopColor),
    "rgb(179, 41, 68)",
  );
  assert.equal(await p.locator(".lab-form .hx-hint").count(), 0);
  assert(await disabled());
  await shot("validation");
  await click(".hx-cancel");
  await expectRows(4);
  await click(create);
  await waitValue(field, "");
  assert.equal(await field.inputValue(), "");
  assert.equal(await warning.count(), 0);
  assert.equal(await p.locator(".lab-form .hx-hint").innerText(), "最多 32 个字符");
  await fill(p, field, "云海图册", { label: "项目名称" });
  if (width >= 760) {
    await p.keyboard.press("End");
    await p.keyboard.press("ArrowLeft");
    assert.equal(await field.evaluate((el) => el.selectionStart), 3);
    await tap(triggers.first());
    await p.keyboard.press("Escape");
    await p.locator(".hx-select-pane").waitFor({ state: "hidden" });
    assert(await triggers.first().evaluate((el) => document.activeElement === el));
    assert.equal(await p.evaluate(() => document.body.style.overflow), "hidden");
  }
  await tap(triggers.first());
  await within(".hx-select-pane");
  await tap(p.locator(".hx-option").last());
  assert(await disabled());
  await tap(triggers.last());
  await within(".hx-date-pane");
  await click(".hx-date-pane .hx-clear");
  await warning.waitFor();
  assert.equal(await warning.innerText(), "更新日期不能为空");
  assert(await disabled());
  await click(".hx-reset");
  await warning.waitFor({ state: "hidden" });
  await expectName("");
  await fill(p, field, "云海图册", { label: "项目名称（重置后）" });
  await tap(triggers.first());
  await tap(p.locator(".hx-option").last());
  await tap(triggers.last());
  if ((await p.locator(".hx-date-pane .hx-heading").innerText()) === "2028-03")
    await click(".hx-prev");
  await tap(day(29));
  await click(".hx-date-pane .hx-confirm");
  await p.locator(".hx-date-pane").waitFor({ state: "hidden" });
  assert.equal(await disabled(), false);
  assert.equal(await warning.count(), 0);
  await tap(p.locator(".hx-radio").nth(2));
  await tap(p.locator(".hx-checkbox").first());
  await tap(p.locator(".hx-checkbox").nth(1));
  assert(
    await p
      .locator(".hx-checkbox")
      .last()
      .evaluate((el) => el.hasAttribute("disabled")),
  );
  await click(".hx-switch");
  await checkChoices(p, "高", 2, true);
  await shot("create");
  await feedback(p, { click, confirm, field, disabled, shot, width, expectRows });
  await click(confirm);
  await p.locator(".hx-loading-mask").waitFor();
  await expectRows(5);
  assert.equal(await p.locator(".hx-toast-text").innerText(), "已创建 云海图册");
  assert.equal(await p.locator(".hx-toast").count(), 1);
  assert(await p.evaluate(() => document.body.style.overflow !== "hidden"));
  await click(".hx-link");
  assert.match(await p.locator(".lab-detail").innerText(), /云海图册 · 已完成 · 2028-02-29/);
  assert.match(await p.locator(".lab-meta").innerText(), /高优先级.*设计、开发.*提醒已开启/s);
  await click(".hx-cancel");
  await editProject(p, { click, tap, field, confirm, disabled, expectRows, shot, expectName });
}

async function checkChoices(p, priority, tags, remind) {
  assert.equal(await p.locator(".hx-radio.hx-checked").count(), 1);
  assert.equal((await p.locator(".hx-radio.hx-checked").innerText()).trim(), priority);
  assert.equal(await p.locator(".hx-checkbox.hx-checked").count(), tags);
  assert.equal(await p.locator(".hx-switch.hx-on").count(), Number(remind));
}

async function editProject(
  p,
  { click, tap, field, confirm, disabled, expectRows, shot, expectName },
) {
  const open = async () => {
    await click(".hx-link");
    await click(".edit-project");
    await field.waitFor();
    await waitValue(field, "云海图册");
    assert.equal(await field.inputValue(), "云海图册");
    assert.equal(await disabled(), false);
    await checkChoices(p, "高", 2, true);
  };
  await open();
  setStage("project:edit");
  await fill(p, field, "山间相册", { label: "编辑项目名称（重名）" });
  await p.locator(".hx-error").waitFor();
  assert(await disabled());
  await tap(p.locator(".hx-radio").first());
  await click(".hx-checkbox");
  await click(".hx-switch");
  await checkChoices(p, "低", 1, false);
  await click(".hx-reset");
  await p.locator(".hx-error").waitFor({ state: "hidden" });
  await expectName("云海图册");
  await checkChoices(p, "高", 2, true);
  await fill(p, field, "不保存", { label: "编辑项目名称（不保存）" });
  await click(".hx-switch");
  await click(".hx-cancel");
  await expectRows(5);
  await open();
  await fill(p, field, "云海图册修订", { label: "编辑项目名称（修订）" });
  await click(".hx-radio");
  await click(".hx-checkbox");
  await click(".hx-switch");
  await shot("edit");
  await click(confirm);
  await p.locator(".hx-toast-text").filter({ hasText: "已更新 云海图册修订" }).waitFor();
  await expectRows(5);
  await click(".hx-link");
  assert.match(await p.locator(".lab-detail").innerText(), /云海图册修订/);
  assert.match(await p.locator(".lab-meta").innerText(), /低优先级 · 开发 · 提醒已关闭/);
  await click(".hx-cancel");
}

async function feedback(p, { click, confirm, field, disabled, shot, width, expectRows }) {
  const popup = p.locator(".hx-popup-pane");
  const trigger = ".simulation.hx-btn,.simulation .hx-btn";
  const open = async () => {
    await click(trigger);
    await popup.waitFor();
  };
  await open();
  await shot("popup");
  if (width >= 760) {
    await p.keyboard.press("Escape");
    await popup.waitFor({ state: "hidden" });
    assert(await p.locator(trigger).evaluate((el) => document.activeElement === el));
  } else {
    await p.locator(".hx-popup").tap({ position: { x: 4, y: 4 } });
    await popup.waitFor({ state: "hidden" });
  }
  assert.equal(await field.inputValue(), "云海图册");
  assert.equal(await p.evaluate(() => document.body.style.overflow), "hidden");
  await open();
  await click(".hx-popup-cancel");
  await popup.waitFor({ state: "hidden" });
  const mode = width === 390 ? "timeout" : "error";
  await open();
  await click(".mode-" + mode);
  await popup.waitFor({ state: "hidden" });
  await click(confirm);
  const loading = p.locator(".hx-loading-mask");
  await loading.waitFor();
  assert(await disabled());
  await p.keyboard.press("Escape");
  assert(await p.locator(".hx-dialog-pane").isVisible());
  await shot("loading");
  await loading.waitFor({ state: "hidden" });
  const toast = p.locator(".hx-toast-error .hx-toast-text");
  await toast.waitFor();
  assert.equal(
    await toast.innerText(),
    mode === "timeout" ? "保存超时，请重试" : "保存失败，请重试",
  );
  assert.equal(await field.inputValue(), "云海图册");
  await checkChoices(p, "高", 2, true);
  await expectRows(4);
  assert.equal(await disabled(), false);
  assert.equal((await p.locator(confirm).innerText()).trim(), "重试");
  if (width === 320) {
    const viewport = p.viewportSize();
    await p.setViewportSize({ width, height: 568 });
    await p.waitForFunction(() => {
      const button = document.querySelector(".hx-form-actions .hx-confirm");
      const r = button.getBoundingClientRect();
      return (
        r.height >= 44 &&
        r.bottom <= innerHeight &&
        button.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
      );
    });
    await shot("short-screen");
    await p.locator(".hx-dialog-pane").evaluate((el) => {
      el.scrollTop = el.scrollHeight;
    });
    const toggle = await p.locator(trigger).boundingBox();
    const actions = await p.locator(".hx-form-actions").boundingBox();
    assert(toggle && actions && toggle.y + toggle.height <= actions.y + 1);
    await p.setViewportSize(viewport);
  }
  await shot("retry");
  if (width === 1440) await toast.waitFor({ state: "hidden", timeout: 4000 });
}
