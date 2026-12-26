// UI-56 · 从 Vuno 自研图标路径库生成 HnIcon 数据。
// 全部 210 个图形均在 lab/build/icon-paths.mjs 中从零设计；不读取/不包含任何第三方图标数据。
// 用法：node build/icons.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { groups, icons, aliases } from "./icon-manifest.mjs";
import { iconBodies as sourceBodies } from "./icon-paths.mjs";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const oldNames = [
  "add", "check", "close", "search", "right", "left", "star",
  "home", "user", "users", "settings", "menu", "more", "download", "upload", "calendar", "clock",
  "trash", "edit", "info", "warning", "success", "error", "heart", "bell", "mail", "lock", "eye",
  "refresh", "filter", "external", "link", "folder", "file", "image", "play", "pause", "save", "share",
  "plus", "minus", "arrow-up", "arrow-down", "arrow-left", "arrow-right", "chevron-up", "chevron-down",
  "shield", "help", "message", "send", "tag", "grid", "list", "code", "phone", "moon", "sun", "key",
  "chart", "panel", "desktop", "copy",
];
assert.equal(oldNames.length, 63, "旧名称清单应为 63 个");

const ALLOWED_TAGS = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse"]);
const ALLOWED_ATTRS = new Set(["d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "x1", "y1", "x2", "y2", "points", "fill", "stroke"]);
const TAG = /<([a-z]+)((?:\s+[a-z][a-z0-9-]*="[^"]*")*)\s*\/>/g;
const ATTR = /([a-z][a-z0-9-]*)="([^"]*)"/g;

function readBody(name) {
  const raw = sourceBodies[name];
  assert.equal(typeof raw, "string", "缺少自研图标路径：" + name);
  const body = raw.replace(/\s+/g, " ").trim();
  assert(body.length >= 18, name + " 路径过短");
  assert(!body.includes("`") && !body.includes("${"), name + " 含模板字面量字符");
  assert(!/<(?:script|style|foreignObject|image|use|g|defs|text|svg|mask|clipPath|filter|linearGradient)\b|on[a-z]+\s*=|href\s*=|transform\s*=|id\s*=|class\s*=|style\s*=/i.test(body), name + " 含禁用内容");
  const residue = body.replace(TAG, "").trim();
  assert.equal(residue, "", name + " 仅允许自闭合的 SVG 图元");
  let count = 0;
  let filled = false;
  for (const match of body.matchAll(TAG)) {
    count++;
    const tag = match[1];
    assert(ALLOWED_TAGS.has(tag), name + " 含未允许标签：" + tag);
    const attrs = new Map();
    for (const a of match[2].matchAll(ATTR)) {
      const k = a[1];
      const v = a[2];
      assert(ALLOWED_ATTRS.has(k), name + " 含未允许属性：" + k);
      assert(!attrs.has(k), name + " 重复属性：" + k);
      assert(!/[<>]/.test(v), name + " 属性值含非法字符");
      attrs.set(k, v);
    }
    if (attrs.has("fill")) {
      assert.equal(attrs.get("fill"), "black", name + " 仅允许 fill=black 的实心小点");
      assert.equal(attrs.get("stroke"), "none", name + " 实心点需同时 stroke=none");
      filled = true;
    }
    if (attrs.has("stroke")) assert.equal(attrs.get("stroke"), "none", name + " 仅允许 stroke=none（实心点）");
    assert(attrs.has("d") || attrs.has("points") || attrs.has("cx") || attrs.has("x") || attrs.has("x1"), name + " 图元缺少几何属性");
  }
  assert(count >= 1 && count <= 7, name + " 图元数量应在 1–7 个（实际 " + count + "）");
  return body;
}

const catalog = [];
const canonical = new Set();
for (const group of groups) {
  for (const [name, label] of icons[group.id]) {
    assert(!canonical.has(name), "重复图标：" + name);
    canonical.add(name);
    catalog.push({ name, label, group: group.id });
  }
}
const aliasOf = new Map();
for (const [alias, target] of Object.entries(aliases)) {
  assert(canonical.has(target), "别名目标不在清单中：" + alias + " → " + target);
  assert(!canonical.has(alias), "别名与正式名称重复：" + alias);
  assert(!aliasOf.has(alias), "重复别名：" + alias);
  aliasOf.set(alias, target);
  const entry = catalog.find((icon) => icon.name === target);
  (entry.aliases ||= []).push(alias);
}
for (const old of oldNames) assert(canonical.has(old) || aliasOf.has(old), "旧名称未兼容：" + old);
const allNames = [...catalog.map((icon) => icon.name), ...aliasOf.keys()];
assert.equal(catalog.length, 210, "自研图标应为 210 个");
assert.equal(aliasOf.size, 21, "旧名称别名应为 21 个");
assert.equal(Object.keys(sourceBodies).length, catalog.length, "自研路径数量与清单不一致");
for (const name of Object.keys(sourceBodies)) assert(canonical.has(name), "自研路径含清单外名称：" + name);

const bodies = Object.fromEntries(catalog.map((icon) => [icon.name, readBody(icon.name)]));
const seen = new Map();
for (const [name, body] of Object.entries(bodies)) {
  assert(!seen.has(body), "重复的自研图形：" + seen.get(body) + " = " + name);
  seen.set(body, name);
}
const q = JSON.stringify;
const union = (names) => names.map((name, i) => "  | " + q(name) + (i === names.length - 1 ? ";" : "")).join("\n");

const out = [];
out.push("// 此文件由 lab/build/icons.mjs 依据 lab/build/icon-manifest.mjs 与 lab/build/icon-paths.mjs 生成；请勿手改图标路径。");
out.push("// UI-56：全部 210 个图标均为 Vuno 自研原创线稿（从零绘制）；不包含任何第三方图标数据或许可。");
out.push("// HnIcon 以 SVG mask + currentColor 渲染；旧名称通过 iconAliases 兼容。");
out.push("");
out.push("export type IconGroupId = " + groups.map((group) => q(group.id)).join(" | ") + ";");
out.push("export type IconName =");
out.push(union(allNames));
out.push("");
out.push("export interface IconDefinition {");
out.push("  name: IconName;");
out.push("  label: string;");
out.push("  group: IconGroupId;");
out.push("  aliases?: readonly IconName[];");
out.push("}");
out.push("");
out.push("export const iconGroups: readonly { id: IconGroupId; label: string }[] = [");
for (const group of groups) out.push("  { id: " + q(group.id) + ", label: " + q(group.label) + " },");
out.push("];");
out.push("");
out.push("export const iconCatalog: readonly IconDefinition[] = [");
for (const icon of catalog) {
  const aliasesPart = icon.aliases ? ", aliases: [" + icon.aliases.map((a) => q(a)).join(", ") + "]" : "";
  out.push("  { name: " + q(icon.name) + ", label: " + q(icon.label) + ", group: " + q(icon.group) + aliasesPart + " },");
}
out.push("];");
out.push("");
out.push("// 旧名称到 Vuno 正式名称的映射；新增图标时不要复用旧名称。");
out.push("export const iconAliases: Readonly<Record<string, IconName>> = {");
for (const [alias, target] of aliasOf) out.push("  " + q(alias) + ": " + q(target) + ",");
out.push("};");
out.push("");
out.push("// 仅保存 SVG 内部图元，全部为 Vuno 自研原创；渲染时统一补 viewBox、描边与 currentColor。");
out.push("export const iconBodies: Readonly<Record<string, string>> = {");
for (const icon of catalog) out.push("  " + q(icon.name) + ": `" + bodies[icon.name] + "`,");
out.push("};");
out.push("");
out.push("export const iconNames: readonly IconName[] = [");
out.push("  ...iconCatalog.map((icon) => icon.name),");
out.push("  ...(Object.keys(iconAliases) as IconName[]),");
out.push("];");
out.push("");
writeFileSync(resolve(lab, "packages/components/icons.ts"), out.join("\n"));
console.log("Vuno original icons:", catalog.length, "icons /", aliasOf.size, "aliases /", allNames.length, "names;", groups.length, "groups;", (out.join("\n").length / 1024).toFixed(1), "kB; 0 third-party icon data");
