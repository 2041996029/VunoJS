// 组件 / 官网 / 模板的自动账本。默认同步仓库里的派生计数与 docs/ledger.md；
// `--check` 只校验不改写（pnpm run verify 用）。新增组件并补齐源码、示例、验收标签后，
// pnpm run build 或 pnpm run ledger 会把所有带 <!--ledger:*--> 标记的计数自动入账。
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import {
  collectDeclarationValueExports,
  collectSourceValueExports,
  compareValueExports,
} from "./ledger-exports.mjs";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const approve = process.argv.includes("--approve");
const problems = [];
const read = (path) => readFileSync(resolve(lab, path), "utf8");
const write = (path, text) => writeFileSync(resolve(lab, path), text);

// 公开源码仓库（GitHub main）只包含 lab 自有源码，不含维护者内部的 repository/files.json。
// 在公开源码模式直接跳过账本同步，让干净克隆可以按 README 正常 pnpm run build / verify。
if (!existsSync(resolve(lab, "repository/files.json"))) {
  console.log("ledger: public source without repository/files.json — skip internal ledger sync");
  process.exit(0);
}

const { components } = await import(pathToFileURL(resolve(lab, "build/registry.mjs")).href);
const { examples } = await import(pathToFileURL(resolve(lab, "example/catalog.mjs")).href);
const expected = JSON.parse(read("tests/expected.json"));
const files = JSON.parse(read("repository/files.json"));
const version = JSON.parse(read("package.json")).version;
// 官网在 v1.1.3 后改为配置驱动：栏目与模板的固定注册表位于 content/registry.mjs，
// 不再从 data.js 的静态数组解析；这里从注册表计数，避免误把展示配置当结构来源。
const { SECTIONS, TEMPLATE_REGISTRY } = await import(
  pathToFileURL(resolve(lab, "apps/vue/website/content/registry.mjs")).href
);
const indexSource = read("packages/components/index.ts");
// 组件之外的公开功能导出（工具、组合式函数、中国地区数据、动效图标数据等）也进入账本，
// 防止漏记。用 TypeScript AST 展开 NamedExports（多行 / 单行多名称 / 重命名 /
// type-only 过滤 / 混合导出），再与生成的 Vue 声明双向比对（VUNO-ARCH-501）。
const moduleExports = collectSourceValueExports(indexSource);
const declarationPath = ["dist/vue/index.d.ts", ".cache/types/index.d.ts"].find((path) =>
  existsSync(resolve(lab, path)),
);
let moduleExportDiff = null;
if (!declarationPath) {
  problems.push(
    "缺少 Vue 声明（dist/vue/index.d.ts 或 .cache/types/index.d.ts），无法双向核对模块导出；先运行 pnpm run build",
  );
} else {
  const declarationExports = collectDeclarationValueExports(read(declarationPath));
  moduleExportDiff = compareValueExports(moduleExports, declarationExports);
  if (moduleExportDiff.missingInDeclaration.length)
    problems.push(
      "Vue 声明缺少 index.ts 已导出的模块值: " + moduleExportDiff.missingInDeclaration.join(", "),
    );
  if (moduleExportDiff.extraInDeclaration.length)
    problems.push(
      "Vue 声明存在 index.ts 未导出的模块值: " + moduleExportDiff.extraInDeclaration.join(", "),
    );
}

assert.deepEqual(
  [...components].sort(),
  Object.keys(expected).sort(),
  "公开导出与独立验收清单不一致（先补 expected.json 再入账）",
);
assert.equal(examples.length, components.length, "组件中心示例数与导出数不一致");
assert.deepEqual(
  examples.map((item) => item.name).sort(),
  [...components].sort(),
  "组件中心示例名与导出名不一致（先补 example 定义再入账）",
);

const sections = SECTIONS.length;
const templateRoutes = TEMPLATE_REGISTRY.length;
const groups = {};
for (const item of examples) groups[item.group] = (groups[item.group] || 0) + 1;

// 公开文件清单边界（V05）：已登记的组件源码（components 列表中的 Hn*.vue）可在 build 中
// 自动补录；其他未领文件只进入待审，绝不自动扩成发布清单。人工审核后才用 --approve 写入。
const localOnly = new Set([
  "AGENTS.md",
  "README.md",
  "apps/AGENTS.md",
  "apps/vue/AGENTS.md",
  "apps/uni/AGENTS.md",
  "packages/AGENTS.md",
  "packages/components/AGENTS.md",
  "build/AGENTS.md",
  "tests/AGENTS.md",
  "example/AGENTS.md",
]);
const localTools = new Set(["build/candidate.mjs", "build/check-review.mjs"]);
const isGenerated = (file) =>
  (file.startsWith("apps/vue/src/") && !["apps/vue/src/main.js", "apps/vue/src/Shell.vue"].includes(file)) ||
  file.startsWith("apps/uni/src/pages/") ||
  file.endsWith("/src/favicon.js") ||
  file === "apps/uni/src/App.vue" ||
  file === "apps/vue/src/list.ts" ||
  file.startsWith("repository/");
function walk(rel) {
  const found = [];
  for (const entry of readdirSync(resolve(lab, rel || "."), { withFileTypes: true })) {
    const child = rel ? rel + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (["node_modules", ".cache", "artifacts", "dist", "reports", "test-results"].includes(entry.name)) continue;
      if (child === "apps/vue/website") continue;
      found.push(...walk(child));
    } else found.push(child);
  }
  return found;
}
const listed = new Set([
  ...Object.entries(files).flatMap(([dir, names]) =>
    names.split(" ").filter(Boolean).map((name) => (dir === "." ? name : dir + "/" + name)),
  ),
  "README.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "theme/theme.css",
]);
const uncovered = walk("")
  .filter((file) => !listed.has(file) && !localOnly.has(file) && !localTools.has(file) && !isGenerated(file))
  .sort();
const knownComponents = new Set(components.map((name) => "packages/components/" + name + ".vue"));
const autoApprove = uncovered.filter((file) => knownComponents.has(file));
const needsApproval = uncovered.filter((file) => !knownComponents.has(file));
function addToManifest(paths) {
  for (const rel of paths) {
    const slash = rel.lastIndexOf("/");
    const key = slash < 0 ? "." : rel.slice(0, slash);
    const name = slash < 0 ? rel : rel.slice(slash + 1);
    files[key] = files[key] ? files[key] + " " + name : name;
  }
}
if ((autoApprove.length || (approve && needsApproval.length)) && !check) {
  addToManifest([...autoApprove, ...(approve ? needsApproval : [])]);
  write("repository/files.json", JSON.stringify(files, null, 2) + "\n");
  console.log(
    "ledger: files.json +" +
      (autoApprove.length + (approve ? needsApproval.length : 0)) +
      "（" + [...autoApprove, ...(approve ? needsApproval : [])].join(", ") + "）",
  );
}
const pendingFiles = approve ? [] : needsApproval;
if (check) {
  if (autoApprove.length) problems.push("组件源码尚未入账（运行 pnpm run build）: " + autoApprove.join(", "));
  if (needsApproval.length)
    problems.push("待审文件未写入 files.json（审核后运行 pnpm run ledger:approve）: " + needsApproval.join(", "));
}
const manifestEntries = Object.values(files).reduce(
  (count, names) => count + names.split(" ").filter(Boolean).length,
  0,
);
const ledger = {
  generatedBy: "lab/build/ledger.mjs",
  version,
  components: components.length,
  docsPages: components.length + sections + 1,
  websiteSections: sections,
  templateRoutes,
  manifestEntries,
  pendingCount: pendingFiles.length,
  pendingFiles,
  moduleCount: moduleExports.length,
  moduleExports,
  moduleDeclaration: declarationPath || null,
  moduleExportDiff,
  componentGroups: groups,
  componentNames: examples.map((item) => item.name),
};
const ledgerJson = JSON.stringify(ledger, null, 2) + "\n";

const groupRows = Object.entries(groups)
  .map(([group, count]) => {
    const names = examples
      .filter((item) => item.group === group)
      .map((item) => "`" + item.name + "`")
      .join("、");
    return `| ${group} | ${count} | ${names} |`;
  })
  .join("\n");
const ledgerDoc = `# 组件与文档账本（自动生成）

> 由 \`pnpm run ledger\`（\`lab/build/ledger.mjs\`）从公开导出、独立验收清单、组件中心示例、官网数据与源码清单计算。**请勿手改本页和带 \`<!--ledger:*-->\` 标记的计数**；新增组件 / 模块后补齐源码、示例与验收标签，再运行 \`pnpm run ledger\`（\`pnpm run build\` 末尾也会自动同步）。
>
> 独立清单：[expected.json](../lab/tests/expected.json) · [组件中心示例](../lab/example/catalog.mjs) · [机器可读账本](../lab/repository/ledger.json) · [官网数据](../lab/apps/vue/website/data.js) · [源码清单](../lab/repository/files.json)

- 版本：\`${version}\`
- 组件：**${ledger.components}**
- 官网文档：**${ledger.docsPages}**（${ledger.components} 个组件页 + ${ledger.websiteSections} 个栏目页 + 首页 1）
- 页面模板：**${ledger.templateRoutes}**
- 官网栏目：${ledger.websiteSections}
- 公开文件清单条目：${ledger.manifestEntries}
- 待审文件：**${ledger.pendingCount}**${ledger.pendingCount ? "（未写入 files.json；人工审核后运行 `pnpm run ledger:approve`）" : ""}${ledger.pendingFiles.length ? "\n  - " + ledger.pendingFiles.map((f) => "`" + f + "`").join("\n  - ") : ""}
- 组件之外的公开模块导出：**${ledger.moduleCount}**（${ledger.moduleExports.map((name) => "`" + name + "`").join("、")}）

## 组件分组

| 分组 | 数量 | 组件 |
|---|---:|---|
${groupRows}

## 计数来源

- \`components\`：\`build/registry.mjs\` 的公开导出，必须与 \`expected.json\`、\`example/catalog.mjs\` 的三方名单逐项一致。
- \`docsPages\`：\`components + websiteSections + 1\`（组件文档页 + 官网栏目页 + 首页），官网 build/verify 直接读取本账本断言。
- \`templateRoutes\`：官网 \`content/registry.mjs\` 的模板注册表条目数；\`websiteSections\`：栏目注册表条目数。
- \`manifestEntries\`：\`repository/files.json\` 中列出的公开文件条目数（不含额外随发布携带的 README、CHANGELOG、CONTRIBUTING、theme/theme.css）。
- \`pendingFiles\`：未写入 \`files.json\` 的待审文件。只有已登记组件（\`components\` 中 \`Hn*.vue\`）会随 build 自动补录；其他未知文件保持待审，\`--check\` 会失败，审核后运行 \`pnpm run ledger:approve\` 才批准入清单。
- \`moduleExports\` / \`moduleCount\`：\`index.ts\` 中除 \`Hn*\` 组件之外、从 \`packages/components\` 模块导出的工具/组合式函数/数据（如 \`usePagination\`、\`chinaRegions\`）。新增模块导出自动进入账本，不占组件数。
- \`moduleExportDiff\`：由 \`build/ledger-exports.mjs\` 用 TypeScript AST 解析 \`index.ts\` 的命名值导出（展开多行、单行多名称、重命名，过滤 \`type-only\` 与 \`Hn*\` 组件），并与生成的 Vue 声明（\`dist/vue/index.d.ts\`，缺失时回退 \`.cache/types/index.d.ts\`）双向差集；任一侧缺项都会让 \`build\` / \`--check\` 失败。解析器自测见 \`tests/ledger-exports.mjs\`。
- \`componentGroups\` / \`componentNames\`：按组件中心示例的分组与顺序；新增时仍需人工确定标题、分类、示例与独立验收标签。

## 自动入账流程

1. 在 \`lab/packages/components/\` 写组件 / 数据模块，导出写入 \`index.ts\`。已登记组件的 \`Hn*.vue\` 会随 build 自动补入 \`files.json\`；其他新文件（数据模块、脚本等）只列为待审，审核后运行 \`pnpm run ledger:approve\`。
2. 在 \`example/catalog.mjs\`（或其分组文件）补演示，在 \`tests/expected.json\` 独立确认标签与验收范围。
3. 运行 \`pnpm run ledger\`（或直接 \`pnpm run build\`，末尾自动同步）：更新本页、\`repository/ledger.json\` 与所有带标记的文档计数。
4. \`pnpm run verify\` 先执行 \`build/ledger.mjs --check\`；漏 export / 示例 / 验收标签或仍有待审文件都会报错，不会悄悄扩大发布清单。
`;
/** 带标记的当前计数：只有这些位置会被自动改写。 */
const tokenFiles = [
  "../README.md",
  "../WEBSITE.md",
  "README.md",
  "repository/README.md",
  "../docs/STATUS.md",
  "../docs/directories.md",
  "../docs/testing.md",
];
const values = {
  components: ledger.components,
  docsPages: ledger.docsPages,
  templates: ledger.templateRoutes,
  groups: Object.keys(groups).length,
};
const tokenPattern = /<!--ledger:([A-Za-z]+)-->(\d+)<!--\/ledger:\1-->/g;
const next = {};
for (const file of tokenFiles) {
  const before = read(file);
  let seen = 0;
  const after = before.replace(tokenPattern, (all, key, raw) => {
    seen++;
    if (!(key in values)) {
      problems.push(file + ": 未知账本标记 " + key);
      return all;
    }
    if (String(values[key]) !== raw) {
      if (check) problems.push(file + ": " + key + " 标注 " + raw + "，应为 " + values[key]);
    }
    return "<!--ledger:" + key + "-->" + values[key] + "<!--/ledger:" + key + "-->";
  });
  if (!seen) problems.push(file + ": 没有 <!--ledger:*--> 标记");
  next[file] = after;
}
const previousLedger = existsLedger("repository/ledger.json") ? read("repository/ledger.json") : null;
if (previousLedger !== ledgerJson) {
  if (check) problems.push("repository/ledger.json 与当前源码不一致");
}
if ((existsLedger("../docs/ledger.md") ? read("../docs/ledger.md") : null) !== ledgerDoc) {
  if (check) problems.push("docs/ledger.md 与当前账本不一致");
}
if (problems.length) {
  for (const problem of problems) console.error("ledger: " + problem);
  console.error("ledger: 未通过。计数用 pnpm run ledger 自动同步；待审文件审核后用 pnpm run ledger:approve。");
  process.exitCode = 1;
} else if (check) {
  console.log(
    `ledger up to date: ${ledger.components} components, ${ledger.docsPages} docs, ${ledger.templateRoutes} templates, ${ledger.manifestEntries} manifest entries`,
  );
} else {
  write("repository/ledger.json", ledgerJson);
  write("../docs/ledger.md", ledgerDoc);
  for (const file of tokenFiles) write(file, next[file]);
  console.log(
    `ledger: ${ledger.components} components, ${ledger.docsPages} docs, ${ledger.templateRoutes} templates, ${ledger.manifestEntries} manifest entries 已入账`,
  );
  if (ledger.pendingCount)
    console.log(`ledger: 待审 ${ledger.pendingCount} 个文件未写入 files.json（审核后 pnpm run ledger:approve）`);
}

function existsLedger(path) {
  try {
    read(path);
    return true;
  } catch {
    return false;
  }
}
