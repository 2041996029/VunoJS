import ts from "typescript";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

const source = new URL("../packages/components/", import.meta.url);
export const entry = readFileSync(new URL("index.ts", source), "utf8");

// 以公开入口的实际导出为准，不从目录自动发布组件。
export function readComponents(code) {
  const file = ts.createSourceFile("index.ts", code, ts.ScriptTarget.Latest);
  const names = new Set();
  for (const node of file.statements) {
    if (!ts.isExportDeclaration(node)) continue;
    const path = node.moduleSpecifier?.text;
    if (!path?.endsWith(".vue")) continue;
    const clause = node.exportClause;
    assert(!node.isTypeOnly && clause && ts.isNamedExports(clause), "组件需要具名导出 " + path);
    for (const item of clause.elements) {
      const name = item.name.text;
      assert(
        !item.isTypeOnly && item.propertyName?.text === "default" && /^Hn[A-Z]\w*$/.test(name),
        "无效组件导出 " + name,
      );
      assert.equal(path, "./" + name + ".vue", "组件路径不符 " + name);
      assert(!names.has(name), "重复导出 " + name);
      names.add(name);
    }
  }
  const files = readdirSync(source).filter((name) => name.endsWith(".vue"));
  assert(files.length, "没有组件源码");
  for (const file of files) assert(names.has(file.slice(0, -4)), "缺少导出 " + file);
  for (const name of names) assert(files.includes(name + ".vue"), "缺少源码 " + name);
  return [...names];
}

export const components = readComponents(entry);
