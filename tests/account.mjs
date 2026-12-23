import assert from "node:assert/strict";
export async function checkAccount(p, kind, width) {
  const $ = (s) => p.locator(".account " + s);
  const click = (el) => (width < 760 ? el.tap() : el.click());
  const disabled = (el) => el.evaluate((node) => node.hasAttribute("disabled"));
  const submit = $(".hx-confirm");
  const switches = $(".hx-switch");
  const home = () => p.locator(".lab-login").waitFor();
  async function retry(message) {
    await $(".hx-confirm:not([disabled])").waitFor();
    await click(switches.last());
    await $(".simulate.hx-on,.simulate .hx-on").waitFor();
    await click(submit);
    await $(".hx-confirm[disabled]").filter({ hasText: "处理中" }).waitFor();
    await submit.evaluate((node) => node.click());
    assert(await disabled($(".hx-reset")));
    assert(await disabled(switches.first()));
    await $(".hx-error").filter({ hasText: message }).waitFor();
    assert.equal(await disabled(submit), false);
    await click(submit);
  }
  async function capture(page) {
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if ([1440, 390].includes(width))
      await p.screenshot({
        path: "reports/" + kind + "-" + width + "-" + page + ".png",
        fullPage: true,
      });
  }
  await click(p.locator(".lab-login"));
  await $(".code input").waitFor();
  await click($(".hx-trigger"));
  await click($(".hx-option").last());
  assert.match(await $(".hx-trigger").innerText(), /团队工作区/);
  await $(".code input").fill("0000");
  await $(".hx-error").waitFor();
  assert(await disabled(submit));
  await $(".code input").fill("1234");
  await capture("login");
  await retry("登录失败");
  await home();
  await click(p.locator(".lab-settings"));
  const name = $(".workspace input"),
    email = $(".email input");
  await name.fill("  ");
  await email.fill("wrong");
  await $(".email .hx-error").waitFor();
  assert(await disabled(submit));
  await email.fill("test@example.com");
  assert(await disabled(submit));
  await name.fill("春日工作室");
  await $("textarea").fill("旅行记录");
  await click(switches.first());
  await click(switches.nth(1));
  await click($(".hx-checkbox"));
  await retry("保存失败");
  await $(".saved").waitFor();
  for (const item of [
    "春日工作室",
    "test@example.com",
    "旅行记录",
    "每周摘要已关闭",
    "发布提醒已开启",
    "不含统计图表",
  ])
    assert((await $(".saved").innerText()).includes(item), item);
  await capture("settings");
  await click($(".hx-reset"));
  await p.waitForFunction(
    () =>
      document.querySelector(".account .workspace input")?.value === "Vuno 工作区" &&
      document.querySelector(".account textarea")?.value === "把平常的日子收进相册。",
  );
  assert.equal(await name.inputValue(), "Vuno 工作区");
  assert.equal(await email.inputValue(), "hello@example.com");
  assert.equal(await $("textarea").inputValue(), "把平常的日子收进相册。");
  await $(".hx-checkbox.hx-checked").waitFor();
  assert.equal(await $(".hx-switch.hx-on").count(), 1);
  assert.match(await switches.first().getAttribute("class"), /hx-on/);
  assert.match(await $(".saved").innerText(), /春日工作室/);
  await click($(".clear-settings"));
  await click($(".hx-cancel"));
  await $(".saved").waitFor();
  await click($(".clear-settings"));
  await click($(".hx-dialog-pane .hx-confirm"));
  await $(".saved").waitFor({ state: "detached" });
  await click($(".account-back"));
  await home();
}
