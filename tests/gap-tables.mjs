// VUNO-05 表格/列表-详情/游标分页回归。
// 覆盖：HnTable 行点击与键盘激活（嵌套按钮不串扰）、无操作列与旧默认兼容、列宽/对齐/隐藏/格式化/排序、
// loading/empty/error（props + retry 事件）、固定表头、dense、390 stack/scroll；HnProTable cell/行操作/
// 筛选/toolbar/pager 插槽、文案覆盖、隐藏搜索/批量、batchDisabled/verifyBatch/失败空集保护、游标模式；
// HnPagination 页码模式兼容与游标模式（prev/next/hasMore/hasPrevious/loading/disabled/aria-live/390）。
// 运行（需先 pnpm run build && ./build/clients.ps1）：在 lab 目录执行 `node tests/gap-tables.mjs`。
// 未构建前的源码预检：设置 VUNO_GAP_SOURCE=1 后运行同一命令（Vite dev 直接编译 packages/components 源码，
// 不校验已安装包摘要与 style.css 入口；正式验收仍以默认模式为准）。
// 证据：可选 VUNO_GAP_OUT=<dir> 写出 gap-tables.json。浏览器默认 Chrome，可用 HN_BROWSER 覆盖。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import vue from "@vitejs/plugin-vue";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const channel = process.env.HN_BROWSER || "chrome";
const sourceMode = process.env.VUNO_GAP_SOURCE === "1";
const outDir = process.env.VUNO_GAP_OUT ? resolve(process.env.VUNO_GAP_OUT) : null;
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const report = {
  findings: ["VUNO-05"],
  mode: sourceMode ? "source" : "installed",
  version: null,
  node: process.version,
  browser: null,
  installed: {},
  passed: [],
  failures: [],
};

function passed(label) {
  report.passed.push(label);
  console.log("PASS " + label);
}

// ---------------------------------------------------------------- 已安装包与源码同轮核对（默认模式）
function verifyInstalled() {
  const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
  report.version = version;
  const files = ["HnTable.vue", "HnProTable.vue", "HnPagination.vue", "_gap-tables.scss"];
  const dir = join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue");
  assert(existsSync(join(dir, "package.json")), "缺少 Vue 已安装包：先运行 pnpm run build 与 ./build/clients.ps1");
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  assert.equal(pkg.version, version, "Vue 安装包版本应为 " + version);
  const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
  for (const file of files) {
    const disk = sha256(join(lab, "packages", "components", file));
    assert(sources[file], "已安装包 sources.json 缺少 " + file + "（请重新构建并安装）");
    assert.equal(sources[file], disk, "已安装包 sources.json 与源码不一致：" + file + "（请重新构建并安装）");
  }
  const tableDecl = readFileSync(join(dir, "HnTable.vue.d.ts"), "utf8");
  for (const key of ["showActions", "rowKey", "clickableRows", "activeKey", "selectedKey", "dense", "maxHeight", "responsive", "rowClick", "sort"])
    assert(tableDecl.includes(key), "HnTable 声明缺少新契约：" + key);
  const proDecl = readFileSync(join(dir, "HnProTable.vue.d.ts"), "utf8");
  for (const key of ["nextCursor", "hasMore", "row-actions", "filters", "toolbar", "pager", "verifyBatch", "batchDisabled"])
    assert(proDecl.includes(key), "HnProTable 声明缺少新契约：" + key);
  const pageDecl = readFileSync(join(dir, "HnPagination.vue.d.ts"), "utf8");
  for (const key of ["hasMore", "hasPrevious", "previousLabel", "nextLabel", "prev", "next", "loading"])
    assert(pageDecl.includes(key), "HnPagination 声明缺少新契约：" + key);
  const css = readFileSync(join(dir, "style.css"), "utf8");
  for (const marker of [".hx-table-viewport", ".hx-table-sticky", ".hx-no-actions", ".hx-pagination-cursor", ".hx-pro-state"]) {
    assert(css.includes(marker), "style.css 缺少 _gap-tables.scss 规则（" + marker + "）：请在 style.scss 接入 @use");
  }
  report.installed = {
    version: pkg.version,
    hashes: Object.fromEntries(files.map((file) => [file, sha256(join(lab, "packages", "components", file))])),
  };
  passed("Vue 已安装包与当前源码同轮一致，声明与 style.css 包含新契约");
}

// ---------------------------------------------------------------- 源码预检模式（未构建前使用）
function startSourceServer() {
  const comp = join(lab, "packages", "components").replace(/\\/g, "/");
  const vueFile = join(lab, "node_modules", "vue", "dist", "vue.esm-browser.js").replace(/\\/g, "/");
  // 源码预检同样需要根主题变量（构建时由 pack.mjs 前置拼接）；只读引用现有 theme.css。
  const themeFile = (existsSync(join(lab, "theme", "theme.css"))
    ? join(lab, "theme", "theme.css")
    : join(lab, "..", "uni", "src", "styles", "theme.css")).replace(/\\/g, "/");
  const themeCss = existsSync(themeFile)
    ? readFileSync(themeFile, "utf8").replaceAll(".hn-root", ".hx-root").replaceAll(".hn-dark", ".hx-dark")
    : "";
  const html =
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>VUNO-05 source</title>' +
    '<link rel="icon" href="data:,"><link rel="stylesheet" href="/__gap-theme.css"></head>' +
    '<body style="margin:0"><div class="hx-root" id="app"></div>' +
    '<script type="module" src="/__gap-entry.js"></script></body></html>';
  const plugin = {
    name: "vuno-gap-source",
    configureServer(dev) {
      dev.middlewares.use((req, res, next) => {
        const url = (req.url || "").split("?")[0];
        const js = (body) => {
          res.setHeader("content-type", "text/javascript; charset=utf-8");
          res.end(body);
        };
        if (url === "/gap.html") {
          res.setHeader("content-type", "text/html; charset=utf-8");
          res.end(html);
          return;
        }
        if (url === "/__gap-theme.css") {
          res.setHeader("content-type", "text/css; charset=utf-8");
          res.end(themeCss);
          return;
        }
        if (url === "/__gap-entry.js") return js(
          'import "/@fs/' + comp + '/style.scss";\nimport "/@fs/' + comp + '/_gap-tables.scss";\n',
        );
        // 与组件内的 "vue" 指向同一 URL（resolve.alias），避免源码预检出现双 Vue 实例。
        if (url === "/vue") return js('export * from "/@fs/' + vueFile + '";');
        if (url === "/ui") return js(
          'export { default as HnTable } from "/@fs/' + comp + '/HnTable.vue";\n' +
            'export { default as HnProTable } from "/@fs/' + comp + '/HnProTable.vue";\n' +
            'export { default as HnPagination } from "/@fs/' + comp + '/HnPagination.vue";\n',
        );
        next();
      });
    },
  };
  return createServer({
    // 以组件目录为根，避免 Vite 依赖预扫描遍历 apps/ 下无关工程（预检只编译本次三个组件与样式）。
    root: join(lab, "packages", "components"),
    configFile: false,
    logLevel: "error",
    plugins: [vue(), plugin],
    optimizeDeps: { noDiscovery: true, include: [] },
    resolve: { alias: { vue: vueFile }, dedupe: ["vue"], preserveSymlinks: true },
    // 预检只读源码、不依赖 HMR；关闭文件监听，避免并行编辑时临时文件触发 watcher 异常。
    server: { host: "127.0.0.1", port: 0, watch: null, fs: { allow: [lab, resolve(lab, "..")] } },
  }).then(async (server) => {
    await server.listen();
    return server;
  });
}

// ---------------------------------------------------------------- 页面内夹具（只通过公开 props/事件/插槽）
async function installHarness(page) {
  await page.evaluate(async () => {
    const V = await import("/vue");
    const U = await import("/ui");
    const { h, ref, reactive, createApp } = V;
    let current = null;
    function mount(render) {
      current?.unmount();
      const app = createApp({ render });
      app.mount("#app");
      current = app;
    }
    function formatter(name) {
      if (name === "currency")
        return ({ value }) =>
          value === null || value === undefined ? "—" : "¥" + Number(value).toFixed(2);
      if (name === "unit") return ({ value }) => String(value ?? "") + " 件";
      if (name === "upper") return ({ value }) => String(value ?? "").toUpperCase();
      return undefined;
    }
    function makeColumns(specs) {
      return (specs || []).map((spec) => {
        const column = { key: spec.key, label: spec.label };
        for (const name of ["width", "minWidth", "align", "sortable", "hidden", "mobileHidden"]) {
          if (spec[name] !== undefined) column[name] = spec[name];
        }
        const cell = formatter(spec.formatter);
        if (cell) column.cell = cell;
        return column;
      });
    }
    // 与真实调用方一致：值为 undefined 的 prop 不传入，让 Vue 的默认值/Boolean 转换按“未传”处理。
    function cleanProps(source) {
      const out = {};
      for (const key of Object.keys(source)) if (source[key] !== undefined) out[key] = source[key];
      return out;
    }
    const cell = (text) => h("span", { class: "test-cell" }, text);
    const harness = {
      state: {},
      unmount() {
        current?.unmount();
        current = null;
      },
      mountTable(options = {}) {
        const audit = {
          selects: [],
          checked: [],
          rowClicks: [],
          activeKeys: [],
          selectedKeys: [],
          sorts: [],
          retries: [],
          actions: [],
        };
        const rows = ref(
          (
            options.rows || [
              { id: "r1", name: "Alpha", amount: 1 },
              { id: "r2", name: "Beta", amount: 2 },
            ]
          ).map((row) => ({ ...row })),
        );
        const checkedIds = ref(options.checkedIds ? [...options.checkedIds] : []);
        const activeKey = ref(options.activeKey === undefined ? null : options.activeKey);
        const selectedKey = ref(options.selectedKey === undefined ? null : options.selectedKey);
        const config = reactive({
          label: "测试表格",
          columns: makeColumns(
            options.columns || [
              { key: "name", label: "名称" },
              { key: "amount", label: "金额" },
            ],
          ),
          rowKey: options.rowKey,
          selectable: options.selectable === true,
          showActions: options.showActions,
          actionsLabel: options.actionsLabel,
          clickableRows: options.clickableRows === true,
          loading: options.loading === true,
          error: options.error === undefined ? false : options.error,
          loadingText: options.loadingText,
          emptyText: options.emptyText,
          errorText: options.errorText,
          retryLabel: options.retryLabel,
          dense: options.dense === true,
          height: options.height,
          maxHeight: options.maxHeight,
          stickyHeader: options.stickyHeader,
          responsive: options.responsive,
        });
        const slots = {};
        if (options.cellSlot)
          slots.cell = ({ row, column, value }) =>
            cell("SLOT:" + column.key + "=" + String(value) + ":" + String(row.id ?? row.code ?? ""));
        if (options.actionsSlot)
          slots.actions = ({ row, select }) => [
            h(
              "button",
              {
                class: "hx-link row-action",
                "aria-label": "打开 " + row.name,
                onClick: () => select(row),
              },
              "打开",
            ),
            h(
              "button",
              {
                class: "hx-link row-action",
                "aria-label": "复制 " + row.name,
                onClick: () => audit.actions.push(row.name),
              },
              "复制",
            ),
          ];
        mount(() =>
          h("div", { class: "hx-root", style: "padding:16px" }, [
            h(
              U.HnTable,
              {
                ...cleanProps(config),
                rows: rows.value,
                checkedIds: checkedIds.value,
                activeKey: options.useSelectedKey ? undefined : activeKey.value,
                selectedKey: options.useSelectedKey ? selectedKey.value : undefined,
                "onUpdate:checkedIds": (ids) => {
                  checkedIds.value = ids;
                  audit.checked.push([...ids]);
                },
                "onUpdate:activeKey": (key) => {
                  activeKey.value = key;
                  audit.activeKeys.push(key);
                },
                "onUpdate:selectedKey": (key) => {
                  selectedKey.value = key;
                  audit.selectedKeys.push(key);
                },
                onRowClick: (row, key) => audit.rowClicks.push([{ ...row }, key]),
                onSelect: (id) => audit.selects.push(id),
                onSort: (sort) => audit.sorts.push({ ...sort }),
                onRetry: () => audit.retries.push("retry"),
              },
              slots,
            ),
          ]),
        );
        harness.state.table = {
          audit,
          config,
          rows,
          activeKey,
          selectedKey,
          checkedIds,
          set(patch) {
            Object.assign(config, patch);
          },
          setRows(next) {
            rows.value = next.map((row) => ({ ...row }));
          },
        };
      },
      mountProTable(options = {}) {
        const audit = {
          batches: [],
          selects: [],
          rowClicks: [],
          sorts: [],
          activeKeys: [],
          selectedKeys: [],
          rowActions: [],
          requests: [],
          order: [],
        };
        const server = {
          rows: (
            options.rows || [
              { id: "r1", name: "周报", state: "进行中", amount: 10 },
              { id: "r2", name: "月报", state: "已完成", amount: 0 },
              { id: "r3", name: "项目计划", state: "进行中", amount: 5 },
            ]
          ).map((row) => ({ ...row })),
          handler: null,
          verify: null,
          gate: null,
        };
        // 默认分页请求：本地按 name 过滤、按 page/size 切片；测试可在页面内替换 server.handler。
        server.baseHandler = (params) => {
          const matched = server.rows.filter((row) => String(row.name ?? "").includes(params.query || ""));
          const start = (params.page - 1) * params.size;
          return { rows: matched.slice(start, start + params.size), total: matched.length };
        };
        server.handler = server.baseHandler;
        server.resetHandler = () => {
          server.handler = server.baseHandler;
        };
        const request = (params, cancel) => {
          audit.requests.push({ ...params });
          return Promise.resolve().then(() => server.handler(params, cancel));
        };
        const config = reactive({
          label: "测试项目",
          columns: makeColumns(
            options.columns || [
              { key: "name", label: "项目名称" },
              { key: "amount", label: "金额", align: "right", formatter: "currency" },
            ],
          ),
          pageSize: options.pageSize,
          rowKey: options.rowKey,
          mode: options.mode,
          cursored: options.cursored,
          searchable: options.searchable,
          hideSearch: options.hideSearch,
          hideBatch: options.hideBatch,
          showBatch: options.showBatch,
          showActions: options.showActions,
          showPager: options.showPager,
          emptyText: options.emptyText,
          errorText: options.errorText,
          loadingText: options.loadingText,
          queryLabel: options.queryLabel,
          batchLabel: options.batchLabel,
          retryLabel: options.retryLabel,
          previousLabel: options.previousLabel,
          nextLabel: options.nextLabel,
          clickableRows: options.clickableRows,
          batchDisabled: options.batchDisabled === true,
          dataSourceKey: options.dataSourceKey,
        });
        const activeKey = ref(options.activeKey === undefined ? null : options.activeKey);
        const selectedKey = ref(options.selectedKey === undefined ? null : options.selectedKey);
        let table = null;
        const slots = {};
        if (options.cellSlot)
          slots.cell = ({ row, column, value }) =>
            cell("PROCELL:" + column.key + "=" + String(value) + ":" + String(row.id ?? row.code ?? ""));
        if (options.actionsSlot)
          slots.actions = () =>
            h(
              "button",
              { class: "hx-inline legacy-toolbar", onClick: () => audit.order.push("legacy") },
              "旧工具栏",
            );
        if (options.toolbarSlot)
          slots.toolbar = () =>
            h(
              "button",
              { class: "hx-inline gap-toolbar", onClick: () => audit.order.push("toolbar") },
              "工具区",
            );
        if (options.filtersSlot)
          slots.filters = () =>
            h("input", { class: "test-filter", "aria-label": "外部筛选", value: "外部值" });
        if (options.rowActionsSlot)
          slots["row-actions"] = ({ row, select }) => [
            h(
              "button",
              {
                class: "hx-link row-action",
                "aria-label": "编辑 " + row.name,
                onClick: () => select(row),
              },
              "编辑",
            ),
            h(
              "button",
              {
                class: "hx-link row-action",
                "aria-label": "标记 " + row.name,
                onClick: () => audit.rowActions.push(row.name),
              },
              "标记",
            ),
          ];
        if (options.loadingSlot)
          slots.loading = () => h("span", { class: "slot-state slot-loading" }, "自定义加载");
        if (options.emptySlot)
          slots.empty = () => h("span", { class: "slot-state slot-empty" }, "自定义空态");
        if (options.errorSlot)
          slots.error = ({ retry }) =>
            h("span", { class: "slot-state slot-error" }, [
              h("span", "自定义错误"),
              h("button", { class: "hx-inline slot-retry", onClick: retry }, "重试槽"),
            ]);
        if (options.pagerSlot)
          slots.pager = (scope) =>
            h(
              "div",
              { class: "slot-pager" },
              "自管分页:" +
                scope.page +
                ":" +
                (scope.hasMore ? "more" : "end") +
                ":" +
                (scope.hasPrevious ? "prev" : "first"),
            );
        const slotsPresent = Object.keys(slots).length > 0;
        mount(() =>
          h("div", { class: "hx-root", style: "padding:16px" }, [
            h(
              U.HnProTable,
              {
                ...cleanProps(config),
                request,
                activeKey: activeKey.value,
                selectedKey: selectedKey.value,
                verifyBatch: options.withVerify ? (keys) => server.verify(keys.slice()) : undefined,
                "onUpdate:activeKey": (key) => {
                  activeKey.value = key;
                  audit.activeKeys.push(key);
                },
                "onUpdate:selectedKey": (key) => {
                  selectedKey.value = key;
                  audit.selectedKeys.push(key);
                },
                onBatch: (keys) => {
                  audit.order.push("batch");
                  audit.batches.push(keys.slice());
                },
                onSelect: (key) => audit.selects.push(key),
                onRowClick: (row, key) => audit.rowClicks.push([{ ...row }, key]),
                onSort: (sort) => audit.sorts.push({ ...sort }),
                ref: (el) => {
                  table = el;
                },
              },
              slotsPresent ? slots : undefined,
            ),
          ]),
        );
        harness.state.pro = {
          audit,
          server,
          config,
          activeKey,
          selectedKey,
          set(patch) {
            Object.assign(config, patch);
          },
          refresh() {
            return table.refresh();
          },
          tableExposed() {
            return typeof table?.refresh === "function";
          },
        };
      },
      mountPagination(options = {}) {
        const audit = { pages: [], sizes: [], prevs: 0, nexts: 0, order: [] };
        const config = reactive({
          modelValue: options.modelValue === undefined ? 1 : options.modelValue,
          total: options.total,
          pageSize: options.pageSize,
          sizes: options.sizes,
          disabled: options.disabled === true,
          mode: options.mode,
          hasMore: options.hasMore === true,
          hasPrevious: options.hasPrevious === true,
          loading: options.loading === true,
          previousLabel: options.previousLabel,
          nextLabel: options.nextLabel,
          loadingLabel: options.loadingLabel,
          statusText: options.statusText,
        });
        mount(() =>
          h("div", { class: "hx-root", style: "padding:16px" }, [
            h(U.HnPagination, {
              ...cleanProps(config),
              "onUpdate:modelValue": (page) => {
                config.modelValue = page;
                audit.pages.push(page);
                audit.order.push("page:" + page);
              },
              "onUpdate:pageSize": (size) => {
                config.pageSize = size;
                audit.sizes.push(size);
                audit.order.push("pageSize:" + size);
              },
              onPrev: () => {
                audit.prevs++;
              },
              onNext: () => {
                audit.nexts++;
              },
            }),
          ]),
        );
        harness.state.pager = { audit, config, set(patch) { Object.assign(config, patch); } };
      },
    };
    window.harness = harness;
  });
}

const rows = (page) => page.locator(".hx-tr:not(.hx-head):not(.hx-state-row)");
const waitRow = (page, name) => rows(page).filter({ hasText: name }).first().waitFor();
const waitText = (page, text) => page.getByText(text, { exact: true }).waitFor();
const button = (page, name) => page.getByRole("button", { name, exact: true });
// Vue 的 DOM 更新在微任务/下一帧刷新；纯事件载荷可同步断言，涉及渲染结果的断言前先等一拍。
const settle = (page) => page.waitForTimeout(80);
const auditOf = (page, key) =>
  page.evaluate((key) => JSON.parse(JSON.stringify(window.harness.state[key].audit)), key);
const activeInfo = (page) =>
  page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName || "",
      role: el?.getAttribute?.("role") || "",
      label: el?.getAttribute?.("aria-label") || "",
      row: (el?.closest?.(".hx-tr")?.innerText || "").replace(/\s+/g, " ").trim(),
    };
  });
async function forceProBatchClick(page) {
  await page.evaluate(() => {
    const target = [...document.querySelectorAll(".hx-pro-tools button")].find((el) =>
      (el.textContent || "").includes("批量处理"),
    );
    if (!target) throw new Error("缺少批量按钮");
    target.click();
  });
}
async function rowNames(page) {
  return rows(page).evaluateAll((items) =>
    items.map((item) => {
      const first = item.querySelector("[role='cell']");
      return (first?.innerText || "").replace(/\s+/g, " ").trim();
    }),
  );
}

// ---------------------------------------------------------------- HnTable：列配置、格式化、排序
async function tableColumnsAndSort(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() =>
    window.harness.mountTable({
      columns: [
        { key: "name", label: "名称", minWidth: 140, sortable: true },
        { key: "amount", label: "金额", width: 120, align: "right", sortable: true, formatter: "currency" },
        { key: "qty", label: "数量", width: 90, align: "center", formatter: "unit" },
        { key: "secret", label: "隐藏列", hidden: true },
        { key: "note", label: "备注", mobileHidden: true },
      ],
      rows: [
        { id: "r1", name: "Beta", amount: 10, qty: 2, secret: "s1", note: "n1" },
        { id: "r2", name: "Alpha", amount: 2, qty: 10, secret: "s2", note: "n2" },
        { id: "r3", name: "Gamma", amount: 1.5, qty: 1, secret: "s3", note: "n3" },
        { id: "r4", name: "Delta", amount: null, qty: 3, secret: "s4", note: "n4" },
      ],
    }),
  );
  await waitRow(page, "Beta");
  const headers = page.locator(".hx-head [role='columnheader']");
  assert.equal(await headers.count(), 5, "可见数据列 4 + 默认操作列 = 5 个 columnheader");
  const headTexts = (await headers.allInnerTexts()).map((item) => item.replace(/\s+/g, " ").trim());
  assert.ok(
    headTexts[0].startsWith("名称") &&
      headTexts[1].startsWith("金额") &&
      headTexts[2].startsWith("数量") &&
      headTexts[3] === "备注" &&
      headTexts[4] === "操作",
    "表头标签/顺序、hidden 列过滤: " + JSON.stringify(headTexts),
  );
  const tableText = await page.locator(".hx-table").innerText();
  assert.ok(!tableText.includes("隐藏列") && !tableText.includes("s1"), "hidden 列不渲染表头与单元格");
  assert.ok(tableText.includes("备注") && tableText.includes("n1"), "mobileHidden 列在桌面仍显示");
  assert.equal(await page.locator(".hx-actions:visible").count(), 5, "默认兼容：操作列表头 + 4 行操作单元格可见");
  await button(page, "查看详情：Beta（r1）").click();
  assert.deepEqual((await auditOf(page, "table")).selects, ["r1"], "旧默认查看详情仍触发 select(id)");

  const row0 = rows(page).nth(0);
  const cells = row0.locator("[role='cell']:visible");
  assert.equal(await cells.count(), 5, "数据行：4 数据列 + 1 操作列可见");
  const amountHead = await headers.nth(1).boundingBox();
  const amountCell = await cells.nth(1).boundingBox();
  assert.ok(Math.abs(amountHead.width - 120) <= 1, "金额列 width=120 生效: " + amountHead.width);
  assert.ok(
    Math.abs(amountCell.width - 120) <= 1 && Math.abs(amountCell.x - amountHead.x) <= 1,
    "表头与单元格列宽/水平位置一致",
  );
  const qtyHead = await headers.nth(2).boundingBox();
  const qtyCell = await cells.nth(2).boundingBox();
  assert.ok(Math.abs(qtyHead.width - 90) <= 1 && Math.abs(qtyCell.width - 90) <= 1, "数量列 width=90 生效");
  const align = (locator) => locator.evaluate((el) => getComputedStyle(el).textAlign);
  assert.equal(await align(cells.nth(1)), "right", "align=right");
  assert.equal(await align(cells.nth(2)), "center", "align=center");
  assert.equal(await align(cells.nth(0)), "left", "未指定 align 默认左对齐");
  const rowTexts = await rows(page).evaluateAll((items) =>
    items.map((item) => item.innerText.replace(/\s+/g, " ").trim()),
  );
  assert.ok(rowTexts[0].includes("Beta") && rowTexts[0].includes("¥10.00") && rowTexts[0].includes("2 件"), "列级 cell 格式化: " + rowTexts[0]);
  assert.ok(rowTexts[2].includes("Gamma") && rowTexts[2].includes("¥1.50"), "列级 cell 格式化数值: " + rowTexts[2]);
  assert.ok(rowTexts[3].includes("—"), "格式化器可处理 null 值: " + rowTexts[3]);

  // 排序：数值按数值比较（1.5 < 2 < 10，不是字典序 1.5 < 10 < 2）；null 始终排末位。
  await button(page, "按金额排序").click();
  await settle(page);
  assert.deepEqual(await rowNames(page), ["Gamma", "Alpha", "Beta", "Delta"], "数值升序，null 最后");
  assert.deepEqual((await auditOf(page, "table")).sorts.at(-1), { key: "amount", direction: "asc" }, "sort 事件 asc");
  assert.equal(await headers.nth(1).getAttribute("aria-sort"), "ascending", "aria-sort=ascending");
  await button(page, "按金额排序").click();
  await settle(page);
  assert.deepEqual(await rowNames(page), ["Beta", "Alpha", "Gamma", "Delta"], "数值降序，null 仍最后");
  assert.deepEqual((await auditOf(page, "table")).sorts.at(-1), { key: "amount", direction: "desc" });
  assert.equal(await headers.nth(1).getAttribute("aria-sort"), "descending");
  await button(page, "按金额排序").click();
  await settle(page);
  assert.deepEqual(await rowNames(page), ["Beta", "Alpha", "Gamma", "Delta"], "第三次点击恢复原始顺序");
  assert.deepEqual((await auditOf(page, "table")).sorts.at(-1), { key: "amount", direction: "none" });
  assert.equal(await headers.nth(1).getAttribute("aria-sort"), "none");
  await button(page, "按名称排序").click();
  await settle(page);
  assert.deepEqual(await rowNames(page), ["Alpha", "Beta", "Delta", "Gamma"], "字符串按码点升序");
  await button(page, "按名称排序").click();
  await settle(page);
  assert.deepEqual(await rowNames(page), ["Gamma", "Delta", "Beta", "Alpha"], "字符串降序");
  assert.equal(await headers.nth(0).getAttribute("aria-sort"), "descending");

  // 数字字符串同样按数值比较；null 最后。
  await page.evaluate(() =>
    window.harness.mountTable({
      columns: [{ key: "score", label: "分数", sortable: true }],
      rows: [
        { id: "a", score: "10" },
        { id: "b", score: "2" },
        { id: "c", score: "1.5" },
        { id: "d", score: null },
      ],
    }),
  );
  await waitRow(page, "10");
  await button(page, "按分数排序").click();
  await settle(page);
  assert.deepEqual(await rowNames(page), ["1.5", "2", "10", ""], "数字字符串按数值排序，null 最后");
  passed("HnTable 列宽/对齐/隐藏/格式化与数值-字符串安全排序");
}

// ---------------------------------------------------------------- HnTable：行点击、键盘、嵌套按钮、rowKey
async function tableRowInteraction(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() =>
    window.harness.mountTable({
      columns: [{ key: "name", label: "名称" }, { key: "amount", label: "金额", align: "right" }],
      rows: [
        { id: "r1", name: "Alpha", amount: 5 },
        { id: "r2", name: "Beta", amount: 7 },
        { id: "r3", name: "Gamma", amount: 9 },
      ],
      selectable: true,
      actionsSlot: true,
      clickableRows: true,
    }),
  );
  await waitRow(page, "Alpha");
  assert.equal(await rows(page).first().getAttribute("tabindex"), "0", "clickableRows 行可 Tab 聚焦");
  assert.equal(await rows(page).first().getAttribute("aria-current"), null, "未激活行无 aria-current");
  // 点击行内普通单元格文本激活行
  await rows(page).nth(1).getByText("Beta", { exact: true }).click();
  await settle(page);
  let audit = await auditOf(page, "table");
  assert.deepEqual(audit.rowClicks, [[{ id: "r2", name: "Beta", amount: 7 }, "r2"]], "rowClick 收到 (row, key)");
  assert.deepEqual(audit.activeKeys, ["r2"], "同时发出 update:activeKey");
  assert.deepEqual(audit.selectedKeys, ["r2"], "同时发出 update:selectedKey");
  assert.equal(await rows(page).nth(1).evaluate((el) => el.classList.contains("hx-active")), true, "激活行高亮");
  assert.equal(await rows(page).nth(1).getAttribute("aria-current"), "true", "激活行 aria-current=true");
  assert.equal(await page.locator(".hx-tr.hx-active").count(), 1, "仅一行高亮");
  // 点击嵌套勾选框不激活行
  await page.getByRole("checkbox", { name: "选择 r1", exact: true }).click();
  await settle(page);
  audit = await auditOf(page, "table");
  assert.deepEqual(audit.checked, [["r1"]], "勾选框仍独立更新 checkedIds");
  assert.equal(audit.rowClicks.length, 1, "点击勾选框不得触发 rowClick");
  assert.equal(await rows(page).nth(1).getAttribute("aria-current"), "true", "勾选不改变当前行");
  // 点击嵌套操作按钮不激活行
  await button(page, "复制 Alpha").click();
  await button(page, "打开 Alpha").click();
  await settle(page);
  audit = await auditOf(page, "table");
  assert.deepEqual(audit.actions, ["Alpha"], "actions 插槽自定义动作独立工作");
  assert.deepEqual(audit.selects, ["r1"], "actions 插槽 select(row) 复用 select 事件");
  assert.equal(audit.rowClicks.length, 1, "点击行操作按钮不得触发 rowClick");
  assert.equal(await rows(page).nth(1).getAttribute("aria-current"), "true", "行操作不改变当前行");

  // 键盘：行本身 Enter/Space 激活；Tab 进入嵌套勾选/操作按钮后保留各自键行为。
  await rows(page).nth(0).focus();
  await page.keyboard.press("Enter");
  await settle(page);
  audit = await auditOf(page, "table");
  assert.equal(audit.rowClicks.length, 2, "行聚焦 Enter 激活");
  assert.equal(audit.rowClicks.at(-1)[1], "r1");
  assert.equal(await rows(page).nth(0).getAttribute("aria-current"), "true", "Enter 后 r1 高亮");
  await page.keyboard.press("Tab");
  let now = await activeInfo(page);
  assert.equal(now.label, "选择 r1", "Tab 从行进入首个嵌套控件：勾选框");
  await page.keyboard.press("Space");
  await settle(page);
  audit = await auditOf(page, "table");
  assert.deepEqual(audit.checked.at(-1), [], "勾选框 Space 取消选择");
  assert.equal(audit.rowClicks.length, 2, "勾选框上的 Space 不得激活行");
  await page.keyboard.press("Tab");
  now = await activeInfo(page);
  assert.equal(now.label, "打开 Alpha", "Tab 进入行操作按钮");
  await page.keyboard.press("Enter");
  await settle(page);
  audit = await auditOf(page, "table");
  assert.deepEqual(audit.selects.at(-1), "r1", "操作按钮 Enter 触发 select");
  assert.equal(audit.rowClicks.length, 2, "操作按钮上的 Enter 不得激活行");
  await page.keyboard.press("Tab");
  now = await activeInfo(page);
  assert.equal(now.label, "复制 Alpha", "Tab 进入第二个行操作按钮");
  await page.keyboard.press("Enter");
  await settle(page);
  audit = await auditOf(page, "table");
  assert.deepEqual(audit.actions, ["Alpha", "Alpha"], "第二个行操作 Enter 触发自身动作");
  assert.equal(audit.rowClicks.length, 2, "第二个行操作上的 Enter 不得激活行");
  await page.keyboard.press("Tab");
  now = await activeInfo(page);
  assert.equal(now.role, "row", "Tab 从行操作回到下一行行根");
  assert.ok(now.row.includes("Beta"), "焦点位于第二行: " + now.row);
  await page.keyboard.press("Space");
  await settle(page);
  audit = await auditOf(page, "table");
  assert.equal(audit.rowClicks.length, 3, "行聚焦 Space 激活");
  assert.equal(audit.rowClicks.at(-1)[1], "r2");
  await rows(page).nth(2).focus();
  await page.keyboard.press("Enter");
  await settle(page);
  assert.equal((await auditOf(page, "table")).rowClicks.at(-1)[1], "r3", "第三行 Enter 激活");
  await rows(page).nth(0).focus();
  await page.keyboard.press("a");
  assert.equal((await auditOf(page, "table")).rowClicks.length, 4, "非 Enter/Space 按键不激活行");

  // rowKey + selectedKey：无 id 字段的行也能选中/高亮/查看详情；默认 id 仍兼容。
  await page.evaluate(() =>
    window.harness.mountTable({
      rowKey: "code",
      useSelectedKey: true,
      selectedKey: "c2",
      clickableRows: true,
      columns: [{ key: "name", label: "名称" }],
      rows: [
        { code: "c1", name: "甲" },
        { code: "c2", name: "乙" },
        { code: "c3", name: "丙" },
      ],
    }),
  );
  await waitRow(page, "甲");
  assert.equal(await rows(page).nth(1).getAttribute("aria-current"), "true", "selectedKey 高亮对应行");
  assert.equal(await rows(page).nth(1).evaluate((el) => el.classList.contains("hx-active")), true);
  await rows(page).nth(0).getByText("甲", { exact: true }).click();
  await settle(page);
  audit = await auditOf(page, "table");
  assert.equal(audit.rowClicks.at(-1)[1], "c1", "rowKey=code 时 rowClick 键为 code");
  assert.deepEqual(audit.selectedKeys, ["c1"], "selectedKey 受控更新事件");
  assert.equal(await rows(page).nth(0).getAttribute("aria-current"), "true", "点击后高亮迁移到 c1");
  assert.equal(await rows(page).nth(1).getAttribute("aria-current"), null);
  await button(page, "查看详情：甲（c1）").click();
  assert.deepEqual((await auditOf(page, "table")).selects, ["c1"], "rowKey=code 时默认查看详情 emit select(code)");

  // 未开启 clickableRows：行不可聚焦、点击不触发 rowClick；默认查看详情仍可用。
  await page.evaluate(() =>
    window.harness.mountTable({
      columns: [{ key: "name", label: "名称" }],
      rows: [{ id: "x1", name: "只读行" }],
    }),
  );
  await waitRow(page, "只读行");
  assert.equal(await rows(page).first().getAttribute("tabindex"), null, "未开启 clickableRows 行不进 Tab 序");
  await rows(page).first().getByText("只读行", { exact: true }).click();
  assert.deepEqual((await auditOf(page, "table")).rowClicks, [], "未开启时不触发 rowClick");
  await button(page, "查看详情：只读行（x1）").click();
  assert.deepEqual((await auditOf(page, "table")).selects, ["x1"]);
  passed("HnTable 行点击/Enter-Space/Tab 与嵌套勾选、行操作键行为互不串扰；rowKey/selectedKey 生效");
}

// ---------------------------------------------------------------- HnTable：操作列可关、无操作列语义、插槽
async function tableActionsColumn(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  const columns = [{ key: "name", label: "名称" }, { key: "note", label: "备注" }];
  const data = [{ id: "a", name: "甲", note: "n-a" }, { id: "b", name: "乙", note: "n-b" }];
  await page.evaluate(
    ({ columns, data }) => window.harness.mountTable({ showActions: false, columns, rows: data }),
    { columns, data },
  );
  await waitRow(page, "甲");
  const headers = page.locator(".hx-head [role='columnheader']");
  assert.equal(await headers.count(), 2, "showActions=false：只渲染 2 个数据列 header，无操作列表头");
  assert.ok(!(await page.locator(".hx-head").innerText()).includes("操作"), "不渲染操作表头文字");
  assert.equal(await page.getByRole("button", { name: /查看详情/ }).count(), 0, "无可见查看详情按钮");
  assert.equal(await page.locator(".hx-actions:visible").count(), 0, "操作单元格不显示");
  assert.equal(await rows(page).first().locator("[role='cell']:visible").count(), 2, "每行仅 2 个可见数据单元格");
  assert.equal(
    await page.locator("[role='table'][aria-label='测试表格'] [role='rowgroup'] [role='row']").count(),
    3,
    "table > rowgroup > row 语义：1 表头 + 2 数据行",
  );
  assert.equal(await page.locator("[role='table'] [role='columnheader']").count(), 2, "columnheader 数量与数据列一致");
  const visibleCells = await rows(page).evaluateAll((items) =>
    items.map((item) => item.querySelectorAll("[role='cell']:not([style*='display: none'])").length),
  );
  assert.ok(visibleCells.every((count) => count === 2), "隐藏的操作单元格不计入可见数据单元格: " + JSON.stringify(visibleCells));
  const lastHead = await headers.nth(1).boundingBox();
  const lastCell = await rows(page).first().locator("[role='cell']:visible").nth(1).boundingBox();
  assert.ok(lastHead.width > 100 && lastCell.width > 100, "无操作列时最后数据列正常占宽，不再是旧 88px: " + lastHead.width);
  assert.ok(Math.abs(lastHead.width - lastCell.width) <= 1, "最后数据列表头/单元格宽度一致");
  assert.equal(
    await rows(page).first().locator("[role='cell']:visible").nth(1).evaluate((el) => getComputedStyle(el).textAlign),
    "left",
    "无操作列时最后数据列默认左对齐（不再被旧 :last-child 右对齐规则影响）",
  );
  // showActions=false 优先于 actions 插槽
  await page.evaluate(
    ({ columns, data }) =>
      window.harness.mountTable({ showActions: false, actionsSlot: true, columns, rows: data }),
    { columns, data },
  );
  await waitRow(page, "甲");
  assert.equal(await page.locator(".row-action:visible").count(), 0, "showActions=false 时 actions 插槽也不显示");
  assert.equal(await page.locator(".hx-actions:visible").count(), 0);
  // 旧默认（未传 showActions、未传 actions 插槽）保持「操作/查看详情」
  await page.evaluate(
    ({ columns, data }) => window.harness.mountTable({ columns, rows: data }),
    { columns, data },
  );
  await waitRow(page, "甲");
  assert.equal(await page.locator(".hx-head [role='columnheader']").count(), 3, "旧默认仍显示操作列");
  assert.ok((await page.locator(".hx-head").innerText()).includes("操作"));
  await button(page, "查看详情：甲（a）").click();
  assert.deepEqual((await auditOf(page, "table")).selects, ["a"], "旧默认查看详情仍可用");
  // cell 插槽 + actions 插槽同时存在时保留作用域与操作
  await page.evaluate(() =>
    window.harness.mountTable({
      cellSlot: true,
      actionsSlot: true,
      columns: [{ key: "name", label: "名称" }, { key: "amount", label: "金额" }],
      rows: [{ id: "a", name: "甲", amount: 2 }],
    }),
  );
  await page.locator(".test-cell").first().waitFor();
  assert.equal(await page.locator(".test-cell").first().innerText(), "SLOT:name=甲:a", "cell 插槽收到 row/column/value");
  assert.ok((await page.locator(".hx-table").innerText()).includes("SLOT:amount=2:a"), "cell 插槽覆盖所有数据列");
  assert.equal(await page.locator(".row-action:visible").count(), 2, "actions 插槽渲染两个行操作");
  await button(page, "打开 甲").click();
  assert.deepEqual((await auditOf(page, "table")).selects, ["a"]);
  // 组件中心 HnTable 演示形态：未传 showActions + selectable + cell/actions 同时使用，操作列必须可见。
  await page.evaluate(() =>
    window.harness.mountTable({
      selectable: true,
      cellSlot: true,
      actionsSlot: true,
      columns: [{ key: "name", label: "项目名称" }, { key: "amount", label: "金额（元）" }],
      rows: [
        { id: "A1", name: "春日手账", amount: 128.5 },
        { id: "B2", name: "拾光日历", amount: 0 },
      ],
    }),
  );
  await waitRow(page, "春日手账");
  assert.equal(await page.locator(".hx-head [role='columnheader']").count(), 4, "选择 + 2 数据列 + 操作列 = 4 个表头");
  assert.equal(await page.locator(".hx-pick").count(), 2, "selectable 保留两个选择控件");
  assert.equal(await page.locator(".hx-actions:visible").count(), 3, "未传 showActions 时操作列默认可见（表头 + 2 行）");
  assert.equal(await page.locator(".row-action:visible").count(), 4, "actions 插槽每行两个操作均渲染");
  const headerX = await page
    .locator(".hx-head [role='columnheader']")
    .evaluateAll((items) => items.map((el) => Math.round(el.getBoundingClientRect().x)));
  const cellX = await rows(page)
    .first()
    .locator("[role='cell']:visible")
    .evaluateAll((items) => items.map((el) => Math.round(el.getBoundingClientRect().x)));
  assert.equal(headerX.length, 4, "表头列数");
  assert.deepEqual(cellX, headerX, "选择 + 数据列 + 操作列：桌面表头与单元格逐列水平对齐");
  const catalogRow = await rows(page).first().innerText();
  assert.ok(catalogRow.includes("SLOT:name=春日手账:A1") && catalogRow.includes("SLOT:amount=128.5:A1"), "selectable + cell 插槽同时生效: " + catalogRow);
  assert.ok(catalogRow.includes("打开") && catalogRow.includes("复制"), "selectable + actions 插槽同时生效: " + catalogRow);
  await page.getByRole("checkbox", { name: "选择 A1", exact: true }).click();
  await settle(page);
  assert.equal(await page.getByRole("checkbox", { name: "选择 A1", exact: true }).getAttribute("aria-checked"), "true", "selectable 勾选独立于行操作");
  assert.deepEqual((await auditOf(page, "table")).selects, [], "勾选不误触 select");
  passed("HnTable 操作列可关闭且无操作列语义正确；旧默认与 cell/actions 插槽保持兼容");
}

// ---------------------------------------------------------------- HnTable：loading / empty / error
async function tableStates(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  const base = { columns: [{ key: "name", label: "名称" }], rows: [{ id: "a", name: "甲" }, { id: "b", name: "乙" }] };
  await page.evaluate((base) => window.harness.mountTable({ ...base, loading: true }), base);
  await page.getByRole("status").filter({ hasText: "加载中…" }).waitFor();
  assert.equal(await rows(page).count(), 0, "加载中不渲染数据行");
  assert.equal(await page.locator(".hx-head").isVisible(), true, "加载中保留表头");
  await page.evaluate(() => window.harness.state.table.set({ loading: false }));
  await waitRow(page, "甲");
  assert.equal(await rows(page).count(), 2, "加载结束后恢复数据行");
  // 自定义错误文案 + 重试事件
  await page.evaluate(() => window.harness.state.table.set({ error: "数据读取失败", retryLabel: "重新加载" }));
  await page.getByRole("alert").filter({ hasText: "数据读取失败" }).waitFor();
  assert.equal(await rows(page).count(), 0, "错误态不渲染数据行");
  await button(page, "重新加载").click();
  assert.deepEqual((await auditOf(page, "table")).retries, ["retry"], "重试按钮 emit retry");
  // 默认错误文案与重试文案
  await page.evaluate(() => window.harness.state.table.set({ error: true, retryLabel: undefined }));
  await page.getByRole("alert").filter({ hasText: "加载失败" }).waitFor();
  await button(page, "重试").waitFor();
  // 清错 + 空集 + 自定义空文案
  await page.evaluate(() => {
    const state = window.harness.state.table;
    state.set({ error: false, emptyText: "还没有记录" });
    state.setRows([]);
  });
  await waitText(page, "还没有记录");
  assert.equal(await rows(page).count(), 0, "空集不渲染数据行");
  assert.equal(await page.locator(".hx-empty").count(), 1, "空态保持 .hx-empty 类");
  assert.equal(
    await page.locator(".hx-empty").evaluate((el) => !!el.closest("[role='row']") && el.getAttribute("role") === "cell"),
    true,
    "空态位于 role=row > role=cell 内",
  );
  await page.evaluate(() => window.harness.state.table.set({ emptyText: undefined }));
  await page.evaluate((base) => window.harness.mountTable({ ...base, rows: [] }), base);
  await waitText(page, "没有匹配的项目");
  passed("HnTable loading/empty/error 状态与重试、空态语义（props 覆盖，不新增具名插槽）");
}

// ---------------------------------------------------------------- HnTable：sticky / dense / 390 stack+scroll
async function tableLayout(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  const many = Array.from({ length: 24 }, (_, index) => ({ id: "row-" + index, name: "项目 " + index, amount: index * 10 }));
  const columns = [
    { key: "name", label: "名称", minWidth: 120 },
    { key: "amount", label: "金额", align: "right", formatter: "currency" },
  ];
  await page.evaluate(
    ({ rows, columns }) =>
      window.harness.mountTable({ columns, rows, maxHeight: 160, selectable: true }),
    { rows: many, columns },
  );
  await waitRow(page, "项目 0");
  const viewport = page.locator(".hx-table-viewport");
  const metrics = await viewport.evaluate((el) => ({
    clientHeight: el.clientHeight,
    scrollHeight: el.scrollHeight,
    overflowY: getComputedStyle(el).overflowY,
  }));
  assert.ok(
    metrics.scrollHeight > metrics.clientHeight && metrics.clientHeight <= 162,
    "maxHeight=160 形成内部纵向滚动: " + JSON.stringify(metrics),
  );
  const sticky = await page.locator(".hx-head").evaluate((el) => ({
    position: getComputedStyle(el).position,
    top: getComputedStyle(el).top,
  }));
  assert.equal(sticky.position, "sticky", "maxHeight 下 sticky 表头");
  assert.equal(sticky.top, "0px", "sticky top=0");
  const headBefore = await page.locator(".hx-head").boundingBox();
  await viewport.evaluate((el) => {
    el.scrollTop = 140;
  });
  await page.waitForTimeout(80);
  const headAfter = await page.locator(".hx-head").boundingBox();
  assert.ok(Math.abs(headAfter.y - headBefore.y) <= 1, "视口滚动 140px 后表头仍固定在顶部");
  assert.ok((await page.locator(".hx-head").isVisible()), "固定表头保持可见");
  const normalPad = await rows(page).first().evaluate((el) => getComputedStyle(el).paddingTop);
  assert.equal(normalPad, "10px", "默认行内边距 10px");
  // dense
  await page.evaluate(
    ({ rows }) =>
      window.harness.mountTable({ columns: [{ key: "name", label: "名称" }, { key: "amount", label: "金额" }], rows, dense: true }),
    { rows: many },
  );
  await waitRow(page, "项目 0");
  assert.equal(await page.locator(".hx-table.hx-table-dense").count(), 1, "dense 根类名");
  assert.equal(await rows(page).first().evaluate((el) => getComputedStyle(el).paddingTop), "6px", "dense 行内边距更紧凑");
  // stickyHeader=false 可关闭
  await page.evaluate((rows) => window.harness.mountTable({ rows, maxHeight: 160, stickyHeader: false }), many);
  await waitRow(page, "项目 0");
  assert.notEqual(
    await page.locator(".hx-head").evaluate((el) => getComputedStyle(el).position),
    "sticky",
    "stickyHeader=false 关闭固定表头",
  );

  // 390 stack：卡片堆叠、mobileHidden 生效、页面不横向溢出
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() =>
    window.harness.mountTable({
      columns: [
        { key: "name", label: "名称" },
        { key: "amount", label: "金额", align: "right" },
        { key: "note", label: "内部备注", mobileHidden: true },
        { key: "extra", label: "补充说明" },
      ],
      rows: [
        {
          id: "a",
          name: "春日手账",
          amount: 128.5,
          note: "仅桌面",
          extra: "很长的补充说明文字用于验证三百九十宽度下不会撑破页面布局",
        },
      ],
      selectable: true,
      actionsSlot: true,
    }),
  );
  await waitRow(page, "春日手账");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "390 stack 无页面横向溢出");
  assert.equal(await page.locator(".hx-mobile-label").first().isVisible(), true, "stack 模式显示移动端标签");
  assert.equal(await page.locator(".hx-head").isVisible(), false, "stack 模式隐藏表头");
  assert.equal(await page.locator(".hx-td.hx-mobile-hidden:visible").count(), 0, "stack 模式隐藏 mobileHidden 列");
  assert.equal(await rows(page).first().evaluate((el) => getComputedStyle(el).flexDirection), "column", "stack 模式行纵向堆叠");
  assert.equal(await page.locator(".row-action:visible").count(), 2, "stack 模式行操作仍可用");
  // 390 scroll：表头保留、列不隐藏、横向滚动在内部、页面不溢出
  await page.evaluate(() =>
    window.harness.mountTable({
      columns: [
        { key: "name", label: "名称", width: 140 },
        { key: "amount", label: "金额", width: 120, align: "right" },
        { key: "note", label: "内部备注", mobileHidden: true, width: 120 },
        { key: "extra", label: "补充说明", width: 200 },
      ],
      rows: [
        {
          id: "a",
          name: "春日手账",
          amount: 128.5,
          note: "内部备注内容",
          extra: "很长的补充说明文字用于验证横向滚动",
        },
      ],
      selectable: true,
      actionsSlot: true,
      responsive: "scroll",
    }),
  );
  await waitRow(page, "春日手账");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "390 scroll 页面本身不溢出");
  const scrollMetrics = await page.locator(".hx-table-viewport").evaluate((el) => ({
    clientWidth: el.clientWidth,
    scrollWidth: el.scrollWidth,
    overflowX: getComputedStyle(el).overflowX,
  }));
  assert.ok(
    scrollMetrics.scrollWidth > scrollMetrics.clientWidth && scrollMetrics.clientWidth <= 390,
    "scroll 模式在 .hx-table-viewport 内横向滚动: " + JSON.stringify(scrollMetrics),
  );
  assert.equal(await page.locator(".hx-head").isVisible(), true, "scroll 模式移动端保留表头");
  assert.equal(await page.locator(".hx-mobile-label").first().isVisible(), false, "scroll 模式不显示移动端标签");
  assert.equal(
    await rows(page).first().locator(".hx-td.hx-mobile-hidden:visible").count(),
    1,
    "scroll 模式数据行保留 mobileHidden 列（可滚动查看），表头同样保留",
  );
  assert.equal(await page.locator(".hx-head [role='columnheader']").count(), 6, "scroll 模式保留全部 4 数据列 + 选择 + 操作");
  await page.setViewportSize({ width: 1280, height: 900 });
  passed("HnTable 固定表头/dense 与 390 stack（不溢出、隐藏列）和 scroll（内部横向滚动）");
}

// ---------------------------------------------------------------- HnProTable：插槽、查询隔离、批量保护
async function proTableSlotsAndBatch(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  const rowsData = [
    { id: "r1", name: "周报", state: "进行中", amount: 10 },
    { id: "r2", name: "月报", state: "已完成", amount: 0 },
    { id: "r3", name: "项目计划", state: "进行中", amount: 5 },
  ];
  await page.evaluate(
    (rowsData) =>
      window.harness.mountProTable({
        columns: [
          { key: "name", label: "项目名称", sortable: true },
          { key: "state", label: "状态", align: "center" },
          { key: "amount", label: "金额", align: "right", formatter: "currency" },
        ],
        rows: rowsData,
        pageSize: 2,
        cellSlot: true,
        rowActionsSlot: true,
        filtersSlot: true,
        actionsSlot: true,
        toolbarSlot: true,
        withVerify: true,
      }),
    rowsData,
  );
  await waitRow(page, "周报");
  assert.equal(await page.locator(".test-filter").inputValue(), "外部值", "filters 插槽渲染在搜索框之前");
  assert.equal(await button(page, "旧工具栏").isVisible(), true, "既有 actions 工具栏插槽保留");
  assert.equal(await button(page, "工具区").isVisible(), true, "新增 toolbar 插槽渲染");
  assert.equal(await button(page, "查询").isVisible(), true, "默认查询按钮文案保留");
  assert.equal(await button(page, "批量处理 0").isDisabled(), true, "无选择时批量入口禁用");
  // cell 插槽与分页
  assert.ok((await rows(page).first().innerText()).includes("PROCELL:name=周报:r1"), "cell 插槽透传 {row,column,value}");
  assert.equal(await page.locator(".hx-page-count").innerText(), "第 1 页，共 2 页", "pageSize=2 时页码模式正常");
  // 查询只读搜索框文本，不被排在前面的外部筛选输入污染
  await page.locator(".hx-pro-search input").fill("项目");
  await button(page, "查询").click();
  await waitRow(page, "项目计划");
  let audit = await auditOf(page, "pro");
  assert.deepEqual(audit.requests.at(-1), { page: 1, size: 2, query: "项目" }, "查询值来自搜索框；分页请求保持旧 {page,size,query} 契约");
  assert.equal(await rows(page).count(), 1, "查询后仅剩 1 行");
  assert.ok((await rows(page).first().innerText()).includes("PROCELL:state=进行中:r3"), "cell 插槽覆盖所有列");
  assert.equal(await button(page, "批量处理 0").isDisabled(), true, "查询重置选择");
  // 行操作插槽
  assert.equal(await page.locator(".row-action:visible").count(), 2, "row-actions 渲染两个行操作");
  await button(page, "标记 项目计划").click();
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.rowActions, ["项目计划"], "row-actions 自定义动作独立工作");
  await button(page, "编辑 项目计划").click();
  audit = await auditOf(page, "pro");
  assert.equal(audit.selects.at(-1), "r3", "row-actions 的 select(row) 复用 select 事件");
  assert.ok(!audit.rowClicks.length, "行操作不触发 rowClick");
  // 重置查询回第 1 页
  await page.locator(".hx-pro-search input").fill("");
  await button(page, "查询").click();
  await waitRow(page, "周报");
  await waitRow(page, "月报");
  // 批量保护：verifyBatch 拒绝 → 不提交；通过 → 提交
  await page.getByRole("checkbox", { name: "选择 r1", exact: true }).click();
  await page.getByRole("checkbox", { name: "选择 r2", exact: true }).click();
  await button(page, "批量处理 2").waitFor();
  assert.equal(await button(page, "批量处理 2").isEnabled(), true, "选择后批量入口可用");
  await page.evaluate(() => {
    window.harness.state.pro.server.verify = async () => false;
  });
  await button(page, "批量处理 2").click();
  await waitText(page, "批量复核未通过，已选 2 项待确认");
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.batches, [], "verifyBatch 返回 false 不提交");
  assert.equal(await page.getByRole("checkbox", { name: "选择 r1", exact: true }).getAttribute("aria-checked"), "true", "复核拒绝保留选择");
  await page.evaluate(() => {
    const server = window.harness.state.pro.server;
    server.lastVerify = null;
    server.verify = async (keys) => {
      server.lastVerify = keys;
      return true;
    };
  });
  await button(page, "批量处理 2").click();
  await page.waitForFunction(() => window.harness.state.pro.audit.batches.length === 1);
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.batches, [["r1", "r2"]], "复核通过后 emit batch");
  assert.deepEqual(await page.evaluate(() => window.harness.state.pro.server.lastVerify), ["r1", "r2"], "verifyBatch 收到待提交键");
  // batchDisabled：宿主强制禁用，强制点击也不提交；解除后恢复
  await page.evaluate(() => window.harness.state.pro.set({ batchDisabled: true }));
  await page.waitForFunction(() => {
    const target = [...document.querySelectorAll(".hx-pro-tools button")].find((el) =>
      (el.textContent || "").includes("批量处理"),
    );
    return !!target && target.disabled;
  });
  assert.equal(await button(page, "批量处理 2").isDisabled(), true, "batchDisabled 禁用批量入口");
  await forceProBatchClick(page);
  await page.waitForTimeout(80);
  assert.equal((await auditOf(page, "pro")).batches.length, 1, "batchDisabled 时强制点击不提交");
  await page.evaluate(() => window.harness.state.pro.set({ batchDisabled: false }));
  await page.waitForFunction(() => {
    const target = [...document.querySelectorAll(".hx-pro-tools button")].find((el) =>
      (el.textContent || "").includes("批量处理"),
    );
    return !!target && !target.disabled;
  });
  // 失败/空集保护仍生效（新插槽开启时）
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => {
      throw new Error("Synthetic offline");
    };
  });
  await page.evaluate(() => window.harness.state.pro.refresh());
  await page.getByRole("button", { name: "请求失败，重试", exact: true }).waitFor();
  await waitText(page, "刷新失败，已选 2 项待确认");
  assert.equal(await rows(page).count(), 0, "失败态不渲染旧行");
  assert.equal(await button(page, "批量处理 2").isDisabled(), true, "失败态批量入口禁用");
  await forceProBatchClick(page);
  await page.waitForTimeout(80);
  assert.equal((await auditOf(page, "pro")).batches.length, 1, "失败态不得提交旧选择");
  await page.evaluate(() => window.harness.state.pro.server.resetHandler());
  await button(page, "请求失败，重试").click();
  await waitRow(page, "周报");
  assert.equal(await page.getByRole("checkbox", { name: "选择 r1", exact: true }).getAttribute("aria-checked"), "true", "失败恢复后保留选择");
  assert.equal(await button(page, "批量处理 2").isEnabled(), true, "失败恢复后批量入口重新可用");
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => ({ rows: [], total: 0 });
  });
  await page.evaluate(() => window.harness.state.pro.refresh());
  await waitText(page, "暂无数据");
  await waitText(page, "当前结果为空，已选 2 项待确认");
  assert.equal(await button(page, "批量处理 2").isDisabled(), true, "空集时批量入口禁用");
  await forceProBatchClick(page);
  await page.waitForTimeout(80);
  assert.equal((await auditOf(page, "pro")).batches.length, 1, "空集不得提交旧选择");
  await page.evaluate(() => window.harness.state.pro.server.resetHandler());
  await page.evaluate(() => window.harness.state.pro.refresh());
  await waitRow(page, "周报");
  assert.equal(await page.getByRole("checkbox", { name: "选择 r1", exact: true }).getAttribute("aria-checked"), "true", "空集恢复后保留选择");
  assert.equal(await button(page, "批量处理 2").isEnabled(), true);
  assert.equal(await page.evaluate(() => window.harness.state.pro.tableExposed()), true, "refresh 方法仍公开");

  // hideBatch / hideSearch / searchable=false
  await page.evaluate(() => window.harness.state.pro.set({ hideBatch: true }));
  await page.waitForFunction(() => ![...document.querySelectorAll(".hx-pro-tools button")].some((el) => (el.textContent || "").includes("批量处理")));
  assert.equal(await page.locator(".hx-pro-tools button").filter({ hasText: "批量处理" }).count(), 0, "hideBatch 隐藏批量入口");
  await page.evaluate(() => window.harness.state.pro.set({ hideBatch: false, hideSearch: true }));
  await page.waitForFunction(() => !document.querySelector(".hx-pro-search"));
  assert.equal(await page.getByRole("button", { name: "查询", exact: true }).count(), 0, "hideSearch 隐藏查询按钮");
  assert.equal(await page.locator(".hx-pro-search input").count(), 0, "hideSearch 隐藏搜索框");
  assert.equal(await button(page, "旧工具栏").isVisible(), true, "隐藏搜索后工具栏与插槽仍可用");
  await page.evaluate(() => window.harness.state.pro.set({ hideSearch: false, searchable: false }));
  await page.waitForFunction(() => !document.querySelector(".hx-pro-search"));
  assert.equal(await page.getByRole("button", { name: "查询", exact: true }).count(), 0, "searchable=false 等价隐藏搜索");
  passed("HnProTable cell/行操作/筛选/toolbar 插槽、查询隔离与 verifyBatch/batchDisabled/失败空集保护");
}

// ---------------------------------------------------------------- HnProTable：文案/状态插槽/隐藏与 pager 插槽
async function proTableStatesTexts(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() =>
    window.harness.mountProTable({
      columns: [{ key: "name", label: "项目名称" }],
      rows: [{ id: "a", name: "甲" }, { id: "b", name: "乙" }],
      queryLabel: "搜索一下",
      batchLabel: "提交所选",
      loadingText: "加载数据中…",
      errorText: "加载失败",
      retryLabel: "再试一次",
      emptyText: "没有符合条件的项目",
    }),
  );
  await waitRow(page, "甲");
  assert.equal((await button(page, "搜索一下").innerText()).trim(), "搜索一下", "queryLabel 覆盖查询按钮文案");
  assert.equal((await button(page, "提交所选 0").innerText()).trim(), "提交所选 0", "batchLabel 覆盖批量按钮文案");
  await page.evaluate(() => {
    const server = window.harness.state.pro.server;
    server.handler = () => new Promise((resolve) => (server.gate = { resolve }));
  });
  await button(page, "搜索一下").click();
  await page.getByRole("status").filter({ hasText: "加载数据中…" }).waitFor();
  await page.evaluate(() => window.harness.state.pro.server.gate.resolve({ rows: [{ id: "c", name: "丙" }], total: 1 }));
  await waitRow(page, "丙");
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => {
      throw new Error("Synthetic offline");
    };
  });
  await button(page, "搜索一下").click();
  await page.getByRole("alert").filter({ hasText: "加载失败" }).waitFor();
  await button(page, "再试一次").waitFor();
  assert.equal(await button(page, "请求失败，重试").count(), 0, "自定义错误文案时不再输出旧默认单按钮");
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => ({ rows: [], total: 0 });
  });
  await button(page, "再试一次").click();
  await waitText(page, "没有符合条件的项目");
  // 旧默认错误单按钮文案（不覆盖 errorText/retryLabel）
  await page.evaluate(() => window.harness.mountProTable({ columns: [{ key: "name", label: "项目名称" }] }));
  await waitRow(page, "周报");
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => {
      throw new Error("Synthetic offline");
    };
  });
  await page.evaluate(() => window.harness.state.pro.refresh());
  await page.getByRole("button", { name: "请求失败，重试", exact: true }).waitFor();
  assert.equal((await button(page, "批量处理 0").innerText()).trim(), "批量处理 0", "旧默认批量文案保留");

  // loading/empty/error 具名插槽
  await page.evaluate(() =>
    window.harness.mountProTable({
      columns: [{ key: "name", label: "项目名称" }],
      loadingSlot: true,
      emptySlot: true,
      errorSlot: true,
    }),
  );
  await waitRow(page, "周报");
  await page.evaluate(() => {
    const server = window.harness.state.pro.server;
    server.handler = () => new Promise((resolve) => (server.gate = { resolve }));
  });
  await button(page, "查询").click();
  await page.getByRole("status").filter({ hasText: "自定义加载" }).waitFor();
  await page.evaluate(() => window.harness.state.pro.server.gate.resolve({ rows: [], total: 0 }));
  await waitText(page, "自定义空态");
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => {
      throw new Error("Synthetic offline");
    };
  });
  await button(page, "查询").click();
  await waitText(page, "自定义错误");
  await button(page, "重试槽").waitFor();
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => ({ rows: [{ id: "z", name: "恢复" }], total: 1 });
  });
  await button(page, "重试槽").click();
  await waitRow(page, "恢复");

  // showPager=false：宿主自管分页，不渲染内置分页
  await page.evaluate(() =>
    window.harness.mountProTable({
      columns: [{ key: "name", label: "项目名称" }],
      rows: [{ id: "a", name: "甲" }, { id: "b", name: "乙" }, { id: "c", name: "丙" }],
      pageSize: 1,
      showPager: false,
    }),
  );
  await waitRow(page, "甲");
  assert.equal(await page.locator(".hx-pagination").count(), 0, "showPager=false 不渲染内置分页");
  // pager 插槽：替代内置分页并收到状态
  await page.evaluate(() =>
    window.harness.mountProTable({
      columns: [{ key: "name", label: "项目名称" }],
      rows: [{ id: "a", name: "甲" }, { id: "b", name: "乙" }, { id: "c", name: "丙" }],
      pageSize: 1,
      pagerSlot: true,
    }),
  );
  await page.locator(".slot-pager").waitFor();
  assert.equal((await page.locator(".slot-pager").innerText()).trim(), "自管分页:1:end:first", "pager 插槽收到 page/hasMore/hasPrevious 状态");
  assert.equal(await page.locator(".hx-pagination").count(), 0, "pager 插槽替代内置分页");

  // showActions=false 时 ProTable 也不渲染行操作列
  await page.evaluate(() =>
    window.harness.mountProTable({
      columns: [{ key: "name", label: "项目名称" }],
      showActions: false,
      rowActionsSlot: true,
    }),
  );
  await waitRow(page, "周报");
  assert.equal(await page.locator(".hx-actions:visible").count(), 0, "ProTable showActions=false 隐藏操作列");
  assert.equal(await page.locator(".row-action:visible").count(), 0, "操作列关闭时不渲染行操作插槽");
  passed("HnProTable 文案覆盖、loading/empty/error 状态插槽、showPager/pager 插槽与 showActions=false");
}

// ---------------------------------------------------------------- HnProTable：游标模式
async function proTableCursor(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() =>
    window.harness.mountProTable({
      mode: "cursor",
      columns: [
        { key: "name", label: "名称" },
        { key: "amount", label: "金额", align: "right", formatter: "currency" },
      ],
      pageSize: 2,
    }),
  );
  await waitRow(page, "周报");
  // 在页面上下文安装游标响应：不提供 total，仅 hasMore + nextCursor。
  await page.evaluate(() => {
    const server = window.harness.state.pro.server;
    const pages = {
      "": { rows: [{ id: "c1", name: "甲", amount: 1 }, { id: "c2", name: "乙", amount: 2 }], hasMore: true, nextCursor: "p2" },
      p2: { rows: [{ id: "c3", name: "丙", amount: 3 }, { id: "c4", name: "丁", amount: 4 }], hasMore: true, nextCursor: "p3" },
      p3: { rows: [{ id: "c5", name: "戊", amount: 5 }], hasMore: false },
    };
    server.cursorPages = pages;
    window.__gapCursorPages = pages;
    server.handler = (params) => pages[params.cursor ?? ""];
  });
  await page.evaluate(() => window.harness.state.pro.refresh());
  await waitRow(page, "甲");
  await settle(page);
  let audit = await auditOf(page, "pro");
  let last = audit.requests.at(-1);
  assert.deepEqual(last, { page: 1, size: 2, query: "", cursor: "" }, "游标首屏请求 {page:1,size,query,cursor:''}");
  assert.equal(await page.locator(".hx-page-count").isVisible(), false, "游标模式不显示页码模式计数");
  assert.equal(await page.locator(".hx-cursor-prev").isVisible(), true, "游标上一页可见");
  assert.equal(await page.locator(".hx-cursor-next").isVisible(), true, "游标下一页可见");
  assert.equal(await page.getByRole("button", { name: "下一页", exact: true }).count(), 1, "同一时刻仅一个可见「下一页」（页码控件已隐藏）");
  assert.equal(await page.locator(".hx-cursor-prev").isDisabled(), true, "首屏上一页禁用");
  assert.equal(await page.locator(".hx-cursor-next").isDisabled(), false, "hasMore=true 下一页可用");
  const status = page.locator(".hx-cursor-status");
  assert.equal(await status.getAttribute("role"), "status");
  assert.equal(await status.getAttribute("aria-live"), "polite");
  assert.equal((await status.innerText()).trim(), "第 1 页 · 还有更多", "游标 aria-live 状态");
  // 下一页：request 收到 nextCursor；页码序号递增但不强制 total
  await page.locator(".hx-cursor-next").click();
  await waitRow(page, "丙");
  await settle(page);
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.requests.at(-1), { page: 2, size: 2, query: "", cursor: "p2" }, "下一页请求 cursor=nextCursor");
  assert.equal(await page.locator(".hx-cursor-prev").isDisabled(), false, "第二页上一页可用");
  assert.equal((await status.innerText()).trim(), "第 2 页 · 还有更多");
  // 跨游标页选择保留
  await page.getByRole("checkbox", { name: "选择 c3", exact: true }).click();
  await button(page, "批量处理 1").waitFor();
  assert.equal(await button(page, "批量处理 1").isEnabled(), true);
  await page.locator(".hx-cursor-next").click();
  await waitRow(page, "戊");
  await settle(page);
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.requests.at(-1), { page: 3, size: 2, query: "", cursor: "p3" }, "末页请求 cursor=p3");
  assert.equal(await page.locator(".hx-cursor-next").isDisabled(), true, "hasMore=false 下一页禁用");
  assert.equal(await page.locator(".hx-cursor-prev").isDisabled(), false);
  assert.equal((await status.innerText()).trim(), "第 3 页 · 已到末尾");
  assert.equal(await page.getByRole("checkbox").count(), 1, "末页仅 1 行");
  assert.equal(await button(page, "批量处理 1").isEnabled(), true, "跨游标页已选 c3 仍可批量");
  await button(page, "批量处理 1").click();
  await page.waitForFunction(() => window.harness.state.pro.audit.batches.length === 1);
  assert.deepEqual((await auditOf(page, "pro")).batches, [["c3"]], "跨游标页批量提交完整选择");
  await page.locator(".hx-cursor-prev").click();
  await waitRow(page, "丙");
  await settle(page);
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.requests.at(-1), { page: 2, size: 2, query: "", cursor: "p2" }, "上一页回到游标栈顶 cursor");
  assert.equal(
    await page.getByRole("checkbox", { name: "选择 c3", exact: true }).getAttribute("aria-checked"),
    "true",
    "返回上一游标页后选择保持",
  );
  // loading：请求挂起时两个游标按钮禁用、状态播报
  await page.evaluate(() => {
    const server = window.harness.state.pro.server;
    server.handler = (params) =>
      params.cursor === "p3"
        ? new Promise((resolve) => (server.gate = { resolve }))
        : server.cursorPages[params.cursor ?? ""];
  });
  await page.locator(".hx-cursor-next").click();
  await page.waitForFunction(() => window.harness.state.pro.server.gate !== null);
  await page.waitForFunction(
    () =>
      document.querySelector(".hx-cursor-next")?.disabled === true &&
      document.querySelector(".hx-cursor-prev")?.disabled === true &&
      document.querySelector(".hx-cursor-status")?.textContent.trim() === "第 3 页 · 读取中…",
  );
  assert.equal(await page.locator(".hx-cursor-next").isDisabled(), true, "加载中下一页禁用");
  assert.equal(await page.locator(".hx-cursor-prev").isDisabled(), true, "加载中上一页禁用");
  assert.equal((await status.innerText()).trim(), "第 3 页 · 读取中…", "加载中 aria-live 状态");
  await page.evaluate(() => window.harness.state.pro.server.gate.resolve(window.harness.state.pro.server.cursorPages.p3));
  await waitRow(page, "戊");
  await page.waitForFunction(
    () => document.querySelector(".hx-cursor-status")?.textContent.trim() === "第 3 页 · 已到末尾",
  );
  assert.equal((await status.innerText()).trim(), "第 3 页 · 已到末尾");
  await page.locator(".hx-cursor-prev").click();
  await waitRow(page, "丙");
  await settle(page);

  // hasMore=true 但没有 nextCursor：无法继续，下一页禁用（契约：hasMore 需配 nextCursor）
  await page.evaluate(() => {
    window.harness.state.pro.server.handler = async () => ({
      rows: [{ id: "n1", name: "无游标" }],
      hasMore: true,
    });
  });
  await page.evaluate(() => window.harness.state.pro.refresh());
  await waitRow(page, "无游标");
  await page.waitForFunction(() => document.querySelector(".hx-cursor-next")?.disabled === true);
  assert.equal(await page.locator(".hx-cursor-next").isDisabled(), true, "hasMore=true 缺 nextCursor 时不提供下一页");

  // cursored=true 等价 mode="cursor"
  await page.evaluate(() =>
    window.harness.mountProTable({
      cursored: true,
      columns: [{ key: "name", label: "项目名称" }],
    }),
  );
  await waitRow(page, "周报");
  await settle(page);
  assert.equal(await page.locator(".hx-cursor-next").isVisible(), true, "cursored=true 启用游标分页");
  assert.equal(await page.locator(".hx-page-count").isVisible(), false);

  // 390：游标分页与表格不横向溢出
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    const server = window.harness.state.pro.server;
    server.handler = (params) => window.__gapCursorPages[params.cursor ?? ""];
  });
  await page.evaluate(() => window.harness.state.pro.refresh());
  await waitRow(page, "甲");
  await page.waitForFunction(
    () => document.querySelector(".hx-cursor-status")?.textContent.trim() === "第 1 页 · 还有更多",
  );
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "390 游标 ProTable 无页面横向溢出");
  assert.equal(await page.locator(".hx-cursor-next").isVisible(), true);
  assert.equal((await status.innerText()).trim(), "第 1 页 · 还有更多");
  const groupBox = await page.locator(".hx-cursor-group").boundingBox();
  assert.ok(groupBox.x >= 0 && groupBox.x + groupBox.width <= 390, "390 游标分页组在视口内");
  await page.locator(".hx-cursor-next").click();
  await waitRow(page, "丙");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "390 游标翻页后仍不溢出");
  await page.setViewportSize({ width: 1280, height: 900 });
  passed("HnProTable 游标模式：nextCursor/hasMore、上一页栈、跨页选择、loading 禁用、cursored 别名与 390 布局");
}

// ---------------------------------------------------------------- HnProTable：行点击/排序透传（轻量）
async function proTableRowPassThrough(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() =>
    window.harness.mountProTable({
      columns: [{ key: "name", label: "项目名称", sortable: true }],
      clickableRows: true,
      activeKey: "r1",
    }),
  );
  await waitRow(page, "周报");
  assert.equal(await rows(page).filter({ hasText: "周报" }).first().getAttribute("aria-current"), "true", "activeKey 透传高亮");
  await rows(page).filter({ hasText: "月报" }).first().getByText("月报", { exact: true }).click();
  let audit = await auditOf(page, "pro");
  assert.equal(audit.rowClicks.at(-1)[1], "r2", "HnProTable 透传 rowClick(row,key)");
  assert.deepEqual(audit.activeKeys, ["r2"], "HnProTable 透传 update:activeKey");
  await page.evaluate(() => window.harness.state.pro.set({ activeKey: "r2" }));
  await page.waitForFunction(() => {
    const target = [...document.querySelectorAll(".hx-tr")].find((el) => (el.textContent || "").includes("月报"));
    return !!target && target.getAttribute("aria-current") === "true";
  });
  await button(page, "按项目名称排序").click();
  await page.waitForFunction(() => window.harness.state.pro.audit.sorts.length === 1);
  audit = await auditOf(page, "pro");
  assert.deepEqual(audit.sorts[0], { key: "name", direction: "asc" }, "HnProTable 透传 sort 事件");
  passed("HnProTable 透传 rowClick/update:activeKey 与 sort（列配置 sortable 生效）");
}

// ---------------------------------------------------------------- HnPagination：页码模式 + 游标模式
async function paginationScenarios(page) {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() =>
    window.harness.mountPagination({ modelValue: 1, total: 38, pageSize: 5, sizes: [5, 10, 20] }),
  );
  await page.locator(".hx-page-count").waitFor();
  assert.equal(await page.locator(".hx-page-count").innerText(), "第 1 页，共 8 页", "页码模式计数保留");
  assert.equal(await page.locator(".hx-page-count").getAttribute("aria-live"), "polite");
  assert.equal(await page.getByRole("group", { name: "分页" }).count(), 1);
  const prev = page.locator(".hx-page-prev");
  const next = page.locator(".hx-page-next");
  assert.equal(await prev.isDisabled(), true, "首页上一页禁用");
  assert.equal(await next.isDisabled(), false);
  await next.click();
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 2 页，共 8 页"));
  assert.deepEqual((await auditOf(page, "pager")).pages, [2], "页码模式 emit update:modelValue");
  assert.equal(await prev.isDisabled(), false);
  // 每页选择：先 update:pageSize 再 update:modelValue(1)
  await page.getByRole("button", { name: "每页 10 条", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页，共 4 页"));
  let audit = await auditOf(page, "pager");
  assert.deepEqual(audit.sizes, [10], "每页选择 emit update:pageSize");
  assert.deepEqual(audit.pages, [2, 1], "改页大小后回到第 1 页");
  assert.deepEqual(audit.order.slice(-2), ["pageSize:10", "page:1"], "事件顺序：先 pageSize 后 modelValue(1)");
  assert.equal((await page.locator(".hx-size.hx-current").innerText()).trim(), "10", "当前页大小高亮");
  // 边界与夹取
  await page.evaluate(() => window.harness.state.pager.set({ modelValue: 1, total: 12, pageSize: 10, sizes: [] }));
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页，共 2 页"));
  assert.equal(await prev.isDisabled(), true);
  await next.click();
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 2 页，共 2 页"));
  assert.equal(await next.isDisabled(), true, "末页下一页禁用");
  await prev.click();
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页，共 2 页"));
  assert.equal(await prev.isDisabled(), true);
  await page.evaluate(() => window.harness.state.pager.set({ modelValue: 99 }));
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 2 页，共 2 页"));
  assert.equal(await next.isDisabled(), true, "越界页码显示夹到末页");
  await page.evaluate(() => window.harness.state.pager.set({ modelValue: 1, total: 0 }));
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页，共 1 页"));
  assert.equal(await prev.isDisabled(), true);
  assert.equal(await next.isDisabled(), true);
  // disabled 禁用全部页码控件
  await page.evaluate(() =>
    window.harness.state.pager.set({ modelValue: 1, total: 20, pageSize: 5, sizes: [5, 10, 20], disabled: true }),
  );
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页，共 4 页"));
  for (const locator of [prev, next, page.getByRole("button", { name: "每页 10 条", exact: true })])
    assert.equal(await locator.isDisabled(), true, "disabled 时页码/页大小控件禁用");
  // 未传 total/pageSize：页码模式使用默认值 0/10 不崩溃
  await page.evaluate(() => window.harness.mountPagination({ modelValue: 1 }));
  await page.waitForFunction(() => document.querySelector(".hx-page-count")?.textContent.includes("第 1 页，共 1 页"));
  assert.equal(await page.locator(".hx-page-next").isDisabled(), true, "默认 total=0 时共 1 页");

  // ---- 游标模式
  await page.evaluate(() =>
    window.harness.mountPagination({ mode: "cursor", hasMore: true, hasPrevious: false }),
  );
  await page.locator(".hx-cursor-group").waitFor();
  const cprev = page.locator(".hx-cursor-prev");
  const cnext = page.locator(".hx-cursor-next");
  assert.equal(await cprev.isVisible(), true, "游标模式上一页可见");
  assert.equal(await cnext.isVisible(), true, "游标模式下一页可见");
  assert.equal(await page.locator(".hx-page-prev").isVisible(), false, "游标模式隐藏页码模式控件");
  assert.equal(await page.locator(".hx-page-count").isVisible(), false);
  assert.equal(await page.locator(".hx-size:visible").count(), 0, "游标模式不渲染每页选择");
  assert.equal((await cprev.innerText()).trim(), "上一页");
  assert.equal((await cnext.innerText()).trim(), "下一页");
  assert.equal(await cprev.isDisabled(), true, "hasPrevious=false 上一页禁用");
  assert.equal(await cnext.isDisabled(), false, "hasMore=true 下一页可用");
  const status = page.locator(".hx-cursor-status");
  assert.equal(await status.getAttribute("role"), "status");
  assert.equal(await status.getAttribute("aria-live"), "polite");
  assert.equal((await status.innerText()).trim(), "还有更多", "默认游标状态");
  await cnext.click();
  audit = await auditOf(page, "pager");
  assert.equal(audit.nexts, 1, "emit next");
  assert.equal(audit.prevs, 0);
  assert.deepEqual(audit.pages, [], "游标模式不发 update:modelValue");
  await page.evaluate(() => window.harness.state.pager.set({ hasPrevious: true, hasMore: false }));
  await page.waitForFunction(() => document.querySelector(".hx-cursor-status")?.textContent.trim() === "已到末尾");
  assert.equal(await cprev.isDisabled(), false, "hasPrevious=true 上一页可用");
  assert.equal(await cnext.isDisabled(), true, "hasMore=false 下一页禁用");
  await cprev.click();
  assert.equal((await auditOf(page, "pager")).prevs, 1, "emit prev");
  // loading：两个按钮禁用并播报 loadingLabel
  await page.evaluate(() =>
    window.harness.state.pager.set({ hasPrevious: true, hasMore: true, loading: true, loadingLabel: "读取下一页…" }),
  );
  await page.waitForFunction(() => document.querySelector(".hx-cursor-status")?.textContent.trim() === "读取下一页…");
  await page.waitForFunction(
    () =>
      document.querySelector(".hx-cursor-prev")?.disabled === true &&
      document.querySelector(".hx-cursor-next")?.disabled === true,
  );
  assert.equal(await cprev.isDisabled(), true, "loading 时上一页禁用");
  assert.equal(await cnext.isDisabled(), true, "loading 时下一页禁用");
  // 文案覆盖 + statusText
  await page.evaluate(() =>
    window.harness.state.pager.set({
      loading: false,
      previousLabel: "往前",
      nextLabel: "往后",
      statusText: "第 2 页 · 还有更多",
      hasMore: true,
      hasPrevious: true,
    }),
  );
  await page.waitForFunction(() => document.querySelector(".hx-cursor-status")?.textContent.trim() === "第 2 页 · 还有更多");
  await settle(page);
  assert.equal((await cprev.innerText()).trim(), "往前", "previousLabel 覆盖");
  assert.equal((await cnext.innerText()).trim(), "往后", "nextLabel 覆盖");
  await cnext.click();
  await cprev.click();
  audit = await auditOf(page, "pager");
  assert.equal(audit.nexts, 2);
  assert.equal(audit.prevs, 2);
  // disabled 禁用游标按钮
  await page.evaluate(() => window.harness.state.pager.set({ disabled: true }));
  await page.waitForFunction(
    () =>
      document.querySelector(".hx-cursor-prev")?.disabled === true &&
      document.querySelector(".hx-cursor-next")?.disabled === true,
  );
  assert.equal(await cprev.isDisabled(), true, "disabled 时上一页禁用");
  assert.equal(await cnext.isDisabled(), true, "disabled 时下一页禁用");
  // 390 可用：不溢出、按钮/状态可见、可点击
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() =>
    window.harness.state.pager.set({
      disabled: false,
      loading: false,
      statusText: undefined,
      previousLabel: undefined,
      nextLabel: undefined,
      hasPrevious: true,
      hasMore: true,
    }),
  );
  await page.waitForFunction(() => document.querySelector(".hx-cursor-status")?.textContent.trim() === "还有更多");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "390 游标分页无横向溢出");
  assert.equal(await cprev.isVisible(), true);
  assert.equal(await cnext.isVisible(), true);
  const groupBox = await page.locator(".hx-cursor-group").boundingBox();
  assert.ok(groupBox.x >= 0 && groupBox.x + groupBox.width <= 390, "390 游标分页组在视口内");
  assert.equal(await page.locator(".hx-cursor-prev").evaluate((el) => el.getBoundingClientRect().height >= 44), true, "游标按钮触控高度 >= 44px");
  await page.locator(".hx-cursor-next").click();
  audit = await auditOf(page, "pager");
  assert.equal(audit.nexts, 3, "390 下游标下一页可点击");
  await page.setViewportSize({ width: 1280, height: 900 });
  passed("HnPagination 页码模式全部 API/边界保留；游标模式 prev/next/hasMore/hasPrevious/loading/disabled/文案/aria-live/390");
}

// ---------------------------------------------------------------- 主流程
let browser;
let server;
let exitError;
try {
  if (!sourceMode) verifyInstalled();
  browser = await chromium.launch({ channel, headless: true });
  report.browser = { channel, version: browser.version() };
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", (error) => {
    errors.push("pageerror: " + error.message);
    console.error("PAGEERROR", error.message);
  });
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  if (sourceMode) {
    server = await startSourceServer();
    await page.goto(server.resolvedUrls.local[0] + "gap.html");
  } else {
    const files = {
      "/vue": join(lab, "node_modules", "vue", "dist", "vue.esm-browser.prod.js"),
      "/ui": join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "index.js"),
      "/css": join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "style.css"),
    };
    await page.route("https://fixture.invalid/**", (route) => {
      const pathname = new URL(route.request().url()).pathname;
      if (files[pathname]) return route.fulfill({ path: files[pathname] });
      return route.fulfill({
        contentType: "text/html; charset=utf-8",
        body:
          '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><link rel="icon" href="data:,"><link rel="stylesheet" href="/css">' +
          '<script type="importmap">{"imports":{"vue":"/vue"}}</script></head><body style="margin:0">' +
          '<div class="hx-root" id="app"></div></body></html>',
      });
    });
    await page.goto("https://fixture.invalid/");
  }
  await installHarness(page);
  await tableColumnsAndSort(page);
  await tableRowInteraction(page);
  await tableActionsColumn(page);
  await tableStates(page);
  await tableLayout(page);
  await proTableSlotsAndBatch(page);
  await proTableStatesTexts(page);
  await proTableCursor(page);
  await proTableRowPassThrough(page);
  await paginationScenarios(page);
  assert.deepEqual(errors, [], "页面错误：" + errors.join(" | "));
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    true,
    "收尾视口无横向溢出",
  );
  report.ok = true;
  console.log(
    `gap tables passed: ${report.passed.length} groups (${sourceMode ? "source" : "installed"}, ${channel} ${browser.version()})`,
  );
} catch (error) {
  exitError = error;
  report.failures.push(String(error?.stack || error));
  console.error(error?.stack || error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server) await server.close().catch(() => {});
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    report.ok = !exitError;
    writeFileSync(join(outDir, "gap-tables.json"), JSON.stringify(report, null, 2) + "\n");
  }
}
if (exitError) process.exitCode = 1;
