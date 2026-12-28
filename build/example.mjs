import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import assert from "node:assert/strict";
import { webTags, webTagPattern } from "./web-tags.mjs";
import { components as names } from "./registry.mjs";
import { generateCatalog } from "./catalog.mjs";

const demo = readFileSync("example/Project.vue", "utf8");
generateCatalog();

// 模板里的占位标记是生成约定；未命中时立刻报错，避免静默产出坏源码。
function fill(source, marker, value, label) {
  assert.equal(source.split(marker).length, 2, "Expected one " + marker + " in " + label);
  return source.replace(marker, () => value);
}

function toWebTags(source) {
  return source.replace(webTagPattern(), (_, start, tag) => start + webTags[tag]);
}

const icon = "data:image/svg+xml;base64," + readFileSync("brand/vuno.svg").toString("base64");
for (const kind of ["vue", "uni"]) {
  writeFileSync(
    "apps/" + kind + "/src/favicon.js",
    'document.querySelector(\'link[rel="icon"]\').href = "' + icon + '";\n',
  );
}
const projectNames = names.filter((name) => new RegExp("<" + name + "\\s").test(demo));
const imports = projectNames
  .map((name) => "import " + name + ' from "@vunojs-ui/uni/' + name + '.vue"')
  .join("\n");
mkdirSync("apps/uni/src/pages/index", { recursive: true });
for (const dir of ["apps/vue/src", "apps/uni/src/pages/index"]) {
  copyFileSync("example/list.ts", dir + "/list.ts");
}
const header = "<!-- Generated from example/Project.vue -->\n";
const uniIndex = fill(
  fill(
    demo,
    "<!-- catalog-link -->",
    '<navigator class="hx-btn lab-catalog" url="/pages/catalog/Catalog">组件中心</navigator><navigator class="hx-btn lab-dashboard" url="/pages/dashboard/Dashboard">数据概览</navigator><navigator class="hx-btn lab-records" url="/pages/records/Records">数据管理</navigator><navigator class="hx-btn lab-editor" url="/pages/content/Editor">内容编辑</navigator><navigator class="hx-btn lab-media" url="/pages/content/Media">媒体中心</navigator><navigator class="hx-btn lab-login" url="/pages/account/Login">登录</navigator><navigator class="hx-btn lab-register" url="/pages/account/Register">注册</navigator><navigator class="hx-btn lab-settings" url="/pages/account/Settings">设置</navigator><navigator class="hx-btn lab-admin" url="/pages/templates/Admin">管理后台</navigator><navigator class="hx-btn lab-detail-page" url="/pages/templates/Detail">项目详情</navigator>',
    "Project.vue catalog-link",
  ),
  "/* imports */",
  imports +
    '\nimport {usePagination} from "@vunojs-ui/uni/pagination"' +
    '\nimport {useTask} from "@vunojs-ui/uni/task"' +
    '\nimport {useForm} from "@vunojs-ui/uni/form"\nimport {valid as isValidDate} from "@vunojs-ui/uni/dates"',
    "Project.vue imports",
);
const uniIndex2 = fill(
  uniIndex,
  "/* account-imports */",
  'import { session, signOut } from "../account/account";',
  "Project.vue account-imports",
);
writeFileSync("apps/uni/src/pages/index/index.vue", header + uniIndex2);

const webProject = fill(
  fill(
    demo,
    "<!-- catalog-link -->",
    '<a class="hx-btn lab-catalog" href="#/catalog">组件中心</a><a class="hx-btn lab-dashboard" href="#/dashboard">数据概览</a><a class="hx-btn lab-records" href="#/records">数据管理</a><a class="hx-btn lab-editor" href="#/editor">内容编辑</a><a class="hx-btn lab-media" href="#/media">媒体中心</a><a class="hx-btn lab-login" href="#/login">登录</a><a class="hx-btn lab-register" href="#/register">注册</a><a class="hx-btn lab-settings" href="#/settings">设置</a><a class="hx-btn lab-admin" href="#/admin">管理后台</a><a class="hx-btn lab-detail-page" href="#/detail">项目详情</a>',
    "Project.vue catalog-link",
  ),
  "/* imports */",
  "import {useForm,useTask,usePagination,isValidDate," +
    projectNames.join(",") +
    '} from "@vunojs-ui/vue"',
  "Project.vue imports",
);
const webProject2 = fill(
  toWebTags(webProject),
  "/* account-imports */",
  'import { session, signOut } from "./account/account";',
  "Project.vue account-imports",
);
writeFileSync("apps/vue/src/App.vue", header + webProject2);

const accountPages = ["Login", "Register", "Settings"];
for (const web of [true, false]) {
  const dir = web ? "apps/vue/src/account" : "apps/uni/src/pages/account";
  mkdirSync(dir, { recursive: true });
  copyFileSync("example/account.css", dir + "/account.css");
  const adapter = readFileSync("example/" + (web ? "web" : "uni") + "-adapter.ts", "utf8");
  writeFileSync(
    dir + "/account.ts",
    fill(
      readFileSync("example/account.ts", "utf8"),
      "/* imports */",
      web ? 'import {useTask} from "@vunojs-ui/vue"' : 'import {useTask} from "@vunojs-ui/uni/task"',
      "account.ts imports",
    ) +
      "\n" +
      adapter +
      "\nexport { back, visit }" +
      "\n",
  );
  const contentDir = web ? "apps/vue/src/content" : "apps/uni/src/pages/content";
  mkdirSync(contentDir, { recursive: true });
  for (const name of ["content.css", "content-model.ts", "content-web.ts"])
    copyFileSync("example/" + name, contentDir + "/" + name);
  copyFileSync("example/dashboard-keyboard.ts", contentDir + "/content-keyboard.ts");
  if (web) writeFileSync(contentDir + "/platform.ts", 'export * from "./content-web"\n');
  else copyFileSync("example/content-uni.ts", contentDir + "/platform.ts");
  const pages = [
    { name: "Admin", folder: "templates", hooks: [] },
    { name: "AdminPro", folder: "templates", hooks: [] },
    { name: "Detail", folder: "templates", hooks: [] },
    { name: "Editor", folder: "content", hooks: ["isValidDate"] },
    { name: "Media", folder: "content", hooks: [] },
    ...accountPages.map((name) => ({ name, folder: "account", hooks: ["useForm"] })),
    { name: "Records", folder: "records", hooks: ["useForm", "usePagination"] },
    { name: "Dashboard", folder: "dashboard", hooks: ["useTask"] },
  ];
  for (const { name: page, folder, hooks } of pages) {
    const target = (web ? "apps/vue/src/" : "apps/uni/src/pages/") + folder;
    if (folder !== "account") {
      mkdirSync(target, { recursive: true });
      writeFileSync(target + "/navigation.ts", adapter + "\nexport {back,visit,home}\n");
    }
    if (page === "Admin") {
      for (const file of ["admin-model.ts", "admin.css"]) copyFileSync("example/" + file, target + "/" + file);
    }
    if (page === "AdminPro") {
      for (const file of [
        "admin-pro-data.ts",
        "admin-pro-workspace.ts",
        "admin-pro-export.ts",
        "admin-pro-model.ts",
        "admin-pro.css",
      ])
        copyFileSync("example/" + file, target + "/" + file);
    }
    if (folder === "dashboard")
      copyFileSync("example/dashboard-keyboard.ts", target + "/dashboard-keyboard.ts");
    let source = readFileSync("example/" + page + ".vue", "utf8");
    const used = names.filter((name) => new RegExp("<" + name + "\\s").test(source));
    const bindings = web
      ? "import {" + [...hooks, ...used].join(",") + '} from "@vunojs-ui/vue"'
      : [
          ...used.map((name) => "import " + name + ' from "@vunojs-ui/uni/' + name + '.vue"'),
          ...hooks.map((hook) =>
            hook === "isValidDate"
              ? 'import {valid as isValidDate} from "@vunojs-ui/uni/dates"'
              : "import {" + hook + '} from "@vunojs-ui/uni/' + hook.slice(3).toLowerCase() + '"',
          ),
        ].join("\n");
    if (web) {
      source = source.replace(/<image\b/g, "<img").replace(/ mode="aspect(Fill|Fit)"/g, "");
      source = toWebTags(source);
    }
    writeFileSync(
      target + "/" + page + ".vue",
      "<!-- Generated from example/" +
        page +
        ".vue -->\n" +
        fill(source, "/* imports */", bindings, page + ".vue imports"),
    );
  }
}
