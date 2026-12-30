import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { parse } from "@vue/compiler-sfc";
import ts from "typescript";
import assert from "node:assert/strict";
import { components } from "./registry.mjs";
import { examples } from "../example/catalog.mjs";

// 公开实例方法的平台差异与调用提示。签名、参数和返回类型不在这里手写，
// 统一从 Vue 生成声明读取并与 SFC 的 defineExpose 对照，避免组件升级后文档漂移。
const methodNotes = {
  HnCodeShake: {
    focus: {
      platform: "Vue / uni H5 生效；微信小程序为空实现",
      hint: "在「重新输入」等操作后调用，把焦点放回验证码输入框。",
      call: "const codeShake = ref<InstanceType<typeof HnCodeShake>>();\ncodeShake.value?.focus();",
    },
  },
  HnDynamicForm: {
    flush: {
      platform: "Vue / uni H5 生效；微信小程序无 DOM，为空操作",
      hint: "H5 提交或查询前调用，读取输入框当前文本并同步进模型；组合输入中的字段跳过。",
      call: "const form = ref<InstanceType<typeof HnDynamicForm>>();\nform.value?.flush();",
    },
  },
  HnInputNumber: {
    validate: {
      platform: "Vue / uni H5 / 微信均可用",
      hint: "提交前校验草稿并返回是否合法；不改变已提交的 modelValue，但会显示错误并更新 validity。",
      call: "const number = ref<InstanceType<typeof HnInputNumber>>();\nconst valid = number.value?.validate();",
    },
  },
  HnProForm: {
    refresh: {
      platform: "Vue / uni H5 / 微信均可用",
      hint: "主动重读当前记录；显式 recordKey 下只替换回调不会重读，需要重读时调用。返回 Promise，读取结束后 resolve。",
      call: "const form = ref<InstanceType<typeof HnProForm>>();\nawait form.value?.refresh();",
    },
    reload: {
      platform: "Vue / uni H5 / 微信均可用",
      hint: "与 refresh() 等价，重读当前记录并重新应用 read 结果；返回 Promise，读取结束后 resolve。",
      call: "const form = ref<InstanceType<typeof HnProForm>>();\nawait form.value?.reload();",
    },
  },
  HnProTable: {
    refresh: {
      platform: "Vue / uni H5 / 微信均可用",
      hint: "重新请求当前页，不清空页码、筛选和已选；不想重建 dataSourceKey 时使用。返回 Promise，本次加载结束后 resolve。",
      call: "const table = ref<InstanceType<typeof HnProTable>>();\nawait table.value?.refresh();",
    },
  },
  HnVirtualList: {
    scrollTo: {
      platform: "Vue / uni H5 / 微信均可用；微信经 scroll-top 邻近值触发同值重定位",
      hint: "定位到第 index 行（从 0 开始，越界夹到首尾）；重复调用同一 index 也会重新定位。",
      call: "const list = ref<InstanceType<typeof HnVirtualList>>();\nlist.value?.scrollTo(4);",
    },
  },
  HnSwipeConfirm: {
    reset: {
      platform: "Vue / uni H5 / 微信均可用",
      hint: "立即回到起点并取消「已确认」状态；resetDelay 为 0 或业务完成/取消后由宿主主动调用。",
      call: "const confirm = ref<InstanceType<typeof HnSwipeConfirm>>();\nconfirm.value?.reset();",
    },
  },
};

const compact = (text) => text.replace(/\s+/g, " ").trim();

// dist/vue 是打包发布的声明；仅生成示例时退化到 vue-tsc 的产物，两者内容一致。
function vueDeclaration(name) {
  const file = ["dist/vue/" + name + ".vue.d.ts", ".cache/types/" + name + ".vue.d.ts"].find((path) =>
    existsSync(path),
  );
  assert(file, "缺少 " + name + " 的 Vue 声明，请先运行 vue-tsc 与 build/pack.mjs");
  return readFileSync(file, "utf8");
}

function parameters(nodes, file) {
  return nodes.map((node) => ({
    name: node.name.getText(file),
    type: compact((node.type || "unknown").getText(file)),
    optional: Boolean(node.questionToken || node.initializer),
  }));
}

// 归一 defineExpose 的两种声明形式：属性箭头函数（refresh: () => Promise<void>）
// 与 typeof 函数声明（scrollTo(index: number): void）。签名文本直接取声明原文。
function declaredMethods(name, declaration) {
  const file = ts.createSourceFile(name + ".vue.d.ts", declaration, ts.ScriptTarget.Latest, true);
  const functions = new Map();
  let expose;
  function visit(node) {
    if (ts.isFunctionDeclaration(node) && node.name && node.type)
      functions.set(node.name.text, node);
    if (
      ts.isTypeReferenceNode(node) &&
      ts.isIdentifier(node.typeName) &&
      node.typeName.text === "DefineComponent"
    ) {
      assert(!expose, name + " 的 Vue 声明存在多个 DefineComponent");
      expose = node.typeArguments?.[1];
    }
    if (
      ts.isImportTypeNode(node) &&
      node.qualifier &&
      ts.isIdentifier(node.qualifier) &&
      node.qualifier.text === "DefineComponent"
    ) {
      assert(!expose, name + " 的 Vue 声明存在多个 DefineComponent");
      expose = node.typeArguments?.[1];
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  assert(expose && ts.isTypeLiteralNode(expose), "无法从 " + name + " 的 Vue 声明提取公开方法");
  return expose.members.map((member) => {
    assert(
      ts.isPropertySignature(member) &&
        member.name &&
        ts.isIdentifier(member.name) &&
        member.type,
      name + " 的公开方法声明无法识别",
    );
    const method = member.name.text;
    if (ts.isFunctionTypeNode(member.type)) {
      return {
        name: method,
        signature: method + ": " + compact(member.type.getText(file)),
        params: parameters(member.type.parameters, file),
        returns: compact(member.type.type.getText(file)),
      };
    }
    assert(
      ts.isTypeQueryNode(member.type) && ts.isIdentifier(member.type.exprName),
      name + "." + method + " 的公开方法声明形式不受支持：" + member.type.getText(file),
    );
    const fn = functions.get(member.type.exprName.text);
    assert(fn, name + "." + method + " 的 typeof 声明缺少函数定义");
    const args = fn.parameters.map((node) => compact(node.getText(file))).join(", ");
    const returns = compact(fn.type.getText(file));
    return {
      name: method,
      signature: method + "(" + args + "): " + returns,
      params: parameters(fn.parameters, file),
      returns,
    };
  });
}

// defineExpose 决定哪些方法承诺公开；声明决定它们实际可调用的签名。
function exposedNames(name, file) {
  const exposed = [];
  function visit(node) {
    if (ts.isCallExpression(node) && node.expression.getText(file) === "defineExpose") {
      const arg = node.arguments[0];
      assert(arg && ts.isObjectLiteralExpression(arg), name + " 的 defineExpose 需使用对象字面量");
      for (const property of arg.properties) {
        assert(
          ts.isShorthandPropertyAssignment(property) || ts.isPropertyAssignment(property),
          name + " 的 defineExpose 存在不支持的写法",
        );
        exposed.push(property.name.getText(file).replace(/^["']|["']$/g, ""));
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  return exposed;
}

function apiMethods(name, file) {
  const exposed = exposedNames(name, file);
  const declared = declaredMethods(name, vueDeclaration(name));
  assert.deepEqual(
    declared.map((method) => method.name),
    exposed,
    name + " 的公开方法与 Vue 生成声明不一致",
  );
  const notes = methodNotes[name] || {};
  assert.deepEqual(
    Object.keys(notes).sort(),
    exposed.slice().sort(),
    name + " 的公开方法缺少平台/调用提示或提示了未公开方法",
  );
  return declared.map((method) => ({
    ...method,
    paramsText: method.params.length
      ? method.params
          .map((param) => param.name + (param.optional ? "?" : "") + ": " + param.type)
          .join("、")
      : "无",
    ...notes[method.name],
  }));
}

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
  info.methods = apiMethods(name, file);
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
        ...names.map((name) => "import " + name + ' from "@vunojs-ui/uni/' + name + '.vue"'),
        ...data.map(
          (entry) =>
            "import { " + entry.name + ' } from "@vunojs-ui/uni/' + entry.path + '.ts"',
        ),
      ].join("\n")
    : "import { " + [...names, ...data.map((entry) => entry.name)].join(", ") + ' } from "@vunojs-ui/vue"';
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

// DX-301：公开判别类型只在 Vue 根入口（index.ts 经 contracts.ts 收窄）生效。uni 单 SFC 直引的声明
// 来自各 SFC 的 defineProps（string | string[]）；联合/条件类型在 defineProps 上会丢失运行时 props
// 或让 InstanceType 退化为 never，无法稳定用于两个构建器。因此按入口在生成文档与组件中心如实披露
// 差异，不对直引承诺判别；负例回归见 tests/component-boundaries.mjs。
const entryTypeNotes = {
  HnSelect:
    "类型契约：经包根入口（Vue 工程从 @vunojs-ui/vue 导入；uni 工程整包导入 @vunojs-ui/uni 时同样经 index.ts/contracts.ts 收窄）时，multiple 与 modelValue 按判别联合收窄（multiple: true 要求 string[]，单选要求 string），错配值会被严格类型检查拒绝；uni 端直接引用单组件 @vunojs-ui/uni/HnSelect.vue 时 props 声明为 string | string[]，不按 multiple 判别，错配不会在编译期报错，需要在调用方或封装层自行约束。",
  HnDatePicker:
    "类型契约：经包根入口（Vue 工程从 @vunojs-ui/vue 导入；uni 工程整包导入 @vunojs-ui/uni 时同样经 index.ts/contracts.ts 收窄）时，range 与 modelValue 按判别联合收窄（range: true 要求 string[]，单日要求 string），错配值会被严格类型检查拒绝；uni 端直接引用单组件 @vunojs-ui/uni/HnDatePicker.vue 时 props 声明为 string | string[]，不按 range 判别，错配不会在编译期报错，需要在调用方或封装层自行约束。",
};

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
      const typeNote = entryTypeNotes[item.name];
      return {
        ...item,
        ...api(item.name),
        code,
        ...(typeNote ? { platform: item.platform + typeNote } : {}),
      };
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
      .replace("PACKAGE_STYLE", "@vunojs-ui/" + (uni ? "uni" : "vue") + "/style.css");
    if (!uni)
      page = page.replace(
        /(<\/?)(view|text)\b/g,
        (_, prefix, tag) => prefix + (tag === "view" ? "div" : "span"),
      );
    writeFileSync(dir + "/Catalog.vue", "<!-- Generated from example/Catalog.vue -->\n" + page);
  }
}
