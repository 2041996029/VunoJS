import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkBehavior } from "./behaviors.mjs";
import { checkExpanded } from "./expanded.mjs";
import { checkFoundation } from "./foundation.mjs";
import { checkMomentsExtra } from "./moments-extra.mjs";
import { setStage } from "./stage.mjs";
import { fill } from "./wait.mjs";
const expected = JSON.parse(readFileSync("tests/expected.json", "utf8"));

export async function checkCatalog(p, kind, width) {
  const $ = (s) => p.locator(".catalog " + s);
  const press = async (el) => (width < 760 ? el.tap() : el.click());
  const click = async (s) => press($(s).first());
  const openMenu = async () => {
    if (width < 760) await click(".cat-menu");
  };
  const fits = async () =>
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "目录横向溢出",
    );
  setStage("catalog:open");
  await press(p.locator(".lab-catalog"));
  await $(".cat-code").waitFor();
  await p.waitForFunction(() => document.title === "Vuno JS · 组件中心");
  assert.equal(await $(".cat-brand").innerText(), "Vuno JS");
  assert.match(
    await p.locator('link[rel="icon"]').first().getAttribute("href"),
    /^data:image\/svg\+xml;base64,/,
  );
  await openMenu();
  assert.equal(await $(".cat-item").count(), Object.keys(expected).length);
  const search = p.locator(".catalog input.cat-search,.catalog .cat-search input");
  await fill(p, search, "不存在", { label: "组件目录搜索（无结果）" });
  await click(".cat-reset");
  await fill(p, search, "datepicker", { label: "组件目录搜索" });
  await $(".cat-item").nth(1).waitFor({ state: "detached" });
  await $(".cat-item").filter({ hasText: "日期选择器" }).waitFor();
  assert.equal(await $(".cat-item").count(), 1);
  await fill(p, search, "", { label: "清空组件目录搜索" });
  await $(".cat-item")
    .nth(Object.keys(expected).length - 1)
    .waitFor({ state: "attached" });
  await press($(".cat-item").filter({ hasText: "日期选择器" }));
  await $(".cat-live .hx-trigger").first().waitFor();
  assert.equal(await $(".cat-live .hx-trigger").count(), 2);
  await fits();
  await p.screenshot({ path: "reports/" + kind + "-" + width + "-catalog.png" });
  await click(".cat-theme");
  await $(".cat-live .demo-stack.hx-dark").waitFor();
  assert.equal(
    await $(".demo-stack").evaluate((el) => getComputedStyle(el).backgroundColor),
    "rgb(26, 34, 49)",
  );
  await click(".cat-theme");
  await click(".cat-api");
  await $(".cat-contract").waitFor();
  assert.match(await $(".cat-contract").innerText(), /update:modelValue/);
  await fits();
  await click(".cat-source");
  // 只替换当前测试页的写入方法，避免覆盖用户剪贴板。
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (code) => {
          window.sampleText = code;
        },
      },
    });
  });
  await click(".cat-copy");
  await $(".cat-message").filter({ hasText: "已复制" }).waitFor();
  assert.equal(await p.evaluate(() => window.sampleText), await $(".cat-code").innerText());
  await p.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error("denied");
    };
  });
  await click(".cat-copy");
  await $(".cat-message").filter({ hasText: "复制失败" }).waitFor();
  if (width === 1440 || width === 390) {
    const dir = kind === "vue" ? "apps/vue/src/catalog" : "apps/uni/src/pages/catalog";
    for (const name of Object.keys(expected)) {
      setStage("catalog:component:" + name);
      await openMenu();
      await press(
        $(".cat-item").filter({ hasText: new RegExp("(^|[^A-Za-z])" + name.slice(2) + "$") }),
      );
      await $(".cat-name").filter({ hasText: name }).waitFor();
      await $(".cat-live .demo-stack").waitFor();
      const code = readFileSync(dir + "/Demo" + name.slice(2) + ".vue", "utf8").trim();
      assert.equal(await $(".cat-code").innerText(), code, name);
        assert(code.includes("@vunojs-ui/" + kind));
      assert(code.includes("<" + name + " "));
      assert((await $(".cat-tips").innerText()).includes("常见错误"));
      await checkFoundation(p, name, width);
      await checkExpanded(p, name, kind);
      await checkBehavior(p, name);
      await checkMomentsExtra(p, name, width);
      if (name === "HnButton") {
        await click(".cat-live .hx-primary");
        await $(".cat-live").filter({ hasText: "已点击 1 次" }).waitFor();
      }
      if (name === "HnTable") {
        await click(".cat-live .hx-pick");
        await $(".cat-live").filter({ hasText: "已选 1 项" }).waitFor();
      }
      await click(".cat-api");
      await $(".cat-contract .cat-key").first().waitFor();
      assert.match(await $(".cat-contract").innerText(), /插槽/);
      if (name === "HnCard") assert.match(await $(".cat-contract").innerText(), /actions/);
      await fits();
      await click(".cat-source");
    }
  }
  await click(".cat-back");
  await p.locator(".lab-catalog").waitFor();
  await p.locator(".catalog").waitFor({ state: "hidden" });
}
