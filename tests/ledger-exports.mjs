// VUNO-ARCH-501 回归：账本模块导出解析器自测 + 真实源码/声明双向比对。
// 运行：node tests/ledger-exports.mjs（已加入 lab `pnpm run verify`）。
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  collectDeclarationValueExports,
  collectSourceValueExports,
  compareValueExports,
} from "../build/ledger-exports.mjs";

// 1) 多行命名导出：整段多行、单行多名称。
assert.deepEqual(
  collectSourceValueExports(
    [
      'export {',
      "  foo,",
      "  bar,",
      "} from \"./util\";",
      'export { alpha, beta, gamma } from "./data";',
      "",
    ].join("\n"),
  ),
  ["alpha", "bar", "beta", "foo", "gamma"],
);

// 2) 重命名：导出名取本地别名，忽略原名称。
assert.deepEqual(
  collectSourceValueExports('export { valid as isValidDate, raw as cooked } from "./dates";'),
  ["cooked", "isValidDate"],
);

// 3) 纯类型导出：整条 type-only 与逐项 type 修饰符都过滤。
assert.deepEqual(
  collectSourceValueExports(
    [
      'export type { MotionIconDefinition, MotionIconName } from "./motion-icons";',
      'export { type IconGroupId, type IconName } from "./icons";',
      "",
    ].join("\n"),
  ),
  [],
);

// 4) 混合导出：值项保留，类型项丢弃。
assert.deepEqual(
  collectSourceValueExports(
    'export { type MotionIconGroupId, motionIconCatalog, motionIconGroups as groups } from "./motion-icons";',
  ),
  ["groups", "motionIconCatalog"],
);

// 5) 组件导出排除：SFC default 再导出与本地组件别名都不进入模块账本。
assert.deepEqual(
  collectSourceValueExports(
    [
      'export { default as HnButton } from "./HnButton.vue";',
      'import HnSelectSfc from "./HnSelect.vue";',
      "export const HnSelect = HnSelectSfc;",
      'export { usePagination } from "./pagination";',
      "",
    ].join("\n"),
  ),
  ["usePagination"],
);

// 6) Vue 声明口径：`export declare const HnSelect` 是组件别名应排除；值导出与 type-only 规则一致。
assert.deepEqual(
  collectDeclarationValueExports(
    [
      'export { default as HnButton } from "./HnButton.vue";',
      "export declare const HnSelect: HnSelectComponent;",
      'export { usePagination } from "./pagination";',
      'export { motionIconCatalog, motionIconGroups, motionIconNames } from "./motion-icons";',
      'export type { MotionIconDefinition, MotionIconName } from "./motion-icons";',
      "export declare function useTask(): void;",
      "",
    ].join("\n"),
  ),
  ["motionIconCatalog", "motionIconGroups", "motionIconNames", "usePagination", "useTask"],
);

// 7) 双向差集：源码有而声明缺失、声明有而源码缺失都能定位。
{
  const diff = compareValueExports(["a", "b", "missingInDeclaration"], ["a", "b", "extraInDeclaration"]);
  assert.deepEqual(diff.missingInDeclaration, ["missingInDeclaration"]);
  assert.deepEqual(diff.extraInDeclaration, ["extraInDeclaration"]);
  assert.deepEqual(diff.source, ["a", "b", "missingInDeclaration"]);
  assert.deepEqual(diff.declaration, ["a", "b", "extraInDeclaration"]);
}

// 8) 真实源码 index.ts：17 个模块值导出，含三个动效图标数据导出与 4 个图标注册 API。
const sourceText = readFileSync("packages/components/index.ts", "utf8");
const sourceExports = collectSourceValueExports(sourceText);
const expected = [
  "allowed",
  "chinaRegions",
  "iconCatalog",
  "iconGroups",
  "iconNames",
  "installH5A11y",
  "isValidDate",
  "motionIconCatalog",
  "motionIconGroups",
  "motionIconNames",
  "registerIconAliases",
  "registerIcons",
  "resetIcons",
  "unregisterIcons",
  "useForm",
  "usePagination",
  "useTask",
];
assert.deepEqual(
  sourceExports,
  expected,
  "index.ts 模块值导出应为 17 个（含 motionIcon* 三项与 4 个图标注册 API）",
);
assert.equal(sourceExports.length, 17);

// 9) 真实 Vue 声明：优先 dist/vue/index.d.ts，其次 vue-tsc 输出 .cache/types/index.d.ts。
const declarationPath = ["dist/vue/index.d.ts", ".cache/types/index.d.ts"].find((path) => existsSync(path));
assert(
  declarationPath,
  "缺少 Vue 声明（dist/vue/index.d.ts 或 .cache/types/index.d.ts）；先运行 pnpm run build",
);
const declarationExports = collectDeclarationValueExports(readFileSync(declarationPath, "utf8"));
const realDiff = compareValueExports(sourceExports, declarationExports);
assert.deepEqual(
  realDiff.missingInDeclaration,
  [],
  "Vue 声明缺少 index.ts 已导出的模块值：" + realDiff.missingInDeclaration.join(", "),
);
assert.deepEqual(
  realDiff.extraInDeclaration,
  [],
  "Vue 声明存在 index.ts 未导出的模块值：" + realDiff.extraInDeclaration.join(", "),
);
assert.deepEqual(declarationExports, sourceExports);

console.log(
  "ledger-exports ok: " + sourceExports.length + " module value exports match " + declarationPath,
);
