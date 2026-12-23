import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
const demo = readFileSync("example/Project.vue", "utf8");
import { components as names } from "./registry.mjs";
import { generateCatalog } from "./catalog.mjs";
generateCatalog();
const icon = "data:image/svg+xml;base64," + readFileSync("brand/vuno.svg").toString("base64");
for (const kind of ["vue", "uni"]) {
  writeFileSync(
    "apps/" + kind + "/src/favicon.js",
    'document.querySelector(\'link[rel="icon"]\').href = "' + icon + '";\n',
  );
}
const projectNames = names.filter((name) => new RegExp("<" + name + "\\s").test(demo));
const imports = projectNames
  .map((name) => "import " + name + ' from "@vunojs/uni/' + name + '.vue"')
  .join("\n");
mkdirSync("apps/uni/src/pages/index", { recursive: true });
for (const dir of ["apps/vue/src", "apps/uni/src/pages/index"]) {
  copyFileSync("example/list.ts", dir + "/list.ts");
}
const header = "<!-- Generated from example/Project.vue -->\n";
writeFileSync(
  "apps/uni/src/pages/index/index.vue",
  header +
    demo
      .replace(
        "<!-- catalog-link -->",
        '<navigator class="hx-btn lab-catalog" url="/pages/catalog/Catalog">组件中心</navigator><navigator class="hx-btn lab-dashboard" url="/pages/dashboard/Dashboard">数据概览</navigator><navigator class="hx-btn lab-records" url="/pages/records/Records">数据管理</navigator><navigator class="hx-btn lab-editor" url="/pages/content/Editor">内容编辑</navigator><navigator class="hx-btn lab-media" url="/pages/content/Media">媒体中心</navigator><navigator class="hx-btn lab-login" url="/pages/account/Login">登录</navigator><navigator class="hx-btn lab-settings" url="/pages/account/Settings">设置</navigator><navigator class="hx-btn lab-admin" url="/pages/templates/Admin">管理后台</navigator><navigator class="hx-btn lab-detail-page" url="/pages/templates/Detail">项目详情</navigator>',
      )
      .replace(
        "/* imports */",
        imports +
          '\nimport {usePagination} from "@vunojs/uni/pagination"' +
          '\nimport {useTask} from "@vunojs/uni/task"' +
          '\nimport {useForm} from "@vunojs/uni/form"\nimport {valid as isValidDate} from "@vunojs/uni/dates"',
      ),
);
writeFileSync(
  "apps/vue/src/App.vue",
  header +
    demo
      .replace(
        "<!-- catalog-link -->",
        '<a class="hx-btn lab-catalog" href="#/catalog">组件中心</a><a class="hx-btn lab-dashboard" href="#/dashboard">数据概览</a><a class="hx-btn lab-records" href="#/records">数据管理</a><a class="hx-btn lab-editor" href="#/editor">内容编辑</a><a class="hx-btn lab-media" href="#/media">媒体中心</a><a class="hx-btn lab-login" href="#/login">登录</a><a class="hx-btn lab-settings" href="#/settings">设置</a><a class="hx-btn lab-admin" href="#/admin">管理后台</a><a class="hx-btn lab-detail-page" href="#/detail">项目详情</a>',
      )
      .replace(
        "/* imports */",
        "import {useForm,useTask,usePagination,isValidDate," +
          projectNames.join(",") +
          '} from "@vunojs/vue"',
      )
      .replace(
        /(<\/?)(view|text)\b/g,
        (_, start, tag) => start + (tag === "view" ? "div" : "span"),
      ),
);
const accountPages = ["Login", "Settings"];
for (const web of [true, false]) {
  const dir = web ? "apps/vue/src/account" : "apps/uni/src/pages/account";
  mkdirSync(dir, { recursive: true });
  copyFileSync("example/account.css", dir + "/account.css");
  const adapter = readFileSync("example/" + (web ? "web" : "uni") + "-adapter.ts", "utf8");
  writeFileSync(
    dir + "/account.ts",
    readFileSync("example/account.ts", "utf8").replace(
      "/* imports */",
      web ? 'import {useTask} from "@vunojs/vue"' : 'import {useTask} from "@vunojs/uni/task"',
    ) +
      "\n" +
      adapter +
      "\nexport { back }" +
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
      writeFileSync(target + "/navigation.ts", adapter + "\nexport {back,visit}\n");
    }
    if (folder === "dashboard")
      copyFileSync("example/dashboard-keyboard.ts", target + "/dashboard-keyboard.ts");
    let source = readFileSync("example/" + page + ".vue", "utf8");
    const used = names.filter((name) => new RegExp("<" + name + "\\s").test(source));
    const bindings = web
      ? "import {" + [...hooks, ...used].join(",") + '} from "@vunojs/vue"'
      : [
          ...used.map((name) => "import " + name + ' from "@vunojs/uni/' + name + '.vue"'),
          ...hooks.map((hook) =>
            hook === "isValidDate"
              ? 'import {valid as isValidDate} from "@vunojs/uni/dates"'
              : "import {" + hook + '} from "@vunojs/uni/' + hook.slice(3).toLowerCase() + '"',
          ),
        ].join("\n");
    if (web) source = source.replace(/<image\b/g, "<img").replace(/ mode="aspect(Fill|Fit)"/g, "");
    if (web)
      source = source.replace(
        /(<\/?)(view|text)\b/g,
        (_, start, tag) => start + (tag === "view" ? "div" : "span"),
      );
    writeFileSync(
      target + "/" + page + ".vue",
      "<!-- Generated from example/" +
        page +
        ".vue -->\n" +
        source.replace("/* imports */", bindings),
    );
  }
}
