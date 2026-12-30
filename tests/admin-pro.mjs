import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Admin Pro：六分区运营后台的端到端用例。所有数据均为本地模拟。
export async function checkAdminPro(p, width) {
  const ap = p.locator(".ap");
  const press = async (loc) => (width < 760 ? loc.tap() : loc.click());
  const click = async (selector) => press(ap.locator(selector).first());
  const fits = async () => {
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "运营中台横向溢出",
    );
  };
  const title = async (text) => ap.locator(".ap-title").filter({ hasText: text }).waitFor();
  const go = async (label) => {
    if (await ap.locator(".ap-burger").isVisible()) {
      await press(ap.locator(".ap-burger"));
      const item = p
        .locator(".hx-drawer-sheet .hx-btn")
        .filter({ hasText: label })
        .first();
      await item.waitFor();
      await press(item);
    } else {
      await press(ap.locator(".ap-menu .hx-btn").filter({ hasText: label }).first());
    }
  };
  const closeDrawer = async () => {
    await ap.locator(".hx-drawer-sheet .hx-dismiss").first().click();
    await p.locator(".hx-drawer-sheet").waitFor({ state: "hidden" });
  };
  const readStored = () =>
    p.evaluate(() => {
      const raw = localStorage.getItem("vunojs.admin-pro.v1");
      return raw ? JSON.parse(raw) : null;
    });
  const downloadText = async (selector) => {
    const [file] = await Promise.all([
      p.waitForEvent("download"),
      press(ap.locator(selector).first()),
    ]);
    return { name: file.suggestedFilename(), text: readFileSync(await file.path(), "utf8") };
  };

  await ap.waitFor();
  await title("工作台");
  assert.equal(await ap.locator(".ap-kpi").count(), 4);
  assert.equal(await ap.locator(".ap-kpi .hx-icon").count(), 4, "Admin Pro KPI icons");
  assert.equal(await ap.locator(".ap-menu .hx-btn .hx-icon").count(), 6, "Admin Pro nav icons");
  assert.equal(await ap.locator(".ap-notice-btn .hx-icon").count(), 1, "Admin Pro bell icon");
  assert.equal(await ap.locator(".ap-chart .ap-column").count(), 7);
  await fits();

  // 指标下钻：待发货 → 订单中心（状态筛选）。
  await click(".ap-kpi-pending");
  await title("订单中心");
  assert.equal(await ap.locator(".ap-count").innerText(), "5");
  assert.match(await ap.locator(".ap-order-status").innerText(), /待发货/);
  assert.equal(await ap.locator(".ap-order-table .hx-tr:not(.hx-head)").count(), 5);
  await click(".ap-reset-orders");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "40");
  await fits();

  // 搜索 + 重置。
  await p.locator(".ap-order-search input").fill("山间");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "4");
  // uni H5 输入事件有 100ms 节流；等尾随回写后再重置，避免旧搜索值把筛选改回去。
  await p.waitForTimeout(120);
  await click(".ap-reset-orders");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "40");

  // 订单详情：待付款 → 待发货。
  await click(".ap-order-table .hx-link");
  const drawer = p.locator(".hx-drawer-sheet");
  await drawer.waitFor();
  assert.match(await drawer.innerText(), /订单 SO-9001/);
  await press(drawer.locator(".ap-advance").first());
  await p.waitForFunction(() => document.querySelector(".hx-drawer-sheet .ap-status")?.textContent.trim() === "待发货");
  await press(drawer.locator(".ap-close-detail").first());
  await drawer.waitFor({ state: "hidden" });

  // 新建订单：校验按钮 disabled、填写后提交、列表出现新订单。
  await click(".ap-new-order");
  const dialog = p.locator(".hx-dialog-pane").filter({ hasText: "新建订单" });
  await dialog.waitFor();
  assert(await dialog.locator(".hx-confirm").isDisabled());
  await dialog.locator(".ap-new-customer input").fill("测试客户");
  await dialog.locator(".ap-new-product input").fill("测试礼盒");
  await dialog.locator(".ap-new-amount input").fill("520");
  await dialog.locator(".ap-new-amount input").blur();
  await p.waitForFunction(() => !document.querySelector(".hx-dialog-pane .hx-confirm")?.disabled);
  await press(dialog.locator(".hx-confirm"));
  await dialog.waitFor({ state: "hidden" });
  await ap.locator(".ap-order-table").filter({ hasText: "测试客户" }).waitFor();
  assert.equal(await ap.locator(".ap-count").innerText(), "41");

  // 跨页勾选前的批量发货：选择 SO-9001（已推进为待发货），批量发货后状态更新。
  const row = ap.locator(".ap-order-table .hx-tr").filter({ hasText: "SO-9001" }).first();
  await press(row.locator(".hx-pick"));
  await ap.locator(".ap-selected").filter({ hasText: "已选 1 单" }).waitFor();
  await press(ap.locator(".ap-batch-ship"));
  await p.waitForFunction(() => {
    const tr = [...document.querySelectorAll(".ap-order-table .hx-tr")].find((x) =>
      x.textContent.includes("SO-9001"),
    );
    return tr?.textContent.includes("已发货");
  });
  await fits();

  // 客户管理：分页、搜索、抽屉。
  await go("客户管理");
  await title("客户管理");
  assert.equal(await ap.locator(".ap-cust").count(), 6);
  await p.locator(".ap-customer-search input").fill("北辰");
  await p.waitForFunction(() => document.querySelectorAll(".ap-cust").length === 1);
  await click(".ap-cust");
  await drawer.waitFor();
  assert.match(await drawer.innerText(), /北辰文创/);
  await closeDrawer();
  await fits();

  // 营销活动：状态分组切换。
  await go("营销活动");
  await title("营销活动");
  assert.equal(await ap.locator(".ap-campaign").count(), 4);
  await press(ap.locator(".ap-campaigns .hx-segments .hx-btn").filter({ hasText: "已结束" }).first());
  await p.waitForFunction(() => document.querySelectorAll(".ap-campaign").length === 1);
  await fits();

  // 团队与权限：成员切换、权限勾选驱动 HnAuth 显示/隐藏。
  await go("团队与权限");
  await title("团队与权限");
  assert.equal(await ap.locator(".ap-member").count(), 6);
  await press(ap.locator(".ap-member").filter({ hasText: "陈雨" }).first());
  await ap.locator(".ap-card-title").filter({ hasText: "权限配置 · 陈雨" }).waitFor();
  assert.equal(await ap.locator(".ap-remove-member").count(), 0);
  await press(ap.locator(".ap-perm-check .hx-choice").filter({ hasText: "系统设置" }).first());
  await ap.locator(".ap-remove-member").waitFor();
  await fits();

  // VUNO-UX-222：邀请按钮真实复制当前文档的本地演示链接；只有写入成功才提示成功，
  // 写入被拒绝且选区复制失败时给出手动复制入口；不发送邀请、不带邀请参数、不请求外部地址。
  {
    await ap.locator(".ap-invite").waitFor();
    await p.evaluate(() => {
      window.__apInviteCopied = null;
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.__apInviteCopied = text;
          },
        },
      });
    });
    await press(ap.locator(".ap-invite").first());
    await p.waitForFunction(() => document.querySelector(".hx-toast")?.textContent.includes("已复制本地演示链接"));
    const copied = await p.evaluate(() => ({
      text: window.__apInviteCopied,
      expected: location.origin + location.pathname + "#/admin-pro",
    }));
    assert.equal(copied.text, copied.expected, "邀请按钮必须把本地演示链接真实写入剪贴板");
    assert.match(copied.expected, /#\/admin-pro$/);
    assert.match(copied.expected, /^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\//, "邀请链接只指向当前本机演示，不指向外部地址");
    assert.doesNotMatch(copied.expected, /[?&](?:invite|token|code)=/, "邀请链接不得携带真实邀请参数");
    assert.equal(await ap.locator(".ap-invite-fallback").count(), 0, "成功复制时不显示手动复制入口");
    assert.equal(await p.evaluate(() => window.__apInviteCopied), copied.text, "成功提示必须伴随已确认写入");

    // 剪贴板 API 拒绝且选区复制失败：不得假报成功，给出手动复制链接。
    await p.evaluate(() => {
      navigator.clipboard.writeText = async () => {
        throw new Error("denied");
      };
      window.__apExecOriginal = document.execCommand;
      document.execCommand = () => false;
    });
    await press(ap.locator(".ap-invite").first());
    await p.waitForFunction(() => document.querySelector(".hx-toast")?.textContent.includes("复制失败"));
    await ap.locator(".ap-invite-fallback").waitFor();
    const fallbackText = (await ap.locator(".ap-invite-fallback").innerText()).replace(/\s+/g, " ");
    assert.match(fallbackText, /未能写入剪贴板/, "失败时说明未写入剪贴板");
    assert.match(fallbackText, /请手动选择并复制本地演示链接/, "失败时提示手动复制");
    assert(
      fallbackText.includes(copied.expected),
      "手动复制入口展示完整本地演示链接：" + fallbackText,
    );

    // 没有 clipboard API 时退回选区复制；只有 execCommand 返回 true 才提示成功，且写入同一本地链接。
    await p.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
      document.execCommand = () => {
        const area = document.querySelector("body > textarea");
        window.__apSelectionCopied = area ? area.value : "";
        return true;
      };
    });
    await press(ap.locator(".ap-invite").first());
    await p.waitForFunction(() => document.querySelector(".hx-toast")?.textContent.includes("已复制本地演示链接"));
    assert.equal(await p.evaluate(() => window.__apSelectionCopied), copied.expected, "无 clipboard API 时选区复制写入同一本地演示链接");
    assert.equal(await ap.locator(".ap-invite-fallback").count(), 0, "后续复制成功后手动复制入口收起");
    // 恢复页面环境，避免覆盖用户剪贴板或影响后续用例。
    await p.evaluate(() => {
      if (window.__apExecOriginal) document.execCommand = window.__apExecOriginal;
      delete navigator.clipboard;
    });
  }

  // 设置：深色与紧凑模式即时生效；滑块绑定订单每页条数。
  await go("系统设置");
  await title("系统设置");
  await click(".ap-dark-switch .hx-switch");
  await p.waitForFunction(() => document.querySelector(".ap")?.classList.contains("hx-dark"));
  await click(".ap-compact-switch .hx-switch");
  await p.waitForFunction(() => document.querySelector(".ap")?.classList.contains("ap-compact"));
  await click(".ap-dark-switch .hx-switch");
  await click(".ap-compact-switch .hx-switch");
  await p.waitForFunction(() => {
    const root = document.querySelector(".ap");
    return root && !root.classList.contains("hx-dark") && !root.classList.contains("ap-compact");
  });
  await fits();

  // 命令面板：按钮打开、过滤、Enter 执行主题切换；Ctrl+K 再次打开后 Esc 关闭。
  await click(".ap-cmd");
  await ap.locator(".hx-palette").waitFor();
  assert.equal(await ap.locator(".hx-palette-option").count(), 10);
  const paletteInput = p.locator(".ap .hx-palette input").first();
  await paletteInput.fill("切换深浅");
  await p.waitForFunction(() => document.querySelectorAll(".ap .hx-palette-option").length === 1);
  await p.keyboard.press("Enter");
  await ap.locator(".hx-palette").waitFor({ state: "hidden" });
  await p.waitForFunction(() => document.querySelector(".ap")?.classList.contains("hx-dark"));
  await p.keyboard.press("Control+k");
  await ap.locator(".hx-palette").waitFor();
  await paletteInput.fill("客户管理");
  await p.keyboard.press("Enter");
  await ap.locator(".hx-palette").waitFor({ state: "hidden" });
  await title("客户管理");
  await fits();

  // 通知中心：全部标为已读后未读角标收起，然后从通知跳转订单。
  // uni H5 把 button 编译成 uni-button，统一用 class 定位内部按钮。
  assert.equal(
    await ap.locator(".ap-notice-badge .ap-icon-btn").getAttribute("aria-label"),
    "查看通知，2 条未读",
  );
  assert.equal(await ap.locator(".ap-notice-count").innerText(), "2");
  await press(ap.locator(".ap-notice-badge .ap-icon-btn"));
  const notice = p.locator(".hx-drawer-sheet").filter({ hasText: "通知中心" });
  await notice.waitFor();
  await press(notice.locator(".ap-read-all").first());
  await p.waitForFunction(() => document.querySelectorAll(".ap-notice-unread").length === 0);
  assert.equal(await ap.locator(".ap-notice-count").count(), 0);
  assert.equal(
    await ap.locator(".ap-notice-badge .ap-icon-btn").getAttribute("aria-label"),
    "查看通知",
  );
  await press(notice.locator(".ap-notice-go").first());
  await title("订单中心");
  await fits();

  // 本地工作区：刷新后保留订单、权限、已读与主题，并恢复所在分区。
  assert.equal(await ap.locator(".ap-count").innerText(), "41");
  let saved = await readStored();
  assert.equal(saved.version, 1);
  assert.equal(saved.section, "orders");
  assert.equal(saved.orders.length, 41);
  assert.equal(saved.prefs.dark, true);
  assert.equal(saved.team.find((m) => m.key === "chen").grants.includes("系统设置"), true);
  assert.equal(saved.notices.every((n) => n.read), true);

  await p.reload();
  await ap.waitFor();
  await title("订单中心");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "41");
  await ap.locator(".ap-order-table").filter({ hasText: "测试客户" }).waitFor();
  assert.match(
    await ap.locator(".ap-order-table .hx-tr").filter({ hasText: "SO-9001" }).first().innerText(),
    /已发货/,
  );
  assert(await ap.evaluate((el) => el.classList.contains("hx-dark")));
  await fits();

  await go("团队与权限");
  await title("团队与权限");
  await press(ap.locator(".ap-member").filter({ hasText: "陈雨" }).first());
  await ap.locator(".ap-card-title").filter({ hasText: "权限配置 · 陈雨" }).waitFor();
  await ap.locator(".ap-remove-member").waitFor();
  await press(ap.locator(".ap-notice-badge .ap-icon-btn"));
  const noticeAfterReload = p.locator(".hx-drawer-sheet").filter({ hasText: "通知中心" });
  await noticeAfterReload.waitFor();
  assert.equal(await p.locator(".ap-notice-unread").count(), 0);
  await closeDrawer();

  // 设置随刷新保留。
  await go("系统设置");
  await title("系统设置");
  assert(await ap.evaluate((el) => el.classList.contains("hx-dark")));
  await click(".ap-compact-switch .hx-switch");
  await p.waitForFunction(() => document.querySelector(".ap")?.classList.contains("ap-compact"));
  await click(".ap-save-settings");
  await p.waitForFunction(() => document.querySelector(".hx-toast")?.textContent.includes("设置已保存到本地"));
  await p.reload();
  await ap.waitFor();
  await title("系统设置");
  assert(
    await ap.evaluate((el) => el.classList.contains("hx-dark") && el.classList.contains("ap-compact")),
  );
  await fits();

  // 浏览器端真实 CSV 下载：订单按当前筛选、客户全量筛选结果、近 7 天报表。
  await go("订单中心");
  await title("订单中心");
  await p.locator(".ap-order-search input").fill("山间");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "4");
  await p.waitForTimeout(120);
  const orderFile = await downloadText(".ap-export-orders");
  assert.equal(orderFile.name, "vunojs-orders-2026-12-24.csv");
  const orderLines = orderFile.text.trim().split(/\r?\n/);
  assert.equal(orderLines.length, 5);
  assert.match(orderLines[0], /订单号.*客户.*金额.*状态/);
  assert(orderLines.slice(1).every((line) => line.includes("山间工作室")));
  assert(orderFile.text.includes("SO-9001"));
  await click(".ap-reset-orders");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "41");

  await go("工作台");
  await title("工作台");
  const reportFile = await downloadText(".ap-export");
  assert.equal(reportFile.name, "vunojs-operation-report-2026-12-24.csv");
  const reportLines = reportFile.text.trim().split(/\r?\n/);
  assert.equal(reportLines.length, 8);
  assert.match(reportLines[0], /日期.*成交额.*订单量/);

  await go("客户管理");
  await title("客户管理");
  const customerFile = await downloadText(".ap-export-customers");
  assert.equal(customerFile.name, "vunojs-customers-2026-12-24.csv");
  assert.equal(customerFile.text.trim().split(/\r?\n/).length, 11);
  assert(customerFile.text.includes("北辰文创"));
  await fits();

  // 重置演示数据：清除已保存的订单、权限和主题，回到初始样本。
  await go("系统设置");
  await title("系统设置");
  await click(".ap-reset-demo");
  const resetDialog = p.locator(".hx-dialog-pane").filter({ hasText: "重置演示数据" });
  await resetDialog.waitFor();
  await press(resetDialog.locator(".hx-confirm"));
  await resetDialog.waitFor({ state: "hidden" });
  await p.waitForFunction(() => !document.querySelector(".ap")?.classList.contains("hx-dark"));
  await go("订单中心");
  await title("订单中心");
  await p.waitForFunction(() => document.querySelector(".ap-count")?.textContent.trim() === "40");
  assert.equal(await ap.locator(".ap-order-table").filter({ hasText: "测试客户" }).count(), 0);
  assert.match(
    await ap.locator(".ap-order-table .hx-tr").filter({ hasText: "SO-9001" }).first().innerText(),
    /待付款/,
  );
  await p.waitForFunction(() => {
    const raw = localStorage.getItem("vunojs.admin-pro.v1");
    return raw && JSON.parse(raw).orders.length === 40;
  });

  // 损坏的本地数据不会导致报错，回落后重新写入可用的初始快照。
  await p.evaluate(() => localStorage.setItem("vunojs.admin-pro.v1", "{broken"));
  await p.reload();
  await ap.waitFor();
  await title("工作台");
  await p.waitForFunction(() => {
    try {
      return JSON.parse(localStorage.getItem("vunojs.admin-pro.v1")).orders.length === 40;
    } catch {
      return false;
    }
  });
  assert.match(await p.locator(".hx-toast").innerText(), /已保存的演示数据不可读/);
  await fits();

  // 返回项目首页。
  if (await ap.locator(".ap-burger").isVisible()) {
    await press(ap.locator(".ap-burger"));
    await p.locator(".hx-drawer-sheet .ap-back").first().waitFor();
    await press(p.locator(".hx-drawer-sheet .ap-back").first());
  } else {
    await click(".ap-back");
  }
  await ap.waitFor({ state: "hidden" });
  await p.locator(".lab-admin").waitFor();
}
