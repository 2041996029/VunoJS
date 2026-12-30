import { build } from "vite";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
const root = resolve("apps/vue");
import { components } from "../build/registry.mjs";
const dependencies = {
  HnActionSheet: ["HnPopup"],
  HnEmpty: ["HnIcon"],
  HnMenu: ["HnIcon"],
  HnPicker: ["HnPopup"],
  HnTreeSelect: ["HnTree"],
  HnProForm: ["HnDynamicForm"],
  HnRepeatable: ["HnDynamicForm"],
  HnSearchForm: ["HnDynamicForm"],
  HnProTable: ["HnTable", "HnPagination"],
  HnResult: ["HnIcon"],
  HnStatistic: ["HnIcon"],
  HnTabs: ["HnIcon"],
};
for (const name of components) {
  const id = resolve(root, "src/only-" + name + ".js");
  const output = await build({
    root,
    configFile: false,
    logLevel: "error",
    plugins: [
      {
        name: "one-component",
        resolveId(path) {
          if (path === id) return id;
        },
        load(path) {
          if (path === id) return `import { ${name} } from "@vunojs-ui/vue"; export default ${name}`;
        },
      },
    ],
    build: {
      write: false,
      minify: false,
      lib: { entry: id, formats: ["es"] },
      rollupOptions: { external: ["vue"] },
    },
  });
  const code = output[0].output[0].code;
  assert.deepEqual(
    [...code.matchAll(/__name:\s*["'](Hn\w+)["']/g)].map((match) => match[1]).sort(),
    [name, ...(dependencies[name] || [])].sort(),
  );
  if (name === "HnButton") {
    assert.match(code, /hx-btn/);
    assert.doesNotMatch(code, /hx-day|hx-dialog-pane|hx-table|hx-option|hx-control|document\.body/);
  }
  if (name === "HnInput") {
    assert.match(code, /hx-invalid/);
    assert.doesNotMatch(code, /hx-day|hx-dialog-pane|hx-table|hx-option|document\.body/);
  }
  console.log(name, Buffer.byteLength(code), "bytes, exact component dependencies verified");
}
const wx = readFileSync("apps/uni/dist/build/mp-weixin/common/vendor.js", "utf8");
assert.doesNotMatch(wx, /document\.body\.style\.overflow|hx-.*-pane\b/);
console.log("No browser overlay in WeChat vendor");
