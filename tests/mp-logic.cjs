// 针对锁定的 uni 编译器输出，模拟微信宿主注册和事件桥。字段对应同目录 WXML。
// 本测试不启动微信渲染器，不能代替开发者工具测试。
const assert = require("node:assert/strict");
const { createRequire } = require("node:module");
const load = createRequire(require("node:path").resolve("apps/uni/dist/build/mp-weixin/app.js"));
global.wx = { getSystemInfoSync: () => ({ platform: "devtools" }), getAppBaseInfo: () => ({}) };
global.Component = global.Page = global.App = () => {};
const vendor = load("./common/vendor.js");
vendor.o = (handler) => handler;
vendor.p = (props) => props;
const components = {};
wx.createComponent = (component) => (components[component.__name] = component);
wx.createPage = (component) => (components.page = component);
const refs = load("./pages/index/index.json").usingComponents;
for (const ref of Object.values(refs)) load("./pages/index/" + ref + ".js");
load("./pages/index/index.js");
const page = components.page.setup({});
function mount(name, props, events) {
  const emit = (key, value) => events[key](value);
  const render = components[name].setup(props, { emit });
  return () => render({ ...props, $emit: emit }, {});
}
// 按宿主类读取本次编译的属性和事件，避免组件增减导致页面字段整体错位。
const template = require("node:fs").readFileSync(load.resolve("./pages/index/index.wxml"), "utf8");
const hosts = new Map();
for (const [, attrs] of template.matchAll(/<hn-[\w-]+\b([^>]*)>/g)) {
  const name = attrs.match(/ class="([^"]+)"/)?.[1];
  if (!name) continue;
  assert(!hosts.has(name), "重复的测试宿主 " + name);
  hosts.set(
    name,
    Object.fromEntries(
      [...attrs.matchAll(/ ([\w-]+)="\{\{(\w+)(?:\|\|'')?\}\}"/g)].map(([, key, value]) => [
        key,
        value,
      ]),
    ),
  );
}
function binding(name, key = "u-p") {
  const field = hosts.get(name)?.[key];
  assert(field, "缺少绑定 " + name + "." + key);
  return page()[field];
}
const update = (name) => binding(name, "bindupdateModelValue");
const toggleList = () =>
  mount("HnButton", binding("list-theme"), { click: binding("list-theme", "bindclick") })().l();
toggleList();
assert.equal(binding("list-theme").label, "跟随页面");
toggleList();
assert.equal(binding("list-theme").label, "列表深色");
const field = mount("HnInput", binding("filter-name"), {
  "update:modelValue": update("filter-name"),
});
// 字段名对应当前 uni 编译器的 WXML：bindinput=t、bindblur=w；错误文本绑定在 I。
field().t({ detail: { value: "山间" } });
assert.equal(page().n, "1");
mount("HnButton", binding("reset"), { click: binding("reset", "bindclick") })().l();
assert.equal(page().n, "4");
const select = mount("HnSelect", binding("filter-state"), {
  "update:modelValue": update("filter-state"),
});
select().k();
select().B({ detail: { value: "完成" } });
assert.equal(select().E.length, 1);
select().B({ detail: { value: "" } });
select().E[2].i();
assert.equal(page().n, "2");
const date = mount("HnDatePicker", binding("filter-period"), {
  "update:modelValue": update("filter-period"),
});
date().k();
if (date().x === "2028-03") date().w();
assert.equal(date().x, "2028-02");
assert.equal(date().B.length, 42);
date()
  .B.find((d) => d.b === "2028-02-29")
  .i();
assert.equal(date().G, true);
date()
  .B.find((d) => d.b === "2028-02-16")
  .i();
assert.equal(date().G, false);
date().H();
assert.deepEqual(binding("filter-period").modelValue, ["2028-02-16", "2028-02-29"]);
assert.equal(page().n, "1");
const table = mount("HnTable", binding("projects"), { select: binding("projects", "bindselect") });
table().c[0].g();
assert.equal(binding("details").modelValue, true);
const dialog = mount("HnDialog", binding("details"), {
  "update:modelValue": update("details"),
  confirm: binding("details", "bindconfirm"),
});
dialog().s();
assert.equal(binding("details").modelValue, false);
assert.match(page().at, /山间相册/);
mount("HnButton", binding("create"), { click: binding("create", "bindclick") })().l();
const lockedDialog = mount("HnDialog", { modelValue: true, confirmDisabled: true }, {});
assert.equal(lockedDialog().r, true);
lockedDialog().s();
const locked = mount("HnDialog", { modelValue: true, locked: true, showClose: true }, {});
// locked 时关闭、确认、取消、遮罩都必须被守卫：events 缺省时若误 emit 会抛错。
locked().f();
locked().s();
locked().p();
locked().y({});
let pending;
let submissions = 0;
const editor = () =>
  mount("HnForm", binding("project-form"), {
    submit: () => {
      submissions++;
      pending = binding("project-form", "bindsubmit")();
    },
    reset: binding("project-form", "bindreset"),
  })();
assert.equal(editor().g, true);
editor().h();
assert.equal(binding("editor").modelValue, true);
const blank = mount("HnInput", { ...binding("draft-name"), modelValue: "  ", required: true }, {});
// 按当前编译 WXML：bindblur=w，错误文本=I（H 为是否显示错误）。
blank().w({ detail: { value: "  " } });
assert.equal(blank().I, "项目名称不能为空");
const missing = mount(
  "HnSelect",
  { ...binding("draft-state"), modelValue: "", required: true },
  {},
);
missing().k();
assert.equal(missing().H, "取消");
missing().I();
assert.equal(missing().q, "项目状态不能为空");
const dateProblem = (modelValue, range = false) =>
  mount("HnDatePicker", { ...binding("draft-date"), modelValue, range }, {})().m;
assert.equal(dateProblem("2028-02-30"), "日期格式无效或超出范围");
assert.equal(dateProblem("2028-04-01"), "日期格式无效或超出范围");
assert.equal(dateProblem(["2028-03-01", "2028-02-29"], true), "开始日期不能晚于结束日期");
assert.equal(dateProblem("2028-02-29"), undefined);
update("draft-name")("  新相册  ");
update("draft-state")("已完成");
update("draft-date")("2028-04-01");
assert.equal(editor().g, true);
update("draft-date")("2028-02-29");
// 与 Vue 对模板短横线属性的处理一致。
const control = (name, host) =>
  mount(
    name,
    { ...binding(host), disabledOptions: binding(host)["disabled-options"] },
    { "update:modelValue": update(host) },
  )();
const tags = () => control("HnCheckbox", "draft-tags");
assert.equal(tags().B[2].i, true);
tags().B[2].j();
assert.deepEqual(binding("draft-tags").modelValue, []);
tags().B[0].j();
tags().B[1].j();
assert.deepEqual(binding("draft-tags").modelValue, ["设计", "开发"]);
control("HnRadio", "draft-priority").e[2].i();
assert.equal(binding("draft-priority").modelValue, "高");
control("HnSwitch", "draft-remind").i();
assert.equal(binding("draft-remind").modelValue, true);
mount("HnRadio", { ...binding("draft-priority"), disabled: true }, {})().e[0].i();
mount("HnSwitch", { ...binding("draft-remind"), disabled: true }, {})().i();
assert.equal(editor().g, false);
const ready = editor();
ready.h();
ready.h();
assert.equal(submissions, 1);
assert.equal(binding("saving").active, true);
assert.equal(binding("editor").locked, true);
// 保存成功前仍保留已完成和日期区间筛选。
assert.equal(page().n, "1");
pending
  .then(() => {
    assert.equal(page().n, "5");
    assert.equal(binding("projects").rows[0].name, "新相册");
    assert.equal(binding("editor").modelValue, false);
    assert.equal(binding("saving").active, false);
    assert.equal(binding("feedback").modelValue, "已创建 新相册");
    const pager = () =>
      mount(
        "HnPagination",
        { ...binding("pager"), pageSize: binding("pager")["page-size"] },
        {
          "update:modelValue": update("pager"),
          "update:pageSize": binding("pager", "bindupdatePageSize"),
        },
      )();
    pager().b[1].f();
    assert.equal(pager().g, "3");
    assert.equal(binding("projects").rows.length, 2);
    const pick = () =>
      mount(
        "HnTable",
        { ...binding("projects"), checkedIds: binding("projects")["checked-ids"] },
        { "update:checkedIds": binding("projects", "bindupdateCheckedIds") },
      )().c[0].d();
    pick();
    pager().i();
    pick();
    assert.deepEqual(binding("projects")["checked-ids"], ["5", "2"]);
    binding("batch-simulate", "bindclick")();
    assert.deepEqual(binding("projects")["checked-ids"], ["2"]);
    binding("batch-retry", "bindclick")();
    assert.deepEqual(binding("projects")["checked-ids"], []);
    console.log(
      "MP compiled JS: forms, feedback, pagination and batch events passed with a simulated bridge",
    );
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
