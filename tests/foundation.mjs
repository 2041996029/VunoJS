import assert from "node:assert/strict";
export async function checkFoundation(p, name, width) {
  const live = p.locator(".cat-live");
  const el = (s) => live.locator(s);
  const narrow = width < 760;
  switch (name) {
    case "HnIcon":
      assert.equal(await el(".hx-icon").count(), 30);
      assert.equal(
        await el('[aria-label="搜索"]')
          .first()
          .evaluate((e) => e.getBoundingClientRect().width),
        28,
      );
      break;
    case "HnTypography":
      await el(".hx-inline").click();
      await el(".hx-inline").filter({ hasText: "收起" }).waitFor();
      await el(".hx-inline").click();
      break;
    case "HnLink":
      assert(
        await el(".hx-hyperlink")
          .last()
          .evaluate((e) => e.hasAttribute("disabled") || !!e.querySelector("[disabled]")),
      );
      break;
    case "HnDivider":
      assert.equal(await el(".hx-divider").count(), 2);
      break;
    case "HnSpace":
      assert.equal(await el(".hx-space").evaluate((e) => getComputedStyle(e).gap), "12px");
      break;
    case "HnGrid":
      await p.waitForFunction(
        (n) =>
          getComputedStyle(document.querySelector(".cat-live .hx-grid")).gridTemplateColumns.split(
            " ",
          ).length === n,
        narrow ? 1 : 3,
      );
      break;
    case "HnContainer":
      assert((await el(".hx-container").boundingBox()).width <= 460);
      break;
    case "HnCard":
      assert.match(await el(".hx-panel").innerText(), /草稿/);
      break;
    case "HnResponsive":
      await live.filter({ hasText: narrow ? "紧凑模式" : "宽屏模式" }).waitFor();
      break;
    case "HnSidebar":
      await el(".hx-btn").first().click();
      await el(".hx-side-body").waitFor();
      if (narrow) await p.keyboard.press("Escape");
      else await el(".hx-btn").first().click();
      await el(".hx-side-body").waitFor({ state: "hidden" });
      break;
    case "HnSplitter":
      await el(".hx-split-grip").press("ArrowRight");
      await live.filter({ hasText: "40%" }).waitFor();
      await el(".hx-btn").first().click();
      await el(".hx-split-pane").first().waitFor({ state: "hidden" });
      await el(".hx-btn").last().click();
      await live.filter({ hasText: "50%" }).waitFor();
      const handle = el(".hx-split-grip");
      await handle.scrollIntoViewIfNeeded();
      const rect = await handle.boundingBox();
      await p.mouse.move(rect.x + 10, rect.y + 10);
      await p.mouse.down();
      await p.mouse.move(rect.x + 54, rect.y + 10);
      await p.mouse.up();
      await p.waitForFunction(
        () => Number(document.querySelector(".hx-split-grip").getAttribute("aria-valuenow")) > 50,
      );
      break;
  }
}
