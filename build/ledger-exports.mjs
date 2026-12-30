// 公开模块导出账本的解析与双向比对（VUNO-ARCH-501）。
// 用 TypeScript AST 展开 index.ts 的全部命名值导出：支持多行、单行多名称、重命名、
// type-only 过滤和混合导出；`Hn*` 组件（SFC 再导出与本地组件别名）不计入模块账本。
// 生成的 Vue 声明（dist/vue/index.d.ts）用同一套规则解析，与源码集合双向差集。
import ts from "typescript";

const COMPONENT_NAME = /^Hn[A-Z]/;
const COMPONENT_MODULE = /^\.\/Hn[A-Z]/;

function hasExportModifier(node) {
  return Boolean(node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword));
}

function moduleSpecifierOf(node) {
  return node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)
    ? node.moduleSpecifier.text
    : "";
}

function collectLocalDeclarations(statement, names) {
  if (ts.isVariableStatement(statement)) {
    for (const declaration of statement.declarationList.declarations)
      if (ts.isIdentifier(declaration.name) && !COMPONENT_NAME.test(declaration.name.text))
        names.add(declaration.name.text);
  } else if (
    (ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) &&
    statement.name &&
    !COMPONENT_NAME.test(statement.name.text)
  ) {
    names.add(statement.name.text);
  }
}

function collect(sourceText, fileName, scriptKind) {
  const file = ts.createSourceFile(
    fileName,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    scriptKind,
  );
  const names = new Set();
  for (const statement of file.statements) {
    if (ts.isExportDeclaration(statement)) {
      // `export type { A } from ...` 整条类型导出：全部跳过。
      if (statement.isTypeOnly) continue;
      const clause = statement.exportClause;
      if (!clause || !ts.isNamedExports(clause)) continue;
      // 组件 SFC 的 default 再导出不属于模块导出账本。
      if (COMPONENT_MODULE.test(moduleSpecifierOf(statement))) continue;
      for (const element of clause.elements) {
        // `export { type A, b }` 中的类型项单独过滤。
        if (element.isTypeOnly) continue;
        const name = element.name.text;
        if (COMPONENT_NAME.test(name)) continue;
        names.add(name);
      }
      continue;
    }
    if (hasExportModifier(statement)) collectLocalDeclarations(statement, names);
  }
  return [...names].sort();
}

/** 解析源码 index.ts 的命名值导出（排除 `Hn*` 组件与 type-only 项），返回排序后的名称数组。 */
export function collectSourceValueExports(sourceText, fileName = "index.ts") {
  return collect(sourceText, fileName, ts.ScriptKind.TS);
}

/** 解析生成的 Vue 声明文件，返回与源码同一口径的模块值导出名称数组。 */
export function collectDeclarationValueExports(sourceText, fileName = "index.d.ts") {
  return collect(sourceText, fileName, ts.ScriptKind.TS);
}

/**
 * 双向比对源码与声明（均应为排序后的名称数组）。
 * 返回两边的集合与各自缺失项；调用方据此报错，不静默取并集。
 */
export function compareValueExports(sourceNames, declarationNames) {
  const source = [...new Set(sourceNames)].sort();
  const declaration = [...new Set(declarationNames)].sort();
  const declared = new Set(declaration);
  const exported = new Set(source);
  return {
    source,
    declaration,
    missingInDeclaration: source.filter((name) => !declared.has(name)),
    extraInDeclaration: declaration.filter((name) => !exported.has(name)),
  };
}
