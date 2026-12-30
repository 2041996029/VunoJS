// VUNO-PERF-001 边界门禁：业务模板默认分页 ≤100 行；HnTable 仍是整表挂载（非虚拟行），
// 组件中心 HnTable 演示样本有界。运行：node tests/table-bounds.mjs（已加入 pnpm run verify）。
// 实测数据见 reports/table-perf.json 与 docs/performance.md；本脚本只守住"默认有界"。
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const MAX_ROWS = 100;
const bounds = [];
const files = readdirSync("example")
  .filter((name) => /\.(vue|ts)$/.test(name))
  .sort();
const sources = Object.fromEntries(
  files.map((name) => [name, readFileSync("example/" + name, "utf8")]),
);
for (const [name, text] of Object.entries(sources)) {
  for (const match of text.matchAll(/usePagination\([^,\n]+,\s*(\d+)\s*\)/g))
    bounds.push({ file: name, kind: "usePagination 初始每页条数", value: Number(match[1]) });
  for (const match of text.matchAll(/:page-size="(\d+)"/g))
    bounds.push({ file: name, kind: "模板静态 page-size", value: Number(match[1]) });
  for (const match of text.matchAll(/:sizes="\[([^\]]*)\]"/g))
    for (const raw of match[1].split(","))
      bounds.push({ file: name, kind: "分页可选 sizes", value: Number(raw.trim()) });
  for (const match of text.matchAll(/orderPageSize\s*=\s*ref\([^)]*?\?\?\s*(\d+)\s*\)/g))
    bounds.push({ file: name, kind: "Admin Pro 订单默认每页条数", value: Number(match[1]) });
  for (const match of text.matchAll(/customerPageSize\s*=\s*(\d+)/g))
    bounds.push({ file: name, kind: "Admin Pro 客户默认每页条数", value: Number(match[1]) });
  for (const match of text.matchAll(/orderPageSize\s*!==\s*(\d+)/g))
    bounds.push({ file: name, kind: "Admin Pro 可选每页条数", value: Number(match[1]) });
}
assert(bounds.length >= 8, "未找到足够的分页默认值，检查 example 模板是否改写了分页结构");
for (const item of bounds) {
  assert(Number.isFinite(item.value) && item.value >= 1, JSON.stringify(item));
  assert(
    item.value <= MAX_ROWS,
    item.file + " " + item.kind + " = " + item.value + "，超过业务模板默认分页上限 " + MAX_ROWS + " 行",
  );
}
// 模板文件必须仍然存在：避免通过删除示例绕过上限检查。
for (const required of ["Admin.vue", "AdminPro.vue", "Records.vue", "Project.vue", "admin-pro-model.ts"])
  assert(Object.hasOwn(sources, required), "缺少业务模板: " + required);

// HnTable 非虚拟行：模板直接按 rows 全量渲染；没有引入虚拟列表，也没有在组件内分页/截断。
const tableSource = readFileSync("packages/components/HnTable.vue", "utf8");
assert.match(tableSource, /v-for="row in rows"/, "HnTable 应直接遍历 rows 整表渲染");
assert.doesNotMatch(tableSource, /HnVirtualList|hx-virtual-item|slice\(/, "HnTable 不应改为虚拟行或内部截断");
assert.doesNotMatch(tableSource, /pageSize|pagination/i, "HnTable 不内置分页，分页由宿主/业务模板负责");

// 组件中心 HnTable 演示样本 ≤100 行（示例默认有界 DOM）。
const catalog = readFileSync("example/catalog.mjs", "utf8");
const tableDemo = catalog.slice(catalog.indexOf('name: "HnTable"'), catalog.indexOf('name: "HnPagination"'));
const rowsMatch = tableDemo.match(/const rows = (\[[^\n]*?\])\\nfunction/);
assert(rowsMatch, "未找到 HnTable 演示的 rows 样本");
const demoRows = rowsMatch[1].match(/\bid:/g)?.length ?? 0;
assert(demoRows >= 1 && demoRows <= MAX_ROWS, "HnTable 演示样本应 ≤" + MAX_ROWS + " 行，实际 " + demoRows);

const max = Math.max(...bounds.map((item) => item.value));
console.log(
  "table-bounds ok: " +
    bounds.length +
    " 个分页默认/可选值，最大 " +
    max +
    " 行 ≤ " +
    MAX_ROWS +
    "；HnTable 整表渲染；演示样本 " +
    demoRows +
    " 行",
);
