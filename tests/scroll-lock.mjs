import assert from "node:assert/strict";
import { chromium } from "playwright-core";

// 默认无头模式隐藏滚动条，无法重现 Windows 的页面跳动。
const browser = await chromium.launch({
  channel: process.env.HN_BROWSER || "chrome",
  ignoreDefaultArgs: ["--hide-scrollbars"],
});
async function check(
  url,
  height,
  gutter,
  nestedScroll = false,
  fallback = false,
  hidden = false,
) {
  const p = await browser.newPage({ viewport: { width: 1440, height } });
  try {
    await p.goto(url, { waitUntil: "domcontentloaded" });
    const first = (s) => p.locator(s).first();
    await first(".va-add").waitFor();
    // 演示站默认隐藏滚动条，显式恢复传统滚动条以继续覆盖宿主页面。
    if (!hidden) {
      await p.addStyleTag({ content: "::-webkit-scrollbar { width:15px }" });
    }
    // 后台侧栏自带视口最小高度，单独构造不需要滚动的短页。
    if (height === 1800) {
      await p.addStyleTag({
        content: ".va,.va .admin-nav { min-height:0 !important }",
      });
    }
    if (fallback) {
      await p.addStyleTag({
        content: "html,body { scrollbar-gutter:auto !important }",
      });
    }
    if (nestedScroll) {
      await p.addStyleTag({
        content:
          "html { overflow-y:scroll } ::-webkit-scrollbar { width:22px }",
      });
    }
    await p.evaluate((value) => {
      document.documentElement.style.scrollbarGutter = value;
      document.body.style.paddingInlineEnd = "7px";
      window.scrollTo(0, 50);
    }, gutter);
    const sample = () =>
      p.evaluate(() => {
        const rect = document.querySelector(".va-add").getBoundingClientRect();
        return [rect.x, rect.y, document.body.clientWidth, scrollY];
      });
    const before = await sample();
    const gap = await p.evaluate(
      () => innerWidth - document.documentElement.clientWidth,
    );
    if (height === 1800) assert.equal(gap, 0);
    if (hidden) assert.equal(gap, 0);
    const stable = async () => assert.deepEqual(await sample(), before);
    const open = async (selector) => {
      await first(selector).click();
      await first(".hx-pane").waitFor();
      await stable();
    };
    const escape = async () => {
      await p.keyboard.press("Escape");
      await first(".hx-select-pane").waitFor({ state: "hidden" });
      await stable();
    };
    await open(".va-add");
    await first(".va-fields .hx-trigger").click();
    await first(".hx-select-pane").waitFor();
    await stable();
    await escape();
    await p.mouse.move(20, 240);
    await p.mouse.wheel(0, 120);
    await p.waitForTimeout(150);
    await stable();
    await first(".hx-dialog-pane .hx-cancel").click();
    await first(".hx-dialog-pane").waitFor({ state: "hidden" });
    await stable();
    await open(".va-filter .hx-trigger");
    await escape();
    assert.deepEqual(
      await p.evaluate(() => [
        document.documentElement.style.scrollbarGutter,
        document.body.style.paddingInlineEnd,
        document.body.style.overflow,
        document.body.style.maxWidth,
      ]),
      [gutter, "7px", "", ""],
    );
    console.log(url, height, gutter, "gutter", gap, "x", before[0], "stable");
  } finally {
    await p.close();
  }
}
try {
  for (const url of process.argv.length > 2
    ? process.argv.slice(2)
    : [
        "http://127.0.0.1:4316/#/admin",
        "http://127.0.0.1:4317/#/pages/templates/Admin",
      ]) {
    await check(url, 900, "auto", false, false, true);
    await check(url, 900, "auto");
    await check(url, 900, "stable both-edges");
    await check(url, 1800, "auto");
    await check(url, 900, "auto", true);
    await check(url, 900, "auto", false, true);
  }
} finally {
  await browser.close();
}
