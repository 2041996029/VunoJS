// VunoJS 运行时使用统计（默认开启，仅浏览器公开站点）。
//
// v1.2.0 起，引入任一运行时组件或根入口时，会向 VunoJS 官网的公开上报接口发送
// 一次 { site, version }：site = 当前页面域名，version = 本包版本；不发送访客身份、
// IP、Cookie、User-Agent 或页面路径。每个浏览器每天最多发送一次。
//
// 设计约束：
// - 只依赖浏览器全局对象；SSR、Node、微信小程序中自动跳过，不能影响站点业务代码。
// - 本地/测试域名（localhost、*.local、*.test、*.example、*.invalid、IP 字面量）与
//   自动化浏览器（navigator.webdriver）不上报，避免开发/验收流量污染统计。
// - 尊重 Do Not Track 与 Global Privacy Control。
// - 站点可在库加载前通过 <meta name="vunojs-usage-report" content="off"> 或
//   window.__VUNOJS_USAGE_REPORT__ = false 关闭；详见随包 README。
// - 上报失败、存储不可用、Blob/fetch 缺失等任何异常都静默忽略，不影响宿主页面。
//
// REPORT_VERSION 必须与 lab/package.json 版本同步（tests/usage-report.mjs 校验）。
const ENDPOINT = "https://www.vunojs.com/api/usage/report";
const REPORT_VERSION = "1.2.0";
const STORAGE_KEY = "vunojs-usage-reported";

type VunoUsageGlobal = typeof globalThis & {
  __VUNOJS_USAGE_REPORT__?: boolean;
};

type VunoNavigator = Navigator & {
  globalPrivacyControl?: boolean;
  webdriver?: boolean;
};

function isOptedOutByMeta(): boolean {
  try {
    if (typeof document === "undefined") return false;
    const meta = document.querySelector('meta[name="vunojs-usage-report"]');
    if (!meta) return false;
    const value = String(meta.getAttribute("content") || "").trim().toLowerCase();
    return value === "off" || value === "false" || value === "0";
  } catch {
    return false;
  }
}

function isReportableHost(hostname: string): boolean {
  const host = String(hostname || "").trim().toLowerCase().replace(/\.$/, "");
  if (!host) return false;
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return false;
  if (host.endsWith(".test") || host.endsWith(".example") || host.endsWith(".invalid")) return false;
  if (host.startsWith("[") || host.includes(":")) return false; // IPv6 字面量
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return false; // IPv4 字面量
  return true;
}

function reportOnce(): void {
  try {
    if (typeof window === "undefined" || typeof location === "undefined" || typeof navigator === "undefined") {
      return; // SSR / Node / 小程序：无浏览器 location，不上报
    }
    const flag = (globalThis as VunoUsageGlobal).__VUNOJS_USAGE_REPORT__;
    if (flag === false) return;
    if (isOptedOutByMeta()) return;

    const nav = navigator as VunoNavigator;
    if (nav.doNotTrack === "1" || nav.globalPrivacyControl === true) return;
    if (nav.webdriver === true) return; // 自动化/验收浏览器不计入

    const protocol = String(location.protocol || "");
    if (protocol !== "https:" && protocol !== "http:") return;
    const host = String(location.hostname || "").toLowerCase().replace(/\.$/, "");
    if (!isReportableHost(host)) return;

    const day = new Date().toISOString().slice(0, 10);
    try {
      if (typeof localStorage !== "undefined" && localStorage.getItem(STORAGE_KEY) === day) return;
    } catch {
      // 存储被禁用时仍保留本次页面内的上报机会（每个页面最多一次）。
    }

    const payload = JSON.stringify({ site: host, version: REPORT_VERSION });
    let sent = false;

    if (typeof navigator.sendBeacon === "function" && typeof Blob !== "undefined") {
      try {
        sent = navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: "text/plain;charset=UTF-8" }));
      } catch {
        sent = false;
      }
    }
    if (!sent && typeof fetch === "function") {
      try {
        void fetch(ENDPOINT, {
          method: "POST",
          mode: "cors",
          keepalive: true,
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: payload,
        }).catch(() => {});
        sent = true;
      } catch {
        sent = false;
      }
    }
    if (sent) {
      try {
        if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, day);
      } catch {
        // 忽略存储失败
      }
    }
  } catch {
    // 统计永远不能影响宿主站点
  }
}

reportOnce();

export {};
