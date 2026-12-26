import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { parse } from "@vue/compiler-sfc";
import ts from "typescript";
import assert from "node:assert/strict";
import { components } from "./registry.mjs";
import { examples } from "../example/catalog.mjs";

function api(name) {
  const { descriptor, errors } = parse(readFileSync("packages/components/" + name + ".vue", "utf8"));
  assert.deepEqual(errors, []);
  const file = ts.createSourceFile(name + ".ts", descriptor.scriptSetup.content, ts.ScriptTarget.Latest);
  const slots = [
    ...new Set(
      [...descriptor.template.content.matchAll(/<slot\b([^>]*)>/g)].map(
        (m) => m[1].match(/\bname="([^"]+)"/)?.[1] || "default",
      ),
    ),
  ];
  const info = { props: [], events: [], slots };
  function visit(node) {
    if (ts.isCallExpression(node)) {
      const key = node.expression.getText(file);
      if (key === "defineProps" || key === "defineEmits") {
        const type = node.typeArguments?.[0];
        assert(type && ts.isTypeLiteralNode(type), "请为 " + name + " 补充接口提取规则");
        for (const item of type.members) {
          assert(ts.isPropertySignature(item) && item.type);
          info[key === "defineProps" ? "props" : "events"].push({
            key: item.name.text,
            required: !item.questionToken,
            type: item.type.getText(file).replace(/\s+/g, " "),
          });
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  assert(info.props.length, name);
  return info;
}

// 对演示容器限宽，让展示代码、官网和两个组件中心共用同一布局。
function demoStyle(name) {
  const inline = ["HnButton", "HnTag", "HnIcon", "HnLink"].includes(name);
  const compact = [
    "HnDialog",
    "HnPopup",
    "HnDrawer",
    "HnNotification",
    "HnToast",
    "HnTour",
    "HnActionSheet",
    "HnPicker",
    "HnUpload",
    "HnPopover",
    "HnPopconfirm",
    "HnTooltip",
    "HnCommandPalette",
  ].includes(name);
  const forms = [
    "HnInput",
    "HnSelect",
    "HnForm",
    "HnRadio",
    "HnCheckbox",
    "HnSlider",
    "HnSwitch",
    "HnInputNumber",
    "HnSegmented",
    "HnCalendar",
    "HnYearMonthPicker",
    "HnDynamicForm",
    "HnSearchSelect",
    "HnSearchForm",
    "HnProForm",
    "HnCascader",
    "HnTreeSelect",
    "HnLoading",
    "HnSkeleton",
    "HnImage",
    "HnTextarea",
  ];
  let layout = "flex-direction: column;";
  if (inline) layout = "align-items: center; flex-wrap: wrap;";
  if (compact) layout += " align-items: flex-start;";
  if (forms.includes(name)) layout += " max-width: 480px;";
  if (name === "HnDatePicker") layout += " max-width: 358px;";
  if (["HnMenu", "HnTimePicker"].includes(name)) layout += " max-width: 320px;";
  return ".demo-stack { display: flex; " + layout + " gap: 12px; background: var(--hn-surface); }";
}

function sample(item, uni) {
  const names = [...new Set([...item.body.matchAll(/<(Hn\w+)/g)].map((match) => match[1]))];
  assert(names.includes(item.name));
  for (const name of names) assert(components.includes(name), name);
  const data = item.data || [];
  for (const entry of data) assert(/^[a-z][A-Za-z]*$/.test(entry.name) && entry.path, "无效数据导出");
  const imports = uni
    ? [
        ...names.map((name) => "import " + name + ' from "@vunojs/uni/' + name + '.vue"'),
        ...data.map(
          (entry) =>
            "import { " + entry.name + ' } from "@vunojs/uni/' + entry.path + '.ts"',
        ),
      ].join("\n")
    : "import { " + [...names, ...data.map((entry) => entry.name)].join(", ") + ' } from "@vunojs/vue"';
  const body = uni
    ? item.body
    : item.body.replace(
        /(<\/?)(view|text)\b/g,
        (_, prefix, tag) => prefix + (tag === "view" ? "div" : "span"),
      );
  const tag = uni ? "view" : "div";
  const code = [
    "<template>",
    "  <" + tag + ' class="hx-root demo-stack" :class="{ \'hx-dark\': dark }">',
    ...body.split("\n").map((line) => "    " + line),
    "  </" + tag + ">",
    "</template>",
    '<script setup lang="ts">',
    ...(item.state ? ['import { ref } from "vue"'] : []),
    imports,
    "defineProps<{ dark?: boolean }>()",
    ...(item.state ? ["", item.state] : []),
    "</script>",
    "<style scoped>",
    demoStyle(item.name),
    "</style>",
  ].join("\n");
  assert.deepEqual(parse(code).errors, []);
  return code;
}

export function generateCatalog() {
  assert.deepEqual(
    examples.map((item) => item.name).sort(),
    [...components].sort(),
    "组件中心示例与导出不一致",
  );
  for (const uni of [false, true]) {
    const dir = uni ? "apps/uni/src/pages/catalog" : "apps/vue/src/catalog";
    mkdirSync(dir, { recursive: true });
    const imports = [];
    const demos = [];
    const entries = examples.map(({ body, state, ...item }, index) => {
      const code = sample({ ...item, body, state }, uni);
      const demo = "Demo" + item.name.slice(2);
      writeFileSync(dir + "/" + demo + ".vue", code + "\n");
      imports.push("import " + demo + ' from "./' + demo + '.vue"');
      demos.push("<" + demo + ' v-if="active === ' + index + '" :dark="dark" class="catalog-sample" />');
      return { ...item, ...api(item.name), code };
    });
    writeFileSync(
      dir + "/entries.ts",
      "export const entries = " + JSON.stringify(entries, null, 2) + ";\n",
    );
    let page = readFileSync("example/Catalog.vue", "utf8")
      .replace("VUNO_ICON", readFileSync("brand/vuno.svg").toString("base64"))
      .replace("/* demos */", imports.join("\n"))
      .replace("<!-- previews -->", demos.join("\n"))
      .replace(
        "/* platform */",
        readFileSync(uni ? "example/uni-adapter.ts" : "example/web-adapter.ts", "utf8"),
      )
      .replace("PACKAGE_STYLE", "@vunojs/" + (uni ? "uni" : "vue") + "/style.css");
    if (!uni)
      page = page.replace(
        /(<\/?)(view|text)\b/g,
        (_, prefix, tag) => prefix + (tag === "view" ? "div" : "span"),
      );
    writeFileSync(dir + "/Catalog.vue", "<!-- Generated from example/Catalog.vue -->\n" + page);
  }
}
