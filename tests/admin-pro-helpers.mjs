import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Node 的类型剥离要求相对导入带扩展名。测试在临时目录复制三份纯 TS helper，
// 只把 data 的导入补上 .ts 后缀；不改源码，也不需要浏览器。
const dir = mkdtempSync(join(tmpdir(), "vunojs-admin-pro-"));
try {
  for (const name of ["admin-pro-data.ts", "admin-pro-workspace.ts", "admin-pro-export.ts"]) {
    let text = readFileSync(new URL("../example/" + name, import.meta.url), "utf8");
    text = text.replaceAll('from "./admin-pro-data"', 'from "./admin-pro-data.ts"');
    writeFileSync(join(dir, name), text);
  }
  const workspace = await import(pathToFileURL(join(dir, "admin-pro-workspace.ts")).href);
  const exporter = await import(pathToFileURL(join(dir, "admin-pro-export.ts")).href);
  const data = await import(pathToFileURL(join(dir, "admin-pro-data.ts")).href);

  const valid = {
    version: workspace.ADMIN_PRO_STORAGE_VERSION,
    section: "orders",
    orders: data.makeOrders().slice(0, 2),
    campaigns: data.campaignSeed,
    team: data.teamSeed,
    notices: data.noticeSeed,
    doneTodos: [data.todoOptions[1]],
    trendMode: "订单量",
    orderPageSize: 8,
    prefs: { dark: true, compact: false, notifyOrder: true, notifyWeekly: false, notifyStock: true },
  };
  const parsed = workspace.parseAdminProWorkspace(valid);
  assert.ok(parsed, "有效快照应能解析");
  assert.equal(parsed.orders.length, 2);
  assert.equal(parsed.section, "orders");

  const invalid = [
    null,
    {},
    { ...valid, version: 2 },
    { ...valid, section: "unknown" },
    { ...valid, orders: [{ id: "x" }] },
    { ...valid, campaigns: [{ ...valid.campaigns[0], status: "暂停" }] },
    { ...valid, team: [] },
    { ...valid, team: [{ ...valid.team[0], grants: ["未知权限"] }] },
    { ...valid, notices: [{ ...valid.notices[0], to: "elsewhere" }] },
    { ...valid, doneTodos: ["不在清单里的待办"] },
    { ...valid, trendMode: "利润" },
    { ...valid, orderPageSize: 7 },
    { ...valid, prefs: { ...valid.prefs, dark: "yes" } },
  ];
  for (const candidate of invalid) {
    assert.equal(workspace.parseAdminProWorkspace(candidate), null);
  }

  // 存储适配器：uni 可用时读写字符串；损坏数据返回 invalid；异常不向上抛出。
  const memory = new Map();
  globalThis.uni = {
    getStorageSync: (key) => memory.get(key) ?? "",
    setStorageSync: (key, value) => memory.set(key, value),
    removeStorageSync: (key) => memory.delete(key),
  };
  assert.equal(workspace.readAdminProWorkspace().status, "empty");
  assert.equal(workspace.writeAdminProWorkspace(parsed), true);
  const restored = workspace.readAdminProWorkspace();
  assert.equal(restored.status, "ok");
  assert.equal(restored.workspace.prefs.dark, true);
  assert.equal(restored.workspace.orders[0].id, valid.orders[0].id);
  memory.set(workspace.ADMIN_PRO_STORAGE_KEY, "{broken");
  assert.equal(workspace.readAdminProWorkspace().status, "invalid");
  assert.equal(workspace.clearAdminProWorkspace(), true);
  assert.equal(workspace.readAdminProWorkspace().status, "empty");

  globalThis.uni = {
    getStorageSync: () => {
      throw new Error("storage denied");
    },
    setStorageSync: () => {
      throw new Error("storage denied");
    },
  };
  assert.equal(workspace.readAdminProWorkspace().status, "error");
  assert.equal(workspace.writeAdminProWorkspace(parsed), false);

  // CSV：表头、转义引号、公式前缀中和与浏览器外降级。
  const csv = exporter.toCsv(
    ["名称", "数量"],
    [
      ["=SUM(A1:A2)", 2],
      ['含"引号"', 3],
      ["+cmd", null],
    ],
  );
  assert.equal(
    csv,
    '"名称","数量"\r\n"\'=SUM(A1:A2)","2"\r\n"含""引号""","3"\r\n"\'+cmd",""\r\n',
  );
  assert.equal(exporter.toCsv(["a"], []), '"a"\r\n');
  assert.equal(exporter.downloadCsv("x.csv", ["a"], [["b"]]), false);
  console.log("admin-pro helpers: validation, storage adapter and CSV passed");
} finally {
  delete globalThis.uni;
  rmSync(dir, { recursive: true, force: true });
}
