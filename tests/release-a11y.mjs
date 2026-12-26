// 1.1.0 发布前组件可访问性回归（UI-57）：
//   HnCommandPalette 空筛选结果 / 正常结果 / 键盘选择；HnDropdown 打开态 role 与 aria；
//   HnTree ↑↓/Home/End 焦点移动（跳过 disabled、边界停）、Enter/Space 单次选择；HnTour Esc 关闭。
//
// 独立脚本：不需要 build 产物，也不改组件中心。运行时在系统临时目录生成一个最小 Vite + Vue
// harness，直接挂载 packages/components 源码与同一份主题/样式，用 Playwright Chrome + axe-core
// 在「浅/深 × 1440/320」四档实跑交互并扫描打开态。没有 build 产物也能跑；临时文件退出时清理。
//
// 运行：在 lab 目录执行 `node tests/release-a11y.mjs`（或在任意目录 `node <lab>/tests/release-a11y.mjs`）。
//   HN_KEEP_HARNESS=1 保留临时目录便于排查；HN_BROWSER 可指定 Playwright channel（默认 chrome）。
//   uni H5 的同一组交互（uni-button 原生 keydown 路径）在临时 uni 工程里另行实跑，不在本脚本内；
//   本脚本只覆盖普通 Vue 源码路径。
// 退出码：全部通过 0；任何断言/axe/页面错误失败为 1。
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requireFromLab = createRequire(resolve(lab, "package.json"));
const axePath = requireFromLab.resolve("axe-core/axe.min.js");
const sass = requireFromLab("sass");
const vuePlugin = requireFromLab("@vitejs/plugin-vue");
const vue = vuePlugin.default ?? vuePlugin;

// 与 build/pack.mjs 的 Vue 包一致：view → div、text → span，普通 button 补 type="button"。
// 否则源码里的 uni 标签在普通 Vue 里是未知内联元素，布局与点击目标会失真。
const browserTags = (node) => {
  if (node.type !== 1) return;
  const tags = { view: "div", text: "span" };
  if (Object.hasOwn(tags, node.tag)) {
    node.tag = tags[node.tag];
    node.tagType = 0;
  }
  if (
    node.tag === "button" &&
    !node.props.some(
      (prop) =>
        (prop.type === 6 && prop.name === "type") ||
        (prop.type === 7 && prop.name === "bind" && prop.arg?.content === "type"),
    )
  ) {
    node.props.push({
      type: 6,
      name: "type",
      value: { type: 2, content: "button", loc: node.loc },
      loc: node.loc,
    });
  }
};

const axis = [
  { dark: false, width: 1440 },
  { dark: false, width: 320 },
  { dark: true, width: 1440 },
  { dark: true, width: 320 },
];
const keepHarness = process.env.HN_KEEP_HARNESS === "1";
const work = mkdtempSync(join(tmpdir(), "vuno-release-a11y-"));
const harness = join(work, "harness");
let server;
let browser;
let axeScans = 0;
const failures = [];

// ---------- harness 源码（写到临时目录） ----------

const APP = `<template>
  <div class="ra-page hx-root">
    <section class="ra-case ra-palette">
      <button class="ra-open-palette" type="button" @click="paletteOpen = true">打开命令面板</button>
      <span class="ra-palette-last">已选择：{{ paletteLast || "无" }}</span>
      <span class="ra-palette-updates">updates:{{ paletteUpdates.join(",") || "无" }}</span>
      <HnCommandPalette
        :model-value="paletteOpen"
        :items="paletteItems"
        @update:model-value="onPaletteUpdate"
        @select="onPaletteSelect"
      />
    </section>

    <section class="ra-case ra-dropdown">
      <div class="ra-dropdown-anchor">
        <HnDropdown label="项目操作" :items="dropdownItems" @select="onDropdownSelect" />
      </div>
      <span class="ra-dropdown-last">已选择：{{ dropdownLast || "无" }}</span>
    </section>

    <section class="ra-case ra-tree">
      <div class="ra-tree-multi">
        <HnTree :model-value="treeModel" :nodes="treeNodes" @update:model-value="onTreeUpdate" />
      </div>
      <span class="ra-tree-model">已选：{{ treeModel.length ? treeModel.join(",") : "无" }} | emits:{{ treeEmits }}</span>
      <div class="ra-tree-single">
        <HnTree
          :model-value="singleModel"
          :nodes="treeNodes"
          single
          @update:model-value="onSingleUpdate"
        />
      </div>
      <span class="ra-single-model">单选：{{ singleModel.length ? singleModel.join(",") : "无" }} | emits:{{ singleEmits }}</span>
    </section>

    <section class="ra-case ra-tour">
      <button class="ra-open-tour" type="button" @click="tourOpen = true">开始引导</button>
      <span class="ra-tour-finish">finish:{{ tourFinishes.join(",") || "无" }}</span>
      <span class="ra-tour-updates">updates:{{ tourUpdates.join(",") || "无" }}</span>
      <HnTour
        :model-value="tourOpen"
        :steps="tourSteps"
        @update:model-value="onTourUpdate"
        @finish="onTourFinish"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import HnCommandPalette from "@components/HnCommandPalette.vue";
import HnDropdown from "@components/HnDropdown.vue";
import HnTree from "@components/HnTree.vue";
import HnTour from "@components/HnTour.vue";

const paletteItems = [
  { key: "new-order", label: "新建订单", group: "操作", hint: "N" },
  { key: "export", label: "导出当前报表", group: "操作", hint: "E", keywords: "baobiao export" },
  { key: "orders", label: "打开订单中心", group: "导航", hint: "G O", keywords: "dingdan" },
  { key: "customers", label: "打开客户列表", group: "导航", hint: "G C", keywords: "kehu customer" },
  { key: "settings", label: "打开系统设置", group: "设置", hint: "G S", keywords: "shezhi" },
];
const dropdownItems = [
  { key: "preview", label: "预览项目" },
  { key: "copy", label: "复制项目链接" },
  { key: "export", label: "导出为 ZIP（无权限）", disabled: true },
  { key: "archive", label: "归档项目" },
  { key: "delete", label: "删除项目", danger: true },
];
const treeNodes = [
  {
    key: "design",
    label: "设计",
    children: [
      { key: "visual", label: "视觉" },
      { key: "disabled", label: "禁用项", disabled: true },
      {
        key: "interaction",
        label: "交互",
        children: [
          { key: "motion", label: "动效" },
          { key: "disabled-child", label: "禁用子项", disabled: true },
        ],
      },
    ],
  },
  { key: "docs", label: "文档" },
  {
    key: "locked",
    label: "锁定分支",
    disabled: true,
    children: [{ key: "locked-child", label: "锁定子项" }],
  },
];
const tourSteps = [
  { title: "创建项目", message: "填写名称" },
  { title: "完成", message: "保存草稿" },
];

const paletteOpen = ref(false);
const paletteLast = ref("");
const paletteUpdates = ref<string[]>([]);
function onPaletteUpdate(value: boolean) {
  paletteUpdates.value = [...paletteUpdates.value, String(value)];
  paletteOpen.value = value;
}
function onPaletteSelect(key: string) {
  paletteLast.value = key;
}

const dropdownLast = ref("");
function onDropdownSelect(key: string) {
  dropdownLast.value = key;
}

const treeModel = ref(["visual"]);
const treeEmits = ref(0);
function onTreeUpdate(keys: string[]) {
  treeEmits.value++;
  treeModel.value = keys;
}
const singleModel = ref(["docs"]);
const singleEmits = ref(0);
function onSingleUpdate(keys: string[]) {
  singleEmits.value++;
  singleModel.value = keys;
}

const tourOpen = ref(false);
const tourUpdates = ref<string[]>([]);
const tourFinishes = ref<string[]>([]);
function onTourUpdate(value: boolean) {
  tourUpdates.value = [...tourUpdates.value, String(value)];
  tourOpen.value = value;
}
function onTourFinish(complete: boolean) {
  tourFinishes.value = [...tourFinishes.value, String(complete)];
}
</script>

<style>
body {
  margin: 0;
}
.ra-page {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.ra-case {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  max-width: 560px;
  width: 100%;
}
.ra-tree-multi,
.ra-tree-single {
  width: 100%;
  min-width: 0;
}
</style>
`;

let url = "";
const scansPerCombo = 8;

// ---------- 小工具 ----------

const norm = (s) => (s || "").replace(/\s+/g, " ").trim();

async function waitActive(page, expected, label) {
  await page
    .waitForFunction(
      (want) => ((document.activeElement?.textContent || "").replace(/\s+/g, " ").trim() === want),
      expected,
      { timeout: 3000 },
    )
    .catch(() => {});
  const got = norm(await page.evaluate(() => document.activeElement?.textContent || ""));
  assert.equal(got, expected, `activeElement ${label || ""}: got ${JSON.stringify(got)} want ${JSON.stringify(expected)}`);
}

async function waitText(page, selector, expected, label) {
  await page
    .waitForFunction(
      ({ sel, want }) =>
        (document.querySelector(sel)?.textContent || "").replace(/\s+/g, " ").trim() === want,
      { sel: selector, want: expected },
      { timeout: 3000 },
    )
    .catch(() => {});
  const got = norm(await page.locator(selector).innerText());
  assert.equal(got, expected, `${label || selector}: got ${JSON.stringify(got)} want ${JSON.stringify(expected)}`);
}

async function axeClean(page, scope, label) {
  const violations = await page.evaluate(async (sel) => {
    const host = document.querySelector(sel);
    if (!host) return [{ id: "missing-scope", impact: "critical", nodes: [sel] }];
    const result = await window.axe.run(host, { resultTypes: ["violations"] });
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
    }));
  }, scope);
  axeScans++;
  assert.deepEqual(violations, [], `axe ${label} [${scope}]: ${JSON.stringify(violations)}`);
}

async function noHorizontalOverflow(page, label) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 0, `horizontal overflow ${overflow}px at ${label}`);
}

// ---------- 四组交互（每个「浅/深 × 宽」组合都完整跑一遍） ----------

async function checkPalette(page) {
  const field = page.locator(".ra-palette .hx-palette input").first();
  const options = page.locator(".ra-palette .hx-palette-option");
  const list = page.locator(".ra-palette .hx-palette-list");
  const input = page.locator(".ra-palette .hx-palette-input");

  // 关闭态
  assert.equal(await page.locator(".ra-palette .hx-palette").count(), 0);
  await axeClean(page, ".ra-palette", "CommandPalette closed");

  // 打开：正常结果态
  await page.locator(".ra-open-palette").click();
  await page.locator(".ra-palette .hx-palette").waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === "INPUT");
  assert.equal(await page.locator(".ra-palette .hx-palette").getAttribute("role"), "dialog");
  assert.equal(await page.locator(".ra-palette .hx-palette").getAttribute("aria-modal"), "true");
  assert.equal(await list.getAttribute("role"), "listbox");
  assert.equal(await list.getAttribute("aria-label"), "命令列表");
  assert.equal(await options.count(), 5);
  assert.equal(await options.first().getAttribute("aria-selected"), "true");
  assert.equal(await input.getAttribute("aria-expanded"), "true");
  assert.equal(await input.getAttribute("aria-controls"), await list.getAttribute("id"));
  assert.equal(await input.getAttribute("aria-activedescendant"), await options.first().getAttribute("id"));
  assert.deepEqual(
    (await page.locator(".ra-palette .hx-palette-group").allInnerTexts()).map(norm),
    ["操作", "导航", "设置"],
  );
  await axeClean(page, ".ra-palette", "CommandPalette results open");
  await noHorizontalOverflow(page, "CommandPalette results open");

  // 空筛选结果：.hx-palette-list 保留但不再声明 listbox；空态 role=status 合法；active descendant 不指向不存在选项
  await field.fill("zzz-不存在");
  await page.locator(".ra-palette .hx-palette-empty").waitFor();
  assert.equal(await options.count(), 0);
  assert.equal(await list.count(), 1, ".hx-palette-list must stay for layout/aria-controls");
  assert.equal(await list.getAttribute("role"), null);
  assert.equal(await list.getAttribute("aria-label"), null);
  assert.equal(await page.locator(".ra-palette .hx-palette-list > .hx-palette-empty").count(), 1);
  const empty = page.locator(".ra-palette .hx-palette-empty");
  assert.equal(await empty.getAttribute("role"), "status");
  assert.match(await empty.innerText(), /没有匹配的命令/);
  assert.equal(await input.getAttribute("aria-activedescendant"), null);
  assert.equal(await input.getAttribute("aria-controls"), await list.getAttribute("id"));
  assert.equal(await input.getAttribute("aria-expanded"), "true");
  await axeClean(page, ".ra-palette", "CommandPalette empty results");
  await noHorizontalOverflow(page, "CommandPalette empty results");
  // 空结果下 ↑↓/Enter 不报错、不选中、不关闭
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(60);
  assert.equal(await page.locator(".ra-palette .hx-palette").count(), 1);
  await waitText(page, ".ra-palette-last", "已选择：无", "palette empty Enter must not select");
  assert.equal(await input.getAttribute("aria-activedescendant"), null);

  // 清空恢复：listbox 回来，activedescendant 指向现有 option
  await field.fill("");
  await page.locator(".ra-palette .hx-palette-option").first().waitFor();
  assert.equal(await list.getAttribute("role"), "listbox");
  assert.equal(await list.getAttribute("aria-label"), "命令列表");
  assert.equal(await options.count(), 5);
  assert.equal(await input.getAttribute("aria-activedescendant"), await options.first().getAttribute("id"));

  // keywords 过滤 + 分组顺序 + Enter 选择（与既有 behaviors 断言一致）
  await field.fill("DINGDAN");
  await options.filter({ hasText: "打开订单中心" }).waitFor();
  assert.equal(await options.count(), 1);
  assert.deepEqual(
    (await page.locator(".ra-palette .hx-palette-group").allInnerTexts()).map(norm),
    ["导航"],
  );
  assert.equal(await input.getAttribute("aria-activedescendant"), await options.first().getAttribute("id"));
  await page.keyboard.press("Enter");
  await page.locator(".ra-palette .hx-palette").waitFor({ state: "hidden" });
  await waitText(page, ".ra-palette-last", "已选择：orders", "palette Enter selects orders");
  await waitText(page, ".ra-palette-updates", "updates:false", "palette Enter closes");

  // 重新打开清空查询；↑↓ 移动 + Enter；aria-selected / activedescendant 同步
  await page.locator(".ra-open-palette").click();
  await page.locator(".ra-palette .hx-palette").waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === "INPUT");
  assert.equal(await field.inputValue(), "");
  assert.equal(await options.count(), 5);
  await page.keyboard.press("ArrowUp");
  assert.equal(await options.last().getAttribute("aria-selected"), "true");
  assert.equal(await input.getAttribute("aria-activedescendant"), await options.last().getAttribute("id"));
  await page.keyboard.press("ArrowDown");
  assert.equal(await options.first().getAttribute("aria-selected"), "true");
  await page.keyboard.press("ArrowDown");
  assert.equal(await options.nth(1).getAttribute("aria-selected"), "true");
  assert.equal(await input.getAttribute("aria-activedescendant"), await options.nth(1).getAttribute("id"));
  await page.keyboard.press("Enter");
  await page.locator(".ra-palette .hx-palette").waitFor({ state: "hidden" });
  await waitText(page, ".ra-palette-last", "已选择：export", "palette ArrowDown+Enter selects export");

  // 点击选项选择
  await page.locator(".ra-open-palette").click();
  await page.locator(".ra-palette .hx-palette").waitFor();
  await options.filter({ hasText: "打开系统设置" }).click();
  await page.locator(".ra-palette .hx-palette").waitFor({ state: "hidden" });
  await waitText(page, ".ra-palette-last", "已选择：settings", "palette click selects settings");

  // 空结果 + Esc 关闭
  await page.locator(".ra-open-palette").click();
  await page.locator(".ra-palette .hx-palette").waitFor();
  await page.waitForFunction(() => document.activeElement?.tagName === "INPUT");
  await field.fill("zzz-不存在");
  await page.locator(".ra-palette .hx-palette-empty").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".ra-palette .hx-palette").waitFor({ state: "hidden" });
  await waitText(page, ".ra-palette-updates", "updates:false,false,false,false", "palette Esc closes");
}

async function checkDropdown(page) {
  const trigger = page.locator(".ra-dropdown .hx-anchor > button").first();
  const menu = page.locator(".ra-dropdown .hx-float[role=menu]");

  // 关闭态：触发器声明 haspopup / expanded=false；不指向不存在的菜单
  assert.equal(await trigger.getAttribute("aria-haspopup"), "menu");
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  assert.equal(await trigger.getAttribute("aria-controls"), null);
  assert.equal(await menu.count(), 0);
  await axeClean(page, ".ra-dropdown", "Dropdown closed");

  // 打开态
  await trigger.click();
  await menu.waitFor();
  const menuId = await menu.getAttribute("id");
  assert.ok(menuId && menuId.startsWith("hx-dropdown-menu-"), "menu id: " + menuId);
  assert.equal(await trigger.getAttribute("aria-expanded"), "true");
  assert.equal(await trigger.getAttribute("aria-controls"), menuId);
  const kids = await menu.locator(":scope > *").evaluateAll((els) =>
    els.map((el) => ({ text: el.textContent.trim(), role: el.getAttribute("role"), disabled: el.hasAttribute("disabled") })),
  );
  assert.equal(kids.length, 6, "5 items + 取消");
  assert.deepEqual(
    kids.map((k) => k.role),
    ["menuitem", "menuitem", "menuitem", "menuitem", "menuitem", "menuitem"],
    "all menu children (incl. 取消) must be menuitem",
  );
  assert.equal(kids[5].text, "取消");
  assert.equal(kids[2].disabled, true);
  await waitActive(page, "预览项目", "dropdown open focuses first item");
  await axeClean(page, ".ra-dropdown", "Dropdown open");
  await noHorizontalOverflow(page, "Dropdown open");

  // useFloat 方向键：跳过 disabled、循环；Esc 关闭并把焦点还给触发器
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "复制项目链接", "dropdown ArrowDown");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "归档项目", "dropdown ArrowDown skips disabled");
  await page.keyboard.press("ArrowUp");
  await waitActive(page, "复制项目链接", "dropdown ArrowUp");
  await page.keyboard.press("ArrowUp");
  await waitActive(page, "预览项目", "dropdown ArrowUp first");
  await page.keyboard.press("ArrowUp");
  await waitActive(page, "取消", "dropdown ArrowUp wraps to 取消");
  await page.keyboard.press("Escape");
  await menu.waitFor({ state: "hidden" });
  await waitActive(page, "项目操作", "dropdown Esc returns focus to trigger");
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  assert.equal(await trigger.getAttribute("aria-controls"), null);
  await waitText(page, ".ra-dropdown-last", "已选择：无", "dropdown Esc must not select");

  // 取消按钮：menuitem + 点击关闭且不 select
  await trigger.click();
  await menu.waitFor();
  await menu.locator(":scope > *").filter({ hasText: "取消" }).click();
  await menu.waitFor({ state: "hidden" });
  await waitText(page, ".ra-dropdown-last", "已选择：无", "dropdown cancel must not select");

  // 点选动作：emit select + 关闭
  await trigger.click();
  await menu.waitFor();
  await menu.locator(":scope > *").filter({ hasText: "归档项目" }).click();
  await menu.waitFor({ state: "hidden" });
  await waitText(page, ".ra-dropdown-last", "已选择：archive", "dropdown item selects archive");

  // 外部点击关闭
  await trigger.click();
  await menu.waitFor();
  await page.mouse.click(2, 2);
  await menu.waitFor({ state: "hidden" });
  assert.equal(await trigger.getAttribute("aria-expanded"), "false");
  assert.equal(await trigger.getAttribute("aria-controls"), null);
}

async function checkTree(page) {
  const multi = page.locator(".ra-tree-multi");
  const items = multi.locator("[role=treeitem]");
  const single = page.locator(".ra-tree-single");
  const singleItems = single.locator("[role=treeitem]");
  const texts = async (loc) => (await loc.allInnerTexts()).map(norm);
  const focusMulti = async (label) => {
    await items.filter({ hasText: label }).first().focus();
  };

  // 初始（折叠）：隐藏子项不在 DOM；disabled 节点跳过但仍在 DOM 中可见
  assert.deepEqual(await texts(items), ["部分 · 设计", "文档", "锁定分支"]);
  assert.equal(await items.filter({ hasText: "视觉" }).count(), 0);
  assert.equal(await items.filter({ hasText: "动效" }).count(), 0);
  assert.equal(
    await items.filter({ hasText: "锁定分支" }).first().evaluate((el) => el.hasAttribute("disabled")),
    true,
  );
  assert.match(await page.locator(".ra-tree-model").innerText(), /已选：visual \| emits:0/);
  // 所有可用的 treeitem 仍可 Tab（没有 roving tabindex=-1）
  const tabbables = await items.evaluateAll((els) =>
    els.filter((el) => !el.hasAttribute("disabled")).map((el) => el.tabIndex),
  );
  assert.deepEqual(tabbables, [0, 0]);
  assert.equal(await multi.locator(".hx-tree-row").count(), 3);
  await axeClean(page, ".ra-tree", "Tree collapsed");
  await noHorizontalOverflow(page, "Tree collapsed");

  // 折叠态：↓ 跳过隐藏子项和 disabled → 文档；边界停；Home/End；↑ 回设计
  await focusMulti("设计");
  await waitActive(page, "部分 · 设计", "tree initial focus");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "tree ArrowDown collapsed");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "tree ArrowDown boundary (skips disabled 锁定分支)");
  await page.keyboard.press("End");
  await waitActive(page, "文档", "tree End collapsed");
  await page.keyboard.press("Home");
  await waitActive(page, "部分 · 设计", "tree Home collapsed");
  await page.keyboard.press("ArrowUp");
  await waitActive(page, "部分 · 设计", "tree ArrowUp boundary");

  // → 展开保留：设计展开；← 收起保留
  await page.keyboard.press("ArrowRight");
  await items.filter({ hasText: "视觉" }).waitFor();
  assert.deepEqual(await texts(items), ["部分 · 设计", "已选 · 视觉", "禁用项", "交互", "文档", "锁定分支"]);
  assert.equal(await items.filter({ hasText: "动效" }).count(), 0);
  assert.equal(await items.filter({ hasText: "视觉" }).first().getAttribute("aria-level"), "2");
  assert.equal(await items.filter({ hasText: "视觉" }).first().getAttribute("aria-checked"), "true");
  assert.equal(await items.filter({ hasText: "设计" }).first().getAttribute("aria-checked"), "mixed");

  // 展开态：↓ 跳过中间的 disabled；到末尾仍跳过 disabled 的锁定分支并停在文档
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "已选 · 视觉", "tree ArrowDown visible child");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "交互", "tree ArrowDown skips disabled 禁用项");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "tree ArrowDown skips disabled 锁定分支");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "tree ArrowDown boundary expanded");
  await page.keyboard.press("End");
  await waitActive(page, "文档", "tree End expanded");
  await page.keyboard.press("ArrowUp");
  await waitActive(page, "交互", "tree ArrowUp expanded");
  await page.keyboard.press("Home");
  await waitActive(page, "部分 · 设计", "tree Home expanded");

  // 再展开「交互」：↓ 到动效，再 ↓ 跳过 disabled 子项到文档
  await focusMulti("交互");
  await page.keyboard.press("ArrowRight");
  await items.filter({ hasText: "动效" }).waitFor();
  assert.deepEqual(await texts(items), [
    "部分 · 设计",
    "已选 · 视觉",
    "禁用项",
    "交互",
    "动效",
    "禁用子项",
    "文档",
    "锁定分支",
  ]);
  await axeClean(page, ".ra-tree", "Tree expanded");
  await noHorizontalOverflow(page, "Tree expanded");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "动效", "tree ArrowDown to leaf 动效");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "tree ArrowDown skips disabled 禁用子项");
  await page.keyboard.press("End");
  await waitActive(page, "文档", "tree End expanded fully");
  await page.keyboard.press("ArrowUp");
  await waitActive(page, "动效", "tree ArrowUp skips disabled 禁用子项");
  await page.keyboard.press("ArrowLeft");
  await waitActive(page, "动效", "tree ArrowLeft on leaf keeps focus");
  assert.deepEqual(await texts(items), [
    "部分 · 设计",
    "已选 · 视觉",
    "禁用项",
    "交互",
    "动效",
    "禁用子项",
    "文档",
    "锁定分支",
  ]);

  // ← 收起「交互」，焦点留在该 treeitem；再按 ← 不变
  await focusMulti("交互");
  await page.keyboard.press("ArrowLeft");
  await page.waitForFunction(
    () => ![...document.querySelectorAll(".ra-tree-multi [role=treeitem]")].some((el) => el.textContent.includes("动效")),
  );
  await waitActive(page, "交互", "tree ArrowLeft collapse keeps focus");
  assert.deepEqual(await texts(items), ["部分 · 设计", "已选 · 视觉", "禁用项", "交互", "文档", "锁定分支"]);
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(60);
  assert.deepEqual(await texts(items), ["部分 · 设计", "已选 · 视觉", "禁用项", "交互", "文档", "锁定分支"]);

  // Enter / Space 由原生 button 触发一次选择（不双触发）：多选父分支级联叶子，禁用子项不入模型
  await focusMulti("视觉");
  await page.keyboard.press("Enter");
  await waitText(page, ".ra-tree-model", "已选：无 | emits:1", "tree Enter toggles 视觉 off exactly once");
  await page.keyboard.press("Space");
  await waitText(page, ".ra-tree-model", "已选：visual | emits:2", "tree Space toggles 视觉 on exactly once");
  await focusMulti("交互");
  await page.keyboard.press("Enter");
  await waitText(page, ".ra-tree-model", "已选：visual,motion | emits:3", "tree Enter on 交互 adds only enabled leaf");
  await page.keyboard.press("Space");
  await waitText(page, ".ra-tree-model", "已选：visual | emits:4", "tree Space on 交互 removes leaf once");

  // 点击选择保留：点「文档」写入 docs；禁用项点击不触发
  await items.filter({ hasText: "文档" }).first().click();
  await waitText(page, ".ra-tree-model", "已选：visual,docs | emits:5", "tree click selects 文档");
  assert.equal(await items.filter({ hasText: "文档" }).first().getAttribute("aria-checked"), "true");
  await items.filter({ hasText: "禁用项" }).first().evaluate((el) => el.click());
  await page.waitForTimeout(80);
  await waitText(page, ".ra-tree-model", "已选：visual,docs | emits:5", "disabled item click must not emit");

  // 单选树：Enter/Space 单次 emit 目标节点键；方向键导航同样生效
  assert.deepEqual(await texts(singleItems), ["设计", "已选 · 文档", "锁定分支"]);
  await waitText(page, ".ra-single-model", "单选：docs | emits:0", "single tree initial");
  await singleItems.filter({ hasText: "设计" }).first().focus();
  await waitActive(page, "设计", "single tree focus");
  await page.keyboard.press("Enter");
  await waitText(page, ".ra-single-model", "单选：design | emits:1", "single tree Enter once");
  await page.keyboard.press("Space");
  await waitText(page, ".ra-single-model", "单选：design | emits:2", "single tree Space once");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "single tree ArrowDown");
  await page.keyboard.press("ArrowDown");
  await waitActive(page, "文档", "single tree ArrowDown boundary");
  await page.keyboard.press("Enter");
  await waitText(page, ".ra-single-model", "单选：docs | emits:3", "single tree Enter selects 文档");
  assert.equal(await singleItems.filter({ hasText: "设计" }).first().getAttribute("aria-checked"), "false");
  assert.equal(await singleItems.filter({ hasText: "文档" }).first().getAttribute("aria-checked"), "true");
}

async function checkTour(page) {
  const open = page.locator(".ra-open-tour");
  // .hx-guide 是零高度定位容器（子面板 fixed），可见性以 .hx-tour 为准。
  const guide = page.locator(".ra-tour .hx-tour");
  const tour = page.locator(".ra-tour .hx-tour");
  const heading = page.locator(".ra-tour .hx-tour .hx-heading");
  const primary = page.locator(".ra-tour .hx-tour .hx-primary");
  const insideTour = () =>
    page.evaluate(() => !!document.activeElement?.closest(".ra-tour .hx-tour"));

  // 打开：焦点移入引导面板（可达），面板内容与进度正确
  await open.click();
  await guide.waitFor();
  await page.waitForFunction(() => !!document.activeElement?.closest(".ra-tour .hx-tour"));
  assert.equal(await insideTour(), true, "focus should move into HnTour on open");
  await waitActive(page, "跳过", "tour initial focus = first button 跳过");
  assert.equal(norm(await heading.innerText()), "1 / 2 · 创建项目");
  await axeClean(page, ".ra-tour", "Tour open");
  await noHorizontalOverflow(page, "Tour open");

  // Esc：只关闭，不触发 finish；焦点回到触发按钮
  await page.keyboard.press("Escape");
  await guide.waitFor({ state: "hidden" });
  await waitActive(page, "开始引导", "tour Esc restores focus to trigger");
  await waitText(page, ".ra-tour-updates", "updates:false", "tour Esc emits update:modelValue false");
  await waitText(page, ".ra-tour-finish", "finish:无", "tour Esc must not emit finish");
  // 监听已移除：再按 Esc 不会重复 emit
  await page.keyboard.press("Escape");
  await page.waitForTimeout(80);
  await waitText(page, ".ra-tour-updates", "updates:false", "tour Esc listener removed after close");

  // 再次打开：进度归零、焦点重新进入
  await open.click();
  await guide.waitFor();
  await page.waitForFunction(() => !!document.activeElement?.closest(".ra-tour .hx-tour"));
  assert.equal(norm(await heading.innerText()), "1 / 2 · 创建项目");
  // 跳过：仍走 finish(false)
  await tour.locator("button").filter({ hasText: "跳过" }).click();
  await guide.waitFor({ state: "hidden" });
  await waitText(page, ".ra-tour-finish", "finish:false", "tour skip emits finish(false)");
  await waitText(page, ".ra-tour-updates", "updates:false,false", "tour skip closes");
  await waitActive(page, "开始引导", "tour skip restores focus");

  // 上一步 / 下一步 / 完成：原有流程不变，完成发 finish(true)
  await open.click();
  await guide.waitFor();
  await primary.click();
  await waitText(page, ".ra-tour .hx-tour .hx-heading", "2 / 2 · 完成", "tour next to step 2");
  await tour.locator("button").filter({ hasText: "上一步" }).click();
  await waitText(page, ".ra-tour .hx-tour .hx-heading", "1 / 2 · 创建项目", "tour previous to step 1");
  await primary.click();
  await waitText(page, ".ra-tour .hx-tour .hx-heading", "2 / 2 · 完成", "tour next again");
  await primary.click();
  await guide.waitFor({ state: "hidden" });
  await waitText(page, ".ra-tour-finish", "finish:false,true", "tour finish emits finish(true)");
  await waitText(page, ".ra-tour-updates", "updates:false,false,false", "tour finish closes");
  await waitActive(page, "开始引导", "tour finish restores focus");

  // 焦点在面板外（body）时 Esc 仍能关闭；不会多出 finish
  await open.click();
  await guide.waitFor();
  await page.waitForFunction(() => !!document.activeElement?.closest(".ra-tour .hx-tour"));
  await page.evaluate(() => (document.activeElement instanceof HTMLElement ? document.activeElement.blur() : undefined));
  await page.keyboard.press("Escape");
  await guide.waitFor({ state: "hidden" });
  await waitText(page, ".ra-tour-finish", "finish:false,true", "tour Esc from body must not emit finish");
  await waitText(page, ".ra-tour-updates", "updates:false,false,false,false", "tour Esc from body closes");
}

async function runCombo(dark, width) {
  const tag = `${dark ? "dark" : "light"} ${width}`;
  const page = await browser.newPage({ viewport: { width, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(8000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const scansBefore = axeScans;
  try {
    await page.goto(url);
    await page.locator(".ra-page").waitFor();
    await page.addScriptTag({ path: axePath });
    await page.locator(".ra-page").evaluate((el, isDark) => el.classList.toggle("hx-dark", isDark), dark);
    assert.equal(
      await page.locator(".ra-page").evaluate((el) => el.classList.contains("hx-dark")),
      dark,
      "theme class",
    );

    await checkPalette(page);
    await checkDropdown(page);
    await checkTree(page);
    await checkTour(page);

    assert.deepEqual(pageErrors, [], "page errors: " + pageErrors.join(" | "));
    await axeClean(page, ".ra-page", "all closed at end");
    const scans = axeScans - scansBefore;
    assert.equal(scans, scansPerCombo + 1, `expected ${scansPerCombo + 1} axe scans, ran ${scans}`);
    console.log(`PASS ${tag}: palette / dropdown / tree / tour (${scans} axe scans, 0 violations)`);
  } catch (error) {
    failures.push({ tag, message: error.message });
    console.error(`FAIL ${tag}: ${error.message}`);
    if (process.env.HN_DEBUG) console.error(error.stack);
  } finally {
    await page.close();
  }
}

// ---------- 启动 ----------

try {
  mkdirSync(harness, { recursive: true });
  const themePath = existsSync(resolve(lab, "theme/theme.css"))
    ? resolve(lab, "theme/theme.css")
    : resolve(lab, "../uni/src/styles/theme.css");
  // 与 build/pack.mjs 相同的样式拼装：主题快照（hn-* 重命名为 hx-*）+ 组件 style.scss。
  const theme = readFileSync(themePath, "utf8")
    .replaceAll(".hn-root", ".hx-root")
    .replaceAll(".hn-dark", ".hx-dark");
  const css =
    theme +
    sass
      .compile(resolve(lab, "packages/components/style.scss"))
      .css.replace(/^@charset "UTF-8";\s*/, "");
  writeFileSync(join(harness, "vuno.css"), css);
  writeFileSync(
    join(harness, "index.html"),
    [
      '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8" />',
      '<meta name="viewport" content="width=device-width, initial-scale=1" />',
      '<link rel="icon" href="data:," /><title>Vuno release a11y</title></head>',
      '<body><div id="app"></div><script type="module" src="/main.js"></script></body></html>',
    ].join("\n"),
  );
  writeFileSync(
    join(harness, "main.js"),
    ['import { createApp } from "vue";', 'import "./vuno.css";', 'import App from "./App.vue";', 'createApp(App).mount("#app");'].join("\n"),
  );
  writeFileSync(join(harness, "App.vue"), APP);

  server = await createServer({
    root: harness,
    configFile: false,
    logLevel: "error",
    cacheDir: join(work, ".vite"),
    plugins: [vue({ template: { compilerOptions: { nodeTransforms: [browserTags] } } })],
    resolve: {
      alias: [
        { find: /^vue$/, replacement: resolve(lab, "node_modules/vue") },
        { find: /^@components\//, replacement: resolve(lab, "packages/components") + "/" },
      ],
    },
    server: {
      host: "127.0.0.1",
      port: 0,
      strictPort: false,
      hmr: false,
      watch: null,
      fs: { allow: [resolve(lab, ".."), harness] },
    },
    optimizeDeps: { include: ["vue"] },
  });
  await server.listen();
  url = server.resolvedUrls.local[0];
  console.log("release-a11y harness:", url, "(temp:", work + ")");

  browser = await chromium.launch({ channel: process.env.HN_BROWSER || "chrome" });
  for (const { dark, width } of axis) await runCombo(dark, width);
} catch (error) {
  failures.push({ tag: "setup", message: error.stack || error.message });
  console.error("FAIL setup:", error.stack || error.message);
} finally {
  await browser?.close();
  await server?.close();
  if (!keepHarness) rmSync(work, { recursive: true, force: true });
  else console.log("kept harness dir:", work);
}

if (failures.length) {
  console.error(`release-a11y: ${failures.length} failure(s): ${failures.map((f) => f.tag).join(", ")}`);
  process.exit(1);
}
console.log(
  `release-a11y: ${axis.length} combos (light/dark × 1440/320), ${axeScans} axe scans, 0 violations, all assertions passed`,
);
