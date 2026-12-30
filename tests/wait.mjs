// QA-001：可编辑性 / 输入回写 / 恢复判断的共享等待工具（不放宽任何行为断言）。
// 背景：uni H5 对 input/textarea 有 ~100ms 节流，自动化在节流窗口内连续 fill 时，
// 旧回调可能晚到覆盖新值；Playwright 的 fill 只保证派发事件，不保证框架侧回写已稳定。
// 这里显式等待「元素可见且可编辑」、等待输入值等于目标值、再短暂等待尾随事件落定；
// 值不符时重试并在最终失败信息中给出期望/实际值。

/** uni H5 输入节流约 100ms；等待尾随事件落定。 */
export const SETTLE_MS = 140;

export async function settle(p, ms = SETTLE_MS) {
  await p.waitForTimeout(ms);
}

/** 等待 value 等于期望值（input/textarea）。 */
export async function waitValue(locator, expected, timeout = 12000) {
  const deadline = Date.now() + timeout;
  let actual = "<未读取>";
  while (Date.now() < deadline) {
    try {
      actual = await locator.inputValue();
      if (actual === expected) return actual;
    } catch (error) {
      actual = "读取失败: " + String(error.message || error).split("\n")[0];
    }
    await new Promise((done) => setTimeout(done, 30));
  }
  throw new Error(
    "等待输入值超时（" + timeout + "ms）：期望 " + JSON.stringify(expected) + "，实际 " + JSON.stringify(actual),
  );
}

/** 等待元素可见、启用且可编辑（input/textarea/contenteditable）；超时报告当前状态。 */
export async function waitEditable(locator, label = "控件", timeout = 12000) {
  const deadline = Date.now() + timeout;
  let last = "<未读取>";
  while (Date.now() < deadline) {
    try {
      const state = await locator.evaluate((el) => {
        const tag = el.tagName?.toLowerCase() ?? "";
        const style = getComputedStyle(el);
        return {
          tag,
          editable:
            (tag === "input" || tag === "textarea" || el.isContentEditable === true) &&
            !el.disabled &&
            !el.readOnly,
          visible:
            (el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0) &&
            style.visibility !== "hidden" &&
            style.display !== "none",
          disabled: Boolean(el.disabled),
          readOnly: Boolean(el.readOnly),
        };
      });
      if (state.editable && state.visible) return state;
      last = JSON.stringify(state);
    } catch (error) {
      last = "evaluate: " + String(error.message || error).split("\n")[0];
    }
    await new Promise((done) => setTimeout(done, 40));
  }
  throw new Error("等待可编辑超时（" + label + "，" + timeout + "ms）：" + last);
}

/**
 * 填写并确认回写：等待可编辑 → fill → 等待值一致 → 可选等待节流尾随 → 再确认一次。
 * 任一步失败最多重试 3 次；最终失败附带 label 与期望值，保留真实行为失败。
 */
export async function fill(p, locator, value, { label = "输入", timeout = 12000, settleMs = 0 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await waitEditable(locator, label, timeout);
      await locator.fill(value, { timeout });
      await waitValue(locator, value, timeout);
      if (settleMs) await p.waitForTimeout(settleMs);
      await waitValue(locator, value, 1000);
      return;
    } catch (error) {
      lastError = error;
      await p.waitForTimeout(80 * attempt);
    }
  }
  throw new Error(
    "填写失败（" + label + "，重试 3 次），期望值 " + JSON.stringify(value) + "：" + (lastError?.message || lastError),
  );
}
