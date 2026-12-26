// UI-56 · 自研图标数据守卫：210 个图形全部来自 lab/build/icon-paths.mjs（从零设计），
// 无第三方图标数据/署名/许可；结构、标签、唯一性与生成物保持同步。
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { groups, icons, aliases } from "../build/icon-manifest.mjs";
import { iconBodies } from "../build/icon-paths.mjs";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(resolve(lab, p), "utf8");
const names = groups.flatMap((g) => icons[g.id].map(([name]) => name));
assert.equal(groups.length, 8, "icon groups");
assert.equal(names.length, 210, "canonical icons");
assert.equal(new Set(names).size, 210, "canonical names unique");
assert.equal(Object.keys(aliases).length, 21, "aliases");
assert.equal(Object.keys(iconBodies).length, 210, "self-designed bodies");
assert.deepEqual(Object.keys(iconBodies).sort(), [...names].sort(), "bodies match manifest");

const ALLOWED_TAGS = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse"]);
const ALLOWED_ATTRS = new Set(["d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "x1", "y1", "x2", "y2", "points", "fill", "stroke"]);
const TAG = /<([a-z]+)((?:\s+[a-z][a-z0-9-]*="[^"]*")*)\s*\/>/g;
const ATTR = /([a-z][a-z0-9-]*)="([^"]*)"/g;
const seen = new Map();
for (const name of names) {
  const body = String(iconBodies[name] || "").replace(/\s+/g, " ").trim();
  assert(body.length >= 18, name + " body too short");
  assert.equal(body.replace(TAG, "").trim(), "", name + " only self-closing vector primitives allowed");
  assert(!/<\s*(?:script|style|image|use|g|defs|text|svg|foreignObject)\b|on[a-z]+\s*=|href\s*=|transform\s*=|id\s*=|class\s*=|style\s*=/i.test(body), name + " disallowed markup");
  let count = 0;
  for (const m of body.matchAll(TAG)) {
    count++;
    assert(ALLOWED_TAGS.has(m[1]), name + " tag " + m[1]);
    for (const a of m[2].matchAll(ATTR)) {
      assert(ALLOWED_ATTRS.has(a[1]), name + " attr " + a[1]);
      if (a[1] === "fill") assert.equal(a[2], "black", name + " fill only black accent");
      if (a[1] === "stroke") assert.equal(a[2], "none", name + " stroke only none accent");
    }
  }
  assert(count >= 1 && count <= 7, name + " primitive count " + count);
  assert(!seen.has(body), "duplicate icon geometry: " + seen.get(body) + " / " + name);
  seen.set(body, name);
}

const generated = read("packages/components/icons.ts");
assert.match(generated, /Vuno 自研原创/, "generated header states original icons");
assert(!/lucide|feather/i.test(generated), "generated icons.ts must not mention third-party icon sources");
assert(!/icon data · Lucide/i.test(generated), "old source header removed");
assert.equal((generated.match(/^  "[a-z0-9-]+": `</gm) || []).length, 210, "generated icon bodies count");
for (const name of names) assert(generated.includes('"' + name + '": `' + iconBodies[name].replace(/\s+/g, " ").trim() + '`'), name + " generated body in sync");
assert.equal([...generated.matchAll(/aliases: \[/g)].length, 21, "catalog aliases recorded");

// 当前交付面不得再出现 Lucide / Feather 署名；历史调研/变更记录可以保留（明确标注为已被 UI-56 撤销）。
const currentFiles = [
  "build/icons.mjs",
  "build/icon-manifest.mjs",
  "build/icon-paths.mjs",
  "packages/components/HnIcon.vue",
  "packages/components/icons.ts",
  "THIRD_PARTY_NOTICES.md",
  "example/foundation.mjs",
  "apps/vue/src/catalog/DemoIcon.vue",
  "apps/vue/src/catalog/entries.ts",
  "apps/uni/src/pages/catalog/DemoIcon.vue",
  "apps/uni/src/pages/catalog/entries.ts",
  "apps/vue/website/Icons.vue",
  "apps/vue/website/Home.vue",
  "apps/vue/website/data.js",
  "apps/vue/website/build.mjs",
  "apps/vue/website/verify.mjs",
  "README.md",
  "../README.md",
  "../SOURCES.md",
  "../docs/components.md",
  "repository/README.md",
];
// 维护者工作区有 docs/website/SOURCES；公开 main 只有 lab 自有源码与根 README/CHANGELOG。
// 当前交付面的核心文件必须存在；仅工作区维护文档/官网源码在公开源码模式允许缺席。
const optional = (file) =>
  file.startsWith("apps/vue/website/") ||
  ["README.md", "../README.md", "../SOURCES.md", "../docs/components.md", "repository/README.md"].includes(file);
let scanned = 0;
for (const file of currentFiles) {
  if (!existsSync(resolve(lab, file))) {
    assert(optional(file), "missing current icon surface: " + file);
    continue;
  }
  const text = read(file);
  scanned++;
  assert(!/lucide|feather/i.test(text), file + " still mentions a third-party icon source");
}
assert(scanned >= 10, "expected to scan current icon surfaces; got " + scanned);
const notices = read("THIRD_PARTY_NOTICES.md");
assert.match(notices, /自研/, "notices state self-developed icons");
assert.match(notices, /210/, "notices state 210 icons");

console.log("Vuno original icons: 210 self-designed bodies / 8 groups / 21 aliases / 231 names; no third-party icon attribution in current surfaces");
