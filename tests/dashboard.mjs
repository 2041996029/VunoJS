import assert from "node:assert/strict";
import { setStage } from "./stage.mjs";
const expected = [25, 52, 37, 44, 70, 53, 84, 48, 54, 43, 76, 69, 81, 92];
export async function checkDashboard(p, kind, width) {
  const $ = (s) => p.locator(".dashboard " + s);
  const tap = (el) => (width < 760 ? el.tap() : el.click());
  const click = (s, i = 0) => tap($(s).nth(i));
  const chart = async (count) => {
    await $(".dash-chart").waitFor();
    const numbers = expected.slice(-count);
    assert.deepEqual(await $(".dash-value").allTextContents(), numbers.map(String));
    assert.match(await $(".dash-bottom").innerText(), count === 14 ? /828 百次/ : /463 百次/);
    assert.match(await $(".dash-axis").innerText(), count === 14 ? /13 天前/ : /6 天前/);
    const bars = await $(".dash-bar").evaluateAll((nodes) =>
      nodes.map((n) => {
        const label = n.querySelector(".dash-value").getBoundingClientRect();
        return {
          height:
            (n.getBoundingClientRect().height / n.parentElement.getBoundingClientRect().height) *
            100,
          left: label.left,
          right: label.right,
        };
      }),
    );
    bars.forEach(({ height, left, right }, i) => {
      assert(Math.abs(height - numbers[i]) < 0.1);
      assert(left >= 0 && right <= width && (!i || left >= bars[i - 1].right));
    });
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  };
  const loading = async () => {
    await $(".dash-loading .hx-placeholder").first().waitFor();
    assert.equal(await $(".dash-chart").count(), 0);
    assert.equal(await $(".dash-metric").count(), 0);
  };
  setStage("dashboard:open");
  async function toggleDetails() {
    if (width >= 760) {
      const button = $(".dash-toggle.hx-btn,.dash-toggle .hx-btn");
      assert.equal(await button.evaluate((el) => el.tabIndex), 0);
      await button.press("Space");
    } else await click(".dash-toggle");
  }
  await tap(p.locator(".lab-dashboard"));
  await loading();
  setStage("dashboard:initial-chart");
  await chart(14);
  assert.deepEqual(await $(".dash-number").allTextContents(), ["326", "8,639", "13", "6"]);
  if ([1440, 390, 320].includes(width))
    await p.screenshot({
      path: "reports/" + kind + "-" + width + "-dashboard.png",
      fullPage: true,
    });
  await toggleDetails();
  assert.equal(await $(".dash-day").count(), 14);
  if (width >= 760) {
    await $(".hx-radio").first().press("Enter");
  } else await click(".hx-radio");
  await chart(7);
  const details = await $(".dash-day").allInnerTexts();
  assert.equal(details.length, 7);
  for (const [i, n] of expected.slice(-7).entries()) assert(details[i].includes(n * 100 + " 次"));
  for (const [button, message] of [
    [".dash-empty", "暂无概览数据"],
    [".dash-fail", "概览加载失败"],
  ]) {
    setStage("dashboard:state:" + button);
    await click(button);
    await loading();
    await $(".hx-empty").filter({ hasText: message }).waitFor();
    assert.equal(await $(".dash-value").count(), 0);
    await click(".hx-recover");
    await loading();
    await chart(7);
    assert.equal(await $(".dash-day").count(), 7);
  }
  await toggleDetails();
  assert.equal(await $(".dash-day").count(), 0);
  await click(".hx-radio", 1);
  await chart(14);
  await click(".dash-refresh");
  await loading();
  setStage("dashboard:back");
  await click(".dash-back");
  await p.locator(".lab-dashboard").waitFor();
}
