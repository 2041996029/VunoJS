# Vuno JS UI Components

Vuno JS 的共享 Vue 3 组件源码包，对外提供两个 npm 包名：[`@vunojs-ui/vue`](https://www.npmjs.com/package/@vunojs-ui/vue)（普通 Vue 3 / PC Web / H5）与 [`@vunojs-ui/uni`](https://www.npmjs.com/package/@vunojs-ui/uni)（uni-app H5 / 微信小程序）。同一份 SFC 源码构建两端，不包含 App。

## 安装

在线安装（npm）：

```sh
# 普通 Vue 3 / PC Web / H5
npm install @vunojs-ui/vue vue

# uni-app Vue 3 / H5 / 微信小程序
npm install @vunojs-ui/uni vue
```

离线安装（适用于无法访问 npm 或 npm 包尚未上线的环境）：从 [GitHub Release](https://github.com/2041996029/VunoJS/releases) 下载 `vunojs-ui-vue-<version>.tgz` / `vunojs-ui-uni-<version>.tgz` 与 `SHA256SUMS`，核对后在项目根目录执行 `npm install ./vunojs-ui-vue-<version>.tgz`（或 uni 包）。当前版本与完整变更见 [CHANGELOG](https://github.com/2041996029/VunoJS/blob/main/CHANGELOG.md)。

## 快速使用

```vue
<script setup lang="ts">
import { ref } from "vue";
import { HnDatePicker } from "@vunojs-ui/vue";
import "@vunojs-ui/vue/style.css";
const date = ref("");
</script>

<template>
  <main class="hx-root">
    <HnDatePicker v-model="date" label="发布日期" />
  </main>
</template>
```

uni-app 在 `App.vue` 的全局样式块引入 `@vunojs-ui/uni/style.css`，页面使用 `import HnDatePicker from "@vunojs-ui/uni/HnDatePicker.vue"`，外层容器使用 `view`。深色主题在 `hx-root` 同一节点添加 `hx-dark`。

## 样式入口

- `style.css`：完整入口，覆盖全部基础组件、Moments 与动效。
- `base.css`：主题 + 基础组件 + 核心规则，不含 Moments / 动效 / MotionIcon。
- `motion.css`：Moments、动效与可选变体；使用互动组件或 `variant="ink|pebble|leaf|tide|copy"` 时按 `base.css` → `motion.css` 顺序加载。

## 控制台标识

引入任一运行时入口或组件时，控制台会输出一次：

```text
VunoJS v1.2.1 · 官网：VunoJS.com
```

消息不依赖 DOM，Vue、uni H5 与微信小程序均生效。

如需零控制台输出（产品后台、E2E 断言等），可在库加载前关闭标识日志（默认保持开启）：

```html
<!-- 方式一：放在 <head> 中、库加载前 -->
<meta name="vunojs-console" content="off">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行 -->
<script>window.__VUNOJS_CONSOLE__ = false;</script>
```

该开关只影响品牌标识日志，与下方的使用统计关闭开关相互独立；`off`/`false`/`0` 均视为关闭，`on`/`true` 或缺省保持输出。

## 使用统计（v1.2.0 起默认开启，v1.2.1 起加固）

自 v1.2.0 起，引入任一运行时组件或根入口时，VunoJS 会在主机名符合**公开后缀**条件时自动向 `https://www.vunojs.com/api/usage/report` 发送使用统计；v1.2.1 起按下列规则加固，**默认行为仍为开启**：

- **正文只有** `site`（当前页面 `location.hostname`，不含端口/路径）与 `version`（包版本）。只用于了解哪些网站在使用 VunoJS 及使用的版本；不发送访客身份、安装/会话标识、邮箱、Cookie、Referer、User-Agent 字段或页面路径。
- **请求**使用 `fetch` POST（`keepalive: true`、`mode: "cors"`、`credentials: "omit"`、`referrerPolicy: "no-referrer"`、`Content-Type: text/plain;charset=UTF-8`）；不再使用 `sendBeacon`，`fetch` 不可用时跳过。不发送 Cookie、不发送 Referer；**但浏览器/网络层仍会自动携带 IP、User-Agent、Origin 等传输层元数据，服务器访问日志可能记录**。
- **只识别公开后缀，不等于公有部署**：默认上报条件是多标签合法 DNS 主机名、末级 TLD 属于 IANA 公开 TLD 清单（2026122900 版）且非特殊用途后缀/IP。浏览器只能拿到 `location.hostname`，无法区分公有云站点与私有部署，因此**使用公开后缀域名的私有部署（如仅内网可达的 `corp-app.example.com`）会被视为公开域名并默认上报完整主机名与版本**。`example.com` 末级为 `.com` 属公开后缀；`app.example`、`app.test`、`app.invalid`、`dev.example.internal`、`printer.local`、`nas.lan`、`intranet`、IPv4/IPv6 与未知 TLD 默认不上报；`.internal`、`.local`、`.localhost`、`.test`、`.example`、`.invalid`、`.home`、`.corp`、`.lan`、`.intranet`、`.private`、`.arpa`、`.onion` 等特殊用途后缀及其子域一律拒绝。
- **去重与重试**：按 origin（协议 + 主机 + 端口）在 `localStorage["vunojs-usage-reported"]` 记录 UTC 日期，**仅服务端返回 2xx 成功接收后写入**；503/429/网络/CORS 失败不写入，下次加载重试。同一 origin 同一 UTC 日通常成功一次；多标签并发、不同 origin（http/https、端口、子域）、多浏览器/设备、清空存储或存储禁用时可能各成功一次。清除存储后同 UTC 日可再次上报。
- **不会上报**：SSR / Node / 微信小程序（没有浏览器 `location`）；`localhost`、`*.local`、`*.localhost`、`*.test`、`*.example`、`*.invalid` 等非公开后缀主机与 IP 字面量；自动化浏览器（`navigator.webdriver === true`）；启用 Do Not Track（`navigator.doNotTrack`/`window.doNotTrack`/`msDoNotTrack`）或 Global Privacy Control（`navigator.globalPrivacyControl === true`）的浏览器。**公开后缀上的私有部署不在此列**，需按下方加载前退出/严格模式处理。
- **计量口径**：服务端 `report_count` 是**成功接收次数**（202 接收并入库才累计；422/429/5xx/网络失败不记录，客户端尝试次数也不记录），不是独立访客、站点样本或活跃用户数；同一站点可因多 origin/并发/多设备产生多次接收。

**企业/受管部署（尤其是使用公开后缀域名的内部站点）必须在库加载前显式退出**，不能依赖“私有部署自动豁免”。关闭配置必须放在 `<head>` 中或引入 VunoJS 之前的脚本里，才能在首次库执行前生效；库执行后再关闭不会撤回已发出的请求。以下二选一（也可同时配置；关闭优先于严格模式与下方主机允许清单）：

```html
<!-- 方式一：放在 <head> 中 -->
<meta name="vunojs-usage-report" content="off">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行 -->
<script>window.__VUNOJS_USAGE_REPORT__ = false;</script>
```

**严格模式（可选，v1.2.1 候选新增）**：如确需统计但只允许特定主机，可在库加载前声明严格模式并给出**精确主机允许清单**。window `__VUNOJS_USAGE_REPORT_MODE__` 与 meta 任一来源为 `strict`（去空白、大小写不敏感）即启用；缺省/其他值保持当前行为；关闭开关仍优先。严格模式下仅清单内主机上报，未列出的公开域、私有域与子域一律 0 请求，清单为空则完全不上报；`http:`/`https:`、DNT/GPC、webdriver 与去重等规则不变。旧版本库不识别严格模式，升级前请保留关闭开关。

```html
<!-- 方式一：放在 <head> 中、库加载前 -->
<meta name="vunojs-usage-report-mode" content="strict">
<meta name="vunojs-usage-report-hosts" content="portal.example.org, app.corp.internal">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行 -->
<script>
  window.__VUNOJS_USAGE_REPORT_MODE__ = "strict";
  window.__VUNOJS_USAGE_REPORT_HOSTS__ = ["portal.example.org", "app.corp.internal"];
</script>
```

非公开后缀主机（如 `.internal`）默认不上报；确需上报或放入严格模式白名单时，用同一份**精确主机允许清单**显式列明（`<meta name="vunojs-usage-report-hosts" ...>` 或 `window.__VUNOJS_USAGE_REPORT_HOSTS__`；不支持通配符；仅精确匹配；DNT/GPC/webdriver 与关闭开关仍生效）：

```html
<!-- 方式一：放在 <head> 中，多个主机用空白或逗号分隔 -->
<meta name="vunojs-usage-report-hosts" content="app.corp.internal, wiki.intranet">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行 -->
<script>window.__VUNOJS_USAGE_REPORT_HOSTS__ = ["app.corp.internal", "inventory"];</script>
```

上报为站点自报，可被伪造，仅作采用趋势参考；无法用于授权、计费或法律判断。完整披露、计量与限制见仓库维护手册 `docs/telemetry.md`（随源码仓库提供）与官网使用统计说明。

## 许可与支持

自有源码与主题采用 MIT 许可，详见随包 `LICENSE` 与 `THIRD_PARTY_NOTICES.md`。支持分支、弃用窗口与报告问题的入口见 [仓库](https://github.com/2041996029/VunoJS)。
