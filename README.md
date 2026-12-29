# Vuno JS

**<!--ledger:components-->117<!--/ledger:components--> 个组件家族 · <!--ledger:templates-->8<!--/ledger:templates--> 个页面模板 · Vue 3 / H5 / 微信小程序**

用一份 Vue 3 组件源码构建 PC Web、移动 H5 和微信小程序界面。

[v1.2.0 次版本](https://github.com/2041996029/VunoJS/releases/tag/v1.2.0) 已发布至 npm（`@vunojs-ui/vue@1.2.0`、`@vunojs-ui/uni@1.2.0`）、[GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.2.0) 与 [GitHub Pages](https://2041996029.github.io/VunoJS/)：新增**运行时内置使用统计并默认开启**——公开网站引用任一运行时组件或根入口时，浏览器自动上报当前页面域名与包版本，每浏览器每天最多一次；只覆盖升级到 1.2.0+ 的站点，旧版本不会自动上报。控制台标识更新为 `VunoJS v1.2.0 · 官网：VunoJS.com`；组件、文档与模板数量保持 117 / 126 / 8。

历史版本：

[v1.1.3 补丁正式版](https://github.com/2041996029/VunoJS/releases/tag/v1.1.3) 已发布至 npm（`@vunojs-ui/vue@1.1.3`、`@vunojs-ui/uni@1.1.3`）与 GitHub Release：控制台标识加入版本号（`VunoJS v1.1.3 · 官网：VunoJS.com`）；官网全幅流式改版并修复平板/小屏显示；8 个实时模板从 1280px 起全宽展示，修复返回导航与移动端遮挡。

[v1.1.2 正式版](https://github.com/2041996029/VunoJS/releases/tag/v1.1.2) 已发布至 npm（`@vunojs-ui/vue`、`@vunojs-ui/uni`）与 GitHub Release：公开包名迁移为 `@vunojs-ui/vue`、`@vunojs-ui/uni`，新增 npm 发布元数据与包 README，并包含 2026-12-28 深度审查全部 18 条记录修复与运行时控制台标识 `VunoJS · 官网：VunoJS.com`。

**版本要求**：接入、升级、官网与实时模板必须使用最新版框架（npm `latest` / 最新 GitHub Release，当前 v1.2.0）。不要固定旧版本或旧作用域 `@vunojs/*`；每次发布后同轮更新官网与实时演示、重拍模板截图；升级时替换导入、样式与子路径并重建锁文件。

## 使用统计（v1.2.0 起默认开启）

自 v1.2.0 起，引入任一运行时组件或根入口时，VunoJS 会在**公开网站域名**下自动向 `https://www.vunojs.com/api/usage/report` 发送一次使用统计：

- 发送内容只有 `site`（当前页面域名）与 `version`（包版本）；**不发送**访客身份、IP、Cookie、User-Agent 或页面路径。同一个浏览器每天最多一次。
- SSR / Node / 微信小程序、`localhost`、`*.local`、`*.test`、`*.example`、`*.invalid`、IP 字面量、自动化浏览器（`navigator.webdriver`）与启用 DNT/GPC 的浏览器不上报。
- 站点可在库加载前关闭：在 `<head>` 加入 `<meta name="vunojs-usage-report" content="off">`，或在引入 VunoJS 前执行 `window.__VUNOJS_USAGE_REPORT__ = false`。
- 统计为站点自报，可被伪造，仅作采用趋势参考；不能用于授权、计费或法律判断。详见 npm 上的 [Vue 包说明](https://www.npmjs.com/package/@vunojs-ui/vue) 与 [uni 包说明](https://www.npmjs.com/package/@vunojs-ui/uni)。

只有升级到 1.2.0 及以上的站点才会自动上报；正在使用 1.1.3 或更早版本的站点不会出现，除非升级或另行登记。

## 选择安装包

| 使用场景 | 公开包名 | 接入方式 |
|---|---|---|
| 普通 Vue 3、响应式网页 | @vunojs-ui/vue | ESM 具名导入、TypeScript 声明和公共样式 |
| uni-app Vue 3 的 H5、微信小程序 | @vunojs-ui/uni | 导入 SFC 和公共样式，由宿主编译 |

组件中心支持按中英文名和分类搜索，展示当前端的可复制源码、属性、事件、插槽及使用限制。`HnIcon` 内置 210 个 24×24 Vuno 自研原创线性图标（8 组，保留旧名称别名），`HnMotionIcon` 提供 18 个原创循环动效；可用 `size`、`color`、`label` 与 `stroke-width` 调整。官网提供 `/icons/`、`/motion-icons/` 与 `/moments/` 144 展廊。示例使用本地数据，不提供真实认证、上传或业务服务。当前不支持原生 App。

## 组件分类

| 分组 | 数量 | 代表能力 |
|---|---:|---|
| 基础 | 8 | 按钮、图标、动效图标、排版、栅格、容器、卡片、分隔 |
| 表单 | 13 | 输入、选择、开关、滑块、评分、分段、验证码、上传 |
| 反馈 | 12 | 弹窗、抽屉、通知、提示、加载、空态、骨架、结果、引导 |
| 列表 | 4 | 表格、分页、虚拟列表、列表 |
| 布局 | 6 | 响应式栅格、侧栏、分隔面板、弹性布局 |
| 日期 | 3 | 日期选择、时间选择、日历、年月选择 |
| 数据展示 | 12 | 标签、头像、徽章、进度、树、统计、时间线、描述、图片 |
| 导航 | 9 | 菜单、下拉、标签页、面包屑、步骤、锚点、命令面板 |
| 高级表单 | 5 | 级联、树形选择、异步搜索、动态表单、穿梭框 |
| 高级业务 | 5 | ProTable、ProForm、上传队列、权限展示、搜索表单 |
| 移动端 | 9 | 底部导航、轮播、下拉刷新、滑动操作、通知栏、选择器 |
| 互动 | 31 | UI Moments 原创互动：旋钮、长按确认、滚轮、挡位、手势、吸附、呼吸、视觉与颜色 |

## 页面模板

从项目管理页进入下列示例（Admin Pro 从经典管理后台的「更多示例」进入）。复用时修改 example 内的 Vue 模板，两个宿主的生成目录会在构建时更新。浮层、深色主题和表单使用相同的组件包。

| 模板 | 源文件 | 可体验的流程 |
|---|---|---|
| 管理后台 | Admin.vue | 桌面侧栏、移动抽屉与页面入口 |
| 运营中台 Pro | AdminPro.vue | 工作台、订单、客户、营销、团队权限与命令面板 |
| 登录 | Login.vue | 演示验证码、表单校验和失败重试 |
| 注册 | Register.vue | 注册步骤、协议校验与演示回执 |
| 工作台 | Dashboard.vue | 指标、趋势、待办和空状态 |
| 项目详情 | Detail.vue | 信息、时间线、确认与模拟归档 |
| 设置 | Settings.vue | 分组保存、回读、重置与清除确认 |
| 编辑器 | Editor.vue | 标题、封面、正文、日期、草稿和发布预览 |

微信端分隔面板用按钮调节，引导显示步骤卡。虚拟列表仅支持固定行高。权限组件仅控制界面展示，后端必须单独鉴权。上传与远程查询需要业务方注入适配器，示例不会发送用户文件。

## 从源码运行

Windows PowerShell 7，Node.js 22+（本地验证使用 24），npm、pnpm 9.15.4 和 Chrome。在仓库根目录依次执行，任一步失败先修复再继续。

```powershell
pnpm install --frozen-lockfile
pnpm run build
./build/clients.ps1
pnpm run verify
pnpm run preview
```

打开 [Vue 组件中心](http://127.0.0.1:4316/#/catalog) 或 [H5 组件中心](http://127.0.0.1:4317/#/pages/catalog/Catalog)。微信开发者工具导入 apps/uni/dist/build/mp-weixin。安装失败时检查当前 Node 版本、锁文件和注册表连接。宿主单独执行 npm ci 后需要重跑 clients.ps1。

## 在自己的工程使用

推荐通过 npm 安装；也可从 [GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.2.0) 下载对应的 tgz 和 `SHA256SUMS`。

```sh
# Vue 3 / PC Web
npm install @vunojs-ui/vue

# uni-app / H5 / 微信小程序
npm install @vunojs-ui/uni
```

离线安装：下载 `vunojs-ui-vue-1.2.0.tgz` / `vunojs-ui-uni-1.2.0.tgz` 与 `SHA256SUMS`，在项目根目录执行 `npm install ./vunojs-ui-vue-1.2.0.tgz`（或 uni 包）并核对摘要。**1.1.2 起公开包名由 `@vunojs/vue`、`@vunojs/uni` 迁移为 `@vunojs-ui/vue`、`@vunojs-ui/uni`**；升级需同步替换导入、样式与子路径，旧版本 1.1.1 仍可通过 GitHub Release 获取。

以下为普通 Vue 示例。

```vue
<script setup lang="ts">
import { ref } from "vue"
import { HnDatePicker } from "@vunojs-ui/vue"
import "@vunojs-ui/vue/style.css"
const date = ref("")
</script>
<template>
  <div class="hx-root">
    <HnDatePicker v-model="date" label="发布日期" />
  </div>
</template>
```

uni-app 请在 App.vue 的全局样式块导入 `@vunojs-ui/uni/style.css`，在页面使用 `import HnDatePicker from "@vunojs-ui/uni/HnDatePicker.vue"`，外层容器使用 view。切换深色时在 hx-root 同一节点添加 hx-dark。

按需样式：`@vunojs-ui/vue` 与 `@vunojs-ui/uni` 均提供 `base.css`（主题 + 基础组件，不含 Moments/动效）与 `motion.css`（Moments/动效/MotionIcon）。只使用 Button、Input、Select、Table、Pagination 等基础组件时引入 `base.css` 即可；使用互动组件、`HnMotionIcon` 或 `variant="ink|pebble|leaf|tide|copy"` 等可选变体时按 `base.css` → `motion.css` 顺序引入；已有 `style.css` 接入保持不变。实测：完整 201,641 B / gzip 32,946 B，base 38,335 B / gzip 7,899 B，motion 163,305 B / gzip 25,306 B。

引入 `@vunojs-ui/vue` 根入口或任一 `@vunojs-ui/uni` 运行时组件/模块时，控制台会输出一次 `VunoJS · 官网：VunoJS.com`。该标识不依赖 DOM，Vue、uni H5 与微信小程序均生效，无需额外配置。

## 支持与弃用

- **支持分支**：`main` 持续开发下一 minor；1.1.x 稳定线自 v1.2.0 正式发布日起至少 90 天继续接收 P0/P1 与安全修复；1.0.x 已结束常规支持。
- **弃用窗口**：公开 API 的改名、行为变更或移除须至少提前 90 天且跨过一个已发布 minor 通知；CHANGELOG 与对应文档给出替代写法、迁移示例、通知版本、最早移除版本和停止支持日期。安全例外与顺延规则见[贡献说明](CONTRIBUTING.md)。
- **责任轮值**：每个 minor/major 发布由 `Release owner` 与 `Backup` 两名维护者轮值，发布记录保留支持窗口、未决风险、制品校验与回滚信息。完整流程和核对示例见[贡献说明](CONTRIBUTING.md#支持周期)。

## 许可与反馈

框架自有代码和随附主题 CSS 使用 MIT。Vuno 标志保留全部权利，仅获准随项目展示。`HnIcon` 与 `HnMotionIcon` 的图标全部为 Vuno 自研原创，不依赖任何第三方图标数据；图标随 Vuno JS 源码按 MIT 提供，详见随包 `THIRD_PARTY_NOTICES.md`；其余第三方依赖遵循各自许可。提交问题请附脱敏的最小复现、系统、浏览器或微信版本。不要上传账号信息、私钥、日志原件或用户照片。
