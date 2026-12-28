import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { components, entry, readComponents } from "../build/registry.mjs";

const expected = JSON.parse(readFileSync(new URL("./expected.json", import.meta.url), "utf8"));
const names = Object.keys(expected);
assert(names.length > 0);
assert.deepEqual([...components].sort(), names.sort(), "公开组件与验收清单不一致");
assert.equal(new Set(Object.values(expected)).size, names.length, "微信标签重复");

// 仅在内存副本上移除导出和注册项，避免污染源码与微信产物。
const omitted = entry.replace(/^export .*\bHnDatePicker\b.*$/m, "");
assert.throws(() => readComponents(omitted), /缺少导出 HnDatePicker/);
console.log("Component exports and missing-export check passed:", names.length);

const project = JSON.parse(readFileSync(new URL("./project.json", import.meta.url), "utf8"));
for (const [name, tag] of Object.entries(project)) assert.equal(expected[name], tag);
function checkWeixin(refs, template) {
  for (const [name, tag] of Object.entries(project)) {
    assert(refs[tag], "缺少微信注册 " + tag);
    assert.equal(refs[tag], "../../node-modules/@vunojs-ui/uni/" + name, "注册路径不符 " + tag);
    assert(new RegExp("<" + tag + "(?=[\\s/>])").test(template), "缺少微信模板引用 " + tag);
  }
  assert.deepEqual(Object.keys(refs).sort(), Object.values(project).sort());
}

if (process.argv.includes("--weixin")) {
  const page = new URL("../apps/uni/dist/build/mp-weixin/pages/index/", import.meta.url);
  const refs = JSON.parse(readFileSync(new URL("index.json", page), "utf8")).usingComponents;
  const template = readFileSync(new URL("index.wxml", page), "utf8");
  checkWeixin(refs, template);
  const copy = { ...refs };
  delete copy["hn-select"];
  assert.throws(() => checkWeixin(copy, template), /缺少微信注册 hn-select/);
  assert.throws(
    () => checkWeixin(refs, template.replaceAll("<hn-input ", "<missing ")),
    /缺少微信模板引用 hn-input/,
  );
  checkWeixin(refs, template);
  const catalog = new URL("../catalog/", page);
  const demos = JSON.parse(readFileSync(new URL("Catalog.json", catalog), "utf8")).usingComponents;
  const markup = readFileSync(new URL("Catalog.wxml", catalog), "utf8");
  assert.equal(Object.keys(demos).length, names.length);
  for (const [name, tag] of Object.entries(expected)) {
    const demo = "demo-" + tag.slice(3);
    assert.equal(demos[demo], "./Demo" + name.slice(2));
    assert(markup.includes("<" + demo + " "), "缺少演示 " + demo);
    const config = JSON.parse(readFileSync(new URL(demos[demo] + ".json", catalog), "utf8"));
    assert.equal(config.usingComponents[tag], "../../node-modules/@vunojs-ui/uni/" + name);
    assert(readFileSync(new URL(demos[demo] + ".wxml", catalog), "utf8").includes("<" + tag + " "));
  }
  const dates = readFileSync(new URL("DemoDatePicker.wxml", catalog), "utf8");
  assert.equal([...dates.matchAll(/<hn-date-picker\s/g)].length, 2);
  console.log("WeChat registry, template and missing-reference checks passed");
}
