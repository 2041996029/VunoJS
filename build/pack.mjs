import { build } from "vite";
import vue from "@vitejs/plugin-vue";
import * as sass from "sass";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  readdirSync,
  chmodSync,
} from "node:fs";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { webTags } from "./web-tags.mjs";

const source = resolve("packages/components");
const read = (path) => readFileSync(path, "utf8");
// 跨平台可复现（VUNO-REL-003）：所有写入包的文本统一 LF；文件清单与 sources.json
// 按路径字典序排序，避免 Windows/Linux 的目录枚举顺序、检出换行（THIRD_PARTY_NOTICES
// 为 CRLF）造成同版双包成员字节不同。二进制以外的包内容全部经 writeText 输出。
const lf = (text) => text.replace(/\r\n/g, "\n");
const writeText = (path, text) => writeFileSync(path, lf(text));
// 以字节写文本：保留源文件字节（与 sources.json 的 SHA256 一致），同时不继承源文件模式。
// 交叉构建时源目录可能位于 Windows 挂载（文件呈 0755）；若用 copyFileSync 会带入可执行位，
// 使 Linux tgz 与 Windows tgz 的 tar 头不同（VUNO-REL-003 残留差异）。
const writeBytes = (path, buffer) => writeFileSync(path, buffer);
const { version } = JSON.parse(read("package.json"));
const files = readdirSync(source)
  .filter((file) => /\.(vue|ts|scss)$/.test(file))
  .sort();
const hashes = Object.fromEntries(
  files.map((file) => [
    file,
    createHash("sha256")
      .update(readFileSync(resolve(source, file)))
      .digest("hex"),
  ]),
);
// 独立仓库只携带已授权的主题快照。混合工作区由上层构建产生主题。
const theme = read(
  existsSync("theme/theme.css") ? "theme/theme.css" : "../uni/src/styles/theme.css",
)
  .replaceAll(".hn-root", ".hx-root")
  .replaceAll(".hn-dark", ".hx-dark");
// Sass 遇到非 ASCII 输出时会在开头加 @charset；拼接主题后它已不在文件首位，必须去掉。
const compileCss = (entry) =>
  sass.compile(source + "/" + entry).css.replace(/^@charset "UTF-8";\s*/, "");
// 三个样式入口共用同一条编译链：
// - style.css：完整入口（旧版顺序：基础 → 可选动效 → 核心），保留 1.1.0 的全部规则；
// - base.css：主题 + 基础组件 + 核心规则，不含 Moments / 动效 / MotionIcon；
// - motion.css：可选动效（Moments / 动效 / MotionIcon），不含主题，按需在 base.css 之后叠加。
const css = theme + compileCss("style.scss");
const baseCss = theme + compileCss("base.scss");
const motionCss = compileCss("motion.scss");
const stages = resolve("artifacts");
mkdirSync(stages, { recursive: true });
const tags = webTags;
await build({
  configFile: false,
  plugins: [
    {
      name: "vuno-web-template",
      enforce: "pre",
      transform(code, id) {
        if (!id.endsWith(".vue")) return;
        let out = code;
        // Vue 包：保留 VUNO_WEB / 非 MP-WEIXIN 分支，去掉 uni 小程序分支。
        out = out.replace(/<!-- #ifndef VUNO_WEB -->[\s\S]*?<!-- #endif -->/g, "");
        out = out.replace(/<!-- #ifdef VUNO_WEB -->([\s\S]*?)<!-- #endif -->/g, "$1");
        out = out.replace(/<!-- #ifdef MP-WEIXIN -->[\s\S]*?<!-- #endif -->/g, "");
        out = out.replace(/<!-- #ifndef MP-WEIXIN -->([\s\S]*?)<!-- #endif -->/g, "$1");
        return out;
      },
    },
    vue({
      template: {
        compilerOptions: {
          nodeTransforms: [
            (node) => {
              if (node.type !== 1) return;
              if (Object.hasOwn(tags, node.tag)) {
                // uni 专用属性不能直出到浏览器标签；Vue 包在转换时清掉。
                if (node.tag === "image")
                  node.props = node.props.filter(
                    (prop) =>
                      !(
                        (prop.type === 6 && prop.name === "mode") ||
                        (prop.type === 7 && prop.name === "bind" && prop.arg?.content === "mode")
                      ),
                  );
                node.tag = tags[node.tag];
                node.tagType = 0;
              }
              if (node.tag === "button")
                node.props.push({
                  type: 6,
                  name: "type",
                  value: { type: 2, content: "button", loc: node.loc },
                  loc: node.loc,
                });
            },
          ],
        },
      },
    }),
  ],
  build: {
    lib: { entry: source + "/index.ts", formats: ["es"], fileName: () => "index.js" },
    rollupOptions: { external: ["vue"] },
    outDir: "dist/vue",
    emptyOutDir: true,
    minify: false,
  },
});
const modules = files.filter((f) => !f.endsWith(".scss"));
const declarations = modules.map((name) => name.replace(/\.ts$/, "") + ".d.ts");
// 声明文件按字节复制（TypeScript 已输出 LF；保留字节并统一由 chmod 规范模式）。
for (const name of declarations)
  writeBytes("dist/vue/" + name, readFileSync(".cache/types/" + name));
mkdirSync("dist/uni", { recursive: true });
for (const file of modules) writeBytes("dist/uni/" + file, readFileSync(source + "/" + file));
for (const kind of ["vue", "uni"]) {
  const dir = "dist/" + kind;
  writeText(dir + "/LICENSE", read("LICENSE"));
  writeText(dir + "/THIRD_PARTY_NOTICES.md", read("THIRD_PARTY_NOTICES.md"));
  writeText(dir + "/README.md", read(source + "/README.md"));
  const meta = {
    name: "@vunojs-ui/" + kind,
    files: [
      "README.md",
      "LICENSE",
      "THIRD_PARTY_NOTICES.md",
      "sources.json",
      "style.css",
      "base.css",
      "motion.css",
      ...(kind === "vue" ? ["index.js", ...declarations] : modules),
    ].sort(),
    version,
    description: "Vuno JS UI components for " + (kind === "vue" ? "Vue 3" : "uni-app"),
    keywords: [
      "vue",
      "vue3",
      "uni-app",
      "ui",
      "components",
      "design-system",
      "vunojs",
      "h5",
      "wechat",
      "mini-program",
    ],
    homepage: "https://2041996029.github.io/VunoJS/",
    repository: {
      type: "git",
      url: "git+https://github.com/2041996029/VunoJS.git",
      directory: "packages/components",
    },
    bugs: { url: "https://github.com/2041996029/VunoJS/issues" },
    author: "huanian",
    license: "MIT",
    publishConfig: { access: "public" },
    // brand-console 是品牌控制台副作用入口，并引入 usage-report（运行时使用统计）；
    // index.ts / index.js 为双宿主入口。仅标记 *.css 时 Vite 会把 uni 包 Hn*.vue 里的
    // `import "./brand-console"` 与上报副作用摇树掉。
    sideEffects: [
      "*.css",
      "./brand-console.ts",
      "./brand-console.js",
      "./usage-report.ts",
      "./usage-report.js",
      "./index.ts",
      "./index.js",
    ],
    peerDependencies: { vue: "^3.4.21" },
    type: "module",
    main: kind === "vue" ? "./index.js" : "./index.ts",
  };
  if (kind === "vue") meta.types = "./index.d.ts";
  writeText(dir + "/package.json", JSON.stringify(meta, null, 2) + "\n");
  writeText(dir + "/style.css", css);
  writeText(dir + "/base.css", baseCss);
  writeText(dir + "/motion.css", motionCss);
  writeText(
    dir + "/sources.json",
    JSON.stringify(
      Object.fromEntries(Object.keys(hashes).sort().map((name) => [name, hashes[name]])),
      null,
      2,
    ) + "\n",
  );
  // 显式规范文件模式（0644），不依赖 umask、源目录挂载属性或 npm pack 的平台缺省。
  for (const name of [...meta.files, "package.json"])
    chmodSync(resolve(dir, name), 0o644);
  const args = ["pack", "--json", "--pack-destination", "../../artifacts"];
  const windows = process.platform === "win32";
  const result = execFileSync(
    windows ? "cmd.exe" : "npm",
    windows ? ["/d", "/c", "npm.cmd", ...args] : args,
    {
      cwd: dir,
      encoding: "utf8",
    },
  );
  const [packed] = JSON.parse(result);
  assert.deepEqual(
    packed.files.map((file) => file.path).sort(),
    ["package.json", ...meta.files].sort(),
  );
  console.log(packed.filename, packed.files.length, "files checked");
}
