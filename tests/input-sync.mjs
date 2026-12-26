// V01 回归：uni H5 的 input 事件有 100ms 节流。快速键入、慢速、粘贴与组合输入后
// 立即保存 / 查询，必须提交完整文本；立即重置后迟到的旧 input 不能把草稿写回来。
import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";

// 通过原生 input 事件模拟「每键 8ms」的连续键入：uni H5 的节流窗口还没结束就检查过滤结果，
// 只有捕获阶段即时桥接能在窗口内得到完整前缀；带节流延迟的实现会停在第一个字符。
async function fastInput(page, selector, values, gap = 8) {
  await page.evaluate(
    async ({ selector, values, gap }) => {
      const input = document.querySelector(selector);
      if (!input) throw new Error("missing input: " + selector);
      input.focus();
      for (const value of values) {
        input.value = value;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        await new Promise((resolve) => setTimeout(resolve, gap));
      }
    },
    { selector, values, gap },
  );
}

const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  for (const kind of ["vue", "uni"]) {
    const server = await preview({
      configFile: false,
      build: { outDir: kind === "uni" ? "apps/uni/dist/build/h5" : "apps/vue/dist" },
      preview: { host: "127.0.0.1", port: 0 },
    });
    const base = server.resolvedUrls.local[0] + (kind === "uni" ? "#/pages/catalog/Catalog" : "#/catalog");
    try {
      async function fresh(name, ready = ".cat-live input, .cat-live textarea") {
        const p = await browser.newPage({ viewport: { width: 390, height: 844 }, locale: "zh-CN" });
        p.setDefaultTimeout(5000);
        p.on("pageerror", (e) => errors.push(kind + ": " + e.message));
        await p.goto(base);
        await p.locator(".cat-item").first().waitFor({ state: "attached" });
        await p.locator(".cat-item").evaluateAll((items, target) => {
          items.find((item) => item.querySelector(".cat-en").textContent === target).click();
        }, name);
        await p.locator(ready).first().waitFor();
        return p;
      }
      const field = (p) => p.locator(".cat-live .hx-schema input").first();
      const save = (p) => p.locator(".cat-live .hx-schema .hx-primary").click();

      for (const mode of ["fast", "slow", "paste", "composition"]) {
        if (mode === "composition" && kind === "vue") continue; // 组合输入专项使用 uni H5 的节流实现
        const p = await fresh("ProForm");
        await p.waitForFunction(() => document.querySelector(".cat-live .hx-schema input")?.value === "周报");
        const f = field(p);
        let expected = "ABCD";
        if (mode === "fast") {
          await f.click();
          await p.keyboard.press("Control+a");
          await p.keyboard.type("ABCD", { delay: 8 });
        } else if (mode === "slow") {
          await f.click();
          await p.keyboard.press("Control+a");
          await p.keyboard.type("EFGH", { delay: 8 });
          await p.waitForTimeout(160);
          expected = "EFGH";
        } else if (mode === "paste") {
          await f.click();
          await p.keyboard.press("Control+a");
          await p.keyboard.insertText("粘贴内容");
          expected = "粘贴内容";
        } else {
          await p.evaluate(() => {
            const field = document.querySelector(".cat-live .hx-schema input.uni-input-input");
            field.focus();
            field.value = "zhongwen";
            field.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
            field.dispatchEvent(new Event("input", { bubbles: true }));
            field.value = "中文";
            field.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: "中文" }));
          });
          expected = "中文";
        }
        await save(p);
        await p.locator(".cat-live").filter({ hasText: "已保存并回读" }).waitFor();
        await p.waitForTimeout(150);
        assert.equal(await f.inputValue(), expected, `${kind} ${mode}: saved input`);
        await p.locator(".cat-live .hx-schema .hx-btn:not(.hx-primary)").click();
        await p.waitForTimeout(160);
        assert.equal(await f.inputValue(), expected, `${kind} ${mode}: reset keeps saved baseline`);
        await p.close();
        console.log(kind, "ProForm", mode, "passed");
      }

      // HnSearchForm：快速键入后立即查询；结果必须完整。立即重置后不被迟到的 input 覆盖。
      {
        const p = await fresh("SearchForm");
        const f = field(p);
        await f.click();
        await p.keyboard.press("Control+a");
        await p.keyboard.type("月报", { delay: 8 });
        await p.locator(".cat-live .hx-primary").click();
        await p.locator(".cat-live").filter({ hasText: "查询：月报 · —" }).waitFor();
        await p.locator(".cat-live .hx-btn").last().click();
        await p.waitForTimeout(170);
        assert.equal(await f.inputValue(), "", kind + " SearchForm: reset cleared");
        await p.close();
        console.log(kind, "SearchForm fast + reset passed");
      }

      // UI-39：剩余输入控件 / 搜索边界的 H5 输入同步。
      {
        const p = await fresh("Input");
        const f = p.locator(".cat-live input").first();
        await f.click();
        await p.keyboard.press("Control+a");
        await p.keyboard.type("快速输入", { delay: 8 });
        await p.locator(".cat-live .hx-inline").filter({ hasText: "读取当前值" }).click();
        await p.locator(".cat-live").filter({ hasText: "提交值：快速输入" }).waitFor();
        await p.close();
        console.log(kind, "HnInput fast snapshot passed");
      }
      {
        const p = await fresh("Textarea", ".cat-live textarea");
        const f = p.locator(".cat-live textarea").first();
        await f.click();
        await p.keyboard.press("Control+a");
        await p.keyboard.type("多行输入", { delay: 8 });
        await p.locator(".cat-live .hx-inline").filter({ hasText: "读取当前值" }).click();
        await p.locator(".cat-live").filter({ hasText: "提交值：多行输入" }).waitFor();
        await p.close();
        console.log(kind, "HnTextarea fast snapshot passed");
      }
      {
        const p = await fresh("Textarea", ".cat-live textarea");
        await p.evaluate(() => {
          const area = document.querySelector(".cat-live textarea");
          area.focus();
          area.value = "zhongwen";
          area.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
          area.dispatchEvent(new Event("input", { bubbles: true }));
          area.value = "中文";
          area.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: "中文" }));
        });
        await p.locator(".cat-live .hx-inline").filter({ hasText: "读取当前值" }).click();
        await p.locator(".cat-live").filter({ hasText: "提交值：中文" }).waitFor();
        await p.close();
        console.log(kind, "HnTextarea composition snapshot passed");
      }
      {
        const p = await fresh("InputNumber");
        const f = p.locator(".cat-live input").first();
        await f.click();
        await p.keyboard.press("Control+a");
        await p.keyboard.type("10", { delay: 8 });
        await p.locator(".cat-live .hx-inline").filter({ hasText: "读取当前值" }).click();
        await p.locator(".cat-live").filter({ hasText: "提交值：10" }).waitFor();
        await p.close();
        console.log(kind, "HnInputNumber fast snapshot passed");
      }
      {
        const p = await fresh("ProTable");
        await p.locator(".cat-live").filter({ hasText: "周报" }).waitFor();
        const f = field(p);
        await f.click();
        await p.keyboard.press("Control+a");
        await p.keyboard.type("项目", { delay: 8 });
        await p.locator(".cat-live .hx-btn").filter({ hasText: "查询" }).first().click();
        await p.locator(".cat-live").filter({ hasText: "查询：项目" }).waitFor();
        await p.locator(".cat-live").filter({ hasText: "项目计划" }).waitFor();
        await p.close();
        console.log(kind, "HnProTable fast query passed");
      }
      {
        const p = await fresh("CommandPalette", ".cat-live .hx-btn");
        await p.locator(".cat-live .hx-btn").filter({ hasText: "打开命令面板" }).click();
        await p.locator(".hx-palette-input").waitFor();
        await p.locator(".hx-palette-input").click();
        await p.keyboard.type("打开客", { delay: 8 });
        await p.keyboard.press("Enter");
        await p.locator(".cat-live").filter({ hasText: "已选择：customers" }).waitFor();
        await p.close();
        console.log(kind, "HnCommandPalette fast filter + Enter passed");
      }
      // UI-40：过滤类搜索输入由 H5 原生捕获桥即时更新，不等 100ms 节流。
      {
        const p = await fresh("Select", ".cat-live .hx-trigger");
        await p.locator(".cat-live .hx-trigger").first().click();
        await p.locator(".cat-live input").first().waitFor();
        await fastInput(p, ".cat-live input", ["摄", "摄影"]);
        await p.waitForTimeout(30);
        const options = (await p.locator(".cat-live .hx-option").allInnerTexts()).map((s) => s.trim());
        assert.deepEqual(options, ["摄影"]);
        await p.close();
        console.log(kind, "HnSelect immediate filter passed");
      }
      {
        const p = await fresh("SearchSelect");
        await fastInput(p, ".cat-live input", ["长", "长沙"]);
        await p.locator(".cat-live .hx-option").first().waitFor({ state: "visible" });
        const options = (await p.locator(".cat-live .hx-option").allInnerTexts()).map((s) => s.trim());
        assert.deepEqual(options, ["长沙"]);
        await p.close();
        console.log(kind, "HnSearchSelect immediate debounce result passed");
      }
      {
        const p = await fresh("Transfer");
        await fastInput(p, ".cat-live input", ["测", "测试"]);
        await p.waitForTimeout(30);
        const left = (await p.locator(".cat-live .hx-transfer .hx-field").first().locator(".hx-btn").allInnerTexts()).map((s) => s.trim());
        assert.deepEqual(left, ["测试"]);
        await p.close();
        console.log(kind, "HnTransfer immediate filter passed");
      }
      {
        const p = await fresh("TreeSelect", ".cat-live .hx-btn");
        await p.locator(".cat-live .hx-btn").first().click();
        await p.locator(".cat-live .hx-tree-panel input").waitFor({ state: "visible" });
        await fastInput(p, ".cat-live .hx-tree-panel input", ["广", "广州"]);
        await p.waitForTimeout(30);
        const rows = (await p.locator(".cat-live .hx-tree-row").allInnerTexts()).map((s) => s.trim());
        assert.deepEqual(rows, ["广州"]);
        await p.close();
        console.log(kind, "HnTreeSelect immediate filter passed");
      }
      {
        const p = await fresh("Cascader");
        const back = p.locator(".cat-live .hx-inline").filter({ hasText: "上一级" });
        await back.click();
        await back.click();
        await fastInput(p, ".cat-live input", ["江", "江苏"]);
        await p.waitForTimeout(30);
        const options = (await p.locator(".cat-live .hx-option").allInnerTexts()).map((s) => s.trim());
        assert.deepEqual(options, ["江苏省"]);
        await p.close();
        console.log(kind, "HnCascader immediate filter passed");
      }
    } finally {
      server.httpServer.close();
    }
  }
  assert.deepEqual(errors, []);
  console.log("input sync: fast/slow/paste/composition save and fast search/reset passed");
} finally {
  await browser.close();
}
