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
    case "HnMenu":
    case "HnTabs":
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
      await click(".hx-option");
      await click(".hx-option");
      await see("华东 / 上海");
      break;
    case "HnTreeSelect":
      await click(".hx-btn");
      await click(".hx-tree-row .hx-inline");
      await see("上海");
      await el(".hx-tree-row").last().locator(".hx-inline").click();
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
      await el("input").first().fill("月报");
      await click(".hx-primary");
      await el(".hx-btn").last().click();
      await p.waitForFunction(() => !document.querySelector(".cat-live input").value);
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
  }
}
