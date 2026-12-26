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
  await $(".code input").first().waitFor();
  await click($(".hx-trigger"));
  await click($(".hx-option").last());
  assert.match(await $(".hx-trigger").innerText(), /团队工作区/);
  await $(".code input").first().fill("0000");
  await $(".hx-error").waitFor();
  assert(await disabled(submit));
  await $(".code input").first().fill("1234");
  assert.equal(await $(".code input").count(), 4, "OTP should render one input per digit");
  await p.waitForFunction(() => {
    const els = [...document.querySelectorAll(".account .code input")];
    return els.length === 4 && els.every((el, i) => el.value === String(i + 1));
  });
  assert.deepEqual(
    await $(".code input").evaluateAll((els) => els.map((el) => el.value)),
    ["1", "2", "3", "4"],
    "OTP multi-character fill should distribute across slots",
  );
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

  // UI-42：登录态展示 + 注册校验 / 创建 / 自动登录 + 退出。
  await p.locator(".lab-auth").filter({ hasText: "已登录" }).waitFor();
  assert.match(await p.locator(".lab-auth").innerText(), /团队工作区/);
  await click(p.locator(".lab-register"));
  await $(".reg-name input").waitFor();
  assert(await disabled(submit), "empty registration should be disabled");
  await $(".reg-name input").fill("测试账号");
  await $(".reg-email input").fill("not-an-email");
  await $(".reg-email .hx-error").waitFor();
  assert(await disabled(submit));
  await $(".reg-email input").fill("tester@example.com");
  await $(".reg-password input").fill("short");
  await $(".reg-password .hx-error").waitFor();
  assert(await disabled(submit));
  await $(".reg-password input").fill("demo1234");
  await $(".reg-confirm input").fill("demo12345");
  await $(".reg-confirm .hx-error").waitFor();
  assert(await disabled(submit));
  await $(".reg-confirm input").fill("demo1234");
  assert(await disabled(submit), "registration without agreement should be disabled");
  await click($(".reg-agree .hx-checkbox"));
  await p.waitForFunction(() => !document.querySelector(".account .hx-confirm")?.hasAttribute("disabled"));
  await capture("register");
  await click(submit);
  await $(".hx-confirm[disabled]").filter({ hasText: "处理中" }).waitFor();
  await home();
  await p.locator(".lab-auth").filter({ hasText: "测试账号" }).waitFor();
  assert.match(await p.locator(".lab-auth").innerText(), /个人工作区/);
  await click(p.locator(".lab-signout"));
  await p.waitForFunction(() => document.querySelector(".lab-auth")?.innerText.includes("未登录"));
}
