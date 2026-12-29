import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";

const browser = await chromium.launch({
  channel: process.env.HN_BROWSER || "chrome",
  ignoreDefaultArgs: ["--hide-scrollbars"],
});
const site = process.argv[2];
const paths = JSON.parse(readFileSync("apps/uni/src/pages.json", "utf8")).pages;
const vue = paths
  .map(({ path }) => path.split("/").at(-1).toLowerCase())
  .map((name) => (name === "index" ? "" : name));
async function inspect(page, selector) {
  const node = page.locator(selector).first();
  await node.waitFor({ state: "attached" });
  const widths = await page.evaluate((target) => {
    const elements = [
      document.documentElement,
      document.body,
      document.querySelector(target),
    ];
    return elements.map(
      (el) => getComputedStyle(el, "::-webkit-scrollbar").width,
    );
  }, selector);
  assert.deepEqual(widths, ["0px", "0px", "0px"], page.url());
  assert.equal(
    await page.evaluate(
      () => innerWidth - document.documentElement.clientWidth,
    ),
    0,
    page.url(),
  );
}
async function check(base, routes) {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
  });
  try {
    for (const route of routes) {
      await page.goto("about:blank");
      await page.goto(base + route);
      await page.waitForFunction(() =>
        [...document.querySelectorAll(".hx-root")].some(
          (el) => el.offsetHeight > 0,
        ),
      );
      await inspect(page, ".hx-root");
    }
    await page.goto("about:blank");
    await page.goto(
      base +
        routes.find(
          (route) => route.endsWith("admin") || route.endsWith("Admin"),
        ),
    );
    await inspect(page, ".va-add");
    await page.mouse.move(800, 480);
    await page.mouse.wheel(0, 360);
    await page.waitForFunction(() => scrollY > 0);
    await page.keyboard.press("Home");
    await page.waitForFunction(() => scrollY === 0);
    await page.keyboard.press("PageDown");
    await page.waitForFunction(() => scrollY > 0);
    await page.goto("about:blank");
    await page.goto(
      base + routes.find((route) => route.toLowerCase().endsWith("catalog")),
    );
    await inspect(page, ".cat-nav");
    await page.locator(".cat-nav").hover();
    await page.mouse.wheel(0, 480);
    await page.waitForFunction(
      () => document.querySelector(".cat-nav").scrollTop > 0,
    );
    console.log(base, routes.length, "routes, wheel, keyboard, catalog passed");
  } finally {
    await page.close();
  }
}
try {
  if (site) {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 768 },
    });
    for (const route of [
      "",
      "guide/",
      "components/",
      "components/select/",
      "examples/",
    ]) {
      await page.goto(site + route);
      await inspect(
        page,
        route.startsWith("components/") && route !== "components/" ? ".library aside" : "body",
      );
    }
    await page.close();
    console.log("Site and documentation navigation passed");
    await check(site + "examples/live/#/admin", vue);
  } else {
    await check("http://127.0.0.1:4316/#/", vue);
    await check(
      "http://127.0.0.1:4317/#/",
      paths.map((x) => x.path),
    );
  }
} finally {
  await browser.close();
}
