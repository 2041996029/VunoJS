import assert from "node:assert/strict";
export async function checkBehavior(p, name) {
  const live = p.locator(".cat-live");
  const el = (s) => live.locator(s);
  const click = (s) => el(s).first().click();
  const see = (text) => live.filter({ hasText: text }).waitFor();
  const textClick = (t) => live.getByText(t, { exact: true }).first().click();
  switch (name) {
    case "HnDrawer":
      await click(".hx-btn");
      await el(".hx-drawer-sheet").waitFor();
      await click(".hx-drawer-sheet .hx-inline");
      await el(".hx-drawer-sheet").waitFor({ state: "hidden" });
      break;
    case "HnPopconfirm":
      await click(".hx-btn");
      await el(".hx-float").waitFor();
      await click(".hx-float .hx-destructive");
      await el(".hx-float").waitFor({ state: "hidden" });
      break;
    case "HnAlert":
      await click(".hx-inline");
      await el(".hx-alert").waitFor({ state: "hidden" });
      break;
    case "HnResult":
      await click(".hx-primary");
      await see("尝试 1 次");
      break;
    case "HnTooltip":
      await el(".hx-inline").focus();
      await el(".hx-float").waitFor();
      await p.keyboard.press("Escape");
      await el(".hx-float").waitFor({ state: "hidden" });
      break;
    case "HnPopover":
      await click(".hx-btn");
      await see("三次交付");
      await click(".hx-float .hx-inline");
      break;
    case "HnTour":
      await click(".hx-btn");
      await click(".hx-tour .hx-primary");
      await see("2 / 2");
      await click(".hx-tour .hx-primary");
      break;
    case "HnTabs":
      await el(".hx-tabs-leaf .hx-btn").nth(1).click();
      await el(".hx-tabs-leaf .hx-primary").filter({ hasText: "进行中" }).waitFor();
      assert.equal(await el(".hx-tabs-leaf .hx-leaf-flip").count(), 1);
      await el(".hx-btn").last().click();
      await el(".hx-primary").filter({ hasText: "成员" }).waitFor();
      break;
    case "HnMenu":
      await el(".hx-btn").last().click();
      await el(".hx-primary").filter({ hasText: "成员" }).waitFor();
      break;
    case "HnBreadcrumb":
      await see("更多层级");
      await click(".hx-inline:nth-child(1)");
      await live.getByText("更多层级", { exact: true }).first().click();
      await see("成员");
      break;
    case "HnSteps":
      await see("确认 · 当前");
      break;
    case "HnAnchor":
      await click(".hx-inline");
      assert.equal(await el("[role=status]").count(), 0);
      break;
    case "HnDropdown":
      await click(".hx-btn");
      await click("[role=menuitem]");
      await el(".hx-float").waitFor({ state: "hidden" });
      break;
    case "HnBackTop":
      await click(".hx-top");
      break;
    case "HnPageHeader":
      await see("本周交付");
      await click(".hx-inline");
      break;
    case "HnCascader":
      await see("中国 / 浙江省 / 杭州市");
      await el(".hx-option").filter({ hasText: "宁波市" }).click();
      await see("中国 / 浙江省 / 宁波市");
      break;
    case "HnTreeSelect":
      await click(".hx-btn");
      await click(".hx-tree-row .hx-inline");
      await see("上海");
      await el(".hx-tree-row").filter({ hasText: "上海" }).locator(".hx-inline").last().click();
      await click(".hx-tree-panel .hx-btn");
      await see("已选 1 项");
      break;
    case "HnSearchSelect":
      await el("input").first().fill("长沙");
      await click(".hx-option");
      assert.equal(await el("input").first().inputValue(), "长沙");
      break;
    case "HnDynamicForm":
      await see("项目名称不能为空");
      await el("input").first().fill("交付");
      await el(".hx-error").waitFor({ state: "hidden" });
      break;
    case "HnTransfer":
      await click(".hx-btn");
      await click(".hx-inline");
      await el(".hx-transfer .hx-field").last().filter({ hasText: "设计" }).waitFor();
      break;
    case "HnProTable":
      await see("周报");
      await el("input").first().fill("无匹配");
      await click(".hx-btn");
      await see("暂无数据");
      break;
    case "HnProForm":
      await el("input").first().fill("月报");
      await click(".hx-primary");
      await see("已保存并回读");
      assert.equal(await el("input").first().inputValue(), "月报");
      break;
    case "HnUpload":
      await click(".hx-btn");
      await see("失败");
      await textClick("重试");
      await see("失败");
      await textClick("移除");
      await el(".hx-entry").waitFor({ state: "hidden" });
      break;
    case "HnAuth":
      await see("仅可查看");
      break;
    case "HnSearchForm":
      // 快速键入后立即查询：不等待 uni H5 input 节流的 100ms 窗口；结果必须含完整文本。
      await el("input").first().click();
      await p.keyboard.press("Control+a");
      await p.keyboard.type("月报", { delay: 8 });
      await click(".hx-primary");
      await see("查询：月报 · —");
      // 立即重置后再等过节流窗口，迟到的旧 input 不能把已清空的草稿写回来。
      await el(".hx-btn").last().click();
      await p.waitForTimeout(160);
      await p.waitForFunction(() => !document.querySelector(".cat-live input").value);
      assert.equal(await el("input").first().inputValue(), "");
      break;
    case "HnTabBar":
      await el(".hx-tabbar .hx-inline").last().click();
      await el("[aria-current=page]").filter({ hasText: "我的" }).waitFor();
      break;
    case "HnActionSheet":
      await click(".hx-btn");
      await click(".hx-popup-cancel");
      await el(".hx-shade").waitFor({ state: "hidden" });
      break;
    case "HnSwiper":
      await el(".hx-inline").nth(1).click();
      await see("夏季计划");
      break;
    case "HnPullRefresh":
      await click(".hx-inline");
      await see("已刷新");
      break;
    case "HnSwipeCell":
      await click(".hx-inline");
      await click(".hx-destructive");
      await see("确认删除");
      await click(".hx-destructive");
      await el(".hx-destructive").waitFor({ state: "hidden" });
      break;
    case "HnNavBar":
      await see("项目");
      await click(".hx-inline");
      break;
    case "HnNoticeBar":
      await click(".hx-inline");
      await see("播放");
      break;
    case "HnLoadMore":
      await click(".hx-inline");
      await see("没有更多了");
      break;
    case "HnPicker":
      await click(".hx-btn");
      await el(".hx-wheel").first().locator(".hx-btn").last().click();
      await click(".hx-popup-body > .hx-primary");
      await see("下午 / 整点");
      break;
    case "HnCommandPalette": {
      const palette = el(".hx-palette");
      const options = el(".hx-palette-option");
      const field = el("input").first();
      const searchInput = el(".hx-palette-input");
      const groupNames = async () =>
        (await el(".hx-palette-group").allInnerTexts()).map((text) => text.trim());
      const opened = async () => {
        await palette.waitFor();
        await p.waitForFunction(() => document.activeElement?.tagName === "INPUT");
      };
      await click(".hx-btn");
      await opened();
      assert.equal(await palette.getAttribute("role"), "dialog");
      assert.equal(await palette.getAttribute("aria-modal"), "true");
      assert(await field.evaluate((node) => document.activeElement === node));
      assert.match(await searchInput.getAttribute("aria-label"), /搜索命令/);
      assert.equal(
        await searchInput.getAttribute("aria-controls"),
        await el(".hx-palette-list").getAttribute("id"),
      );
      assert.deepEqual(await groupNames(), ["操作", "导航", "设置"]);
      assert.equal(await options.count(), 5);
      assert.equal(await options.first().getAttribute("aria-selected"), "true");
      assert.equal(
        await searchInput.getAttribute("aria-activedescendant"),
        await options.first().getAttribute("id"),
      );
      // 选项 DOM id 由 item.key 生成：过滤前后保持不变（uni H5 的 uni-button 监听 id 变化）。
      const ordersId = await options.filter({ hasText: "打开订单中心" }).getAttribute("id");
      assert.match(ordersId, /-orders$/);
      // keywords 命中且大小写不敏感；只保留命中的分组。
      await field.fill("DINGDAN");
      await options.filter({ hasText: "打开订单中心" }).waitFor();
      assert.equal(await options.count(), 1);
      assert.deepEqual(await groupNames(), ["导航"]);
      assert.equal(await options.first().getAttribute("id"), ordersId);
      assert.equal(await searchInput.getAttribute("aria-activedescendant"), ordersId);
      await p.keyboard.press("Enter");
      await palette.waitFor({ state: "hidden" });
      await see("已选择：orders");
      // 重新打开会清空查询；↑↓ 首尾循环，Enter 选择 active。
      await click(".hx-btn");
      await opened();
      assert.equal(await field.inputValue(), "");
      assert.equal(await options.count(), 5);
      assert.equal(await options.nth(2).getAttribute("id"), ordersId);
      await p.keyboard.press("ArrowUp");
      assert.equal(await options.last().getAttribute("aria-selected"), "true");
      assert.equal(
        await searchInput.getAttribute("aria-activedescendant"),
        await options.last().getAttribute("id"),
      );
      await p.keyboard.press("ArrowDown");
      assert.equal(await options.first().getAttribute("aria-selected"), "true");
      await p.keyboard.press("ArrowDown");
      assert.equal(await options.nth(1).getAttribute("aria-selected"), "true");
      await p.keyboard.press("Enter");
      await palette.waitFor({ state: "hidden" });
      await see("已选择：export");
      // 鼠标/触控点击选项。
      await click(".hx-btn");
      await opened();
      await options.filter({ hasText: "打开系统设置" }).click();
      await palette.waitFor({ state: "hidden" });
      await see("已选择：settings");
      // 空结果提示与 Esc 关闭。
      await click(".hx-btn");
      await opened();
      await field.fill("zzz-不存在");
      await el(".hx-palette-empty").waitFor();
      assert.equal(await options.count(), 0);
      assert.match(await el(".hx-palette-empty").innerText(), /没有匹配的命令/);
      assert.equal(await searchInput.getAttribute("aria-activedescendant"), null);
      await p.keyboard.press("Escape");
      await palette.waitFor({ state: "hidden" });
      // 点击遮罩关闭。
      await click(".hx-btn");
      await opened();
      await el(".hx-palette-shade").click({ position: { x: 4, y: 4 } });
      await palette.waitFor({ state: "hidden" });
      break;
    }
    case "HnWatermark": {
      const layer = el(".hx-watermark-layer");
      await layer.waitFor();
      assert.equal(await layer.getAttribute("aria-hidden"), "true");
      assert.equal(await layer.evaluate((node) => getComputedStyle(node).pointerEvents), "none");
      const decoded = () =>
        layer.evaluate((node) => decodeURIComponent(node.style.backgroundImage || ""));
      assert.match(await decoded(), /Vuno JS/);
      await click(".hx-btn");
      await p.waitForFunction(() =>
        decodeURIComponent(
          document.querySelector(".cat-live .hx-watermark-layer")?.style.backgroundImage || "",
        ).includes("仅限项目组"),
      );
      assert.match(await decoded(), /2026-12/);
      break;
    }
  }
}
