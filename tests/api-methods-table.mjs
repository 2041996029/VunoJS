// VUNO-COMP-007：7 个组件 8 个公开实例方法的元数据、签名、目录搜索与接口说明。
// VUNO-BIZ-001：HnTable 的 cell/actions 具名作用域插槽及默认回退，覆盖 Vue / uni H5 运行与微信静态编译产物。
// 运行前需完成构建与两端安装：pnpm run build && ./build/clients.ps1（本测试不修改任何源码或产物）。
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import ts from "typescript";
import { parse } from "@vue/compiler-sfc";
import { preview } from "vite";

const lab = process.cwd();
const req = createRequire(join(lab, "package.json"));

const expectedMethods = {
  HnCodeShake: { focus: "focus(): void" },
  HnDynamicForm: { flush: "flush(): void" },
  HnInputNumber: { validate: "validate(): boolean" },
  HnProForm: { refresh: "refresh: () => Promise<void>", reload: "reload: () => Promise<void>" },
  HnProTable: { refresh: "refresh(): Promise<void>" },
  HnVirtualList: { scrollTo: "scrollTo(index: number): void" },
  HnSwipeConfirm: { reset: "reset(): void" },
};
const methodComponents = Object.keys(expectedMethods);
const methodCount = Object.values(expectedMethods).reduce((sum, item) => sum + Object.keys(item).length, 0);
assert.equal(methodCount, 8, "预期公开实例方法数量");

function readSfc(file) {
  const source = readFileSync(file, "utf8");
  const { descriptor, errors } = parse(source);
  assert.deepEqual(errors, [], file + " 解析失败");
  return { source, descriptor };
}

// 读取生成后的 entries.ts：格式固定为 `export const entries = [...]`，按 JSON 解析避免执行生成代码。
function readEntries(kind) {
  const file = kind === "vue" ? "apps/vue/src/catalog/entries.ts" : "apps/uni/src/pages/catalog/entries.ts";
  assert(existsSync(file), "缺少 " + file + "，请先运行 pnpm run build");
  const text = readFileSync(file, "utf8");
  const prefix = "export const entries = ";
  assert(text.startsWith(prefix), file + " 格式异常");
  return JSON.parse(text.slice(prefix.length).trim().replace(/;\s*$/, ""));
}

// 从 Vue 生成声明的 DefineComponent<Props, Expose> 读取公开方法签名：
// 归一属性箭头函数（refresh: () => Promise<void>）与 typeof 函数声明（scrollTo(index: number): void）。
function signaturesFromDeclaration(name, declaration) {
  const file = ts.createSourceFile(name + ".vue.d.ts", declaration, ts.ScriptTarget.Latest, true);
  const textOf = (node) => node.getText(file).replace(/\s+/g, " ").trim();
  const functions = new Map();
  let expose;
  (function visit(node) {
    if (ts.isFunctionDeclaration(node) && node.name && node.type) functions.set(node.name.text, node);
    const define =
      (ts.isImportTypeNode(node) &&
        node.qualifier &&
        ts.isIdentifier(node.qualifier) &&
        node.qualifier.text === "DefineComponent") ||
      (ts.isTypeReferenceNode(node) &&
        ts.isIdentifier(node.typeName) &&
        node.typeName.text === "DefineComponent");
    if (define) {
      assert(!expose, name + " 的 Vue 声明存在多个 DefineComponent");
      expose = node.typeArguments?.[1];
    }
    ts.forEachChild(node, visit);
  })(file);
  assert(expose && ts.isTypeLiteralNode(expose), name + " 的 Vue 声明缺少公开方法对象");
  const signatures = {};
  for (const member of expose.members) {
    assert(
      ts.isPropertySignature(member) && member.name && ts.isIdentifier(member.name) && member.type,
      name + " 的公开方法声明无法识别",
    );
    const method = member.name.text;
    if (ts.isFunctionTypeNode(member.type)) {
      signatures[method] = method + ": " + textOf(member.type);
      continue;
    }
    assert(
      ts.isTypeQueryNode(member.type) && ts.isIdentifier(member.type.exprName),
      name + "." + method + " 的公开方法声明形式不受支持",
    );
    const fn = functions.get(member.type.exprName.text);
    assert(fn && fn.type, name + "." + method + " 的 typeof 声明缺少函数定义");
    signatures[method] = method + "(" + fn.parameters.map(textOf).join(", ") + "): " + textOf(fn.type);
  }
  return signatures;
}

// 读取 HnTable 声明中 __VLS_Slots 的槽位参数名，确认跨端契约不只在源码注释里。
function tableSlotProps(name, declaration) {
  const file = ts.createSourceFile(name + ".vue.d.ts", declaration, ts.ScriptTarget.Latest, true);
  const aliases = new Map();
  const variables = new Map();
  (function visit(node) {
    if (ts.isTypeAliasDeclaration(node) && ts.isIdentifier(node.name)) aliases.set(node.name.text, node.type);
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.type) variables.set(node.name.text, node.type);
    ts.forEachChild(node, visit);
  })(file);
  const slots = aliases.get("__VLS_Slots");
  assert(slots && ts.isIntersectionTypeNode(slots), name + " 的 Vue 声明缺少 __VLS_Slots");
  const props = {};
  for (const part of slots.types) {
    if (!ts.isTypeLiteralNode(part)) continue;
    for (const member of part.members) {
      if (!ts.isPropertySignature(member) || !member.type || !ts.isFunctionTypeNode(member.type)) continue;
      const slot = member.name.getText(file).replace(/^["']|["']$/g, "");
      const param = member.type.parameters[0];
      assert(
        param && param.type && ts.isTypeQueryNode(param.type) && ts.isIdentifier(param.type.exprName),
        name + " 的插槽 " + slot + " 声明无法识别",
      );
      const type = variables.get(param.type.exprName.text);
      assert(type && ts.isTypeLiteralNode(type), name + " 的插槽 " + slot + " 缺少参数类型");
      props[slot] = type.members
        .filter(ts.isPropertySignature)
        .map((item) => item.name.getText(file).replace(/^["']|["']$/g, ""));
    }
  }
  return props;
}

function sourceMethods(descriptor, label) {
  const file = ts.createSourceFile(label + ".ts", descriptor.scriptSetup?.content || "", ts.ScriptTarget.Latest);
  const exposed = [];
  (function visit(node) {
    if (ts.isCallExpression(node) && node.expression.getText(file) === "defineExpose") {
      const arg = node.arguments[0];
      assert(arg && ts.isObjectLiteralExpression(arg), label + " 的 defineExpose 需使用对象字面量");
      for (const property of arg.properties)
        exposed.push(property.name.getText(file).replace(/^["']|["']$/g, ""));
    }
    ts.forEachChild(node, visit);
  })(file);
  return exposed;
}

// ---------- 1. 生成元数据、源码 defineExpose 与 Vue 声明三方对照 ----------
const entries = { vue: readEntries("vue"), uni: readEntries("uni") };
for (const kind of ["vue", "uni"]) {
  const list = entries[kind];
  const withMethods = list.filter((entry) => entry.methods.length);
  assert.equal(withMethods.length, 7, kind + " entries 应恰有 7 个组件公开实例方法");
  assert.equal(
    withMethods.reduce((sum, entry) => sum + entry.methods.length, 0),
    8,
    kind + " entries 应恰有 8 个公开实例方法",
  );
  for (const [name, signatures] of Object.entries(expectedMethods)) {
    const entry = list.find((item) => item.name === name);
    assert(entry, kind + " entries 缺少 " + name);
    assert.deepEqual(entry.methods.map((method) => method.name), Object.keys(signatures), name + " 的公开方法名单/顺序");
    for (const method of entry.methods) {
      assert.equal(method.signature, signatures[method.name], kind + " entries 中 " + name + "." + method.name + " 签名");
      assert(Array.isArray(method.params), name + "." + method.name + " 缺少 params");
      assert(method.platform && method.hint, name + "." + method.name + " 缺少平台或调用提示");
      assert(method.paramsText && method.returns, name + "." + method.name + " 缺少参数/返回说明");
      assert(
        method.call.includes("ref<InstanceType<typeof " + name + ">>") && method.call.includes(method.name + "("),
        name + "." + method.name + " 的 ref 调用示例不完整",
      );
    }
  }
  for (const entry of list) {
    assert(
      Array.isArray(entry.props) && Array.isArray(entry.events) && Array.isArray(entry.slots),
      kind + " entries 的 " + entry.name + " 丢失 props/events/slots",
    );
    if (!expectedMethods[entry.name]) assert.equal(entry.methods.length, 0, entry.name + " 不应公开实例方法");
  }
  const table = list.find((item) => item.name === "HnTable");
  assert.deepEqual(table.slots, ["cell", "actions"], kind + " entries 中 HnTable 插槽元数据");
  assert.equal(table.methods.length, 0);
}

const discovered = {};
for (const file of readdirSync("packages/components").filter((item) => item.endsWith(".vue")).sort()) {
  const { descriptor } = readSfc("packages/components/" + file);
  const names = sourceMethods(descriptor, file);
  if (names.length) discovered[file.replace(/\.vue$/, "")] = names;
}
assert.deepEqual(Object.keys(discovered).sort(), methodComponents.slice().sort(), "defineExpose 组件清单与预期不一致");
for (const name of methodComponents)
  assert.deepEqual(discovered[name], Object.keys(expectedMethods[name]), name + " 的 defineExpose 名单");

for (const name of methodComponents) {
  const distFile = "dist/vue/" + name + ".vue.d.ts";
  const installedFile = "apps/vue/node_modules/@vunojs-ui/vue/" + name + ".vue.d.ts";
  for (const file of [distFile, installedFile]) {
    assert(existsSync(file), "缺少 " + file + "，请先构建并安装");
    assert.deepEqual(
      signaturesFromDeclaration(name, readFileSync(file, "utf8")),
      expectedMethods[name],
      file + " 的公开方法签名与预期不一致",
    );
  }
  assert(
    readFileSync(distFile).equals(readFileSync(installedFile)),
    "已安装的 Vue 声明不是本次构建产物：" + name,
  );
}

for (const kind of ["vue", "uni"]) {
  const pack = "apps/" + kind + "/node_modules/@vunojs-ui/" + kind;
  const manifest = JSON.parse(readFileSync(pack + "/package.json", "utf8"));
  assert.equal(manifest.name, "@vunojs-ui/" + kind);
  const hashes = JSON.parse(readFileSync(pack + "/sources.json", "utf8"));
  for (const name of ["HnTable", ...methodComponents]) {
    const file = name + ".vue";
    const hash = createHash("sha256").update(readFileSync("packages/components/" + file)).digest("hex");
    assert.equal(hashes[file], hash, "已安装的 @vunojs-ui/" + kind + " 不是当前源码构建的：" + file);
    if (kind === "uni") {
      assert(
        readFileSync("packages/components/" + file).equals(readFileSync(pack + "/" + file)),
        "已安装的 @vunojs-ui/uni 源码与当前源码不一致：" + file,
      );
    } else {
      assert(
        readFileSync("dist/vue/" + name + ".vue.d.ts").equals(readFileSync(pack + "/" + name + ".vue.d.ts")),
        "已安装的 @vunojs-ui/vue 声明与本次构建不一致：" + name,
      );
    }
  }
}

// ---------- 2. HnTable 源码与声明中的静态具名插槽 ----------
{
  const { descriptor } = readSfc("packages/components/HnTable.vue");
  const template = descriptor.template.content;
  assert.match(template, /<slot\b[^>]*\bname="cell"/, "HnTable 缺少静态具名 cell 插槽");
  assert.match(template, /<slot\b[^>]*\bname="actions"/, "HnTable 缺少静态具名 actions 插槽");
  assert(!/<slot\b[^>]*:name=/.test(template), "HnTable 的插槽名必须是静态 name，不能使用动态 :name");
  assert(template.includes("查看详情"), "HnTable 默认「查看详情」操作缺失");
  assert(template.includes("$slots && $slots.cell"), "cell 插槽缺少无插槽时的默认回退守卫");
  assert(template.includes("$slots && $slots.actions"), "actions 插槽缺少无插槽时的默认回退守卫");
  for (const file of [
    "dist/vue/HnTable.vue.d.ts",
    "apps/vue/node_modules/@vunojs-ui/vue/HnTable.vue.d.ts",
  ]) {
    assert(existsSync(file), "缺少 " + file);
    const slots = tableSlotProps("HnTable", readFileSync(file, "utf8"));
    assert.deepEqual(Object.keys(slots).sort(), ["actions", "cell"], file + " 的插槽清单");
    for (const key of ["row", "column", "value"]) assert(slots.cell.includes(key), file + " 的 cell 插槽参数缺少 " + key);
    for (const key of ["row", "select"]) assert(slots.actions.includes(key), file + " 的 actions 插槽参数缺少 " + key);
  }
}

// ---------- 3. 微信编译产物：插槽静态编译、默认回退与 mp-logic 依赖的字段 ----------
{
  const mp = "apps/uni/dist/build/mp-weixin";
  const tableWxml = mp + "/node-modules/@vunojs-ui/uni/HnTable.wxml";
  const tableJs = mp + "/node-modules/@vunojs-ui/uni/HnTable.js";
  const demoWxml = mp + "/pages/catalog/DemoTable.wxml";
  const demoJs = mp + "/pages/catalog/DemoTable.js";
  for (const file of [tableWxml, tableJs, demoWxml, demoJs])
    assert(existsSync(file), "缺少微信编译产物 " + file + "，请先运行 ./build/clients.ps1");
  const wxml = readFileSync(tableWxml, "utf8");
  const js = readFileSync(tableJs, "utf8");
  // mp-logic.cjs 通过 row.d 勾选、row.g 查看详情；具名插槽不能挪动默认路径的字段。
  assert(wxml.includes('bindtap="{{row.d}}"'), "HnTable 微信产物丢失默认勾选绑定 row.d");
  assert(wxml.includes('bindtap="{{row.g}}"'), "HnTable 微信产物丢失默认 select 绑定 row.g");
  assert(wxml.includes('name="{{col.c}}"'), "HnTable 微信产物缺少 cell 插槽");
  assert(wxml.includes('name="{{row.h}}"'), "HnTable 微信产物缺少 actions 插槽");
  assert(wxml.includes("查看详情"), "HnTable 微信产物缺少默认「查看详情」回退");
  assert(js.includes("$slots.cell") && js.includes("$slots.actions"), "HnTable 微信产物缺少插槽存在性守卫");
  assert(js.includes('r("cell",{row:') && js.includes('r("actions",{row:'), "HnTable 微信产物缺少作用域插槽数据");
  assert(js.includes('"cell-"') && js.includes('"actions-"'), "HnTable 微信产物缺少作用域插槽静态前缀");
  const demo = readFileSync(demoWxml, "utf8");
  const demoScript = readFileSync(demoJs, "utf8");
  assert(demo.includes("u-s=\"{{['cell','actions']}}\""), "HnTable 演示未向微信组件声明动态插槽");
  assert(demo.includes('slot="{{') && demo.includes("查看详情") && demo.includes("复制编号"), "HnTable 演示微信模板缺少作用域插槽内容");
  assert(demoScript.includes('name:"cell"') && demoScript.includes('name:"actions"'), "HnTable 演示未编译出静态具名插槽");
  assert(demoScript.includes("toFixed(2)"), "HnTable 演示微信脚本缺少金额格式化");
}

// ---------- 4. 两端已安装包的浏览器回归（目录搜索、接口说明、HnTable 演示与真实 ref 调用） ----------
const FIND_INSTANCE = `(function () {
  function find(target) {
    const app = document.querySelector("#app").__vue_app__;
    let found = null;
    function walk(vnode) {
      if (!vnode || typeof vnode !== "object" || found) return;
      if (vnode.component) {
        const inst = vnode.component;
        const type = inst.type || {};
        if ((type.__name || type.name || "") === target && inst.exposed) { found = inst; return; }
        walk(inst.subTree);
      }
      if (Array.isArray(vnode.children)) vnode.children.forEach(walk);
    }
    const root = (app._container && app._container._vnode) || (app._instance && app._instance.subTree);
    walk(root);
    return found;
  }
  return { find };
})()`;

const searchCases = [
  ["focus", ["HnCodeShake"]],
  ["flush", ["HnDynamicForm"]],
  ["validate", ["HnInputNumber"]],
  // ProForm/ProTable 由实例方法命中，PullRefresh 由组件名命中：方法检索与原有组件检索并存。
  ["refresh", ["HnProForm", "HnProTable", "HnPullRefresh"]],
  ["reload", ["HnProForm"]],
  ["scrollTo", ["HnVirtualList"]],
  ["reset", ["HnSwipeConfirm"]],
  ["datepicker", ["HnDatePicker"]],
];

async function verifyHost(browser, kind, width) {
  const server = await preview({
    root: "apps/" + kind,
    configFile: false,
    build: { outDir: kind === "vue" ? "dist" : "dist/build/h5" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  const p = await browser.newPage({
    viewport: { width, height: width === 1440 ? 960 : 844 },
    hasTouch: width < 760,
    locale: "zh-CN",
  });
  p.setDefaultTimeout(6000);
  const errors = [];
  p.on("pageerror", (error) => errors.push(error.message));
  const press = async (locator) => (width < 760 ? locator.tap() : locator.click());
  const fits = async (label) =>
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      kind + "/" + width + " 横向溢出：" + label,
    );
  try {
    await p.goto(server.resolvedUrls.local[0]);
    await p.locator(".lab-catalog").first().click();
    await p.locator(".cat-code").first().waitFor();
    const search = p.locator(".catalog input.cat-search,.catalog .cat-search input").first();
    const openMenu = async () => {
      if (width < 760 && !(await search.isVisible())) await p.locator(".catalog .cat-menu").first().click();
    };
    const openComponent = async (name) => {
      await openMenu();
      await search.fill(name.toLowerCase());
      const item = p
        .locator(".cat-item")
        .filter({ hasText: new RegExp("(^|[^A-Za-z])" + name.slice(2) + "$") })
        .first();
      await item.waitFor();
      await press(item);
      await p.locator(".cat-name").filter({ hasText: name }).waitFor();
      await p.locator(".cat-live .demo-stack").waitFor();
    };

    // 目录搜索：方法名与组件名均可检索，且保留原组件检索。
    await openMenu();
    for (const [query, expected] of searchCases) {
      await search.fill(query);
      const expectedCodes = expected.map((name) => name.slice(2)).sort();
      // uni H5 的 input 事件有节流，等待目录完成过滤后再断言。
      await p.waitForFunction(
        (codes) =>
          JSON.stringify(
            [...document.querySelectorAll(".catalog .cat-en")]
              .map((el) => el.textContent.trim())
              .sort(),
          ) === JSON.stringify(codes),
        expectedCodes,
        { timeout: 5000 },
      );
      const texts = (await p.locator(".cat-item .cat-en").allInnerTexts()).map((text) => text.trim()).sort();
      assert.deepEqual(
        texts,
        expectedCodes,
        kind + "/" + width + " 搜索「" + query + "」结果",
      );
      assert.equal(await p.locator(".cat-item").count(), expected.length);
    }

    // 接口说明：保留 props/events/slots，并展示方法签名、平台、提示与 ref 调用示例。
    for (const name of methodComponents) {
      await openComponent(name);
      await p.locator(".cat-api").first().click();
      const contract = p.locator(".cat-contract");
      await contract.waitFor();
      const methods = entries[kind].find((entry) => entry.name === name).methods;
      const text = await contract.innerText();
      for (const heading of ["属性", "事件", "插槽", "实例方法"]) assert(text.includes(heading), name + " 接口说明缺少「" + heading + "」");
      assert(text.includes("实例方法"), name + " 接口说明缺少实例方法区块");
      const cards = contract.locator(".cat-method");
      assert.equal(await cards.count(), methods.length, name + " 实例方法展示数量");
      for (let i = 0; i < methods.length; i++) {
        const method = methods[i];
        const card = cards.nth(i);
        const cardText = await card.innerText();
        for (const piece of [method.name, method.signature, method.platform, method.hint, "ref 调用示例", "平台：", "参数：", "返回："])
          assert(cardText.includes(piece), name + "." + method.name + " 接口说明缺少「" + piece + "」");
        assert.equal(
          (await card.locator(".cat-method-call").innerText()).replace(/\r\n/g, "\n").trim(),
          method.call.trim(),
          name + "." + method.name + " 的 ref 调用示例展示不一致",
        );
      }
      await fits(name + " 接口说明");
    }

    // HnTable 演示：金额格式化（含 0 值）、两种行操作、选择/键盘/可访问名。
    await openComponent("HnTable");
    const live = p.locator(".cat-live");
    const rows = await live
      .locator(".hx-tr:not(.hx-head)")
      .evaluateAll((items) => items.map((item) => item.innerText.replace(/\s+/g, " ").trim()));
    assert.equal(rows.length, 2, kind + "/" + width + " HnTable 行数");
    assert(rows[0].includes("春日手账") && rows[0].includes("¥128.50"), kind + "/" + width + " 金额格式化");
    assert(rows[1].includes("拾光日历") && rows[1].includes("¥0.00"), kind + "/" + width + " 0 值金额格式化");
    assert(rows[0].includes("查看详情") && rows[0].includes("复制编号"), "行操作未同时渲染");
    assert((await live.innerText()).includes("0 元显示为 ¥0.00"), "演示未展示 0 元格式化结果");
    const links = live.locator(".hx-link");
    assert.equal(await links.count(), 4, kind + "/" + width + " 行操作按钮数量");
    const linkInfo = await links.evaluateAll((items) =>
      items.map((item) => ({
        text: item.innerText.trim(),
        label: item.getAttribute("aria-label") || "",
        tag: item.tagName,
      })),
    );
    assert.deepEqual(
      linkInfo.map((item) => [item.text, item.label]),
      [
        ["查看详情", "查看详情：春日手账（A1）"],
        ["复制编号", "复制编号：春日手账（A1）"],
        ["查看详情", "查看详情：拾光日历（B2）"],
        ["复制编号", "复制编号：拾光日历（B2）"],
      ],
      kind + "/" + width + " 行操作可访问名",
    );
    for (const item of linkInfo) {
      assert(["BUTTON", "UNI-BUTTON"].includes(item.tag), "行操作应为按钮：" + item.tag);
      assert(item.label.startsWith(item.text + "："), "可访问名应包含可见文字：" + item.label);
    }
    const picks = live.locator(".hx-pick");
    assert.equal(await picks.count(), 2);
    assert.deepEqual(
      await picks.evaluateAll((items) =>
        items.map((item) => ({
          role: item.getAttribute("role"),
          label: item.getAttribute("aria-label"),
          checked: item.getAttribute("aria-checked"),
        })),
      ),
      [
        { role: "checkbox", label: "选择 A1", checked: "false" },
        { role: "checkbox", label: "选择 B2", checked: "false" },
      ],
      kind + "/" + width + " 选择控件可访问性",
    );
    const mobileShown = await live
      .locator(".hx-mobile-label")
      .first()
      .evaluate((el) => getComputedStyle(el).display !== "none");
    assert.equal(mobileShown, width < 760, kind + "/" + width + " 小屏卡片标签显示");

    // 键盘：Enter 触发查看详情，Space 触发选择，且不改变另一路状态。
    const detail = live.locator(".hx-link").filter({ hasText: "查看详情" });
    await detail.nth(1).focus();
    await p.keyboard.press("Enter");
    await live.filter({ hasText: "查看编号 B2" }).waitFor();
    await press(detail.nth(0));
    await live.filter({ hasText: "查看编号 A1" }).waitFor();
    assert((await live.innerText()).includes("已选 0 项"), "查看详情不应改变选择");
    await press(live.locator(".hx-link").filter({ hasText: "复制编号" }).nth(1));
    await live.filter({ hasText: "已复制编号 B2" }).waitFor();
    assert((await live.innerText()).includes("查看编号 A1"), "复制编号不应改变查看编号");
    assert((await live.innerText()).includes("已选 0 项"), "复制编号不应改变选择");
    await picks.first().focus();
    await p.keyboard.press("Space");
    await live.filter({ hasText: "已选 1 项" }).waitFor();
    assert.equal(await picks.first().getAttribute("aria-checked"), "true");
    assert.equal(await live.locator(".hx-picked").count(), 1);
    assert((await live.innerText()).includes("查看编号 A1"), "选择不应改变查看编号");
    assert((await live.innerText()).includes("已复制编号 B2"), "选择不应清除复制反馈");
    await fits("HnTable 演示");

    // 真实 ref 调用：通过当前页面组件实例的 expose 对象执行 8 个公开方法并观察可验证效果。
    if (width === 1440) {
      await openComponent("HnCodeShake");
      const focus = await p.evaluate(`(async () => {
        const { find } = ${FIND_INSTANCE};
        const inst = find("HnCodeShake");
        const input = document.querySelector(".cat-live input");
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        const ret = inst.exposed.focus();
        await new Promise((resolve) => setTimeout(resolve, 80));
        return {
          type: typeof inst.exposed.focus,
          ret: String(ret),
          active: document.activeElement === input || !!(input && input.contains(document.activeElement)),
          tag: document.activeElement && document.activeElement.tagName,
        };
      })()`);
      assert.equal(focus.type, "function");
      assert.equal(focus.ret, "undefined");
      assert.equal(focus.active, true, kind + " focus() 应把焦点放回验证码输入框");
      assert.equal(focus.tag, "INPUT");

      await openComponent("HnDynamicForm");
      const flush = await p.evaluate(`(async () => {
        const { find } = ${FIND_INSTANCE};
        const inst = find("HnDynamicForm");
        const host = document.querySelector(".cat-live");
        const input = host.querySelector("input");
        const before = host.querySelector(".hx-error");
        const errBefore = before ? before.textContent : null;
        input.focus();
        input.value = "草稿";
        const ret = inst.exposed.flush();
        await new Promise((resolve) => setTimeout(resolve, 250));
        const after = host.querySelector(".hx-error");
        return {
          type: typeof inst.exposed.flush,
          ret: String(ret),
          errBefore,
          errAfter: after ? after.textContent : null,
          value: input.value,
        };
      })()`);
      assert.equal(flush.type, "function");
      assert.equal(flush.ret, "undefined");
      assert.equal(flush.errBefore, "项目名称不能为空");
      assert.equal(flush.errAfter, null, kind + " flush() 应读取 H5 当前文本并同步进模型");
      assert.equal(flush.value, "草稿");

      await openComponent("HnInputNumber");
      const numberInput = p.locator(".cat-live input").first();
      const validate = async () =>
        p.evaluate(`(async () => {
          const { find } = ${FIND_INSTANCE};
          const inst = find("HnInputNumber");
          const result = inst.exposed.validate();
          await new Promise((resolve) => setTimeout(resolve, 80));
          const error = document.querySelector(".cat-live .hx-error");
          return { result, error: error ? error.textContent : null };
        })()`);
      await numberInput.fill("abc");
      await p.waitForTimeout(300);
      const invalid = await validate();
      assert.equal(invalid.result, false, kind + " validate() 无效草稿应返回 false");
      assert.equal(invalid.error, "请输入有效数字");
      await numberInput.fill("5");
      await p.waitForTimeout(300);
      const valid = await validate();
      assert.equal(valid.result, true, kind + " validate() 有效草稿应返回 true");
      assert.equal(valid.error, null);

      await openComponent("HnProForm");
      for (const method of ["refresh", "reload"]) {
        await p.locator(".cat-live input").first().fill("草稿-" + method);
        await p.waitForTimeout(300);
        const result = await p.evaluate(`(async () => {
          const { find } = ${FIND_INSTANCE};
          const inst = find("HnProForm");
          const input = document.querySelector(".cat-live input");
          const before = input.value;
          const out = inst.exposed["${method}"]();
          const isPromise = !!(out && typeof out.then === "function");
          await out;
          await new Promise((resolve) => setTimeout(resolve, 150));
          return { type: typeof inst.exposed["${method}"], before, after: input.value, isPromise };
        })()`);
        assert.equal(result.type, "function");
        assert.equal(result.isPromise, true, kind + " HnProForm." + method + " 应返回 Promise");
        assert.equal(result.before, "草稿-" + method);
        assert.equal(result.after, "周报", kind + " HnProForm." + method + " 应重读并应用 read 结果");
      }

      await openComponent("HnProTable");
      const table = await p.evaluate(`(async () => {
        const { find } = ${FIND_INSTANCE};
        const inst = find("HnProTable");
        let calls = 0;
        const original = inst.props.request;
        inst.props.request = async (...args) => {
          calls++;
          return original(...args);
        };
        await new Promise((resolve) => setTimeout(resolve, 150));
        calls = 0;
        const out = inst.exposed.refresh();
        const isPromise = !!(out && typeof out.then === "function");
        await out;
        await new Promise((resolve) => setTimeout(resolve, 100));
        return {
          type: typeof inst.exposed.refresh,
          isPromise,
          calls,
          rows: document.querySelectorAll(".cat-live .hx-pick").length,
          text: document.querySelector(".cat-live").innerText.includes("周报"),
        };
      })()`);
      assert.equal(table.type, "function");
      assert.equal(table.isPromise, true);
      assert.equal(table.calls, 1, kind + " HnProTable.refresh() 应重新请求当前页一次");
      assert.equal(table.rows, 3);
      assert.equal(table.text, true);

      await openComponent("HnVirtualList");
      const scroll = await p.evaluate(`(async () => {
        const { find } = ${FIND_INSTANCE};
        const inst = find("HnVirtualList");
        const labels = () => [...document.querySelectorAll(".cat-live .hx-virtual-item")].map((el) => el.textContent.trim());
        const before = labels()[0];
        const ret = inst.exposed.scrollTo(50);
        await new Promise((resolve) => setTimeout(resolve, 120));
        const first = labels()[0];
        const has48 = labels().includes("项目 48");
        inst.exposed.scrollTo(50);
        await new Promise((resolve) => setTimeout(resolve, 80));
        const again = labels()[0];
        inst.exposed.scrollTo(0);
        await new Promise((resolve) => setTimeout(resolve, 120));
        return { type: typeof inst.exposed.scrollTo, before, ret: String(ret), first, has48, again, after: labels()[0] };
      })()`);
      assert.equal(scroll.type, "function");
      assert.equal(scroll.before, "项目 1");
      assert.equal(scroll.ret, "undefined");
      assert.equal(scroll.first, "项目 48", kind + " scrollTo(50) 应定位到第 50 行窗口");
      assert.equal(scroll.has48, true);
      assert.equal(scroll.again, "项目 48", kind + " 重复 scrollTo(50) 应保持同值定位");
      assert.equal(scroll.after, "项目 1");

      await openComponent("HnSwipeConfirm");
      const reset = await p.evaluate(`(async () => {
        const { find } = ${FIND_INSTANCE};
        const inst = find("HnSwipeConfirm");
        const handle = document.querySelector(".cat-live [role=slider]");
        handle.focus();
        handle.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true, cancelable: true }));
        await new Promise((resolve) => setTimeout(resolve, 100));
        const status = () => document.querySelector(".cat-live [role=status]");
        const done = { now: handle.getAttribute("aria-valuenow"), cls: handle.closest(".hx-swipe-confirm").className, live: status().textContent };
        const ret = inst.exposed.reset();
        await new Promise((resolve) => setTimeout(resolve, 100));
        const after = { now: handle.getAttribute("aria-valuenow"), cls: handle.closest(".hx-swipe-confirm").className, live: status().textContent };
        return { type: typeof inst.exposed.reset, done, after, ret: String(ret) };
      })()`);
      assert.equal(reset.type, "function");
      assert.equal(reset.done.now, "100");
      assert(reset.done.cls.includes("hx-swipe-confirm-done"));
      assert.equal(reset.done.live, "已确认");
      assert.equal(reset.ret, "undefined");
      assert.equal(reset.after.now, "0", kind + " reset() 应回到起点");
      assert(!reset.after.cls.includes("hx-swipe-confirm-done"));
      assert.equal(reset.after.live, "");
    }
    assert.deepEqual(errors, [], kind + "/" + width + " 页面错误");
  } finally {
    await p.close();
    server.httpServer.close();
  }
}

const kinds = (process.env.HN_KINDS || "vue,uni").split(",").filter((kind) => kind === "vue" || kind === "uni");
const widths = (process.env.HN_WIDTHS || "1440,390").split(",").map(Number).filter((n) => n > 0);
assert(kinds.length && widths.length, "HN_KINDS / HN_WIDTHS 未选中任何目标");
// 与 tests/browser.mjs 一致：默认 Chrome，可经 HN_ENGINE 指定已安装的 Firefox/WebKit。
const engine = process.env.HN_ENGINE || "chromium";
const player = req("playwright-core");
if (!player[engine]) throw new Error("unknown HN_ENGINE: " + engine);
const browser =
  engine === "chromium"
    ? await player.chromium.launch({ channel: process.env.HN_BROWSER || "chrome" })
    : await player[engine].launch();
try {
  for (const kind of kinds) for (const width of widths) await verifyHost(browser, kind, width);
} finally {
  await browser.close();
}
console.log(
  "API methods and HnTable slots passed: 7 components / 8 methods, " +
    kinds.join("+") +
    " H5 @" +
    widths.join(",") +
    ", real ref calls, mp-weixin static output",
);
