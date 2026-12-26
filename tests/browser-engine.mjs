// 跨浏览器入口：复用 browser.mjs 的断言，只切换引擎。
// 先按当前 playwright-core 版本安装 Firefox/WebKit；本机若已装的是其他版本，
// 设置 HN_PLAYWRIGHT_CORE 指向匹配的 playwright-core/index.mjs（不入库）。
const engine = process.argv[2];
if (!["firefox", "webkit"].includes(engine)) {
  console.error("用法: node tests/browser-engine.mjs firefox|webkit");
  process.exit(2);
}
process.env.HN_ENGINE = engine;
await import("./browser.mjs");
