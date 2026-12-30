// 组件审查发现回归（VUNO-A11Y-401 / VUNO-BIZ-401）：
// 在真实浏览器里对「已安装的 @vunojs-ui/vue」运行行为探针，覆盖 HnTree 懒加载焦点归属与
// HnProTable 失败/空集/恢复/复核/宿主禁用；可选再构建独立 uni H5 夹具复验同一批核心路径。
// 运行：在 lab 目录执行 `node tests/component-findings.mjs`（需先 pnpm run build 与 ./build/clients.ps1）。
// 证据：可选 VUNO_FINDINGS_OUT=<dir> 写出 component-findings.json。浏览器默认 Chrome，可用 HN_BROWSER 覆盖。
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmdirSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const channel = process.env.HN_BROWSER || "chrome";
const outDir = process.env.VUNO_FINDINGS_OUT ? resolve(process.env.VUNO_FINDINGS_OUT) : null;
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const report = {
  findings: ["VUNO-A11Y-401", "VUNO-BIZ-401"],
  version: null,
  node: process.version,
  browser: null,
  installed: {},
  vue: { passed: [], failures: [] },
  uni: { covered: false, passed: [], failures: [], note: "未运行" },
};
const tempDirs = [];
let browser;
let exitError;

function passed(kind, label) {
  report[kind].passed.push(label);
  console.log(`PASS [${kind}] ${label}`);
}

// ---------------------------------------------------------------- 已安装包与源码同轮核对
function verifyInstalled() {
  const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
  report.version = version;
  const files = ["HnTree.vue", "HnProTable.vue"];
  for (const kind of ["vue", "uni"]) {
    const dir = join(lab, "apps", kind, "node_modules", "@vunojs-ui", kind);
    assert(existsSync(join(dir, "package.json")), `缺少 ${kind} 已安装包：先运行 pnpm run build 与 ./build/clients.ps1`);
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.version, version, `${kind} 安装包版本应为 ${version}`);
    const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
    for (const file of files) {
      const disk = sha256(join(lab, "packages", "components", file));
      assert.equal(sources[file], disk, `${kind} 安装包 sources.json 与源码不一致：${file}（请重新构建并安装）`);
      if (kind === "uni") {
        assert.equal(sha256(join(dir, file)), disk, `uni 安装包文件不是当前源码：${file}`);
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "dist", "uni", file))),
          `uni 安装包与 dist/uni 不一致：${file}`,
        );
      }
    }
    if (kind === "vue") {
      for (const file of ["index.js", "index.d.ts", "contracts.d.ts", "HnTree.vue.d.ts", "HnProTable.vue.d.ts"]) {
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "dist", "vue", file))),
          `vue 安装包与 dist/vue 不一致：${file}`,
        );
      }
      assert(
        readFileSync(join(dir, "HnProTable.vue.d.ts"), "utf8").includes("batchDisabled"),
        "vue 声明未包含 HnProTable.batchDisabled",
      );
      assert(
        readFileSync(join(dir, "HnProTable.vue.d.ts"), "utf8").includes("verifyBatch"),
        "vue 声明未包含 HnProTable.verifyBatch",
      );
    }
    report.installed[kind] = {
      version: pkg.version,
      hashes: Object.fromEntries(files.map((file) => [file, sha256(join(lab, "packages", "components", file))])),
    };
  }
  passed("vue", "Vue / uni 已安装包与当前源码同轮一致");
}

// ---------------------------------------------------------------- 页面内夹具
// 只从已安装的 @vunojs-ui/vue 引入，不用开发源码；读取真实 DOM、焦点与事件。
async function installVueHarness(page) {
  await page.evaluate(async () => {
    const V = await import("/vue");
    const U = await import("/ui");
    const { h, ref, createApp } = V;
    let current = null;
    function mount(render) {
      current?.unmount();
      const app = createApp({ render });
      app.mount("#app");
      current = app;
    }
    window.harness = {
      state: { tree: null, table: null },
      unmount() {
        current?.unmount();
        current = null;
      },
      mountTree(options = {}) {
        const pending = [];
        const calls = [];
        const model = ref([]);
        const nodes = ref(
          (options.nodes || [{ key: "branch", label: "待加载分组", lazy: true }]).map((node) => ({ ...node })),
        );
        const load = (node) => {
          calls.push(node.key);
          return new Promise((resolve, reject) => pending.push({ resolve, reject }));
        };
        mount(() =>
          h("div", { class: "hx-root", style: "padding:16px" }, [
            h("textarea", { id: "other", "aria-label": "其他业务输入", rows: 3 }),
            h(U.HnTree, {
              nodes: nodes.value,
              load,
              modelValue: model.value,
              "onUpdate:modelValue": (value) => {
                model.value = value;
              },
            }),
          ]),
        );
        window.harness.state.tree = {
          pending,
          calls,
          model,
          nodes,
          resolve(index, items) {
            const entry = pending[index];
            if (!entry) throw new Error("没有待处理的懒加载 #" + index);
            entry.resolve(items);
          },
          reject(index) {
            const entry = pending[index];
            if (!entry) throw new Error("没有待处理的懒加载 #" + index);
            entry.reject(new Error("Synthetic lazy failure"));
          },
          setNodes(list) {
            nodes.value = list.map((node) => ({ ...node }));
          },
        };
      },
      mountTable(options = {}) {
        const audit = { batches: [], selects: [], verifyCalls: [], requests: [], order: [] };
        const mode = ref("rows");
        const dataset = ref(
          (
            options.rows || [
              { id: "r1", name: "订单一" },
              { id: "r2", name: "订单二" },
              { id: "r3", name: "订单三" },
            ]
          ).map((row) => ({ ...row })),
        );
        const batchDisabled = ref(!!options.batchDisabled);
        const verifyMode = ref(options.verifyMode || "none");
        const gate = { resolve: null };
        const detail = ref(false);
        const selectedDetail = ref("");
        let table = null;
        const columns = [{ key: "name", label: "订单号" }];
        const request = async (params) => {
          audit.requests.push({ ...params });
          if (mode.value === "failure") throw new Error("Synthetic offline");
          if (mode.value === "empty") return { rows: [], total: 0 };
          const start = (params.page - 1) * params.size;
          return { rows: dataset.value.slice(start, start + params.size), total: dataset.value.length };
        };
        const verifyBatch = options.withVerify
          ? async (keys) => {
              audit.verifyCalls.push(keys.slice());
              audit.order.push("verify");
              if (verifyMode.value === "throw") throw new Error("Synthetic verify failure");
              if (verifyMode.value === "deferred") {
                return new Promise((resolve) => {
                  gate.resolve = resolve;
                });
              }
              return verifyMode.value === "true";
            }
          : undefined;
        mount(() =>
          h("div", { class: "hx-root", style: "padding:16px" }, [
            h(
              "button",
              {
                type: "button",
                id: "refresh-failure",
                onClick: () => {
                  mode.value = "failure";
                  return table?.refresh();
                },
              },
              "刷新失败",
            ),
            h(
              "button",
              {
                type: "button",
                id: "refresh-empty",
                onClick: () => {
                  mode.value = "empty";
                  return table?.refresh();
                },
              },
              "刷新为空",
            ),
            h(
              "button",
              {
                type: "button",
                id: "refresh-ok",
                onClick: () => {
                  mode.value = "rows";
                  return table?.refresh();
                },
              },
              "刷新成功",
            ),
            h(
              "button",
              {
                type: "button",
                id: "restore",
                onClick: () => {
                  mode.value = "rows";
                },
              },
              "恢复服务",
            ),
            h(U.HnProTable, {
              ref: (el) => {
                table = el;
              },
              label: "订单",
              columns,
              pageSize: options.pageSize || 1,
              request,
              batchDisabled: batchDisabled.value,
              verifyBatch,
              onBatch: (keys) => {
                audit.order.push("batch");
                audit.batches.push(keys.slice());
              },
              onSelect: (key) => {
                audit.selects.push(key);
                selectedDetail.value = key;
                detail.value = true;
              },
            }),
            h(
              U.HnDrawer,
              {
                title: "订单详情",
                modelValue: detail.value,
                "onUpdate:modelValue": (value) => {
                  detail.value = value;
                },
              },
              () => selectedDetail.value,
            ),
          ]),
        );
        window.harness.state.table = {
          audit,
          mode,
          dataset,
          batchDisabled,
          verifyMode,
          gate,
          refresh() {
            return table.refresh();
          },
          tableExposed() {
            return typeof table?.refresh === "function";
          },
          setRows(rows) {
            dataset.value = rows.map((row) => ({ ...row }));
          },
          setBatchDisabled(value) {
            batchDisabled.value = value;
          },
          setVerifyMode(value) {
            verifyMode.value = value;
          },
          resolveGate(ok) {
            const settle = gate.resolve;
            gate.resolve = null;
            settle?.(ok);
          },
        };
      },
    };
  });
}

const active = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName || "",
      id: el?.id || "",
      role: el?.getAttribute?.("role") || "",
      text: (el?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60),
      inRow: !!el?.closest?.(".hx-tree-row"),
    };
  });
const expandButton = (page) => page.locator('.hx-tree-row button[aria-hidden="true"]').first();
const treeitem = (page) => page.locator('[role="treeitem"]');
const waitText = (page, text) => page.getByText(text, { exact: true }).waitFor();
const clickButton = (page, name) => page.getByRole("button", { name, exact: true }).click();
const batchButton = (page, count) => page.getByRole("button", { name: `批量处理 ${count}`, exact: true });
const checkbox = (page, id) => page.getByRole("checkbox", { name: `选择 ${id}`, exact: true });
async function waitRow(page, name) {
  await waitText(page, name);
}
const auditOf = (page) =>
  page.evaluate(() => {
    const audit = window.harness.state.table.audit;
    return {
      batches: audit.batches.map((keys) => keys.slice()),
      selects: audit.selects.slice(),
      verifyCalls: audit.verifyCalls.map((keys) => keys.slice()),
      order: audit.order.slice(),
      requests: audit.requests.map((item) => ({ ...item })),
    };
  });
// 强制点击（含原生 disabled 的 .click() 不会派发事件）：用于验证被阻断时不会提交旧选择。
async function forceBatchClick(page) {
  await page.evaluate(() => {
    const button = [...document.querySelectorAll(".hx-space button")].find((el) =>
      el.textContent.includes("批量处理"),
    );
    if (!button) throw new Error("缺少批量按钮");
    button.click();
  });
}

// ---------------------------------------------------------------- HnTree · VUNO-A11Y-401
async function treeScenarios(page) {
  // 1) 懒加载挂起时焦点移到其他输入框：成功后不抢焦点，且树仍可继续键盘操作。
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await expandButton(page).click();
  await waitText(page, "加载中");
  await page.locator("#other").focus();
  assert.equal((await active(page)).id, "other", "树加载中焦点应在其他业务输入");
  await page.evaluate(() => window.harness.state.tree.resolve(0, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  let now = await active(page);
  assert.equal(now.id, "other", "懒加载成功后不得把焦点从其他输入框抢回树项");
  assert.equal(now.inRow, false, "懒加载成功后焦点不得落入树行");
  assert.equal(
    await treeitem(page).first().getAttribute("aria-expanded"),
    "true",
    "懒加载成功后分支 aria-expanded=true",
  );
  // 树项仍可键盘操作：↑↓ / Home / End / ←→。
  await treeitem(page).filter({ hasText: "待加载分组" }).focus();
  await page.keyboard.press("ArrowDown");
  now = await active(page);
  assert.ok(now.inRow && now.text.includes("客户端"), "懒加载成功后 ArrowDown 移到子项");
  await page.keyboard.press("ArrowUp");
  now = await active(page);
  assert.ok(now.text.includes("待加载分组"), "ArrowUp 回到分支");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Home");
  assert.match((await active(page)).text, /待加载分组/, "Home 回到首个可见树项");
  await page.keyboard.press("End");
  assert.match((await active(page)).text, /客户端/, "End 移到末个可见树项");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowLeft");
  now = await active(page);
  assert.match(now.text, /待加载分组/, "ArrowLeft 折叠后焦点留在分支");
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "false", "ArrowLeft 折叠分支");
  assert.equal(await treeitem(page).count(), 1, "折叠后子项隐藏");
  await page.keyboard.press("ArrowRight");
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "true", "ArrowRight 重新展开");
  assert.ok((await active(page)).text.includes("待加载分组"), "ArrowRight 展开后焦点留在分支");
  passed("vue", "HnTree 懒加载成功不抢其他输入框焦点，树项键盘操作保持");

  // 2) 未离开本行（鼠标点击隐藏展开按钮的常见情况）：加载完成把焦点交给同行 treeitem。
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await expandButton(page).click();
  await waitText(page, "加载中");
  await page.evaluate(() => window.harness.state.tree.resolve(0, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  now = await active(page);
  assert.equal(now.role, "treeitem", "未离开本行时懒加载完成把焦点交给同行 treeitem");
  assert.match(now.text, /待加载分组/);
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "true");
  // 鼠标点「收起」：仍把焦点留在同行 treeitem，不留在 aria-hidden 按钮。
  await expandButton(page).click();
  await page.waitForTimeout(60);
  now = await active(page);
  assert.equal(now.role, "treeitem", "鼠标收起后焦点回到同行 treeitem");
  assert.match(now.text, /待加载分组/);
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "false");
  passed("vue", "HnTree 未离开本行时懒加载/收起后焦点交给同行 treeitem");

  // 3) 懒加载失败时焦点已移到其他输入框：不抢焦点，失败状态保留，仍可键盘重试。
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await expandButton(page).click();
  await waitText(page, "加载中");
  await page.locator("#other").focus();
  await page.evaluate(() => window.harness.state.tree.reject(0));
  await waitText(page, "重试");
  now = await active(page);
  assert.equal(now.id, "other", "懒加载失败也不得把焦点从其他输入框抢回树项");
  assert.equal(now.inRow, false);
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "false", "失败后分支保持折叠");
  assert.equal(await page.getByText("客户端", { exact: true }).count(), 0, "失败后不渲染子项");
  // 回到树项用 ArrowRight 重试：加载成功后焦点留在 treeitem。
  await treeitem(page).first().focus();
  await page.keyboard.press("ArrowRight");
  await waitText(page, "加载中");
  assert.equal(await page.evaluate(() => window.harness.state.tree.calls.length), 2, "失败后键盘重试再次调用加载器");
  await page.evaluate(() => window.harness.state.tree.resolve(1, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  now = await active(page);
  assert.equal(now.role, "treeitem", "重试成功后焦点留在 treeitem");
  assert.match(now.text, /待加载分组/);
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "true", "重试成功后展开");
  passed("vue", "HnTree 懒加载失败不抢其他输入框焦点，重试路径保持");

  // 4) 未离开本行时懒加载失败：焦点回到同行 treeitem，按钮显示重试。
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await expandButton(page).click();
  await waitText(page, "加载中");
  await page.evaluate(() => window.harness.state.tree.reject(0));
  await waitText(page, "重试");
  now = await active(page);
  assert.equal(now.role, "treeitem", "未离开时懒加载失败也把焦点交给同行 treeitem");
  assert.match(now.text, /待加载分组/);
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "false");
  await page.keyboard.press("ArrowRight");
  await waitText(page, "加载中");
  await page.evaluate(() => window.harness.state.tree.resolve(1, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  now = await active(page);
  assert.equal(now.role, "treeitem");
  assert.match(now.text, /待加载分组/);
  assert.equal(await treeitem(page).first().getAttribute("aria-expanded"), "true");
  passed("vue", "HnTree 未离开本行时懒加载失败后焦点回到同行 treeitem");

  // 5) 焦点停留在 body（点击隐藏按钮未聚焦元素的情形）：加载完成仍可把焦点交给同行 treeitem。
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await page.evaluate(() => document.activeElement?.blur?.());
  assert.equal((await active(page)).tag, "BODY", "测试前置：焦点位于 body");
  await page.evaluate(() => {
    document.querySelector('.hx-tree-row button[aria-hidden="true"]').click();
  });
  await waitText(page, "加载中");
  await page.evaluate(() => window.harness.state.tree.resolve(0, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  now = await active(page);
  assert.equal(now.role, "treeitem", "焦点原本停留在 body 时加载完成仍把焦点交给同行 treeitem");
  assert.match(now.text, /待加载分组/);
  passed("vue", "HnTree 焦点停留 body 时懒加载完成仍交还同行 treeitem");

  // 6) 懒加载挂起期间替换数据源/卸载：旧结果作废，不得抢焦点或报错。
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await expandButton(page).click();
  await waitText(page, "加载中");
  await page.locator("#other").focus();
  await page.evaluate(() => window.harness.state.tree.setNodes([{ key: "b2", label: "另一分支" }]));
  await waitText(page, "另一分支");
  await page.evaluate(() => window.harness.state.tree.resolve(0, [{ key: "c1", label: "客户端" }]));
  await page.waitForTimeout(80);
  now = await active(page);
  assert.equal(now.id, "other", "替换数据源后旧懒加载结果不得抢焦点");
  assert.equal(await page.getByText("客户端", { exact: true }).count(), 0, "旧结果不写入新数据源");
  assert.equal(await treeitem(page).count(), 1, "新数据源仅渲染自己的节点");
  await page.evaluate(() => window.harness.unmount());
  await page.evaluate(() => window.harness.mountTree());
  await treeitem(page).first().waitFor();
  await expandButton(page).click();
  await waitText(page, "加载中");
  await page.locator("#other").focus();
  await page.evaluate(() => window.harness.unmount());
  await page.evaluate(() => window.harness.state.tree.resolve(0, [{ key: "c1", label: "客户端" }]));
  await page.waitForTimeout(80);
  assert.equal((await active(page)).tag, "BODY", "卸载后迟到结果不聚焦已移除的树项");
  assert.equal(await treeitem(page).count(), 0, "卸载后树项已移除");
  passed("vue", "HnTree 懒加载挂起时替换数据源/卸载不抢焦点且旧结果作废");
}

// ---------------------------------------------------------------- HnProTable · VUNO-BIZ-401
async function tableScenarios(page) {
  let audit;
  // 1) 旧用法（不传新 props）：失败/空集保留选择但禁用并说明；恢复后选择不丢且可批量。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1 }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await batchButton(page, 1).waitFor();
  assert.equal(await batchButton(page, 1).isEnabled(), true, "正常态批量入口可用");
  // 刷新失败
  await clickButton(page, "刷新失败");
  await page.getByRole("button", { name: "请求失败，重试", exact: true }).waitFor();
  assert.equal(await page.getByRole("checkbox").count(), 0, "失败态不渲染旧行复选框");
  assert.equal(await batchButton(page, 1).isDisabled(), true, "失败态批量入口必须禁用");
  await waitText(page, "刷新失败，已选 1 项待确认");
  await forceBatchClick(page);
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [], "失败态不得提交旧选择");
  // 恢复服务后重试：保留 r1 选择
  await clickButton(page, "恢复服务");
  await clickButton(page, "请求失败，重试");
  await waitRow(page, "订单一");
  assert.equal(await checkbox(page, "r1").getAttribute("aria-checked"), "true", "失败恢复后保留已选 r1");
  assert.equal(await batchButton(page, 1).isEnabled(), true, "失败恢复后批量入口重新可用");
  assert.equal(await page.getByText(/待确认$/).count(), 0, "失败恢复后不再显示待确认");
  // 刷新为空
  await clickButton(page, "刷新为空");
  await waitText(page, "暂无数据");
  assert.equal(await batchButton(page, 1).isDisabled(), true, "同源空集时批量入口必须禁用");
  await waitText(page, "当前结果为空，已选 1 项待确认");
  await forceBatchClick(page);
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [], "同源空集不得提交旧选择");
  // 空集恢复（宿主再次刷新成功）：保留 r1 选择并可再次提交
  await clickButton(page, "恢复服务");
  await clickButton(page, "刷新成功");
  await waitRow(page, "订单一");
  assert.equal(await checkbox(page, "r1").getAttribute("aria-checked"), "true", "空集恢复后保留已选 r1");
  assert.equal(await batchButton(page, 1).isEnabled(), true, "空集恢复后批量入口重新可用");
  await batchButton(page, 1).click();
  await page.waitForTimeout(60);
  audit = await auditOf(page);
  assert.deepEqual(audit.batches, [["r1"]], "恢复后正常提交当前选择");
  assert.equal(await page.evaluate(() => window.harness.state.table.tableExposed()), true, "refresh 方法仍公开");
  // select 契约与详情抽屉保持
  await page.getByRole("button", { name: "查看详情：订单一（r1）", exact: true }).click();
  await page.getByRole("dialog", { name: "订单详情" }).waitFor();
  assert.deepEqual((await auditOf(page)).selects, ["r1"], "select 事件契约不变");
  await page.evaluate(() => window.harness.unmount());
  passed("vue", "HnProTable 失败/空集保留选择但禁用并说明，恢复后可再次批量");

  // 2) 跨页选择保留；同页刷新成功只剔除可验证的当前页失效项；查询清空选择。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1 }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await clickButton(page, "下一页");
  await waitRow(page, "订单二");
  assert.equal(await batchButton(page, 1).isEnabled(), true, "跨页后已选 r1 仍可批量");
  await checkbox(page, "r2").click();
  await batchButton(page, 2).waitFor();
  await clickButton(page, "刷新成功");
  await waitRow(page, "订单二");
  await batchButton(page, 2).waitFor();
  assert.equal(await batchButton(page, 2).isEnabled(), true);
  assert.equal(await checkbox(page, "r2").getAttribute("aria-checked"), "true", "刷新成功后当前页勾选保持");
  await batchButton(page, 2).click();
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [["r1", "r2"]], "跨页选择完整提交");
  // 删除当前页已选 r2 后刷新成功：剔除 r2，保留其他页的 r1。
  await page.evaluate(() =>
    window.harness.state.table.setRows([
      { id: "r1", name: "订单一" },
      { id: "r3", name: "订单三" },
    ]),
  );
  await clickButton(page, "刷新成功");
  await waitRow(page, "订单三");
  await batchButton(page, 1).waitFor();
  assert.equal(await checkbox(page, "r3").getAttribute("aria-checked"), "false", "新行不继承已失效选择");
  assert.equal(await batchButton(page, 1).isEnabled(), true);
  await batchButton(page, 1).click();
  await page.waitForTimeout(60);
  assert.deepEqual(
    (await auditOf(page)).batches.at(-1),
    ["r1"],
    "刷新成功后剔除当前页失效 r2，保留跨页 r1",
  );
  // 查询重置选择与页码。
  await page.getByRole("textbox", { name: "搜索订单", exact: true }).fill("订单");
  await clickButton(page, "查询");
  await waitRow(page, "订单一");
  await batchButton(page, 0).waitFor();
  assert.equal(await batchButton(page, 0).isDisabled(), true, "查询后清空选择并禁用批量");
  assert.equal(await page.locator(".hx-pick").count(), 1, "查询后回到第 1 页");
  assert.equal(await page.locator(".hx-pick").first().getAttribute("aria-checked"), "false", "查询后无残留勾选");
  await page.evaluate(() => window.harness.unmount());
  passed("vue", "HnProTable 跨页选择保留，刷新成功仅剔除当前页失效项，查询重置选择");

  // 3) 当前页部分删除：刷新成功后剔除失效项，提交载荷只含仍有效的已选项。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 2 }));
  await waitRow(page, "订单一");
  await waitRow(page, "订单二");
  await checkbox(page, "r1").click();
  await checkbox(page, "r2").click();
  await batchButton(page, 2).waitFor();
  await page.evaluate(() =>
    window.harness.state.table.setRows([
      { id: "r1", name: "订单一" },
      { id: "r3", name: "订单三" },
    ]),
  );
  await clickButton(page, "刷新成功");
  await waitRow(page, "订单三");
  await batchButton(page, 1).waitFor();
  assert.equal(await checkbox(page, "r1").getAttribute("aria-checked"), "true", "仍在当前页的 r1 选择保留");
  assert.equal(await checkbox(page, "r3").getAttribute("aria-checked"), "false", "新行 r3 未被选中");
  await batchButton(page, 1).click();
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [["r1"]], "部分删除后仅提交仍有效的 r1");
  await page.evaluate(() => window.harness.unmount());
  passed("vue", "HnProTable 当前页部分删除后刷新剔除失效项");

  // 3b) 总数缩小导致页码回退且本页已含全部结果：不在本页的已选项失效，保留仍在结果内的选择。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1 }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await clickButton(page, "下一页");
  await waitRow(page, "订单二");
  await checkbox(page, "r2").click();
  await batchButton(page, 2).waitFor();
  // 删除 r2 后 total 缩为 1：刷新第 2 页先得到空页，组件把页码修正回第 1 页并载入 [r1]。
  await page.evaluate(() => window.harness.state.table.setRows([{ id: "r1", name: "订单一" }]));
  await clickButton(page, "刷新成功");
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页"));
  await waitRow(page, "订单一");
  await batchButton(page, 1).waitFor();
  assert.equal(
    await checkbox(page, "r1").getAttribute("aria-checked"),
    "true",
    "页码回退后仍在完整结果内的 r1 选择保留",
  );
  assert.equal(await batchButton(page, 1).isEnabled(), true);
  await batchButton(page, 1).click();
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [["r1"]], "本页已含全部结果时剔除不在本页的失效 r2");
  await page.evaluate(() => window.harness.unmount());
  passed("vue", "HnProTable 总数缩小回退页码后按完整结果集剔除失效项");

  // 4) verifyBatch：拒绝/异常不提交，通过才提交；异步复核期间禁用入口。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1, withVerify: true, verifyMode: "false" }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await batchButton(page, 1).click();
  await waitText(page, "批量复核未通过，已选 1 项待确认");
  audit = await auditOf(page);
  assert.deepEqual(audit.verifyCalls, [["r1"]], "verifyBatch 收到待提交键");
  assert.deepEqual(audit.batches, [], "复核拒绝不得 emit");
  assert.equal(await checkbox(page, "r1").getAttribute("aria-checked"), "true", "复核拒绝保留选择");
  assert.equal(await batchButton(page, 1).isEnabled(), true, "复核拒绝后允许再次触发复核");
  await page.evaluate(() => window.harness.state.table.setVerifyMode("true"));
  await batchButton(page, 1).click();
  await page.waitForTimeout(60);
  audit = await auditOf(page);
  assert.deepEqual(audit.verifyCalls, [["r1"], ["r1"]]);
  assert.deepEqual(audit.batches, [["r1"]], "复核通过后才 emit");
  assert.ok(audit.order.indexOf("verify") < audit.order.indexOf("batch"), "复核发生在批量事件之前");
  await page.evaluate(() => window.harness.state.table.setVerifyMode("throw"));
  await batchButton(page, 1).click();
  await waitText(page, "批量复核失败，已选 1 项待确认");
  audit = await auditOf(page);
  assert.equal(audit.verifyCalls.length, 3, "异常路径也调用了 verifyBatch");
  assert.deepEqual(audit.batches, [["r1"]], "复核异常不得 emit");
  await page.evaluate(() => window.harness.state.table.setVerifyMode("deferred"));
  await batchButton(page, 1).click();
  await page.waitForFunction(() => window.harness.state.table.gate.resolve !== null);
  assert.equal(await batchButton(page, 1).isDisabled(), true, "异步复核期间批量入口禁用");
  await page.evaluate(() => window.harness.state.table.resolveGate(false));
  await waitText(page, "批量复核未通过，已选 1 项待确认");
  audit = await auditOf(page);
  assert.deepEqual(audit.batches, [["r1"]], "异步复核 false 不得 emit");
  assert.equal(await batchButton(page, 1).isEnabled(), true, "异步拒绝后入口恢复");
  await batchButton(page, 1).click();
  await page.waitForFunction(() => window.harness.state.table.gate.resolve !== null);
  await page.evaluate(() => window.harness.state.table.resolveGate(true));
  await page.waitForFunction(() => window.harness.state.table.audit.batches.length === 2);
  audit = await auditOf(page);
  assert.deepEqual(audit.batches.at(-1), ["r1"], "异步复核 true 后 emit");
  assert.deepEqual(audit.verifyCalls.at(-1), audit.batches.at(-1), "提交载荷即复核载荷");
  assert.ok(audit.order.lastIndexOf("verify") < audit.order.lastIndexOf("batch"), "异步复核先于批量事件");
  await page.evaluate(() => window.harness.unmount());
  passed("vue", "HnProTable verifyBatch 拒绝/异常不提交，通过才提交，异步期间禁用");

  // 5) verifyBatch 竞态：复核期间选择变化/刷新/卸载，旧载荷都不得提交。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 2, withVerify: true, verifyMode: "deferred" }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await batchButton(page, 1).click();
  await page.waitForFunction(() => window.harness.state.table.gate.resolve !== null);
  await checkbox(page, "r2").click();
  await page.evaluate(() => window.harness.state.table.resolveGate(true));
  await waitText(page, "选择已变化，已选 2 项待确认");
  audit = await auditOf(page);
  assert.deepEqual(audit.batches, [], "复核期间选择变化后旧载荷不得提交");
  await page.evaluate(() => window.harness.state.table.setVerifyMode("true"));
  await batchButton(page, 2).click();
  await page.waitForTimeout(60);
  audit = await auditOf(page);
  assert.deepEqual(audit.verifyCalls.at(-1), ["r1", "r2"], "按最新选择重新复核");
  assert.deepEqual(audit.batches, [["r1", "r2"]], "按最新选择复核通过后提交");
  await page.evaluate(() => window.harness.unmount());
  // 复核期间数据刷新（成功）：旧复核载荷不提交。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1, withVerify: true, verifyMode: "deferred" }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await batchButton(page, 1).click();
  await page.waitForFunction(() => window.harness.state.table.gate.resolve !== null);
  await page.evaluate(() => window.harness.state.table.refresh());
  await page.waitForTimeout(80);
  await page.evaluate(() => window.harness.state.table.resolveGate(true));
  await page.waitForTimeout(80);
  audit = await auditOf(page);
  assert.deepEqual(audit.batches, [], "复核期间刷新后旧载荷不得提交");
  assert.equal(await batchButton(page, 1).isEnabled(), true, "刷新成功后批量入口可用");
  await page.evaluate(() => window.harness.unmount());
  // 复核期间组件卸载：迟到结果不提交。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1, withVerify: true, verifyMode: "deferred" }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await batchButton(page, 1).click();
  await page.waitForFunction(() => window.harness.state.table.gate.resolve !== null);
  await page.evaluate(() => window.harness.unmount());
  await page.evaluate(() => window.harness.state.table.resolveGate(true));
  await page.waitForTimeout(80);
  assert.deepEqual((await auditOf(page)).batches, [], "卸载后迟到复核结果不得提交");
  passed("vue", "HnProTable verifyBatch 期间选择变化/刷新/卸载后旧载荷不提交");

  // 6) batchDisabled：宿主强制禁用批量入口，选择与查询不受影响；解除后可提交。
  await page.evaluate(() => window.harness.mountTable({ pageSize: 1, batchDisabled: true }));
  await waitRow(page, "订单一");
  await checkbox(page, "r1").click();
  await batchButton(page, 1).waitFor();
  assert.equal(await batchButton(page, 1).isDisabled(), true, "宿主 batchDisabled 时批量入口禁用");
  await forceBatchClick(page);
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [], "batchDisabled 不得提交");
  assert.equal(await checkbox(page, "r1").getAttribute("aria-checked"), "true", "禁用批量不影响选择");
  await page.evaluate(() => window.harness.state.table.setBatchDisabled(false));
  await page.waitForFunction(() => {
    const button = [...document.querySelectorAll(".hx-space button")].find((el) =>
      el.textContent.includes("批量处理"),
    );
    return !!button && !button.disabled;
  });
  await batchButton(page, 1).click();
  await page.waitForTimeout(60);
  assert.deepEqual((await auditOf(page)).batches, [["r1"]], "解除 batchDisabled 后可提交");
  await page.evaluate(() => window.harness.unmount());
  passed("vue", "HnProTable batchDisabled 强制禁用与解除");
}

// ---------------------------------------------------------------- uni H5 独立消费夹具
// 复制现有 component-boundaries/uni 夹具结构，只改页面为本次探针；从已安装的 @vunojs-ui/uni
// 单 SFC 引入，构建生产 H5 后用 preview 提供静态服务。覆盖 Tree 焦点与 ProTable 阻断/复核核心路径。
const UNI_HARNESS = `<template>
  <view class="hx-root" style="padding:16px">
    <text id="title">组件发现回归</text>
    <view id="tree-case">
      <textarea id="other" aria-label="其他业务输入"></textarea>
      <HnTree
        :key="treeKey"
        :nodes="treeNodes"
        :load="treeLoad"
        :model-value="treeModel"
        @update:model-value="onTreeModel"
      />
    </view>
    <view id="table-case">
      <button id="refresh-failure" @click="refreshWith('failure')">刷新失败</button>
      <button id="refresh-empty" @click="refreshWith('empty')">刷新为空</button>
      <button id="refresh-ok" @click="refreshWith('rows')">刷新成功</button>
      <button id="restore" @click="restoreService">恢复服务</button>
      <HnProTable
        ref="table"
        label="订单"
        :page-size="1"
        :columns="columns"
        :request="request"
        :batch-disabled="batchDisabled"
        :verify-batch="verifyEnabled ? verifyBatch : undefined"
        @batch="onBatch"
        @select="onSelect"
      />
      <text id="batch-log">批量事件：{{ log }}</text>
    </view>
  </view>
</template>
<script setup>
import { onMounted, ref } from "vue";
import HnTree from "@vunojs-ui/uni/HnTree.vue";
import HnProTable from "@vunojs-ui/uni/HnProTable.vue";

const columns = [{ key: "name", label: "订单号" }];

// Tree：每次 reset 用 key 重新挂载，旧挂起请求不再解析，避免影响新实例。
const treeKey = ref(0);
const treeNodes = ref([{ key: "branch", label: "待加载分组", lazy: true }]);
const treeModel = ref([]);
const treePending = [];
const treeCalls = [];
function treeLoad(node) {
  treeCalls.push(node.key);
  return new Promise((resolve, reject) => treePending.push({ resolve, reject }));
}
function onTreeModel(value) {
  treeModel.value = value;
}
function resetTree(nodes) {
  treeKey.value++;
  treeNodes.value = (nodes || [{ key: "branch", label: "待加载分组", lazy: true }]).map((node) => ({ ...node }));
  treeModel.value = [];
  treePending.length = 0;
  treeCalls.length = 0;
}

// ProTable：mode/dataset 用普通闭包变量，不参与渲染；开关用 ref 驱动 props。
let mode = "rows";
let dataset = [
  { id: "r1", name: "订单一" },
  { id: "r2", name: "订单二" },
  { id: "r3", name: "订单三" },
];
const table = ref();
const batchDisabled = ref(false);
const verifyEnabled = ref(false);
let verifyMode = "false";
let verifyGate = null;
const batches = ref([]);
const selects = ref([]);
const verifyCalls = ref([]);
const log = ref("—");
async function request(params) {
  if (mode === "failure") throw new Error("Synthetic offline");
  if (mode === "empty") return { rows: [], total: 0 };
  const start = (params.page - 1) * params.size;
  return { rows: dataset.slice(start, start + params.size), total: dataset.length };
}
function refreshWith(value) {
  mode = value;
  return table.value.refresh();
}
function restoreService() {
  mode = "rows";
}
function onBatch(keys) {
  batches.value = [...batches.value, keys.slice()];
  log.value = batches.value.map((item) => item.join(",")).join(" | ");
}
function onSelect(key) {
  selects.value = [...selects.value, key];
}
async function verifyBatch(keys) {
  verifyCalls.value = [...verifyCalls.value, keys.slice()];
  if (verifyMode === "throw") throw new Error("Synthetic verify failure");
  if (verifyMode === "deferred") {
    return new Promise((resolve) => {
      verifyGate = resolve;
    });
  }
  return verifyMode === "true";
}

onMounted(() => {
  window.audit = {
    tree: {
      reset: resetTree,
      finish(index, items) {
        const entry = treePending[index];
        if (!entry) throw new Error("no pending lazy load #" + index);
        entry.resolve(items);
      },
      fail(index) {
        const entry = treePending[index];
        if (!entry) throw new Error("no pending lazy load #" + index);
        entry.reject(new Error("Synthetic lazy failure"));
      },
      calls() {
        return treeCalls.slice();
      },
    },
    table: {
      batches() {
        return batches.value.map((item) => item.slice());
      },
      selects() {
        return selects.value.slice();
      },
      verifyCalls() {
        return verifyCalls.value.map((item) => item.slice());
      },
      setVerifyEnabled(value) {
        verifyEnabled.value = value;
      },
      setVerifyMode(value) {
        verifyMode = value;
      },
      hasGate() {
        return typeof verifyGate === "function";
      },
      settleGate(ok) {
        const settle = verifyGate;
        verifyGate = null;
        settle?.(ok);
      },
      setBatchDisabled(value) {
        batchDisabled.value = value;
      },
      setRows(rows) {
        dataset = rows.map((row) => ({ ...row }));
      },
      tableExposed() {
        return typeof table.value?.refresh === "function";
      },
    },
  };
});
</script>
`;

const activeUni = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName || "",
      id: el?.id || "",
      role: el?.getAttribute?.("role") || "",
      text: (el?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60),
      inRow: !!el?.closest?.(".hx-tree-row"),
      inOther: !!el?.closest?.("#other"),
    };
  });
const uniAudit = (page) =>
  page.evaluate(() => ({
    batches: window.audit.table.batches(),
    selects: window.audit.table.selects(),
    verifyCalls: window.audit.table.verifyCalls(),
    treeCalls: window.audit.tree.calls(),
  }));
const uniBatch = (page, count) => page.getByText(`批量处理 ${count}`, { exact: true });
const uniClick = (page, text) => page.getByText(text, { exact: true }).click();
async function uniBatchDisabled(page, count) {
  return (await uniBatch(page, count).getAttribute("disabled")) !== null;
}
// uni-button 是自定义元素：disabled 不阻止原生 click，需直接调用 .click() 验证处理器仍阻断。
async function forceUniBatchClick(page) {
  await page.evaluate(() => {
    const target = [...document.querySelectorAll("uni-button")].find((el) =>
      (el.textContent || "").includes("批量处理"),
    );
    if (!target) throw new Error("缺少批量按钮");
    target.click();
  });
}

async function treeScenariosUni(page) {
  // 1) 懒加载挂起后焦点移到其他输入框：成功后不抢焦点，树项仍可键盘操作。
  await page.evaluate(() => window.audit.tree.reset());
  await page.locator('[role="treeitem"]').first().waitFor();
  await page.locator('.hx-tree-row [aria-hidden="true"]').first().click();
  await waitText(page, "加载中");
  await page.locator("#other textarea").focus();
  assert.equal((await activeUni(page)).inOther, true, "uni 树加载中焦点应在其他业务输入");
  await page.evaluate(() => window.audit.tree.finish(0, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  let now = await activeUni(page);
  assert.equal(now.inOther, true, "uni 懒加载成功后不得把焦点从其他输入框抢回树项");
  assert.equal(now.inRow, false, "uni 懒加载成功后焦点不得落入树行");
  assert.equal(
    await page.locator('[role="treeitem"]').first().getAttribute("aria-expanded"),
    "true",
    "uni 懒加载成功后分支 aria-expanded=true",
  );
  await page.locator('[role="treeitem"]').filter({ hasText: "待加载分组" }).focus();
  await page.keyboard.press("ArrowDown");
  now = await activeUni(page);
  assert.ok(now.inRow && now.text.includes("客户端"), "uni 懒加载成功后 ArrowDown 移到子项");
  await page.keyboard.press("ArrowUp");
  assert.match((await activeUni(page)).text, /待加载分组/, "uni ArrowUp 回到分支");
  passed("uni", "HnTree 懒加载成功不抢其他输入框焦点，树项键盘操作保持");

  // 2) 未离开本行：加载完成焦点交给同行 treeitem。
  await page.evaluate(() => window.audit.tree.reset());
  await page.locator('[role="treeitem"]').first().waitFor();
  await page.locator('.hx-tree-row [aria-hidden="true"]').first().click();
  await waitText(page, "加载中");
  await page.evaluate(() => window.audit.tree.finish(0, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  now = await activeUni(page);
  assert.equal(now.role, "treeitem", "uni 未离开本行时懒加载完成把焦点交给同行 treeitem");
  assert.match(now.text, /待加载分组/);
  passed("uni", "HnTree 未离开本行时懒加载完成把焦点交给同行 treeitem");

  // 3) 失败不抢焦点；回到树项用键盘重试成功后焦点留在 treeitem。
  await page.evaluate(() => window.audit.tree.reset());
  await page.locator('[role="treeitem"]').first().waitFor();
  await page.locator('.hx-tree-row [aria-hidden="true"]').first().click();
  await waitText(page, "加载中");
  await page.locator("#other textarea").focus();
  await page.evaluate(() => window.audit.tree.fail(0));
  await waitText(page, "重试");
  now = await activeUni(page);
  assert.equal(now.inOther, true, "uni 懒加载失败也不得把焦点从其他输入框抢回树项");
  assert.equal(now.inRow, false);
  assert.equal(await page.locator('[role="treeitem"]').first().getAttribute("aria-expanded"), "false");
  await page.locator('[role="treeitem"]').first().focus();
  await page.keyboard.press("ArrowRight");
  await waitText(page, "加载中");
  assert.equal((await uniAudit(page)).treeCalls.length, 2, "uni 失败后键盘重试再次调用加载器");
  await page.evaluate(() => window.audit.tree.finish(1, [{ key: "c1", label: "客户端" }]));
  await waitText(page, "客户端");
  now = await activeUni(page);
  assert.equal(now.role, "treeitem", "uni 重试成功后焦点留在 treeitem");
  assert.match(now.text, /待加载分组/);
  assert.equal(await page.locator('[role="treeitem"]').first().getAttribute("aria-expanded"), "true");
  passed("uni", "HnTree 懒加载失败不抢其他输入框焦点，重试路径保持");
}

async function tableScenariosUni(page) {
  // 4) 旧用法：失败/空集禁用并说明、不提交；恢复后选择不丢可再次批量。
  await page.locator(".hx-pick").first().waitFor();
  await page.locator(".hx-pick").first().click();
  await uniBatch(page, 1).waitFor();
  assert.equal(await uniBatchDisabled(page, 1), false, "uni 正常态批量入口可用");
  await uniClick(page, "刷新失败");
  await waitText(page, "请求失败，重试");
  assert.equal(await page.locator(".hx-pick").count(), 0, "uni 失败态不渲染旧行复选框");
  assert.equal(await uniBatchDisabled(page, 1), true, "uni 失败态批量入口必须禁用");
  await waitText(page, "刷新失败，已选 1 项待确认");
  await forceUniBatchClick(page);
  await page.waitForTimeout(80);
  assert.deepEqual((await uniAudit(page)).batches, [], "uni 失败态不得提交旧选择");
  await uniClick(page, "恢复服务");
  await uniClick(page, "请求失败，重试");
  await waitText(page, "订单一");
  assert.equal(await page.locator(".hx-pick").first().getAttribute("aria-checked"), "true", "uni 失败恢复后保留已选 r1");
  assert.equal(await uniBatchDisabled(page, 1), false, "uni 失败恢复后批量入口重新可用");
  await uniClick(page, "刷新为空");
  await waitText(page, "暂无数据");
  assert.equal(await uniBatchDisabled(page, 1), true, "uni 同源空集时批量入口必须禁用");
  await waitText(page, "当前结果为空，已选 1 项待确认");
  await forceUniBatchClick(page);
  await page.waitForTimeout(80);
  assert.deepEqual((await uniAudit(page)).batches, [], "uni 同源空集不得提交旧选择");
  await uniClick(page, "恢复服务");
  await uniClick(page, "刷新成功");
  await waitText(page, "订单一");
  assert.equal(await page.locator(".hx-pick").first().getAttribute("aria-checked"), "true", "uni 空集恢复后保留已选 r1");
  assert.equal(await uniBatchDisabled(page, 1), false, "uni 空集恢复后批量入口重新可用");
  await uniBatch(page, 1).click();
  await page.waitForTimeout(80);
  assert.deepEqual((await uniAudit(page)).batches, [["r1"]], "uni 恢复后正常提交当前选择");
  assert.equal(await page.evaluate(() => window.audit.table.tableExposed()), true, "uni refresh 方法仍公开");
  passed("uni", "HnProTable 失败/空集保留选择但禁用并说明，恢复后可再次批量");

  // 5) verifyBatch：拒绝/异常/通过/异步期间禁用。
  await page.evaluate(() => {
    window.audit.table.setVerifyEnabled(true);
    window.audit.table.setVerifyMode("false");
  });
  await uniBatch(page, 1).click();
  await waitText(page, "批量复核未通过，已选 1 项待确认");
  let audit = await uniAudit(page);
  assert.deepEqual(audit.verifyCalls, [["r1"]], "uni verifyBatch 收到待提交键");
  assert.deepEqual(audit.batches, [["r1"]], "uni 复核拒绝不得 emit");
  assert.equal(await page.locator(".hx-pick").first().getAttribute("aria-checked"), "true", "uni 复核拒绝保留选择");
  await page.evaluate(() => window.audit.table.setVerifyMode("true"));
  await uniBatch(page, 1).click();
  await page.waitForFunction(() => window.audit.table.batches().length === 2);
  audit = await uniAudit(page);
  assert.deepEqual(audit.batches.at(-1), ["r1"], "uni 复核通过后才 emit");
  await page.evaluate(() => window.audit.table.setVerifyMode("throw"));
  await uniBatch(page, 1).click();
  await waitText(page, "批量复核失败，已选 1 项待确认");
  audit = await uniAudit(page);
  assert.equal(audit.verifyCalls.length, 3, "uni 异常路径也调用了 verifyBatch");
  assert.deepEqual(audit.batches, [["r1"], ["r1"]], "uni 复核异常不得 emit");
  await page.evaluate(() => window.audit.table.setVerifyMode("deferred"));
  await uniBatch(page, 1).click();
  await page.waitForFunction(() => window.audit.table.hasGate());
  assert.equal(await uniBatchDisabled(page, 1), true, "uni 异步复核期间批量入口禁用");
  await page.evaluate(() => window.audit.table.settleGate(false));
  await waitText(page, "批量复核未通过，已选 1 项待确认");
  audit = await uniAudit(page);
  assert.deepEqual(audit.batches, [["r1"], ["r1"]], "uni 异步复核 false 不得 emit");
  await uniBatch(page, 1).click();
  await page.waitForFunction(() => window.audit.table.hasGate());
  await page.evaluate(() => window.audit.table.settleGate(true));
  await page.waitForFunction(() => window.audit.table.batches().length === 3);
  audit = await uniAudit(page);
  assert.deepEqual(audit.batches.at(-1), ["r1"], "uni 异步复核 true 后 emit");
  assert.deepEqual(audit.verifyCalls.at(-1), audit.batches.at(-1), "uni 提交载荷即复核载荷");
  passed("uni", "HnProTable verifyBatch 拒绝/异常不提交，通过才提交，异步期间禁用");

  // 6) batchDisabled 强制禁用与解除。
  await page.evaluate(() => {
    window.audit.table.setVerifyEnabled(false);
    window.audit.table.setBatchDisabled(true);
  });
  await page.waitForFunction(() => {
    const target = [...document.querySelectorAll("uni-button")].find((el) =>
      (el.textContent || "").includes("批量处理"),
    );
    return !!target && target.hasAttribute("disabled");
  });
  await forceUniBatchClick(page);
  await page.waitForTimeout(80);
  assert.deepEqual((await uniAudit(page)).batches, [["r1"], ["r1"], ["r1"]], "uni batchDisabled 不得提交");
  await page.evaluate(() => window.audit.table.setBatchDisabled(false));
  await page.waitForFunction(() => {
    const target = [...document.querySelectorAll("uni-button")].find((el) =>
      (el.textContent || "").includes("批量处理"),
    );
    return !!target && !target.hasAttribute("disabled");
  });
  await uniBatch(page, 1).click();
  await page.waitForFunction(() => window.audit.table.batches().length === 4);
  assert.deepEqual((await uniAudit(page)).batches.at(-1), ["r1"], "uni 解除 batchDisabled 后可提交");
  passed("uni", "HnProTable batchDisabled 强制禁用与解除");

  // 7) 跨页选择保留与当前页失效项剔除（uni H5 同源逻辑）。
  await page.locator(".hx-page-next").click();
  await waitText(page, "订单二");
  await page.locator(".hx-pick").first().click();
  await uniBatch(page, 2).waitFor();
  await uniClick(page, "刷新成功");
  await waitText(page, "订单二");
  await uniBatch(page, 2).waitFor();
  assert.equal(await uniBatchDisabled(page, 2), false, "uni 跨页刷新成功后批量仍可用");
  await page.evaluate(() =>
    window.audit.table.setRows([
      { id: "r1", name: "订单一" },
      { id: "r3", name: "订单三" },
    ]),
  );
  await uniClick(page, "刷新成功");
  await waitText(page, "订单三");
  await uniBatch(page, 1).waitFor();
  await uniBatch(page, 1).click();
  await page.waitForFunction(() => window.audit.table.batches().length === 5);
  assert.deepEqual(
    (await uniAudit(page)).batches.at(-1),
    ["r1"],
    "uni 刷新成功后剔除当前页失效 r2，保留跨页 r1",
  );
  passed("uni", "HnProTable 跨页选择保留，刷新成功仅剔除当前页失效项");
}

async function runUni(browser) {
  const dir = mkdtempSync(join(tmpdir(), "vuno-findings-uni-"));
  tempDirs.push(dir);
  cpSync(join(lab, "tests", "fixtures", "component-boundaries", "uni"), dir, { recursive: true });
  symlinkSync(
    join(lab, "apps", "uni", "node_modules"),
    join(dir, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  writeFileSync(join(dir, "src", "pages", "index", "index.vue"), UNI_HARNESS, "utf8");
  const uniBin = join(lab, "apps", "uni", "node_modules", "@dcloudio", "vite-plugin-uni", "bin", "uni.js");
  const run = spawnSync(process.execPath, [uniBin, "build", "-p", "h5"], {
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, NODE_ENV: "production" },
  });
  assert.equal(run.status, 0, "uni H5 夹具构建失败：\n" + run.stdout + run.stderr);
  assert(existsSync(join(dir, "dist", "build", "h5", "index.html")), "uni H5 夹具产物缺失");
  const server = await preview({
    root: dir,
    configFile: false,
    build: { outDir: "dist/build/h5" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  try {
    await page.goto(server.resolvedUrls.local[0]);
    await page.getByText("组件发现回归", { exact: true }).waitFor();
    await page.waitForFunction(() => !!window.audit, null, { timeout: 15000 });
    await treeScenariosUni(page);
    await tableScenariosUni(page);
    assert.deepEqual(errors, [], "uni H5 页面错误：" + errors.join(" | "));
    report.uni.covered = true;
    report.uni.ok = true;
    report.uni.note = "uni H5 生产构建 + Chrome 真实浏览器探针（同一 SFC 源码）";
  } catch (error) {
    report.uni.covered = true;
    report.uni.ok = false;
    report.uni.failures.push(String(error?.stack || error));
    throw error;
  } finally {
    await page.close();
    await new Promise((resolveClose) => server.httpServer.close(resolveClose));
  }
}

// ---------------------------------------------------------------- 主流程（Vue Web）
async function runVue(browser) {
  const files = {
    "/vue": join(lab, "node_modules", "vue", "dist", "vue.esm-browser.prod.js"),
    "/ui": join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "index.js"),
    "/css": join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "style.css"),
  };
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  await page.route("https://fixture.invalid/**", (route) => {
    const pathname = new URL(route.request().url()).pathname;
    if (files[pathname]) return route.fulfill({ path: files[pathname] });
    return route.fulfill({
      contentType: "text/html; charset=utf-8",
      body: '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><link rel="stylesheet" href="/css"><script type="importmap">{"imports":{"vue":"/vue"}}</script></head><body style="margin:0"><button id="outside" type="button">outside</button><div class="hx-root" id="app"></div></body></html>',
    });
  });
  await page.goto("https://fixture.invalid/");
  await installVueHarness(page);
  try {
    await treeScenarios(page);
    await tableScenarios(page);
    assert.deepEqual(errors, [], "Vue 页面错误：" + errors.join(" | "));
    report.vue.ok = true;
  } catch (error) {
    report.vue.ok = false;
    report.vue.failures.push(String(error?.stack || error));
    throw error;
  } finally {
    await page.close();
  }
}

// ---------------------------------------------------------------- 主入口
try {
  verifyInstalled();
  browser = await chromium.launch({ channel, headless: true });
  report.browser = { channel, version: browser.version() };
  await runVue(browser);
  await runUni(browser);
  console.log(
    `component findings passed: ${report.vue.passed.length} Vue + ${report.uni.passed.length} uni H5 checks (${channel} ${browser.version()}, v${report.version})`,
  );
} catch (error) {
  exitError = error;
  console.error(error?.stack || error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    report.ok = !exitError;
    writeFileSync(join(outDir, "component-findings.json"), JSON.stringify(report, null, 2) + "\n");
  }
  for (const dir of tempDirs) {
    try {
      // 先解除临时夹具里的 node_modules junction，避免递归清理时误入 apps/*/node_modules。
      const link = join(dir, "node_modules");
      if (existsSync(link)) {
        try {
          unlinkSync(link);
        } catch {
          try {
            rmdirSync(link);
          } catch {
            /* 已解除时交给 rmSync */
          }
        }
      }
      rmSync(dir, { recursive: true, force: true });
    } catch {
      /* 临时目录清理失败不影响结果 */
    }
  }
}
if (exitError) process.exitCode = 1;
