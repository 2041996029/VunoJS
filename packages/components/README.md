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
VunoJS v1.2.0 · 官网：VunoJS.com
```

消息不依赖 DOM，Vue、uni H5 与微信小程序均生效。

## 使用统计（v1.2.0 起默认开启）

自 v1.2.0 起，引入任一运行时组件或根入口时，VunoJS 会在公开网站域名下自动向 `https://www.vunojs.com/api/usage/report` 发送一次使用统计：`site`（当前页面域名）与 `version`（包版本）。只用于了解哪些网站在使用 VunoJS 及使用的版本，**不发送访客身份、IP、Cookie、User-Agent 或页面路径**；同一个浏览器每天最多发送一次。

以下环境/情况**不会上报**：SSR / Node / 微信小程序（没有浏览器 `location`）；`localhost`、`*.local`、`*.localhost`、`*.test`、`*.example`、`*.invalid` 与 IP 字面量；自动化浏览器（`navigator.webdriver`）；启用 Do Not Track 或 Global Privacy Control 的浏览器。

如站点不希望参与统计，可在库加载前二选一关闭：

```html
<!-- 方式一：放在 <head> 中 -->
<meta name="vunojs-usage-report" content="off">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行 -->
<script>window.__VUNOJS_USAGE_REPORT__ = false;</script>
```

上报为站点自报，可被伪造，仅作采用趋势参考；无法用于授权、计费或法律判断。

## 许可与支持

自有源码与主题采用 MIT 许可，详见随包 `LICENSE` 与 `THIRD_PARTY_NOTICES.md`。支持分支、弃用窗口与报告问题的入口见 [仓库](https://github.com/2041996029/VunoJS)。
