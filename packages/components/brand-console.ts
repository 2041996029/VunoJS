// VunoJS 控制台标识：任何使用本框架的入口（Vue 根引入、uni 单组件/单模块引入、
// H5 与微信小程序编译产物）都会执行本模块，在控制台打印一条包含标识、版本号与官网域名的消息。
// 版本号必须与 lab/package.json 同步（发布前由 tests/brand-console.mjs 校验）；每次发版同步更新。
// 只依赖全局 console，不依赖 Vue、DOM 或浏览器 API；SSR、Node、微信小程序中均可安全执行。
// 每个模块实例只执行一次（由模块缓存保证）；不使用会破坏重复加载的全局标志。
import "./usage-report";
import { isConsoleLogEnabled } from "./usage-report";

const BRAND_MESSAGE = "VunoJS v1.3.0 · 官网：VunoJS.com";

type ConsoleLike = {
  info?: (...data: unknown[]) => void;
  log?: (...data: unknown[]) => void;
};

try {
  if (isConsoleLogEnabled() && typeof console !== "undefined" && console) {
    const output: ConsoleLike = console as unknown as ConsoleLike;
    if (typeof output.info === "function") {
      output.info(BRAND_MESSAGE);
    } else if (typeof output.log === "function") {
      output.log(BRAND_MESSAGE);
    }
  }
} catch {
  // 受限运行时可能禁用或替换 console；标识打印失败不能影响业务代码加载。
}

export {};
