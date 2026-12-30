import assert from "node:assert/strict";
import { setStage } from "./stage.mjs";
import { fill } from "./wait.mjs";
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
  setStage("account:login");
  await click(p.locator(".lab-login"));
  await $(".code input").first().waitFor();
  await click($(".hx-trigger"));
  await click($(".hx-option").last());
  assert.match(await $(".hx-trigger").innerText(), /团队工作区/);
  // OTP 组件会把多字符分发到 4 个输入格，首格最终值不是完整字符串，直接用 fill 后等待提示。
  await $(".code input").first().fill("0000", { timeout: 12000 });
  await $(".hx-error").waitFor();
  assert(await disabled(submit));
  await $(".code input").first().fill("1234", { timeout: 12000 });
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
  setStage("account:login-retry");
  await retry("登录失败");
  await home();
  setStage("account:settings");
  await click(p.locator(".lab-settings"));
  const name = $(".workspace input"),
    email = $(".email input");
  await fill(p, name, "  ", { label: "工作区名称（空格）" });
  await fill(p, email, "wrong", { label: "邮箱（非法）" });
  await $(".email .hx-error").waitFor();
  assert(await disabled(submit));
  await fill(p, email, "test@example.com", { label: "邮箱" });
  assert(await disabled(submit));
  await fill(p, name, "春日工作室", { label: "工作区名称" });
  await fill(p, $("textarea"), "旅行记录", { label: "工作区简介" });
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
  setStage("account:register");
  await p.locator(".lab-auth").filter({ hasText: "已登录" }).waitFor();
  assert.match(await p.locator(".lab-auth").innerText(), /团队工作区/);
  await click(p.locator(".lab-register"));
  await $(".reg-name input").waitFor();
  assert(await disabled(submit), "empty registration should be disabled");
  await fill(p, $(".reg-name input"), "测试账号", { label: "注册名称" });
  await fill(p, $(".reg-email input"), "not-an-email", { label: "注册邮箱（非法）" });
  await $(".reg-email .hx-error").waitFor();
  assert(await disabled(submit));
  await fill(p, $(".reg-email input"), "tester@example.com", { label: "注册邮箱" });
  await fill(p, $(".reg-password input"), "short", { label: "注册密码（过短）" });
  await $(".reg-password .hx-error").waitFor();
  assert(await disabled(submit));
  await fill(p, $(".reg-password input"), "demo1234", { label: "注册密码" });
  await fill(p, $(".reg-confirm input"), "demo12345", { label: "确认密码（不一致）" });
  await $(".reg-confirm .hx-error").waitFor();
  assert(await disabled(submit));
  await fill(p, $(".reg-confirm input"), "demo1234", { label: "确认密码" });
  assert(await disabled(submit), "registration without agreement should be disabled");
  // 2026-12-30 · 协议勾选/取消不得让下方内容上下抖动：提示行始终占位（隐藏时保留行高），提交按钮位置稳定。
  const agree = $(".reg-agree .hx-checkbox");
  const agreeHint = $(".reg-agree-hint");
  const submitTop = () =>
    submit.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return Math.round((rect.top + scrollY) * 100) / 100;
    });
  const stableTop = await submitTop();
  assert.equal(await agreeHint.count(), 1, "agreement hint is rendered while unchecked");
  assert(await agreeHint.isVisible(), "agreement hint is visible while unchecked");
  await click(agree);
  await p.waitForFunction(() => !document.querySelector(".account .hx-confirm")?.hasAttribute("disabled"));
  const checkedTop = await submitTop();
  assert(
    Math.abs(checkedTop - stableTop) <= 1,
    `agreement confirm keeps the submit button position stable (${stableTop} -> ${checkedTop})`,
  );
  assert.equal(await agreeHint.count(), 1, "agreement hint stays mounted when checked");
  assert.equal(await agreeHint.getAttribute("aria-hidden"), "true", "checked agreement hides the hint from AT");
  assert(
    (await agreeHint.boundingBox()).height >= 12,
    "checked agreement still reserves the hint line height",
  );
  await click(agree);
  await p.waitForFunction(() => document.querySelector(".account .hx-confirm")?.hasAttribute("disabled"));
  const uncheckedTop = await submitTop();
  assert(
    Math.abs(uncheckedTop - stableTop) <= 1,
    `agreement cancel keeps the submit button position stable (${stableTop} -> ${uncheckedTop})`,
  );
  assert(await agreeHint.isVisible(), "agreement hint is visible again after cancel");
  assert.equal(await agreeHint.getAttribute("aria-hidden"), null, "unchecked agreement exposes the hint to AT");
  await click(agree);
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
