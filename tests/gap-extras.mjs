// VUNO-13 / VUNO-17 / VUNO-18 回归（gap-extras）：
// 在真实浏览器里对「已安装的 @vunojs-ui/vue」运行行为探针，覆盖：
// - HnUpload：H5 未传 choose 时的真实原生 <input type="file">（可聚焦按钮 + 键盘 Enter 打开选择器）、
//   扩展名（含 .tar.gz 双扩展名/大小写）与 MIME（精确/通配）匹配、maxSize 校验、可读错误、
//   LocalFile 元数据、不读取内容、先选后提交（autoSubmit=false）、旧 choose/request 流程与事件；
// - HnIcon：自定义图标/别名注册、查找顺序、响应式更新、安全拒绝（脚本/事件/外链/闭合标签等）、
//   旧 210 图标/21 别名/231 名称与 size/strokeWidth/label/aria 不变、CSS mask + currentColor；
// - HnCodeBlock：纯文本转义（HTML/脚本/模板语法不执行）、差异行 +/-/空格 识别（符号+底色+色条+读屏前缀）、
//   深色配色、maxHeight/滚动、390 窄屏、复制成功/失败/不支持；
// - HnCopyButton：真实 writeText、写入期间不提前成功、成功/失败/不支持/手动降级、aria-live、
//   2 秒复位、文本变化与卸载清理计时器、disabled。
// 运行：在 lab 目录执行 `node tests/gap-extras.mjs`（需先 pnpm run build 与 ./build/clients.ps1）。
// 证据：可选 VUNO_GAP_OUT=<dir> 写出 gap-extras.json。浏览器默认 Chrome，可用 HN_BROWSER 覆盖。
// 范围：仅 Chrome（Vue 包）真实浏览器；uni H5 / 微信运行、真实读屏器与真机不在本脚本内。
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmdirSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const lab = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const channel = process.env.HN_BROWSER || "chrome";
const outDir = process.env.VUNO_GAP_OUT ? resolve(process.env.VUNO_GAP_OUT) : null;
const sha256 = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const componentFiles = [
  "HnUpload.vue",
  "HnIcon.vue",
  "icon-registry.ts",
  "HnCodeBlock.vue",
  "HnCopyButton.vue",
  "_gap-extras.scss",
];
const report = {
  scope: ["VUNO-13", "VUNO-17", "VUNO-18"],
  version: null,
  node: process.version,
  browser: null,
  installed: {},
  static: { passed: [] },
  upload: { passed: [] },
  icon: { passed: [] },
  code: { passed: [] },
  copy: { passed: [] },
  vue: { passed: [], failures: [], ok: false },
  uni: { passed: [], failures: [], ok: false, note: "未运行" },
  limits:
    "浏览器范围：Vue 包 + uni H5 生产构建 + Chrome；微信运行时、真实读屏器与真机不在本脚本内（由编译与真机验收覆盖）",
};
let browser;
let exitError;
const tempDirs = [];

function passed(kind, label) {
  report[kind].passed.push(label);
  console.log(`PASS [${kind}] ${label}`);
}
const readComponent = (file) => readFileSync(join(lab, "packages", "components", file), "utf8");

// ---------------------------------------------------------------- 已安装包与源码同轮核对
function verifyInstalled() {
  const version = JSON.parse(readFileSync(join(lab, "package.json"), "utf8")).version;
  report.version = version;
  for (const kind of ["vue", "uni"]) {
    const dir = join(lab, "apps", kind, "node_modules", "@vunojs-ui", kind);
    assert(
      existsSync(join(dir, "package.json")),
      `缺少 ${kind} 已安装包：先运行 pnpm run build 与 ./build/clients.ps1`,
    );
    const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    assert.equal(pkg.version, version, `${kind} 安装包版本应为 ${version}`);
    const sources = JSON.parse(readFileSync(join(dir, "sources.json"), "utf8"));
    for (const file of componentFiles) {
      const disk = sha256(join(lab, "packages", "components", file));
      assert.equal(
        sources[file],
        disk,
        `${kind} 安装包 sources.json 与源码不一致：${file}（请重新构建并安装）`,
      );
      if (kind === "uni" && !file.endsWith(".scss")) {
        assert.equal(
          sha256(join(dir, file)),
          disk,
          `uni 安装包文件不是当前源码：${file}`,
        );
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "packages", "components", file))),
          `uni 安装包与源码字节不一致：${file}`,
        );
      }
    }
    if (kind === "vue") {
      for (const file of [
        "index.js",
        "index.d.ts",
        "style.css",
        "HnUpload.vue.d.ts",
        "HnIcon.vue.d.ts",
        "HnCodeBlock.vue.d.ts",
        "HnCopyButton.vue.d.ts",
      ]) {
        assert(
          readFileSync(join(dir, file)).equals(readFileSync(join(lab, "dist", "vue", file))),
          `vue 安装包与 dist/vue 不一致：${file}（请重新构建并安装）`,
        );
      }
      const indexJs = readFileSync(join(dir, "index.js"), "utf8");
      for (const name of [
        "registerIcons",
        "registerIconAliases",
        "unregisterIcons",
        "resetIcons",
        "HnCodeBlock",
        "HnCopyButton",
      ]) {
        assert(indexJs.includes(name), `vue 已安装 index.js 缺少 ${name}（index.ts 导出/构建未同步）`);
      }
      const dts = readFileSync(join(dir, "index.d.ts"), "utf8");
      for (const name of [
        "registerIcons",
        "registerIconAliases",
        "unregisterIcons",
        "resetIcons",
        "IconNameInput",
        "HnCodeBlock",
        "HnCopyButton",
      ]) {
        assert(dts.includes(name), `vue index.d.ts 缺少 ${name}`);
      }
      const css = readFileSync(join(dir, "style.css"), "utf8");
      for (const cls of [".hx-upload-native", ".hx-copy-area", ".hx-code-scroll", ".hx-code-line-add"]) {
        assert(css.includes(cls), `vue style.css 缺少 ${cls}（_gap-extras.scss 未接入入口或未重新构建）`);
      }
    }
    report.installed[kind] = {
      version: pkg.version,
      hashes: Object.fromEntries(
        componentFiles.map((file) => [
          file,
          sha256(join(lab, "packages", "components", file)),
        ]),
      ),
    };
  }
  passed("vue", "Vue / uni 已安装包与当前源码同轮一致；index 导出、类型声明与样式入口已同步");
}

// ---------------------------------------------------------------- 源码静态守卫
function staticChecks() {
  const templateOf = (source) => {
    const start = source.indexOf("<template>");
    const end = source.indexOf("</template>");
    return start >= 0 && end > start ? source.slice(start, end) : "";
  };
  const scriptOf = (source) => {
    const start = source.indexOf("<script");
    const end = source.indexOf("</script>");
    return start >= 0 && end > start ? source.slice(start, end) : source;
  };
  for (const file of ["HnUpload.vue", "HnIcon.vue", "HnCodeBlock.vue", "HnCopyButton.vue"]) {
    const source = readComponent(file);
    assert.match(source, /import "\.\/brand-console";/, `${file} 需在 <script setup> 导入 brand-console`);
    assert(
      !/\bv-html\b/.test(templateOf(source)),
      `${file} 模板不得使用 v-html`,
    );
  }
  for (const file of [...componentFiles.filter((f) => /\.(vue|ts)$/.test(f))]) {
    const source = readComponent(file);
    const script = scriptOf(source);
    assert(
      !/\.innerHTML\b|\.outerHTML\b|insertAdjacentHTML\s*\(|document\.write\s*\(|\beval\s*\(|new\s+Function\s*\(/.test(
        script,
      ),
      `${file} 不得使用 innerHTML/outerHTML/eval/new Function 等动态 HTML 执行入口`,
    );
  }
  const upload = readComponent("HnUpload.vue");
  assert.match(upload, /\/\/ #ifdef H5/, "HnUpload 原生 input 代码需在 H5 条件编译块内");
  assert.doesNotMatch(
    templateOf(upload),
    /<input\b/,
    "HnUpload 模板不得直接写 <input>（微信 WXML 不接受 input type=file）",
  );
  assert.doesNotMatch(
    upload,
    /FileReader|readAsText|readAsArrayBuffer|readAsDataURL/,
    "HnUpload 不读取文件内容",
  );
  assert.match(
    upload,
    /当前环境无法打开系统文件选择器，请由宿主传入 choose 回调选择文件/,
    "缺少 choose 且没有 DOM 时需给出可读提示",
  );
  assert.match(upload, /写-only/, "HnUpload 注释需说明写-only（留空保持/不回显/不写日志）约定");
  assert.match(upload, /autoSubmit/, "HnUpload 支持先选后提交");
  assert.match(upload, /LocalFile/, "HnUpload 保留 LocalFile 契约");
  const registry = readComponent("icon-registry.ts");
  assert.match(registry, /export function registerIcons/, "icon-registry 导出 registerIcons");
  assert.match(registry, /export function registerIconAliases/, "icon-registry 导出 registerIconAliases");
  assert.match(registry, /export function unregisterIcons/, "icon-registry 导出 unregisterIcons");
  assert.match(registry, /export function resetIcons/, "icon-registry 导出 resetIcons");
  assert.match(registry, /export type IconNameInput/, "icon-registry 导出 IconNameInput 类型");
  passed("static", "新增源码无 v-html/innerHTML/eval；HnUpload 原生 input 仅在 H5 条件块内动态创建，模板无 <input>；写-only 约定与注册 API 已声明");
}

// ---------------------------------------------------------------- 页面内夹具
async function installHarness(page) {
  await page.evaluate(async () => {
    const V = await import("/vue");
    const U = await import("/ui");
    const { h, ref, createApp, nextTick } = V;
    let current = null;
    function mount(render) {
      current?.unmount();
      const app = createApp({ render });
      app.mount("#app");
      current = app;
    }
    // 记录 2 秒提示计时器的创建/清理，用于验证卸载与文本变化清理。
    const timers = { created: [], cleared: [] };
    const rawSet = window.setTimeout.bind(window);
    const rawClear = window.clearTimeout.bind(window);
    window.setTimeout = function (fn, ms, ...args) {
      const id = rawSet(fn, ms, ...args);
      timers.created.push({ id, ms });
      return id;
    };
    window.clearTimeout = function (id) {
      timers.cleared.push(id);
      return rawClear(id);
    };
    const state = {};
    window.harness = {
      U,
      state,
      timers,
      nextTick: () => nextTick(),
      unmount() {
        current?.unmount();
        current = null;
      },
      resetTimers() {
        timers.created.length = 0;
        timers.cleared.length = 0;
      },
      setDark(on) {
        document.getElementById("app").classList.toggle("hx-dark", !!on);
      },
      mask() {
        const path = document.querySelector(".hx-icon-path");
        if (!path) return "";
        return (
          path.style.getPropertyValue("mask-image") ||
          path.style.getPropertyValue("-webkit-mask-image") ||
          ""
        );
      },
      decodedMask() {
        const raw = window.harness.mask();
        const match = /data:image\/svg\+xml,([^"']+)/.exec(raw);
        return match ? decodeURIComponent(match[1]) : "";
      },
      mountUpload(options = {}) {
        const audit = {
          mode: options.mode || "ok",
          requests: [],
          previews: [],
          successes: [],
          selects: [],
        };
        const props = {
          request: (file, progress) => {
            audit.requests.push({ ...file });
            if (audit.mode === "fail") return Promise.reject(new Error("synthetic upload failure"));
            progress(40);
            progress(100);
            return Promise.resolve();
          },
          accept: options.accept,
          maxSize: options.maxSize,
          multiple: options.multiple,
          label: options.label,
          autoSubmit: options.autoSubmit,
          submitLabel: options.submitLabel,
          onPreview: (file) => audit.previews.push({ ...file }),
          onSuccess: (file) => audit.successes.push({ ...file }),
          onSelect: (files) => audit.selects.push(files.map((file) => ({ ...file }))),
        };
        if (Array.isArray(options.chooseFiles)) {
          props.choose = async () => options.chooseFiles.map((file) => ({ ...file }));
        } else if (options.chooseThrows) {
          props.choose = async () => {
            throw new Error("synthetic choose failure");
          };
        }
        mount(() =>
          h("div", { class: "fixture" }, [h(U.HnUpload, props)]),
        );
        state.upload = {
          audit,
          snapshot() {
            return {
              mode: audit.mode,
              requests: audit.requests.map((file) => ({ ...file })),
              previews: audit.previews.map((file) => ({ ...file })),
              successes: audit.successes.map((file) => ({ ...file })),
              selects: audit.selects.map((list) => list.map((file) => ({ ...file }))),
            };
          },
          setMode(mode) {
            audit.mode = mode;
          },
        };
      },
      mountIcon(name, options = {}) {
        const nameRef = ref(name);
        mount(() =>
          h("div", { class: "fixture" }, [
            h(U.HnIcon, {
              name: nameRef.value,
              size: options.size,
              color: options.color,
              label: options.label,
              strokeWidth: options.strokeWidth,
            }),
          ]),
        );
        state.icon = {
          setName(next) {
            nameRef.value = next;
          },
        };
      },
      mountCodeBlock(options = {}) {
        const code = ref(options.code ?? "");
        const language = ref(options.language);
        const diff = ref(!!options.diff);
        const label = ref(options.label);
        const copyable = ref(options.copyable === undefined ? true : options.copyable);
        const maxHeight = ref(options.maxHeight);
        const events = { copied: [], failed: [] };
        mount(() =>
          h("div", { class: "fixture" }, [
            h(U.HnCodeBlock, {
              code: code.value,
              language: language.value,
              diff: diff.value,
              label: label.value,
              copyable: copyable.value,
              maxHeight: maxHeight.value,
              onCopied: (text) => events.copied.push(text),
              onFailed: (reason) => events.failed.push(reason),
            }),
          ]),
        );
        state.codeBlock = {
          events,
          setCode(next) {
            code.value = next;
          },
          setDiff(next) {
            diff.value = !!next;
          },
        };
      },
      mountCopyButton(options = {}) {
        const text = ref(options.text ?? "");
        const label = ref(options.label);
        const copiedLabel = ref(options.copiedLabel);
        const disabled = ref(!!options.disabled);
        const manualFallback = ref(!!options.manualFallback);
        const events = { copied: [], failed: [] };
        mount(() =>
          h("div", { class: "fixture" }, [
            h(U.HnCopyButton, {
              text: text.value,
              label: label.value,
              copiedLabel: copiedLabel.value,
              disabled: disabled.value,
              manualFallback: manualFallback.value,
              onCopied: (value) => events.copied.push(value),
              onFailed: (reason) => events.failed.push(reason),
            }),
          ]),
        );
        state.copyButton = {
          events,
          setText(next) {
            text.value = next;
          },
          setDisabled(next) {
            disabled.value = !!next;
          },
        };
      },
    };
  });
}

// ---------------------------------------------------------------- 通用辅助
const mountUpload = (page, options) =>
  page.evaluate((value) => window.harness.mountUpload(value), options);
const uploadSnap = (page) => page.evaluate(() => window.harness.state.upload.snapshot());
const iconInfo = (page) =>
  page.evaluate(() => {
    const icon = document.querySelector(".hx-icon");
    const path = document.querySelector(".hx-icon-path");
    const raw = path
      ? path.style.getPropertyValue("mask-image") ||
        path.style.getPropertyValue("-webkit-mask-image") ||
        ""
      : "";
    const match = /data:image\/svg\+xml,([^"']+)/.exec(raw);
    return {
      mask: raw,
      decoded: match ? decodeURIComponent(match[1]) : "",
      bg: path ? path.style.getPropertyValue("background-color") : "",
      iconClass: icon?.className || "",
      role: icon?.getAttribute("role") ?? null,
      ariaLabel: icon?.getAttribute("aria-label") ?? null,
      ariaHidden: icon?.getAttribute("aria-hidden") ?? null,
      fontSize: icon ? getComputedStyle(icon).fontSize : "",
    };
  });
async function setClipboard(page, mode) {
  await page.evaluate((value) => {
    window.__clip = { calls: [], mode: value, pending: null };
    if (value === "missing") {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
      return;
    }
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: (text) => {
          window.__clip.calls.push(text);
          if (value === "deny") return Promise.reject(new Error("synthetic clipboard denial"));
          if (value === "defer") {
            return new Promise((resolve, reject) => {
              window.__clip.pending = { resolve, reject };
            });
          }
          return Promise.resolve();
        },
      },
    });
  }, mode);
}

// ---------------------------------------------------------------- HnUpload · VUNO-13
async function uploadNativeScenario(page) {
  await mountUpload(page, { accept: [".tar.gz", ".json", "image/*"], maxSize: 64, multiple: true });
  const pick = page.getByRole("button", { name: "选择文件", exact: true });
  await pick.waitFor();
  assert.equal(await pick.isEnabled(), true, "原生选择按钮可用");
  await pick.focus();
  assert.equal(
    await page.evaluate(() => (document.activeElement?.textContent || "").trim()),
    "选择文件",
    "选择按钮可聚焦（可访问名称「选择文件」）",
  );
  const native = page.locator('input[type="file"]');
  assert.equal(await native.count(), 1, "未传 choose 时 H5 渲染/挂载真实原生 file input");
  const attrs = await native.evaluate((el) => ({
    accept: el.accept,
    multiple: el.multiple,
    ariaHidden: el.getAttribute("aria-hidden"),
    tabIndex: el.tabIndex,
    parentClass: el.parentElement?.className || "",
    type: el.type,
  }));
  assert.equal(attrs.type, "file");
  assert.equal(attrs.accept, ".tar.gz,.json,image/*", "扩展名与 MIME 原样传给原生 accept");
  assert.equal(attrs.multiple, true, "multiple 透传到原生 input");
  assert.equal(attrs.ariaHidden, "true");
  assert.equal(attrs.tabIndex, -1);
  assert.ok(attrs.parentClass.includes("hx-upload"), "隐藏 input 挂在组件根节点内");
  const hint = await page.locator(".hx-upload-hint").innerText();
  assert.match(hint, /允许类型：\.tar\.gz、\.json、image\/\*/);
  assert.match(hint, /单个文件不超过 64 B/);
  assert.match(hint, /可多选/);
  // 记录 File 内容读取调用：组件不应读取文件内容。
  await page.evaluate(() => {
    window.__reads = 0;
    for (const method of ["text", "arrayBuffer", "stream"]) {
      const original = File.prototype[method];
      if (typeof original === "function") {
        File.prototype[method] = function (...args) {
          window.__reads++;
          return original.apply(this, args);
        };
      }
    }
  });
  // 键盘 Enter 打开选择器：5 个文件中 3 个命中，1 个类型不符，1 个超过大小。
  const [chooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    page.keyboard.press("Enter"),
  ]);
  await chooser.setFiles([
    { name: "archive.tar.gz", mimeType: "application/octet-stream", buffer: Buffer.alloc(10, 1) },
    { name: "config.JSON", mimeType: "text/plain", buffer: Buffer.alloc(12, 2) },
    { name: "photo.png", mimeType: "image/png", buffer: Buffer.alloc(8, 3) },
    { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.alloc(5, 4) },
    { name: "big.json", mimeType: "application/json", buffer: Buffer.alloc(100, 5) },
  ]);
  await page.waitForFunction(() => window.harness.state.upload.snapshot().successes.length === 3);
  const snap = await uploadSnap(page);
  assert.deepEqual(
    snap.requests.map((file) => file.name),
    ["archive.tar.gz", "config.JSON", "photo.png"],
    "扩展名（.tar.gz 双扩展名、大小写不敏感、错误 MIME 仍按扩展名命中）与 image/* 通配 MIME 命中的文件才入队",
  );
  assert.deepEqual(snap.requests.map((file) => file.size), [10, 12, 8]);
  assert.deepEqual(snap.requests.map((file) => file.type), ["application/octet-stream", "text/plain", "image/png"]);
  for (const file of snap.requests) {
    assert.deepEqual(Object.keys(file).sort(), ["name", "size", "type"], "原生 File 只转成 LocalFile 元数据");
  }
  assert.deepEqual(snap.successes.map((file) => file.name), ["archive.tar.gz", "config.JSON", "photo.png"]);
  assert.equal(snap.selects.length, 1, "select 事件仅发一次并包含全部通过校验的文件");
  assert.deepEqual(snap.selects[0].map((file) => file.name), ["archive.tar.gz", "config.JSON", "photo.png"]);
  assert.equal(await page.evaluate(() => window.__reads), 0, "组件不读取文件内容（File.text/arrayBuffer/stream 均未调用）");
  const errorText = await page.locator(".hx-error").innerText();
  assert.match(errorText, /notes\.txt.*类型不符合要求（允许：\.tar\.gz、\.json、image\/\*）/, "类型错误可读");
  assert.match(errorText, /big\.json.*大小 100 B 超过上限 64 B/, "大小错误可读");
  assert.equal(await page.locator(".hx-entry").count(), 3, "类型或大小不符的文件不进入队列");
  const entries = await page.locator(".hx-entry").allInnerTexts();
  for (const name of ["archive.tar.gz", "config.JSON", "photo.png"]) {
    assert.ok(entries.some((text) => text.includes(name + " · 完成 100%")), name + " 完成后显示「完成 100%」");
  }
  for (const name of ["notes.txt", "big.json"]) {
    assert.ok(!entries.some((text) => text.includes(name)), name + " 不应出现在队列");
  }
  assert.equal(await native.evaluate((el) => el.value), "", "选择后清空原生 input value，允许再次选择同一文件");
  await page.getByRole("button", { name: "预览", exact: true }).first().click();
  assert.deepEqual(
    (await uploadSnap(page)).previews.map((file) => file.name),
    ["archive.tar.gz"],
    "preview 事件保留",
  );
  await page.getByRole("button", { name: "移除", exact: true }).first().click();
  assert.equal(await page.locator(".hx-entry").count(), 2, "移除条目仍可用");
  passed(
    "upload",
    "未传 choose 时 H5 挂载真实原生 file input；按钮可聚焦、Enter 打开选择器；.tar.gz/大小写扩展名、MIME 通配、大小校验与可读错误；仅元数据入队不读取内容",
  );
}

async function uploadMimeAndLegacyScenario(page) {
  await mountUpload(page, { accept: ["application/json"], maxSize: 1024 });
  const native = page.locator('input[type="file"]');
  await native.waitFor();
  const attrs = await native.evaluate((el) => ({ accept: el.accept, multiple: el.multiple }));
  assert.equal(attrs.accept, "application/json");
  assert.equal(attrs.multiple, false, "multiple 默认 false");
  // 仅 MIME accept：扩展名 .json 但类型不符 → 拒绝且可读。
  await native.setInputFiles({
    name: "data.json",
    mimeType: "application/octet-stream",
    buffer: Buffer.alloc(4),
  });
  await page.locator(".hx-error").waitFor();
  assert.match(
    await page.locator(".hx-error").innerText(),
    /data\.json.*类型不符合要求（允许：application\/json）/,
    "仅 MIME 时按精确类型匹配并给出可读错误",
  );
  assert.equal(await page.locator(".hx-entry").count(), 0);
  // 仅 MIME 命中（扩展名 .bin 不在 accept）→ 接受；旧错误清除。
  await native.setInputFiles({
    name: "payload.bin",
    mimeType: "application/json",
    buffer: Buffer.alloc(6),
  });
  await page.waitForFunction(() => window.harness.state.upload.snapshot().successes.length === 1);
  assert.deepEqual(
    (await uploadSnap(page)).requests.map((file) => file.name),
    ["payload.bin"],
    "MIME 命中即可入队（与扩展名互不排斥）",
  );
  assert.equal(await page.locator(".hx-error").count(), 0, "后续合法选择清除旧错误");
  await native.setInputFiles({
    name: "payload.bin",
    mimeType: "application/json",
    buffer: Buffer.alloc(6),
  });
  await page.waitForFunction(() => window.harness.state.upload.snapshot().successes.length === 2);
  assert.equal(await page.locator(".hx-entry").count(), 2, "同一文件再次选择仍触发 change 并入队");
  passed(
    "upload",
    "仅 MIME accept 按类型匹配并给出可读类型错误；同一文件再次选择仍触发，成功入队后清除旧错误",
  );

  // 旧 choose/request 流程：宿主传入 choose 时不创建原生 input；失败→重试→成功→预览→移除。
  await mountUpload(page, {
    chooseFiles: [{ name: "模拟文件.txt", size: 12, type: "text/plain", path: "wx-temp://demo" }],
    maxSize: 1024,
    mode: "fail",
  });
  assert.equal(
    await page.locator('input[type="file"]').count(),
    0,
    "宿主传入 choose 时不创建原生 input",
  );
  await page.getByRole("button", { name: "选择文件", exact: true }).click();
  await page.locator(".hx-entry").waitFor();
  await page.waitForFunction(() =>
    (document.querySelector(".hx-entry")?.textContent || "").includes("失败"),
  );
  assert.match(await page.locator(".hx-entry").innerText(), /模拟文件\.txt · 失败/, "request 失败保留原状态");
  assert.deepEqual(
    (await uploadSnap(page)).requests[0],
    { name: "模拟文件.txt", size: 12, type: "text/plain", path: "wx-temp://demo" },
    "宿主 LocalFile（含 path）原样传给 request",
  );
  await page.evaluate(() => window.harness.state.upload.setMode("ok"));
  await page.getByRole("button", { name: "重试", exact: true }).click();
  await page.waitForFunction(() => window.harness.state.upload.snapshot().successes.length === 1);
  assert.match(await page.locator(".hx-entry").innerText(), /模拟文件\.txt · 完成 100%/);
  await page.getByRole("button", { name: "预览", exact: true }).click();
  assert.deepEqual((await uploadSnap(page)).previews, [
    { name: "模拟文件.txt", size: 12, type: "text/plain", path: "wx-temp://demo" },
  ]);
  await page.getByRole("button", { name: "移除", exact: true }).click();
  assert.equal(await page.locator(".hx-entry").count(), 0);
  passed(
    "upload",
    "旧 choose/request 流程保留：宿主 choose 时无原生 input，LocalFile(含 path) 原样传给 request，失败→重试→成功→预览→移除",
  );

  // choose 抛错：可读错误，不入队、不伪造成功。
  await mountUpload(page, { chooseThrows: true });
  await page.getByRole("button", { name: "选择文件", exact: true }).click();
  await page.locator(".hx-error").waitFor();
  assert.equal((await page.locator(".hx-error").innerText()).trim(), "选择失败，请重试");
  assert.equal(await page.locator(".hx-entry").count(), 0);
  passed("upload", "宿主 choose 抛错时显示可读错误且不入队");
}

async function uploadManualSubmitScenario(page) {
  await mountUpload(page, { autoSubmit: false, maxSize: 1024, accept: [".json"] });
  const native = page.locator('input[type="file"]');
  await native.waitFor();
  await native.setInputFiles({
    name: "report.json",
    mimeType: "application/json",
    buffer: Buffer.alloc(9),
  });
  await page.locator(".hx-entry").waitFor();
  assert.match(await page.locator(".hx-entry").innerText(), /report\.json · 等待 0%/);
  assert.equal(
    (await uploadSnap(page)).requests.length,
    0,
    "autoSubmit=false 时选择后不自动上传",
  );
  const start = page.getByRole("button", { name: "开始上传", exact: true });
  await start.waitFor();
  assert.deepEqual((await uploadSnap(page)).selects.length, 1, "仍发出 select 供宿主先读取/解析");
  await start.click();
  await page.waitForFunction(() => window.harness.state.upload.snapshot().successes.length === 1);
  assert.match(await page.locator(".hx-entry").innerText(), /report\.json · 完成 100%/);
  await start.waitFor({ state: "hidden" });
  passed(
    "upload",
    "autoSubmit=false：先选文件入队「等待」并 emit select，点击「开始上传」后才执行 request 并完成",
  );
}

// ---------------------------------------------------------------- HnIcon · VUNO-17
async function iconScenario(page) {
  await page.evaluate(() => window.harness.U.resetIcons());
  // 内置图标 / aria / size / strokeWidth 保持
  await page.evaluate(() => window.harness.mountIcon("home"));
  const home = await iconInfo(page);
  assert.ok(/data:image\/svg\+xml/.test(home.mask), "内置 home 仍以 CSS mask 渲染");
  assert.match(home.decoded, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 24 24"/);
  assert.equal(home.bg.toLowerCase(), "currentcolor", "仍是 currentColor 着色");
  assert.equal(home.iconClass, "hx-icon hx-icon-home");
  assert.equal(home.ariaHidden, "true");
  assert.equal(home.role, null);
  assert.equal(home.fontSize, "20px");
  assert.match(home.decoded, /stroke-width="2"/);
  await page.evaluate(() => window.harness.mountIcon("home", { label: "首页", size: 28, strokeWidth: 3 }));
  const labelled = await iconInfo(page);
  assert.equal(labelled.role, "img");
  assert.equal(labelled.ariaLabel, "首页");
  assert.ok(
    labelled.ariaHidden === null || labelled.ariaHidden === "false",
    "传 label 时不再对读屏隐藏（aria-hidden 缺省或 false）",
  );
  assert.equal(labelled.fontSize, "28px");
  assert.match(labelled.decoded, /stroke-width="3"/);
  await page.evaluate(() => window.harness.mountIcon("ellipsis"));
  const ellipsis = await iconInfo(page);
  await page.evaluate(() => window.harness.mountIcon("more"));
  const more = await iconInfo(page);
  assert.ok(/data:image\/svg\+xml/.test(more.mask));
  assert.equal(more.mask, ellipsis.mask, "内置别名 more 仍解析到 ellipsis");
  const counts = await page.evaluate(() => ({
    names: window.harness.U.iconNames.length,
    unique: new Set(window.harness.U.iconNames).size,
    catalog: window.harness.U.iconCatalog.length,
  }));
  assert.deepEqual(counts, { names: 231, unique: 231, catalog: 210 }, "内置图标目录保持 210 图标/231 名称");
  passed("icon", "内置 210 图标/21 别名/231 名称、size/strokeWidth/label/aria 与 currentColor mask 行为不变");

  // 自定义图标：未注册不渲染 → 注册后已挂载组件响应式更新
  const customBody = '<circle cx="12" cy="12" r="9" /><path d="M8 12h8" />';
  await page.evaluate(() => window.harness.mountIcon("brand-mark"));
  assert.equal(/data:image/.test((await iconInfo(page)).mask), false, "未注册名称不渲染图标");
  let message = await page.evaluate((body) => {
    try {
      window.harness.U.registerIcons({ "brand-mark": body });
      return "";
    } catch (error) {
      return String(error?.message || error);
    }
  }, customBody);
  assert.equal(message, "", "合法 SVG 图元注册成功：" + message);
  await page.waitForFunction(() => window.harness.decodedMask().includes('r="9"'));
  const custom = await iconInfo(page);
  assert.equal(custom.iconClass, "hx-icon hx-icon-brand-mark");
  assert.ok(custom.decoded.includes(customBody), "自定义图元进入 mask SVG body");
  assert.equal(custom.bg.toLowerCase(), "currentcolor");
  assert.match(custom.mask, /^url\("data:image\/svg\+xml,/);
  passed("icon", "registerIcons 合法图元注册成功，已挂载 HnIcon 响应式更新，仍用 CSS mask + currentColor");

  // 别名链、指向内置、覆盖内置别名、reset 恢复
  await page.evaluate(() => {
    window.harness.U.registerIconAliases({
      "brand-alias": "brand-mark",
      "brand-chain": "brand-alias",
      house: "home",
      more: "home",
    });
    window.harness.mountIcon("brand-chain");
  });
  await page.waitForFunction(
    () =>
      (document.querySelector(".hx-icon")?.className || "").includes("hx-icon-brand-chain") &&
      window.harness.decodedMask().includes('r="9"'),
  );
  assert.ok((await iconInfo(page)).decoded.includes(customBody), "自定义别名链解析到自定义图标");
  await page.evaluate(() => window.harness.mountIcon("house"));
  await page.waitForFunction(() => window.harness.decodedMask().length > 0);
  assert.equal((await iconInfo(page)).mask, home.mask, "自定义别名指向内置图标");
  await page.evaluate(() => window.harness.mountIcon("more"));
  await page.waitForFunction(() => window.harness.decodedMask().length > 0);
  assert.equal((await iconInfo(page)).mask, home.mask, "自定义别名优先于内置别名（more→home）");
  await page.evaluate(() => window.harness.U.resetIcons());
  await page.evaluate(() => window.harness.mountIcon("more"));
  await page.waitForFunction(() => window.harness.decodedMask().length > 0);
  assert.equal((await iconInfo(page)).mask, ellipsis.mask, "resetIcons 后内置别名 more 恢复为 ellipsis");
  await page.evaluate(() => window.harness.mountIcon("brand-mark"));
  assert.equal(/data:image/.test((await iconInfo(page)).mask), false, "resetIcons 清空自定义图标");
  passed("icon", "别名链/指向内置/别名覆盖内置别名/ resetIcons 恢复内置 231 名称均符合查找顺序");

  // 覆盖内置 → unregister 恢复
  await page.evaluate(() => {
    window.harness.U.registerIcons({ home: '<rect x="4" y="4" width="16" height="16" rx="3" />' });
    window.harness.mountIcon("home");
  });
  await page.waitForFunction(() => window.harness.decodedMask().includes('rx="3"'));
  const overridden = await iconInfo(page);
  assert.notEqual(overridden.mask, home.mask, "自定义图标优先于内置同名图标");
  assert.ok(overridden.decoded.includes('<rect x="4" y="4" width="16" height="16" rx="3" />'));
  await page.evaluate(() => {
    window.harness.U.unregisterIcons(["home"]);
    window.harness.mountIcon("home");
  });
  await page.waitForFunction(() => !window.harness.decodedMask().includes('rx="3"') && window.harness.decodedMask().length > 0);
  assert.equal((await iconInfo(page)).mask, home.mask, "unregisterIcons 后恢复内置 home");
  passed("icon", "自定义覆盖内置后 unregisterIcons 可恢复内置原图");

  // 安全拒绝：脚本/样式/事件/外链/嵌套/闭合标签/非法属性/坏名称/坏别名，注册表原子不变
  const badBodies = [
    "<script>window.__iconXss = 1</script>",
    '<path d="M0 0" onclick="window.__iconXss = 1" />',
    '<path d="M0 0" fill="url(javascript:alert(1))" />',
    '<path d="M0 0" fill="red" />',
    '<path d="M0 0" stroke="url(#x)" />',
    '<foreignObject><div xmlns="http://www.w3.org/1999/xhtml">x</div></foreignObject>',
    "<style>*{display:none}</style><path d=\"M0 0\" />",
    '<path d="M0 0" /><image href="x" />',
    '<g><path d="M0 0" /></g>',
    '<path d="M0 0" />trailing',
    '<path d="M0 0" transform="rotate(45)" />',
    '<path d="M0 0" id="x" />',
    '<path d="M0 0" href="javascript:alert(1)" />',
    '<path d="M0 0">',
    "",
    "text only",
  ];
  const results = await page.evaluate(
    (payloads) =>
      payloads.map((payload) => {
        let error = "";
        try {
          window.harness.U.registerIcons({ "bad-icon": payload });
        } catch (caught) {
          error = String(caught?.message || caught);
        }
        return error;
      }),
    badBodies,
  );
  results.forEach((error, index) => {
    assert.match(error, /图标注册失败/, `非法 SVG 必须抛出可读错误（不渲染）：${badBodies[index]}`);
    assert.match(error, /bad-icon/, "错误信息指明图标名");
  });
  assert.equal(await page.evaluate(() => window.__iconXss), undefined, "恶意载荷未执行");
  await page.evaluate(() => window.harness.mountIcon("bad-icon"));
  assert.equal(/data:image/.test((await iconInfo(page)).mask), false, "非法图标不会被渲染");
  assert.equal(
    await page.evaluate(() => document.querySelectorAll("#app script, #app img, #app foreignObject").length),
    0,
    "DOM 中不得出现注入的 script/img/foreignObject",
  );
  const atomic = await page.evaluate(() => {
    let error = "";
    try {
      window.harness.U.registerIcons({
        "ok-icon": '<circle cx="1" cy="1" r="1" />',
        "bad-icon": "<script>alert(1)</script>",
      });
    } catch (caught) {
      error = String(caught?.message || caught);
    }
    return error;
  });
  assert.match(atomic, /图标注册失败/, "同一批中任一项非法即整批失败");
  await page.evaluate(() => window.harness.mountIcon("ok-icon"));
  assert.equal(/data:image/.test((await iconInfo(page)).mask), false, "失败批次不部分生效");
  const badMaps = await page.evaluate(() => {
    const attempts = [
      () => window.harness.U.registerIcons({ "bad name": '<circle cx="1" cy="1" r="1" />' }),
      () => window.harness.U.registerIcons({ "": '<circle cx="1" cy="1" r="1" />' }),
      () => window.harness.U.registerIcons({ "1bad": '<circle cx="1" cy="1" r="1" />' }),
      () => window.harness.U.registerIcons({ "bad/name": '<circle cx="1" cy="1" r="1" />' }),
      () => window.harness.U.registerIcons({ "bad-type": 123 }),
      () => window.harness.U.registerIcons(null),
      () => window.harness.U.registerIcons([]),
      () => window.harness.U.registerIconAliases({ "bad-alias": "missing-icon" }),
      () => window.harness.U.registerIconAliases({ "self-alias": "self-alias" }),
      () => window.harness.U.registerIconAliases({ "cycle-a": "cycle-b", "cycle-b": "cycle-a" }),
      () => window.harness.U.registerIconAliases({ "bad alias": "home" }),
      () => window.harness.U.registerIconAliases({ "bad-target": "bad target" }),
    ];
    return attempts.map((run) => {
      try {
        run();
        return "";
      } catch (caught) {
        return String(caught?.message || caught);
      }
    });
  });
  badMaps.forEach((error, index) => {
    assert.match(error, /图标注册失败/, `非法注册/别名调用 #${index} 必须抛出可读错误`);
  });
  await page.evaluate(() => window.harness.mountIcon("cycle-a"));
  assert.equal(/data:image/.test((await iconInfo(page)).mask), false, "别名环不会注册成功");
  await page.evaluate(() => window.harness.mountIcon("bad-alias"));
  assert.equal(/data:image/.test((await iconInfo(page)).mask), false, "指向不存在目标的别名不会注册成功");
  // 合法边界：ellipse / fill=black / stroke=none / currentColor 仍可用
  message = await page.evaluate(() => {
    try {
      window.harness.U.registerIcons({
        "safe-shape": '<ellipse cx="12" cy="12" rx="8" ry="5" fill="black" stroke="none" /><polyline points="4,18 8,14 12,18" fill="none" stroke="currentColor" />',
      });
      return "";
    } catch (error) {
      return String(error?.message || error);
    }
  });
  assert.equal(message, "", "白名单内的 ellipse/polyline/paint 值可注册：" + message);
  await page.evaluate(() => window.harness.mountIcon("safe-shape"));
  await page.waitForFunction(() => window.harness.decodedMask().includes("<ellipse"));
  assert.ok((await iconInfo(page)).decoded.includes('<ellipse cx="12" cy="12" rx="8" ry="5" fill="black" stroke="none" />'));
  // 清空后内置图标仍不变
  await page.evaluate(() => window.harness.U.resetIcons());
  await page.evaluate(() => window.harness.mountIcon("home"));
  await page.waitForFunction(() => window.harness.decodedMask().length > 0);
  assert.equal((await iconInfo(page)).mask, home.mask, "安全拒绝/合法注册后内置图标保持原样");
  passed(
    "icon",
    "非法 SVG（脚本/样式/事件/外链/嵌套/闭合标签/非法属性）、坏名称、坏别名/别名环均被可读错误拒绝，整批原子不生效；白名单图元可用；内置图标不变",
  );
}

// ---------------------------------------------------------------- HnCodeBlock · VUNO-18
async function codeBlockScenario(page) {
  await setClipboard(page, "ok");
  const malicious =
    '<img src=x onerror="window.__codeXss = 1">\n<script>window.__codeXss = 2</script>\n{{ 1 + 1 }} & "quoted"';
  await page.evaluate(
    (code) => window.harness.mountCodeBlock({ code, language: "html", label: "不可信输入" }),
    malicious,
  );
  const info = await page.evaluate(() => {
    const root = document.querySelector(".hx-code");
    const text = root.querySelector(".hx-code-body .hx-code-text");
    const scroll = root.querySelector(".hx-code-scroll");
    return {
      text: text.textContent,
      html: text.innerHTML,
      imgs: root.querySelectorAll("img").length,
      scripts: root.querySelectorAll("script").length,
      xss: window.__codeXss,
      label: root.querySelector(".hx-code-label").textContent.trim(),
      lang: root.querySelector(".hx-code-lang").textContent.trim(),
      role: scroll.getAttribute("role"),
      ariaLabel: scroll.getAttribute("aria-label"),
      tabIndex: scroll.tabIndex,
      maxHeight: getComputedStyle(scroll).maxHeight,
      overflow: getComputedStyle(scroll).overflow,
      whiteSpace: getComputedStyle(text).whiteSpace,
      fontFamily: getComputedStyle(text).fontFamily,
    };
  });
  assert.equal(info.text, malicious, "代码按原文显示（含 HTML/脚本/模板语法）");
  assert.ok(info.html.includes("&lt;img") && !info.html.includes("<img"), "HTML 被转义为文本");
  assert.equal(info.imgs, 0, "未创建 img 元素");
  assert.equal(info.scripts, 0, "未创建 script 元素");
  assert.equal(info.xss, undefined, "代码中的脚本未执行");
  assert.equal(info.label, "不可信输入");
  assert.equal(info.lang, "html");
  assert.equal(info.role, "group");
  assert.equal(info.ariaLabel, "不可信输入（代码）");
  assert.equal(info.tabIndex, 0, "滚动区域可聚焦");
  assert.equal(info.maxHeight, "360px", "缺省最大高度来自样式分片（_gap-extras.scss 已接入）");
  assert.match(info.overflow, /auto/, "内容超出时内部滚动");
  assert.equal(info.whiteSpace, "pre");
  assert.match(info.fontFamily, /mono/i);
  passed(
    "code",
    "代码纯文本转义显示：HTML/script/模板语法不执行、DOM 无注入元素；可聚焦滚动区域（role=group+aria-label）与缺省 360px 高度生效",
  );

  // 复制成功：原始 code 原样写入剪贴板；2 秒复位；卸载清理计时器
  await page.evaluate(() => window.harness.resetTimers());
  const copyBtn = page.locator(".hx-code-copy");
  assert.equal(await copyBtn.getAttribute("aria-label"), "不可信输入：复制代码");
  await copyBtn.click();
  await page.waitForFunction(() => window.__clip.calls.length === 1);
  const afterCopy = await page.evaluate(() => ({
    call: window.__clip.calls[0],
    text: document.querySelector(".hx-code-copy").textContent.trim(),
    aria: document.querySelector(".hx-code-copy").getAttribute("aria-label"),
    live: document.querySelector(".hx-code-live").textContent.trim(),
    liveRole: document.querySelector(".hx-code-live").getAttribute("role"),
    events: window.harness.state.codeBlock.events.copied.slice(),
  }));
  assert.equal(afterCopy.call, malicious, "复制原始 code（不做转义/改写/去符号）");
  assert.equal(afterCopy.text, "已复制");
  assert.equal(afterCopy.aria, "不可信输入：已复制");
  assert.equal(afterCopy.live, "已复制");
  assert.equal(afterCopy.liveRole, "status");
  assert.deepEqual(afterCopy.events, [malicious]);
  const timerIds = await page.evaluate(() =>
    window.harness.timers.created.filter((timer) => timer.ms === 2000).map((timer) => timer.id),
  );
  assert.equal(timerIds.length, 1, "成功提示设置 2 秒计时器");
  await page.evaluate(() => window.harness.unmount());
  assert.equal(
    await page.evaluate((id) => window.harness.timers.cleared.includes(id), timerIds[0]),
    true,
    "卸载时清理复制提示计时器",
  );
  await page.evaluate(() => window.harness.mountCodeBlock({ code: "const a = 1;", label: "片段" }));
  await page.locator(".hx-code-copy").click();
  await page.waitForFunction(
    () => document.querySelector(".hx-code-copy")?.textContent?.trim() === "已复制",
  );
  await page.waitForTimeout(2200);
  const reverted = await page.evaluate(() => ({
    text: document.querySelector(".hx-code-copy").textContent.trim(),
    live: document.querySelector(".hx-code-live").textContent.trim(),
  }));
  assert.equal(reverted.text, "复制代码", "2 秒后按钮文案复位");
  assert.equal(reverted.live, "", "2 秒后 live 区域清空");
  passed("code", "复制原始 code，成功后显示「已复制」并 emit copied，2 秒复位，卸载清理计时器");

  // 差异模式
  const diffCode = [
    "@@ -1,3 +1,3 @@",
    ' const api = "/v1";',
    "-const timeout = 3000;",
    "+const timeout = 8000;",
    " console.log(api, timeout);",
    "+++ b/demo.ts",
    "--- a/demo.ts",
  ].join("\n");
  await page.evaluate(
    (code) => window.harness.mountCodeBlock({ code, diff: true, label: "变更对比", language: "diff" }),
    diffCode,
  );
  const diff = await page.evaluate(() => {
    const lines = [...document.querySelectorAll(".hx-code-line")].map((line) => ({
      cls: line.className,
      mark: line.querySelector(".hx-code-mark").textContent,
      text: line.querySelector(".hx-code-text").textContent,
      sr: line.querySelector(".hx-code-sr")?.textContent || "",
      bg: getComputedStyle(line).backgroundColor,
      markColor: getComputedStyle(line.querySelector(".hx-code-mark")).color,
    }));
    const scroll = document.querySelector(".hx-code-scroll");
    return {
      lines,
      role: scroll.getAttribute("role"),
      ariaLabel: scroll.getAttribute("aria-label"),
      label: document.querySelector(".hx-code-label").textContent.trim(),
      copyText: document.querySelector(".hx-code-copy").textContent.trim(),
    };
  });
  assert.equal(diff.lines.length, 7, "差异模式逐行渲染");
  assert.match(diff.lines[0].cls, /hx-code-line-context/, "@@ 行按上下文处理");
  assert.equal(diff.lines[0].mark, " ");
  assert.equal(diff.lines[0].text, "@@ -1,3 +1,3 @@");
  assert.equal(diff.lines[0].sr, "");
  assert.equal(diff.lines[1].text, 'const api = "/v1";', "空格前缀去掉一个前导空格");
  assert.equal(diff.lines[1].mark, " ");
  assert.match(diff.lines[2].cls, /hx-code-line-remove/, "- 行识别为删除");
  assert.equal(diff.lines[2].mark, "−", "删除行显示可见符号 −");
  assert.equal(diff.lines[2].text, "const timeout = 3000;");
  assert.equal(diff.lines[2].sr, "删除：", "删除行有读屏文字前缀");
  assert.match(diff.lines[3].cls, /hx-code-line-add/, "+ 行识别为新增");
  assert.equal(diff.lines[3].mark, "+", "新增行显示可见符号 +");
  assert.equal(diff.lines[3].text, "const timeout = 8000;");
  assert.equal(diff.lines[3].sr, "新增：", "新增行有读屏文字前缀");
  assert.equal(diff.lines[4].text, "console.log(api, timeout);");
  for (const index of [5, 6]) {
    assert.match(diff.lines[index].cls, /hx-code-line-context/, "+++ / --- 文件头不当作增删行");
    assert.equal(diff.lines[index].sr, "");
    assert.equal(diff.lines[index].mark, " ");
  }
  assert.equal(diff.lines[5].text, "+++ b/demo.ts");
  assert.equal(diff.lines[6].text, "--- a/demo.ts");
  assert.notEqual(diff.lines[3].bg, diff.lines[2].bg, "新增/删除行底色不同");
  assert.notEqual(diff.lines[3].markColor, diff.lines[2].markColor, "新增/删除符号颜色不同");
  assert.equal(diff.lines[3].bg, "rgb(228, 248, 238)", "新增行浅色底 --hn-mint");
  assert.equal(diff.lines[2].bg, "rgb(255, 240, 243)", "删除行浅色底 --hn-rose");
  assert.equal(diff.lines[3].markColor, "rgb(8, 115, 84)", "新增符号 --hn-success");
  assert.equal(diff.lines[2].markColor, "rgb(179, 41, 68)", "删除符号 --hn-danger");
  assert.equal(diff.ariaLabel, "变更对比（代码差异）");
  assert.equal(diff.label, "变更对比");
  assert.equal(diff.copyText, "复制差异");
  // 暗色主题跟随 --hn-* 变量
  await page.evaluate(() => window.harness.setDark(true));
  const darkColors = await page.evaluate(() => {
    const add = document.querySelector(".hx-code-line-add");
    const remove = document.querySelector(".hx-code-line-remove");
    return {
      addBg: getComputedStyle(add).backgroundColor,
      removeBg: getComputedStyle(remove).backgroundColor,
      addMark: getComputedStyle(add.querySelector(".hx-code-mark")).color,
      removeMark: getComputedStyle(remove.querySelector(".hx-code-mark")).color,
    };
  });
  assert.deepEqual(
    darkColors,
    {
      addBg: "rgb(19, 62, 55)",
      removeBg: "rgb(80, 37, 52)",
      addMark: "rgb(131, 234, 198)",
      removeMark: "rgb(255, 164, 182)",
    },
    "暗色主题下差异配色跟随 --hn-* 变量",
  );
  await page.evaluate(() => window.harness.setDark(false));
  // 差异模式复制原始 code（不含展示符号）
  await setClipboard(page, "ok");
  await page.locator(".hx-code-copy").click();
  await page.waitForFunction(() => window.__clip.calls.length === 1);
  assert.equal(
    await page.evaluate(() => window.__clip.calls[0]),
    diffCode,
    "差异模式复制原始 code（不包含展示用 +/ − 符号）",
  );
  passed(
    "code",
    "差异模式按 + / - / 空格 识别并显示符号+底色+左侧色条+读屏前缀；+++ / --- 中性；暗色跟随 token；复制原始 code",
  );

  // 复制失败 / 不支持：不伪造成功
  await setClipboard(page, "deny");
  await page.evaluate(() => window.harness.mountCodeBlock({ code: "secret = 'x'", label: "失败示例" }));
  await page.locator(".hx-code-copy").click();
  await page.locator(".hx-code-error").waitFor();
  let failed = await page.evaluate(() => ({
    error: document.querySelector(".hx-code-error").textContent.trim(),
    errorRole: document.querySelector(".hx-code-error").getAttribute("role"),
    button: document.querySelector(".hx-code-copy").textContent.trim(),
    live: document.querySelector(".hx-code-live").textContent.trim(),
    events: window.harness.state.codeBlock.events,
  }));
  assert.match(failed.error, /复制失败/, "拒绝时给出可读错误");
  assert.match(failed.error, /手动选择代码复制/);
  assert.equal(failed.errorRole, "alert");
  assert.equal(failed.button, "复制代码", "失败时不显示已复制");
  assert.equal(failed.live, "");
  assert.deepEqual(failed.events.failed, ["denied"]);
  assert.deepEqual(failed.events.copied, []);
  await setClipboard(page, "missing");
  await page.locator(".hx-code-copy").click();
  await page.waitForFunction(() =>
    (document.querySelector(".hx-code-error")?.textContent || "").includes("不支持自动复制"),
  );
  failed = await page.evaluate(() => ({
    error: document.querySelector(".hx-code-error").textContent.trim(),
    button: document.querySelector(".hx-code-copy").textContent.trim(),
    events: window.harness.state.codeBlock.events,
  }));
  assert.equal(failed.error, "当前环境不支持自动复制，请手动选择代码复制");
  assert.equal(failed.button, "复制代码");
  assert.deepEqual(failed.events.failed, ["denied", "unsupported"]);
  passed("code", "复制被拒绝/不支持时显示可读错误并 emit failed，不显示已复制、不伪造成功");

  // maxHeight / copyable / 非法值 / 390 窄屏
  const longCode = Array.from(
    { length: 40 },
    (_, index) => "line " + (index + 1) + " " + "x".repeat(200),
  ).join("\n");
  await page.evaluate(
    (code) => window.harness.mountCodeBlock({ code, maxHeight: 72 }),
    longCode,
  );
  const box = await page.evaluate(() => {
    const scroll = document.querySelector(".hx-code-scroll");
    return {
      style: scroll.style.maxHeight,
      clientHeight: scroll.clientHeight,
      scrollHeight: scroll.scrollHeight,
      clientWidth: scroll.clientWidth,
      scrollWidth: scroll.scrollWidth,
    };
  });
  assert.equal(box.style, "72px", "数字 maxHeight 转 px");
  assert.ok(box.clientHeight <= 72 && box.scrollHeight > box.clientHeight, "纵向超限可滚动");
  assert.ok(box.scrollWidth > box.clientWidth, "超宽代码横向可滚动");
  await page.evaluate(() =>
    window.harness.mountCodeBlock({ code: "a\nb", maxHeight: "bad; color: red" }),
  );
  const ignored = await page.evaluate(() => ({
    style: document.querySelector(".hx-code-scroll").style.maxHeight,
    computed: getComputedStyle(document.querySelector(".hx-code-scroll")).maxHeight,
  }));
  assert.equal(ignored.style, "", "非法 maxHeight 字符串被忽略，不拼进 style");
  assert.equal(ignored.computed, "360px", "回退到缺省最大高度");
  await page.evaluate(() =>
    window.harness.mountCodeBlock({ code: "a\nb", maxHeight: "5rem", copyable: false }),
  );
  assert.equal(await page.locator(".hx-code-copy").count(), 0, "copyable=false 时不渲染复制按钮");
  assert.equal(
    await page.evaluate(() => document.querySelector(".hx-code-scroll").style.maxHeight),
    "5rem",
    "长度字符串 maxHeight 生效",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(
    (code) => window.harness.mountCodeBlock({ code, label: "窄屏" }),
    "const veryLong = '" + "a".repeat(300) + "';",
  );
  await page.locator(".hx-code").waitFor();
  await page.waitForFunction(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    true,
    "390 窄屏下超宽代码在块内横向滚动，页面不横向溢出",
  );
  await page.setViewportSize({ width: 1280, height: 900 });
  passed(
    "code",
    "maxHeight 数字/长度生效、非法值忽略、copyable=false 隐藏复制、纵向/横向滚动与 390 窄屏不溢出",
  );
}

// ---------------------------------------------------------------- HnCopyButton · VUNO-18
async function copyButtonScenario(page) {
  await page.evaluate(() => window.harness.resetTimers());
  await setClipboard(page, "defer");
  await page.evaluate(() =>
    window.harness.mountCopyButton({ text: "demo-token-123", label: "复制口令" }),
  );
  const btn = page.locator(".hx-copy-btn");
  assert.equal((await btn.innerText()).trim(), "复制口令");
  await btn.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => !!window.__clip.pending);
  const busy = await page.evaluate(() => ({
    disabled: document.querySelector(".hx-copy-btn").disabled,
    ariaBusy: document.querySelector(".hx-copy-btn").getAttribute("aria-busy"),
    live: document.querySelector(".hx-copy-live").textContent.trim(),
    events: window.harness.state.copyButton.events,
    calls: window.__clip.calls.slice(),
  }));
  assert.equal(busy.disabled, true, "写入期间按钮禁用，防重复点击");
  assert.equal(busy.ariaBusy, "true");
  assert.equal(busy.live, "", "Promise 未 resolve 前不显示已复制");
  assert.deepEqual(busy.events.copied, [], "写入未成功前不发 copied");
  assert.deepEqual(busy.calls, ["demo-token-123"]);
  await page.evaluate(() => window.__clip.pending.resolve());
  await page.waitForFunction(
    () => document.querySelector(".hx-copy-btn")?.textContent?.trim() === "已复制",
  );
  const after = await page.evaluate(() => ({
    text: document.querySelector(".hx-copy-btn").textContent.trim(),
    live: document.querySelector(".hx-copy-live").textContent.trim(),
    liveRole: document.querySelector(".hx-copy-live").getAttribute("role"),
    liveAttr: document.querySelector(".hx-copy-live").getAttribute("aria-live"),
    disabled: document.querySelector(".hx-copy-btn").disabled,
    ariaBusy: document.querySelector(".hx-copy-btn").getAttribute("aria-busy"),
    events: window.harness.state.copyButton.events,
    calls: window.__clip.calls.slice(),
  }));
  assert.equal(after.text, "已复制");
  assert.equal(after.live, "已复制");
  assert.equal(after.liveRole, "status");
  assert.equal(after.liveAttr, "polite");
  assert.equal(after.disabled, false);
  assert.equal(after.ariaBusy, null);
  assert.deepEqual(after.events.copied, ["demo-token-123"]);
  assert.deepEqual(after.events.failed, []);
  assert.deepEqual(after.calls, ["demo-token-123"]);
  const created = await page.evaluate(() =>
    window.harness.timers.created.filter((timer) => timer.ms === 2000).map((timer) => timer.id),
  );
  assert.equal(created.length, 1, "成功提示设置 2 秒计时器");
  await page.waitForTimeout(2200);
  assert.equal((await btn.innerText()).trim(), "复制口令", "2 秒后恢复原文案");
  assert.equal(await page.locator(".hx-copy-live").innerText(), "");
  passed(
    "copy",
    "真实 writeText：Promise 期间禁用且不提前显示已复制，resolve 后显示已复制/aria-live=polite/emit copied，2 秒复位（键盘 Enter 可触发）",
  );

  // 卸载清理计时器
  await setClipboard(page, "ok");
  await page.evaluate(() => window.harness.resetTimers());
  await page.evaluate(() => window.harness.mountCopyButton({ text: "cleanup-me" }));
  await page.locator(".hx-copy-btn").click();
  await page.waitForFunction(
    () => document.querySelector(".hx-copy-btn")?.textContent?.trim() === "已复制",
  );
  const cleanupIds = await page.evaluate(() =>
    window.harness.timers.created.filter((timer) => timer.ms === 2000).map((timer) => timer.id),
  );
  assert.equal(cleanupIds.length, 1);
  await page.evaluate(() => window.harness.unmount());
  assert.equal(
    await page.evaluate((id) => window.harness.timers.cleared.includes(id), cleanupIds[0]),
    true,
    "卸载时清理 2 秒复制提示计时器",
  );
  await page.waitForTimeout(2100);
  passed("copy", "卸载时清理复制提示计时器，迟到回调无副作用");

  // 文本变化复位并清理旧计时器
  await page.evaluate(() => window.harness.resetTimers());
  await page.evaluate(() => window.harness.mountCopyButton({ text: "first-value" }));
  await page.locator(".hx-copy-btn").click();
  await page.waitForFunction(
    () => document.querySelector(".hx-copy-btn")?.textContent?.trim() === "已复制",
  );
  const textTimer = await page.evaluate(() =>
    window.harness.timers.created.filter((timer) => timer.ms === 2000).map((timer) => timer.id),
  );
  await page.evaluate(() => window.harness.state.copyButton.setText("second-value"));
  await page.waitForFunction(
    () => document.querySelector(".hx-copy-btn")?.textContent?.trim() === "复制",
  );
  assert.equal(await page.locator(".hx-copy-live").innerText(), "", "文本变化清除已复制提示");
  assert.equal(
    await page.evaluate((id) => window.harness.timers.cleared.includes(id), textTimer[0]),
    true,
    "文本变化清理旧计时器",
  );
  passed("copy", "text 变化时复位已复制状态并清理旧计时器，避免迟到回调覆盖新状态");

  // 失败（拒绝）：不伪造成功，不展开手动文本
  await setClipboard(page, "deny");
  await page.evaluate(() => window.harness.mountCopyButton({ text: "s3cr3t-value" }));
  await page.locator(".hx-copy-btn").click();
  await page.locator(".hx-copy-error").waitFor();
  let state = await page.evaluate(() => ({
    text: document.querySelector(".hx-copy-btn").textContent.trim(),
    live: document.querySelector(".hx-copy-live").textContent.trim(),
    error: document.querySelector(".hx-copy-error").textContent.trim(),
    errorRole: document.querySelector(".hx-copy-error").getAttribute("role"),
    manual: document.querySelectorAll(".hx-copy-area").length,
    events: window.harness.state.copyButton.events,
    calls: window.__clip.calls.slice(),
  }));
  assert.equal(state.text, "复制");
  assert.equal(state.live, "");
  assert.match(state.error, /复制失败/, "拒绝时显示可读错误");
  assert.match(state.error, /手动复制/);
  assert.equal(state.errorRole, "alert");
  assert.equal(state.manual, 0, "未开启 manualFallback 时只显示错误提示");
  assert.deepEqual(state.events.copied, []);
  assert.deepEqual(state.events.failed, ["denied"]);
  assert.deepEqual(state.calls, ["s3cr3t-value"]);
  passed("copy", "writeText 被拒绝时显示可读错误、不发 copied、emit failed(denied)，不伪造成功");

  // manualFallback：只读受控文本框 + 聚焦全选
  await page.evaluate(() =>
    window.harness.mountCopyButton({ text: "manual-secret", manualFallback: true }),
  );
  await page.locator(".hx-copy-btn").click();
  const area = page.locator(".hx-copy-area");
  await area.waitFor();
  await page.waitForFunction(
    () => document.activeElement === document.querySelector(".hx-copy-area"),
  );
  const manual = await page.evaluate(() => {
    const area = document.querySelector(".hx-copy-area");
    return {
      value: area.value,
      readOnly: area.readOnly,
      aria: area.getAttribute("aria-label"),
      start: area.selectionStart,
      end: area.selectionEnd,
      focused: document.activeElement === area,
      hint: document.querySelector(".hx-copy-manual-hint").textContent.trim(),
      error: document.querySelector(".hx-copy-error").textContent.trim(),
      button: document.querySelector(".hx-copy-btn").textContent.trim(),
    };
  });
  assert.equal(manual.value, "manual-secret", "受控文本框包含完整待复制文本");
  assert.equal(manual.readOnly, true, "降级文本框只读");
  assert.equal(manual.aria, "待手动复制的文本");
  assert.equal(manual.start, 0);
  assert.equal(manual.end, "manual-secret".length);
  assert.equal(manual.focused, true, "降级时自动聚焦文本框");
  assert.match(manual.hint, /手动复制/);
  assert.match(manual.error, /复制失败/);
  assert.equal(manual.button, "复制");
  assert.equal(await page.locator(".hx-copy-manual .hx-code-sr, .hx-copy-manual script").count(), 0);
  passed("copy", "manualFallback：拒绝后展开只读受控文本框并聚焦全选，文本完整可手动复制");

  // 无剪贴板 API：不支持提示；manualFallback 也可展开
  await setClipboard(page, "missing");
  await page.evaluate(() => window.harness.mountCopyButton({ text: "no-clip" }));
  await page.locator(".hx-copy-btn").click();
  await page.locator(".hx-copy-error").waitFor();
  state = await page.evaluate(() => ({
    error: document.querySelector(".hx-copy-error").textContent.trim(),
    button: document.querySelector(".hx-copy-btn").textContent.trim(),
    manual: document.querySelectorAll(".hx-copy-area").length,
    events: window.harness.state.copyButton.events,
  }));
  assert.equal(state.error, "当前环境不支持自动复制，请手动复制");
  assert.equal(state.button, "复制");
  assert.equal(state.manual, 0);
  assert.deepEqual(state.events.copied, []);
  assert.deepEqual(state.events.failed, ["unsupported"]);
  await page.evaluate(() =>
    window.harness.mountCopyButton({ text: "no-clip-manual", manualFallback: true }),
  );
  await page.locator(".hx-copy-btn").click();
  await page.locator(".hx-copy-area").waitFor();
  assert.equal(await page.locator(".hx-copy-area").inputValue(), "no-clip-manual");
  assert.equal(
    await page.locator(".hx-copy-error").innerText(),
    "当前环境不支持自动复制，请手动复制",
  );
  passed("copy", "无剪贴板 API 时提示手动复制并 emit failed(unsupported)；manualFallback 仍可展开受控文本");

  // disabled：即使强制派发 click 也不写剪贴板/不发事件
  await setClipboard(page, "ok");
  await page.evaluate(() => window.harness.mountCopyButton({ text: "locked", disabled: true }));
  assert.equal(await page.locator(".hx-copy-btn").isDisabled(), true);
  await page.evaluate(() =>
    document
      .querySelector(".hx-copy-btn")
      .dispatchEvent(new MouseEvent("click", { bubbles: true })),
  );
  await page.waitForTimeout(80);
  state = await page.evaluate(() => ({
    calls: window.__clip.calls.slice(),
    events: window.harness.state.copyButton.events,
  }));
  assert.deepEqual(state.calls, [], "disabled 时不调用剪贴板");
  assert.deepEqual(state.events.copied, []);
  assert.deepEqual(state.events.failed, []);
  await page.evaluate(() => window.harness.state.copyButton.setDisabled(false));
  await page.locator(".hx-copy-btn").click();
  await page.waitForFunction(() => window.__clip.calls.length === 1);
  await page.waitForFunction(
    () => document.querySelector(".hx-copy-btn")?.textContent?.trim() === "已复制",
  );
  passed("copy", "disabled 时强制点击不写剪贴板/不发事件；解除后可正常复制");
}

// ---------------------------------------------------------------- 主流程（Vue Web · 已安装包）
async function runVue(browser) {
  const files = {
    "/vue": join(lab, "node_modules", "vue", "dist", "vue.esm-browser.prod.js"),
    "/ui": join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "index.js"),
    "/css": join(lab, "apps", "vue", "node_modules", "@vunojs-ui", "vue", "style.css"),
  };
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  await page.route("https://fixture.invalid/**", (route) => {
    const pathname = new URL(route.request().url()).pathname;
    if (files[pathname]) return route.fulfill({ path: files[pathname] });
    return route.fulfill({
      contentType: "text/html; charset=utf-8",
      body: '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><link rel="stylesheet" href="/css"><script type="importmap">{"imports":{"vue":"/vue"}}</script></head><body style="margin:0"><button id="outside" type="button">outside</button><div class="hx-root" id="app"></div></body></html>',
    });
  });
  await page.goto("https://fixture.invalid/");
  await installHarness(page);
  try {
    await uploadNativeScenario(page);
    await uploadMimeAndLegacyScenario(page);
    await uploadManualSubmitScenario(page);
    await iconScenario(page);
    await codeBlockScenario(page);
    await copyButtonScenario(page);
    assert.deepEqual(errors, [], "页面错误/控制台错误：" + errors.join(" | "));
    report.vue.ok = true;
  } catch (error) {
    report.vue.failures.push(String(error?.stack || error));
    throw error;
  } finally {
    await page.close();
  }
}

// ---------------------------------------------------------------- uni H5 独立消费夹具
// 复制 component-findings 的 uni 夹具结构：从已安装的 @vunojs-ui/uni 单 SFC 引入，生产构建 H5，
// 覆盖 uni H5 下 HnUpload 原生选择器、HnIcon 注册/安全拒绝、HnCodeBlock 差异/复制、HnCopyButton 成功/失败降级。
const UNI_HARNESS = `<template>
  <view class="hx-root" style="padding:16px">
    <text id="title">gap extras uni fixture</text>
    <view id="upload-case">
      <HnUpload
        :request="request"
        :accept="['.tar.gz', '.json', 'image/*']"
        :max-size="64"
        :multiple="true"
        @select="onSelect"
        @success="onSuccess"
      />
      <text id="upload-log">{{ uploadLog }}</text>
    </view>
    <view id="icon-case">
      <HnIcon :name="iconName" label="品牌图标" />
      <button id="register-icon" @click="register">注册</button>
      <button id="register-bad" @click="registerBad">非法注册</button>
      <text id="icon-log">{{ iconLog }}</text>
    </view>
    <view id="code-case">
      <HnCodeBlock :code="patch" diff label="变更对比" language="diff" />
    </view>
    <view id="copy-case">
      <HnCopyButton :text="sample" label="复制口令" manual-fallback @copied="onCopied" @failed="onFailed" />
      <text id="copy-log">{{ copyLog }}</text>
    </view>
  </view>
</template>
<script setup>
import { onMounted, ref } from "vue";
import HnUpload from "@vunojs-ui/uni/HnUpload.vue";
import HnIcon from "@vunojs-ui/uni/HnIcon.vue";
import HnCodeBlock from "@vunojs-ui/uni/HnCodeBlock.vue";
import HnCopyButton from "@vunojs-ui/uni/HnCopyButton.vue";
import { registerIcons } from "@vunojs-ui/uni/icon-registry.ts";

const requests = ref([]);
const accepted = ref([]);
const done = ref([]);
const uploadLog = ref("—");
function request(file, progress) {
  requests.value = [...requests.value, { ...file }];
  progress(50);
  progress(100);
  return Promise.resolve();
}
function onSelect(files) {
  accepted.value = [...accepted.value, ...files.map((f) => ({ ...f }))];
  uploadLog.value = "已选：" + accepted.value.map((f) => f.name).join(",");
}
function onSuccess(file) {
  done.value = [...done.value, file.name];
  uploadLog.value = "完成：" + done.value.join(",");
}
const iconName = ref("brand-mark");
const iconLog = ref("—");
function register() {
  try {
    registerIcons({ "brand-mark": '<circle cx="12" cy="12" r="9" />' });
    iconLog.value = "ok";
  } catch (error) {
    iconLog.value = "err:" + (error?.message || error);
  }
}
function registerBad() {
  try {
    registerIcons({ "brand-mark": "<scr" + "ipt>window.__uniXss = 1</scr" + "ipt>" });
    iconLog.value = "NO_THROW";
  } catch (error) {
    iconLog.value = "bad:" + (error?.message || error);
  }
}
const patch = ['@@ -1,2 +1,2 @@', ' const api = "/v1";', '-const timeout = 3000;', '+const timeout = 8000;'].join("\\n");
    const sample = 'note = "demo-copy-uni"';
const copyLog = ref("—");
function onCopied() {
  copyLog.value = "已复制，宿主收到 copied";
}
function onFailed(reason) {
  copyLog.value = "失败，宿主收到 failed（" + reason + "）";
}
onMounted(() => {
  window.audit = {
    requests: () => requests.value.map((f) => ({ ...f })),
    accepted: () => accepted.value.map((f) => ({ ...f })),
    done: () => done.value.slice(),
  };
});
</script>
`;

async function runUni(browser) {
  const dir = mkdtempSync(join(tmpdir(), "vuno-gap-uni-"));
  tempDirs.push(dir);
  cpSync(join(lab, "tests", "fixtures", "component-boundaries", "uni"), dir, { recursive: true });
  symlinkSync(
    join(lab, "apps", "uni", "node_modules"),
    join(dir, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  writeFileSync(join(dir, "src", "pages", "index", "index.vue"), UNI_HARNESS, "utf8");
  const uniBin = join(lab, "apps", "uni", "node_modules", "@dcloudio", "vite-plugin-uni", "bin", "uni.js");
  const run = spawnSync(process.execPath, [uniBin, "build", "-p", "h5"], {
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, NODE_ENV: "production" },
  });
  assert.equal(run.status, 0, "uni H5 夹具构建失败：\n" + run.stdout + run.stderr);
  assert(existsSync(join(dir, "dist", "build", "h5", "index.html")), "uni H5 夹具产物缺失");
  const server = await preview({
    root: dir,
    configFile: false,
    build: { outDir: "dist/build/h5" },
    preview: { host: "127.0.0.1", port: 0 },
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: "zh-CN" });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (error) => errors.push("pageerror: " + error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push("console: " + message.text());
  });
  try {
    await page.goto(server.resolvedUrls.local[0]);
    await page.getByText("gap extras uni fixture", { exact: true }).waitFor();
    await page.waitForFunction(() => !!window.audit, null, { timeout: 15000 });

    // HnUpload：uni H5 下原生选择器挂在 uni-view 根内；按钮点击打开系统选择器。
    const native = page.locator('input[type="file"]');
    await native.waitFor();
    const attrs = await native.evaluate((el) => ({
      accept: el.accept,
      multiple: el.multiple,
      ariaHidden: el.getAttribute("aria-hidden"),
      parentClass: el.parentElement?.className || "",
    }));
    assert.equal(attrs.accept, ".tar.gz,.json,image/*");
    assert.equal(attrs.multiple, true);
    assert.equal(attrs.ariaHidden, "true");
    assert.ok(attrs.parentClass.includes("hx-upload"), "uni H5 隐藏 input 挂在组件根（uni-view）内");
    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      page.locator(".hx-upload-pick").click(),
    ]);
    await chooser.setFiles([
      { name: "archive.tar.gz", mimeType: "application/octet-stream", buffer: Buffer.alloc(10, 1) },
      { name: "config.JSON", mimeType: "text/plain", buffer: Buffer.alloc(12, 2) },
      { name: "photo.png", mimeType: "image/png", buffer: Buffer.alloc(8, 3) },
      { name: "notes.txt", mimeType: "text/plain", buffer: Buffer.alloc(5, 4) },
      { name: "big.json", mimeType: "application/json", buffer: Buffer.alloc(100, 5) },
    ]);
    await page.waitForFunction(() => window.audit.done().length === 3);
    const up = await page.evaluate(() => ({
      requests: window.audit.requests(),
      accepted: window.audit.accepted(),
      done: window.audit.done(),
      log: document.querySelector("#upload-log").textContent.trim(),
      error: document.querySelector(".hx-error")?.textContent?.trim() || "",
      entries: [...document.querySelectorAll(".hx-entry")].map((el) => el.textContent.replace(/\s+/g, " ").trim()),
      inputValue: document.querySelector('input[type="file"]').value,
    }));
    assert.deepEqual(up.requests.map((file) => file.name), ["archive.tar.gz", "config.JSON", "photo.png"]);
    assert.deepEqual(up.done, ["archive.tar.gz", "config.JSON", "photo.png"]);
    assert.match(up.error, /notes\.txt.*类型不符合要求/);
    assert.match(up.error, /big\.json.*大小 100 B 超过上限 64 B/);
    assert.equal(up.entries.length, 3);
    assert.match(up.log, /完成：archive\.tar\.gz,config\.JSON,photo\.png/);
    assert.equal(up.inputValue, "");
    report.uni.passed.push("uni H5 未传 choose：原生 file input 挂载、点击打开选择器、扩展名/MIME/大小校验与 LocalFile 元数据入队、不读取内容");
    console.log("PASS [uni] uni H5 HnUpload 原生选择器/校验与元数据入队");

    // HnIcon：uni H5 注册前后 mask 变化、非法注册被拒绝且保留旧图。
    const iconBefore = await page.evaluate(() => {
      const path = document.querySelector(".hx-icon-path");
      return path
        ? path.style.getPropertyValue("mask-image") || path.style.getPropertyValue("-webkit-mask-image") || ""
        : "";
    });
    assert.equal(/data:image/.test(iconBefore), false, "未注册自定义图标在 uni H5 不渲染");
    assert.equal(await page.locator("#icon-case .hx-icon").getAttribute("role"), "img");
    assert.equal(await page.locator("#icon-case .hx-icon").getAttribute("aria-label"), "品牌图标");
    await page.locator("#register-icon").click();
    await page.waitForFunction(() => {
      const path = document.querySelector(".hx-icon-path");
      const raw = path
        ? path.style.getPropertyValue("mask-image") || path.style.getPropertyValue("-webkit-mask-image") || ""
        : "";
      return /data:image\/svg\+xml/.test(raw);
    });
    const iconAfter = await page.evaluate(() => {
      const path = document.querySelector(".hx-icon-path");
      const raw = path
        ? path.style.getPropertyValue("mask-image") || path.style.getPropertyValue("-webkit-mask-image") || ""
        : "";
      const match = /data:image\/svg\+xml,([^"']+)/.exec(raw || "");
      return {
        decoded: match ? decodeURIComponent(match[1]) : "",
        log: document.querySelector("#icon-log").textContent.trim(),
        cls: document.querySelector(".hx-icon").className,
      };
    });
    assert.ok(iconAfter.decoded.includes('<circle cx="12" cy="12" r="9" />'));
    assert.equal(iconAfter.log, "ok");
    assert.equal(iconAfter.cls, "hx-icon hx-icon-brand-mark");
    await page.locator("#register-bad").click();
    await page.waitForFunction(() => (document.querySelector("#icon-log")?.textContent || "").startsWith("bad:"));
    const bad = await page.evaluate(() => {
      const path = document.querySelector(".hx-icon-path");
      return {
        log: document.querySelector("#icon-log").textContent.trim(),
        xss: window.__uniXss,
        scripts: document.querySelectorAll("#icon-case script, #icon-case img, #icon-case foreignObject").length,
        mask: path
          ? path.style.getPropertyValue("mask-image") || path.style.getPropertyValue("-webkit-mask-image") || ""
          : "",
      };
    });
    assert.match(bad.log, /^bad:VunoJS 图标注册失败/);
    assert.equal(bad.xss, undefined, "非法 SVG 未执行");
    assert.equal(bad.scripts, 0);
    assert.match(bad.mask, /data:image\/svg\+xml/, "非法注册失败后保留自定义图标");
    report.uni.passed.push("uni H5 HnIcon 注册响应式更新、非法 SVG 拒绝且保留旧图");
    console.log("PASS [uni] uni H5 HnIcon 注册/安全拒绝");

    // HnCodeBlock：uni H5 差异渲染与复制（uni-button）。
    const codeInfo = await page.evaluate(() => {
      const root = document.querySelector("#code-case");
      const add = root.querySelector(".hx-code-line-add");
      const remove = root.querySelector(".hx-code-line-remove");
      return {
        addCount: root.querySelectorAll(".hx-code-line-add").length,
        removeCount: root.querySelectorAll(".hx-code-line-remove").length,
        addText: add?.querySelector(".hx-code-text")?.textContent || "",
        addMark: add?.querySelector(".hx-code-mark")?.textContent || "",
        sr: add?.querySelector(".hx-code-sr")?.textContent || "",
        addBg: add ? getComputedStyle(add).backgroundColor : "",
        removeBg: remove ? getComputedStyle(remove).backgroundColor : "",
        copyTag: root.querySelector(".hx-code-copy")?.tagName || "",
      };
    });
    assert.equal(codeInfo.addCount, 1);
    assert.equal(codeInfo.removeCount, 1);
    assert.equal(codeInfo.addText, "const timeout = 8000;");
    assert.equal(codeInfo.addMark, "+");
    assert.equal(codeInfo.sr, "新增：");
    assert.equal(codeInfo.addBg, "rgb(228, 248, 238)");
    assert.equal(codeInfo.removeBg, "rgb(255, 240, 243)");
    assert.equal(codeInfo.copyTag, "UNI-BUTTON");
    await setClipboard(page, "ok");
    await page.locator("#code-case .hx-code-copy").click();
    await page.waitForFunction(() => window.__clip.calls.length === 1);
    const codeCopy = await page.evaluate(() => ({
      call: window.__clip.calls[0],
      button: document.querySelector("#code-case .hx-code-copy").textContent.trim(),
      live: document.querySelector("#code-case .hx-code-live").textContent.trim(),
    }));
    assert.equal(codeCopy.call, '@@ -1,2 +1,2 @@\n const api = "/v1";\n-const timeout = 3000;\n+const timeout = 8000;');
    assert.equal(codeCopy.button, "已复制");
    assert.equal(codeCopy.live, "已复制");
    report.uni.passed.push("uni H5 HnCodeBlock 差异符号/底色/读屏前缀与复制原始 code");
    console.log("PASS [uni] uni H5 HnCodeBlock 差异与复制");

    // HnCopyButton：uni H5 成功；拒绝后 manualFallback 内部原生 textarea 只读并聚焦全选。
    await setClipboard(page, "ok");
    await page.locator("#copy-case .hx-copy-btn").click();
    await page.waitForFunction(
      () => document.querySelector("#copy-case .hx-copy-btn")?.textContent?.trim() === "已复制",
    );
    const copyOk = await page.evaluate(() => ({
      calls: window.__clip.calls.slice(),
      live: document.querySelector("#copy-case .hx-copy-live")?.textContent?.trim() || "",
      log: document.querySelector("#copy-log").textContent.trim(),
      btnTag: document.querySelector("#copy-case .hx-copy-btn")?.tagName || "",
    }));
    assert.deepEqual(copyOk.calls, ['note = "demo-copy-uni"']);
    assert.equal(copyOk.live, "已复制");
    assert.equal(copyOk.log, "已复制，宿主收到 copied");
    assert.equal(copyOk.btnTag, "UNI-BUTTON");
    await setClipboard(page, "deny");
    await page.locator("#copy-case .hx-copy-btn").click();
    await page.locator("#copy-case .hx-copy-area").waitFor();
    await page.waitForFunction(() => {
      const host = document.querySelector("#copy-case .hx-copy-area");
      const inner = host?.tagName === "TEXTAREA" ? host : host?.querySelector("textarea");
      return !!inner && document.activeElement === inner;
    });
    const manual = await page.evaluate(() => {
      const host = document.querySelector("#copy-case .hx-copy-area");
      const inner = host.tagName === "TEXTAREA" ? host : host.querySelector("textarea");
      return {
        hostTag: host.tagName,
        value: inner.value,
        readOnly: inner.readOnly,
        start: inner.selectionStart,
        end: inner.selectionEnd,
        error: document.querySelector("#copy-case .hx-copy-error")?.textContent?.trim() || "",
        log: document.querySelector("#copy-log").textContent.trim(),
        button: document.querySelector("#copy-case .hx-copy-btn")?.textContent?.trim() || "",
      };
    });
    assert.equal(manual.hostTag, "UNI-TEXTAREA");
    assert.equal(manual.value, 'note = "demo-copy-uni"');
    assert.equal(manual.readOnly, true, "uni H5 内部原生 textarea 也被锁定为只读");
    assert.equal(manual.start, 0);
    assert.equal(manual.end, manual.value.length, "降级文本已全选");
    assert.match(manual.error, /复制失败/);
    assert.equal(manual.log, "失败，宿主收到 failed（denied）");
    assert.equal(manual.button, "复制口令");
    report.uni.passed.push("uni H5 HnCopyButton 真实 writeText、拒绝后只读受控文本聚焦全选、事件与不伪造成功");
    console.log("PASS [uni] uni H5 HnCopyButton 成功/失败手动降级");
    assert.deepEqual(errors, [], "uni H5 页面错误：" + errors.join(" | "));
    report.uni.ok = true;
    report.uni.note = "uni H5 生产构建 + Chrome 真实浏览器探针（HnUpload 原生选择器 / HnIcon / HnCodeBlock / HnCopyButton）";
  } catch (error) {
    report.uni.failures.push(String(error?.stack || error));
    throw error;
  } finally {
    await page.close();
    await new Promise((resolveClose) => server.httpServer.close(resolveClose));
  }
}

// ---------------------------------------------------------------- 主入口
try {
  verifyInstalled();
  staticChecks();
  browser = await chromium.launch({ channel, headless: true });
  report.browser = { channel, version: browser.version() };
  await runVue(browser);
  await runUni(browser);
  const totalChecks = ["vue", "static", "upload", "icon", "code", "copy", "uni"].reduce(
    (count, key) => count + report[key].passed.length,
    0,
  );
  console.log(
    `gap extras passed: ${totalChecks} checks (${channel} ${browser.version()}, v${report.version}; Vue + uni H5)`,
  );
} catch (error) {
  exitError = error;
  report.vue.failures.push(String(error?.stack || error));
  console.error(error?.stack || error);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (outDir) {
    mkdirSync(outDir, { recursive: true });
    report.ok = !exitError;
    report.vue.ok = report.vue.ok && !exitError;
    report.uni.ok = report.uni.ok && !exitError;
    writeFileSync(join(outDir, "gap-extras.json"), JSON.stringify(report, null, 2) + "\n");
  }
  for (const dir of tempDirs) {
    try {
      // 先解除临时夹具里的 node_modules junction，避免递归清理误入 apps/*/node_modules。
      const link = join(dir, "node_modules");
      if (existsSync(link)) {
        try {
          unlinkSync(link);
        } catch {
          try {
            rmdirSync(link);
          } catch {
            /* 已解除时交给 rmSync */
          }
        }
      }
      rmSync(dir, { recursive: true, force: true });
    } catch {
      /* 临时目录清理失败不影响结果 */
    }
  }
}
if (exitError) process.exitCode = 1;
