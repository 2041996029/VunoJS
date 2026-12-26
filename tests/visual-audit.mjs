import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const id = process.argv[2],
  kind = process.argv[3] || "vue";
assert(/^[a-z0-9-]+$/.test(id) && ["vue", "uni"].includes(kind));
const out = "reports/" + id;
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
const errs = [];
const names = Object.keys(JSON.parse(readFileSync("tests/expected.json")));
const url =
  kind === "vue" ? "http://127.0.0.1:4316/#/catalog" : "http://127.0.0.1:4317/#/pages/catalog/Catalog";
async function run(width) {
  const p = await b.newPage({ viewport: { width, height: 960 }, reducedMotion: "reduce" });
  p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(url);
  await p.locator(".cat-item").first().waitFor({ state: "attached" });
  const rows = [];
  const images = [];
  for (const name of names) {
    await p
      .locator(".cat-item")
      .evaluateAll(
        (els, n) => els.find((x) => x.querySelector(".cat-en").textContent === n).click(),
        name.slice(2),
      );
    await p.waitForFunction((n) => document.querySelector(".cat-name")?.textContent === n, name);
    const root = p.locator(".catalog-sample");
    await root.waitFor({ state: "attached" });
    await p.waitForTimeout(55);
    const data = await root.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const overflow = [...el.querySelectorAll("*")]
        .filter((c) => {
          const box = c.getBoundingClientRect();
          return box.width && box.right > r.right + 2 && !c.closest(".hx-notices,.hx-shade,.hx-top");
        })
        .map((c) => c.className)
        .slice(0, 4);
      return {
        width: r.width,
        height: r.height,
        overflow,
        scroll: document.documentElement.scrollWidth,
      };
    });
    rows.push({ name, ...data });
    if (data.overflow.length) errs.push(name + " sample overflow: " + data.overflow.join(","));
    if (data.scroll > width + 1) errs.push(name + " page overflow");
    const capture = name === "HnNotification" ? p.locator(".hx-notice").first() : root;
    const img = await capture.screenshot({ animations: "disabled", timeout: 5000 });
    writeFileSync(out + "/" + width + "-" + name + ".png", img);
    images.push([name, img.toString("base64")]);
  }
  writeFileSync(out + "/" + width + ".json", JSON.stringify(rows, null, 2));
  console.log(
    width,
    rows.length,
    rows.filter((x) => x.overflow.length).map((x) => x.name),
  );
  await p.close();
  const sheet = await b.newPage({ viewport: { width: 1320, height: 760 } });
  for (let i = 0; i < images.length; i += 24) {
    await sheet.setContent(
      '<body style="background:#dde3ef;display:grid;gap:5px;grid-template-columns:repeat(4,1fr);margin:5px">' +
        images
          .slice(i, i + 24)
          .map(
            ([n, img]) =>
              '<div style="background:white;padding:5px;font:13px Arial"><b>' +
              n +
              '</b><img style="object-fit:contain;width:100%;height:124px;display:block" src="data:image/png;base64,' +
              img +
              '"></div>',
          )
          .join(""),
    );
    await sheet.screenshot({ path: out + "/" + width + "-sheet" + i + ".png", fullPage: true });
  }
  await sheet.close();
}
try {
  await Promise.all([run(1920), run(390)]);
  assert.deepEqual(errs, []);
} finally {
  await b.close();
}
