import assert from "node:assert/strict";
import { setStage } from "./stage.mjs";
import { fill } from "./wait.mjs";
export async function checkExpanded(p, name, kind) {
  const live = p.locator(".cat-live"),
    el = (s) => live.locator(s);
  const see = async (text) => live.filter({ hasText: text }).waitFor();
  const click = async (text) => live.getByText(text, { exact: true }).first().click();
  setStage("catalog:expanded:" + name);
  switch (name) {
    case "HnMotionIcon": {
      assert.equal(await el(".hx-motion").count(), 6, "动效图标示例数量");
      assert.equal(await el(".hx-motion-paper-fold .hx-motion-part").count(), 3, "纸张折叠部件");
      const fold = el(".hx-motion-paper-fold .hx-motion-part").first();
      assert.match(
        await fold.evaluate((node) => getComputedStyle(node).animationName),
        /^hx-fold-/,
        "动效关键帧",
      );
      await p.emulateMedia({ reducedMotion: "reduce" });
      // 等待计算样式真正切换到减少动效终态，不用固定 sleep 猜测。
      await p.waitForFunction(
        () =>
          getComputedStyle(
            document.querySelector(".cat-live .hx-motion-paper-fold .hx-motion-part"),
          ).animationName === "none",
      );
      assert.equal(
        await el(".hx-motion-paper-fold .hx-motion-part")
          .first()
          .evaluate((node) => getComputedStyle(node).animationName),
        "none",
        "减少动效静态定格",
      );
      await p.emulateMedia({ reducedMotion: "no-preference" });
      await p.waitForFunction(() =>
        /^hx-fold-/.test(
          getComputedStyle(
            document.querySelector(".cat-live .hx-motion-paper-fold .hx-motion-part"),
          ).animationName,
        ),
      );
      assert.match(
        await el(".hx-motion-paper-fold .hx-motion-part")
          .first()
          .evaluate((node) => getComputedStyle(node).animationName),
        /^hx-fold-/,
        "恢复动效",
      );
      break;
    }
    case "HnMenu":
      assert.equal(await el(".hx-menu-item .hx-icon").count(), 2);
      assert.equal(
        await el(".hx-menu-item .hx-icon-path").evaluateAll(
          (els) =>
            els.filter((e) => {
              const style = getComputedStyle(e);
              return (
                (!style.maskImage || style.maskImage === "none") &&
                (!style.webkitMaskImage || style.webkitMaskImage === "none")
              );
            }).length,
        ),
        0,
      );
      break;
    case "HnSelect":
      await el(".hx-trigger").last().click();
      await el(".hx-option").first().click();
      await el(".hx-option").last().click();
      await el(".hx-cancel").click();
      await see("随笔、摄影");
      break;
    case "HnSlider":
      assert.equal(await el(".hx-range").count(), 2);
      break;
    case "HnInputNumber":
      await el(".hx-btn").last().click();
      const input = el("input").first();
      await p.waitForFunction(() => document.querySelector(".cat-live input").value === "1");
      await fill(p, input, "bad", { label: "InputNumber 非法文本" });
      await input.blur();
      await see("请输入有效数字");
      await fill(p, input, "", { label: "InputNumber 清空" });
      await input.blur();
      assert.equal(await input.inputValue(), "");
      break;
    case "HnTextarea":
      await fill(p, el("textarea"), "测试", { label: "Textarea 演示输入" });
      await see("2 / 120");
      break;
    case "HnRating":
      await click("清除");
      await see("0 / 5");
      await el(".hx-rate-pebble").nth(2).click();
      await see("石子评分 · 3 / 5");
      assert.equal(await el(".hx-pebble").count(), 5);
      assert.equal(await el(".hx-pebble-lit").count(), 3);
      break;
    case "HnSwitch":
      await el(".hx-switch-ink").click();
      await see("墨滴已关闭");
      await el(".hx-switch-ink:not(.hx-on)").waitFor();
      break;
    case "HnButton":
      await el(".hx-btn-copy").click();
      await see("已复制状态已显示");
      await el(".hx-btn-copy.hx-copied").waitFor();
      await el(".hx-btn-copy").click();
      await see("点击查看复制反馈");
      await el(".hx-btn-copy:not(.hx-copied)").waitFor();
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".cat-live .hx-btn-copy .hx-copy-line"))
            .transitionDuration === "0s",
      );
      assert.equal(
        await el(".hx-btn-copy").evaluate(
          (node) => getComputedStyle(node.querySelector(".hx-copy-line")).transitionDuration,
        ),
        "0s",
      );
      await p.emulateMedia({ reducedMotion: "no-preference" });
      break;
    case "HnSegmented":
      await click("看板");
      await el(".hx-primary").filter({ hasText: "看板" }).waitFor();
      break;
    case "HnTimePicker":
      await el(".hx-btn").first().click();
      await el(".hx-time-col").first().getByText("10", { exact: true }).click();
      await click("确认 10:30");
      await see("开始时间 · 10:30");
      break;
    case "HnCalendar":
      assert.equal(await el(".hx-calendar-grid .hx-inline").count(), 42);
      await click("下月");
      await see("2028-03");
      break;
    case "HnYearMonthPicker":
      await click("下年");
      await see("2029 年");
      break;
    case "HnTree":
      await see("部分");
      await click("展开");
      await see("交互");
      await click("交互");
      await see("已选 · 设计");
      break;
    case "HnBadge":
      await see("99+");
      break;
    case "HnAvatar":
      await see("林");
      break;
    case "HnList":
      await click("加载更多");
      await see("新任务");
      break;
    case "HnDescriptions":
      await see("—");
      break;
    case "HnStatistic":
      await see("13,268");
      break;
    case "HnTimeline":
      assert.equal(await el(".hx-event").count(), 2);
      break;
    case "HnCollapse":
      await el(".hx-entry .hx-inline").click();
      await see("微信小程序");
      break;
    case "HnProgress":
      await see("已达标");
      await see("潮汐进度 · 64%");
      assert.equal(await el(".hx-meter-tide .hx-tide-wave").count(), 2);
      const viewport = p.viewportSize();
      await p.setViewportSize({ width: viewport.width, height: 300 });
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await p.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".cat-live .hx-tide-wave")).animationPlayState ===
          "paused",
      );
      assert.equal(
        await el(".hx-tide-wave").first().evaluate((node) => getComputedStyle(node).animationPlayState),
        "paused",
      );
      await p.setViewportSize(viewport);
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".cat-live .hx-tide-wave")).animationPlayState ===
          "running",
      );
      assert.equal(
        await el(".hx-tide-wave").first().evaluate((node) => getComputedStyle(node).animationPlayState),
        "running",
      );
      await click("设为 100%");
      await see("潮汐进度 · 100%");
      assert.equal(await el(".hx-meter-tide .hx-tide-wave").count(), 0, "完成后停止波纹");
      break;
    case "HnVirtualList":
      assert((await el(".hx-virtual-item").count()) < 15);
      await el(kind === "vue" ? ".hx-window" : ".hx-window .uni-scroll-view > .uni-scroll-view")
        .first()
        .evaluate((e) => (e.scrollTop = 4400));
      await see("项目 101");
      break;
    case "HnNotification":
      await el(".hx-notice .hx-inline").click();
      await see("通知队列 · 0");
      break;
    case "HnImage":
      await see("图片不可用");
      break;
  }
}
