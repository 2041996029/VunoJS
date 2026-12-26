import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const classic = process.argv.includes("--scrollbars");
const browser = await chromium.launch({
  channel: process.env.HN_BROWSER || "chrome",
  ignoreDefaultArgs: classic ? ["--hide-scrollbars"] : [],
});
const out = classic ? "reports/panel-layout-scrollbars" : "reports/panel-layout";
mkdirSync(out, { recursive: true });
const errors = [];
async function run(kind, width) {
  const page = await browser.newPage({ viewport: { width, height: 912 }, hasTouch: width < 760 });
  page.setDefaultTimeout(4500);
  page.on("pageerror", (e) => errors.push(e.message));
  const el = (s) => page.locator(s).first();
  const box = async (s) => el(s).boundingBox();
  // 传统滚动条占据视口的一部分，打开前记录实际可用宽度，不能用弹层自身反推。
  const contentWidth = () => page.evaluate(() => document.documentElement.clientWidth);
  await page.goto(
    kind === "vue" ? "http://127.0.0.1:4316/#/catalog" : "http://127.0.0.1:4317/#/pages/catalog/Catalog",
  );
  await el(".cat-item").waitFor({ state: "attached" });
  const choose = async (name) => {
    await page.locator(".cat-en").evaluateAll(
      (list, n) =>
        list
          .find((x) => x.textContent === n)
          .closest(".cat-item")
          .click(),
      name,
    );
    await page.waitForFunction(
      (n) => document.querySelector(".cat-name")?.textContent === "Hn" + n,
      name,
    );
    await el(".demo-stack").waitFor();
  };
  async function check(name, condition) {
    if (!condition) errors.push([kind, width, name]);
  }
  const click = async (s) => (width < 760 ? el(s).tap() : el(s).click());
  const shot = async (name) => {
    if ([1920, 390].includes(width))
      await page.screenshot({ path: out + "/" + kind + "-" + width + "-" + name + ".png" });
  };
  for (const name of ["Radio", "Checkbox"]) {
    await choose(name);
    const group = await box(".hx-options"),
      choice = await box(".hx-choice");
    await check(name, Math.abs(choice.width - group.width) < 1 && choice.height >= 44);
    await click(".hx-choice:not(.hx-checked)");
    await shot(name);
  }
  await choose("Steps");
  const steps = await page.locator(".hx-step").evaluateAll((list) =>
    list.map((el) => {
      const rect = el.getBoundingClientRect();
      return { x: rect.x, y: rect.y, color: getComputedStyle(el).color };
    }),
  );
  await check(
    "steps",
    steps.length === 3 &&
      steps[0].color !== steps[1].color &&
      steps.every((s) => (width < 760 ? s.x === steps[0].x : s.y === steps[0].y)),
  );
  await shot("Steps");
  await choose("Textarea");
  await check("textarea", (await box(".hx-area")).height >= 110);
  await shot("Textarea");
  for (const name of ["Select", "DatePicker"]) {
    await choose(name);
    const available = classic ? await contentWidth() : width;
    const before = await box(".hx-trigger");
    await click(".hx-trigger");
    const field = await box(".hx-trigger"),
      pane = await box(".hx-pane");
    assert.deepEqual(field, before, kind + " " + width + " " + name);
    await check(
      name,
      width >= 760
        ? Math.abs(pane.x - field.x) < 1 && Math.abs(pane.width - field.width) < 1
        : Math.abs(pane.width - available) < 1,
    );
    await shot(name);
    await click(".hx-cancel");
  }
  await choose("Select");
  await click(".hx-trigger");
  await el(".hx-search input,input.hx-search").fill("不存在");
  await el(".hx-no-results").waitFor();
  await click(".hx-cancel");
  await choose("Notification");
  await el(".hx-notice").waitFor();
  await check(
    "notification",
    await el(".hx-notices").evaluate(
      (n) =>
        getComputedStyle(n).boxShadow === "none" &&
        getComputedStyle(n.firstElementChild).boxShadow !== "none",
    ),
  );
  await shot("Notification");
  await click(".hx-notice .hx-dismiss");
  await click(".demo-stack .hx-btn");
  await el(".hx-notice").waitFor();
  await choose("Drawer");
  const right = classic ? await contentWidth() : width;
  await click(".demo-stack .hx-btn");
  const drawer = await box(".hx-drawer-sheet");
  await check(
    "drawer " + JSON.stringify(drawer),
    Math.abs(drawer.x + drawer.width - right) < 1 && drawer.y === 0 && drawer.height === 912,
  );
  await shot("Drawer");
  await click(".hx-drawer-body .hx-choice:nth-child(2)");
  await click(".hx-drawer-body .hx-btn");
  await page.getByText("负责人 · 林晓").first().waitFor();
  for (const name of ["Popup", "Dialog", "ActionSheet", "TimePicker", "Picker", "TreeSelect"]) {
    await choose(name);
    await click(".demo-stack .hx-btn");
    await el(".hx-shade").waitFor();
    await shot(name);
    await page.keyboard.press("Escape");
    await el(".hx-shade").waitFor({ state: "hidden" });
  }
  await choose("Image");
  await el(".hx-photo").waitFor();
  await el(".hx-picture").locator(".hx-image-placeholder").waitFor({state:"detached"});
  await check(
    "image",
    await el(".hx-picture").evaluate(
      (n) =>
        Math.abs(n.clientWidth / n.clientHeight - 2) < 0.03 && !n.querySelector(".hx-image-placeholder"),
    ),
  );
  await page.close();
  console.log(kind, width, "checked");
}
try {
  for (const width of [1920, 390, 760, 759, 320])
    await Promise.all(["vue", "uni"].map((kind) => run(kind, width)));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
