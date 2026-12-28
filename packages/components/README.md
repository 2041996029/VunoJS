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
VunoJS · 官网：VunoJS.com
```

消息不依赖 DOM，Vue、uni H5 与微信小程序均生效。

## 许可与支持

自有源码与主题采用 MIT 许可，详见随包 `LICENSE` 与 `THIRD_PARTY_NOTICES.md`。支持分支、弃用窗口与报告问题的入口见 [仓库](https://github.com/2041996029/VunoJS)。
