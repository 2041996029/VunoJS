# Vuno JS

**<!--ledger:components-->124<!--/ledger:components--> 个组件家族 · <!--ledger:templates-->8<!--/ledger:templates--> 个页面模板 · Vue 3 / H5 / 微信小程序**

用一份 Vue 3 组件源码构建 PC Web、移动 H5 和微信小程序界面。

> **v1.3.0 次版本正式版（2026-12-30）**：已发布至 npm（`@vunojs-ui/vue@1.3.0`、`@vunojs-ui/uni@1.3.0`，`latest=1.3.0`）、[GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.3.0)、main/标签与 [GitHub Pages](https://2041996029.github.io/VunoJS/) / 生产官网 vunojs.com。本版按 `VUNOJS_GAP_LIST` 的 VUNO-01 至 VUNO-20 补齐组件侧能力：新增 **7 个组件**（`HnRepeatable`、`HnSparkline`、`HnAreaChart`、`HnDonut`、`HnBarRank`、`HnCodeBlock`、`HnCopyButton`），组件 **124** / 文档 **133** / 模板 **8**；强化输入语义与字段无障碍、类型化动态表单与重复行、表格列/状态与游标分页、离线 token 化图表、Dialog/Drawer/Popconfirm/Toast 浮层契约、对象 options 与选择原语、壳层/反馈/主题密度、`HnUpload` H5 原生选择、`icon-registry` 注册与安全校验、`HnCodeBlock`/`HnCopyButton`；控制台标识更新为 `VunoJS v1.3.0 · 官网：VunoJS.com`，并新增可关闭品牌日志的独立开关。全部为兼容新增，无已知破坏性变更；公开 API 与默认行为保持。GeoIP 世界地图与 LiteWAF 接入层 INT-01 至 INT-08 不在本包范围。

[v1.2.1 补丁正式版](https://github.com/2041996029/VunoJS/releases/tag/v1.2.1) 已发布至 npm（`@vunojs-ui/vue@1.2.1`、`@vunojs-ui/uni@1.2.1`）、[GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.2.1) 与 GitHub Pages / 生产官网：按两轮独立审查整改 37 项，统一混合浮层键盘/焦点协调、加固遥测公开后缀边界、修复公开导出源标准构建、补齐官网搜索无障碍、Moments 重试与治理文件；组件保持 117 / 126 / 8。

[v1.2.0 次版本](https://github.com/2041996029/VunoJS/releases/tag/v1.2.0) 已发布至 npm（`@vunojs-ui/vue@1.2.0`、`@vunojs-ui/uni@1.2.0`）、[GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.2.0) 与 [GitHub Pages](https://2041996029.github.io/VunoJS/)：新增**运行时内置使用统计并默认开启**——公开网站引用任一运行时组件或根入口时，浏览器自动上报当前页面域名与包版本（1.2.0 发布说明中的“每浏览器每天最多一次”为历史口径；实际按站点 origin 与 UTC 日去重，v1.2.1 起按公开后缀判定、仅 2xx 成功后写入，见下文“使用统计”）；只覆盖升级到 1.2.0+ 的站点，旧版本不会自动上报。控制台标识更新为 `VunoJS v1.2.0 · 官网：VunoJS.com`；组件、文档与模板数量保持 117 / 126 / 8。

历史版本：

[v1.1.3 补丁正式版](https://github.com/2041996029/VunoJS/releases/tag/v1.1.3) 已发布至 npm（`@vunojs-ui/vue@1.1.3`、`@vunojs-ui/uni@1.1.3`）与 GitHub Release：控制台标识加入版本号（`VunoJS v1.1.3 · 官网：VunoJS.com`）；官网全幅流式改版并修复平板/小屏显示；8 个实时模板从 1280px 起全宽展示，修复返回导航与移动端遮挡。

[v1.1.2 正式版](https://github.com/2041996029/VunoJS/releases/tag/v1.1.2) 已发布至 npm（`@vunojs-ui/vue`、`@vunojs-ui/uni`）与 GitHub Release：公开包名迁移为 `@vunojs-ui/vue`、`@vunojs-ui/uni`，新增 npm 发布元数据与包 README，并包含 2026-12-28 深度审查全部 18 条记录修复与运行时控制台标识 `VunoJS · 官网：VunoJS.com`。

**版本要求**：接入、升级、官网与实时模板必须使用最新已发布稳定版框架（npm `latest` / 最新 GitHub Release；当前已发布为 v1.3.0，2026-12-30）。未发布的本地候选只用于验收，不得当作已发布版本对外承诺；不要固定旧版本或旧作用域 `@vunojs/*`；每次发布后同轮更新官网与实时演示、重拍模板截图；升级时替换导入、样式与子路径并重建锁文件。

## 使用统计（v1.2.0 起默认开启，v1.2.1 起加固）

> **使用统计（v1.2.0 起默认开启，v1.2.1 起加固）**
>
> VunoJS 在 v1.2.0 起默认内置使用统计：引入任一运行时组件或根入口时，在主机名满足**公开后缀**条件时向 `https://www.vunojs.com/api/usage/report` 发送 `{"site":"<location.hostname>","version":"<包版本>"}`。v1.2.1 起：默认只对**公开后缀主机**（多标签合法 DNS 主机名且末级 TLD 属于 IANA 公开 TLD 清单；单标签、IP、`.internal`/`.local`/`.localhost`/`.test`/`.example`/`.invalid`/`.home`/`.corp`/`.lan`/`.intranet`/`.private`/`.arpa`/`.onion` 等特殊用途域与未知 TLD 默认不上报）上报。**该判定只能识别公开后缀，无法识别私有部署**：使用公开后缀域名的私有部署（如仅内网可达的 `corp-app.example.com`、`portal.corp.example.cn`、`intra.example.org`）仍会被视为公开后缀主机，并**默认上报完整主机名与版本**。企业/受管部署若要求不参与，必须在**库加载前**显式退出（`<meta name="vunojs-usage-report" content="off">` 或 `window.__VUNOJS_USAGE_REPORT__ = false`；`meta` 与全局变量只在库首次执行时读取，库执行后再关闭不会撤回已发出的请求），或改用非公开后缀（`.internal` 等，默认不上报），或在加载前声明**严格模式**（`<meta name="vunojs-usage-report-mode" content="strict">` 或 `window.__VUNOJS_USAGE_REPORT_MODE__ = "strict"`，仅允许显式主机允许清单内主机上报，清单为空时完全不上报；关闭开关优先于严格模式与允许清单）。显式主机允许清单（`window.__VUNOJS_USAGE_REPORT_HOSTS__` 或 `<meta name="vunojs-usage-report-hosts">`）仅按主机名精确匹配，不支持通配符/CIDR。请求使用 `fetch`（`keepalive: true`、`mode: "cors"`、`credentials: "omit"`、`referrerPolicy: "no-referrer"`），不使用 `sendBeacon`；按 origin 与 UTC 日在 `localStorage["vunojs-usage-reported"]` 去重，仅服务端 2xx 成功后写入，503/429/网络/CORS 失败不标记、下次加载重试。正文只有 `site`/`version`，不发送 Cookie/Referer；但 IP、User-Agent、Origin 等传输层元数据仍会被浏览器/网络层携带，服务器访问日志可能记录。SSR/Node/微信小程序、`navigator.webdriver`、DNT/GPC 浏览器不上报；严格模式与显式主机允许清单为 v1.2.1 新增，旧版本不识别，旧版本请使用关闭开关。服务端 `report_count` 为**成功接收次数**，不是独立访客、站点样本或活跃用户数；站点自报可被伪造，仅作采用趋势参考。完整披露、受管部署操作清单与限制见 [`docs/telemetry.md`](docs/telemetry.md)。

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
| 数据展示 | 18 | 标签、头像、徽章、进度、树、统计、时间线、描述、图片、Sparkline/AreaChart/Donut/BarRank 图表、CodeBlock 与 CopyButton |
| 导航 | 9 | 菜单、下拉、标签页、面包屑、步骤、锚点、命令面板 |
| 高级表单 | 5 | 级联、树形选择、异步搜索、动态表单、穿梭框 |
| 高级业务 | 6 | ProTable、ProForm、Repeatable 重复行、上传队列、权限展示、搜索表单 |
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
node tests/security-advisories.mjs          # 依赖公告静态门禁（CI 显式运行；--audit 可联网复核，发布前与每月复查）
pnpm run preview
```

公开 CI（`.github/workflows/ci.yaml`）在 Ubuntu 上以 Node 24 + pnpm 9.15.4 执行同一套安装、构建、依赖公告门禁与 `pnpm run verify`；Linux 上安装双包到示例宿主的步骤以等价 bash 命令实现（`build/clients.ps1` 内部使用 `npm.cmd`）。CI 需要 Chrome（`ubuntu-latest` 预装）运行浏览器回归，不运行微信开发者工具、真机或发布门禁。

打开 [Vue 组件中心](http://127.0.0.1:4316/#/catalog) 或 [H5 组件中心](http://127.0.0.1:4317/#/pages/catalog/Catalog)。微信开发者工具导入 apps/uni/dist/build/mp-weixin。安装失败时检查当前 Node 版本、锁文件和注册表连接。宿主单独执行 npm ci 后需要重跑 clients.ps1。

## 在自己的工程使用

推荐通过 npm 安装；也可从 [GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.3.0) 下载对应的 tgz 和 `SHA256SUMS`。下列版本号为当前已发布稳定版 v1.3.0（2026-12-30）。

```sh
# Vue 3 / PC Web
npm install @vunojs-ui/vue

# uni-app / H5 / 微信小程序
npm install @vunojs-ui/uni
```

离线安装：下载 `vunojs-ui-vue-1.3.0.tgz` / `vunojs-ui-uni-1.3.0.tgz` 与 `SHA256SUMS`，在项目根目录执行 `npm install ./vunojs-ui-vue-1.3.0.tgz`（或 uni 包）并核对摘要。**1.1.2 起公开包名由 `@vunojs/vue`、`@vunojs/uni` 迁移为 `@vunojs-ui/vue`、`@vunojs-ui/uni`**；升级需同步替换导入、样式与子路径，旧版本 1.1.1 仍可通过 GitHub Release 获取。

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

按需样式：`@vunojs-ui/vue` 与 `@vunojs-ui/uni` 均提供 `base.css`（主题 + 基础组件，不含 Moments/动效）与 `motion.css`（Moments/动效/MotionIcon）。只使用 Button、Input、Select、Table、Pagination 等基础组件时引入 `base.css` 即可；使用互动组件、`HnMotionIcon` 或 `variant="ink|pebble|leaf|tide|copy"` 等可选变体时按 `base.css` → `motion.css` 顺序引入；已有 `style.css` 接入保持不变。实测：完整 265,427 B / gzip 43,545 B，base 102,121 B / gzip 18,578 B，motion 163,305 B / gzip 25,306 B。

引入 `@vunojs-ui/vue` 根入口或任一 `@vunojs-ui/uni` 运行时组件/模块时，控制台会输出一次 `VunoJS v1.3.0 · 官网：VunoJS.com`。该标识不依赖 DOM，Vue、uni H5 与微信小程序均生效，无需额外配置；如需关闭，可在加载前加入 `<meta name="vunojs-console" content="off">` 或设置 `window.__VUNOJS_CONSOLE__ = false`（不影响使用统计开关）。

## 支持与弃用

- **支持分支**：`main` 持续开发下一 minor；**1.3.x 为当前稳定线**（已发布 v1.3.0，2026-12-30），自下一个 minor 正式发布日起至少保留 90 天，持续接收 P0/P1、安全修复与兼容补丁；**1.2.x 为上一稳定线**，自 v1.3.0 正式发布日（2026-12-30）起至少 90 天（至少至 2027-03-30，按 UTC+8 起算）继续接收 P0/P1 与安全修复；**1.1.x 维护线**按既承诺自 v1.2.0 发布日（2026-12-29）起至少至 2027-03-29 继续接收 P0/P1 与安全修复；**1.0.x 已结束常规支持**，建议升级到 1.3.x 或仍受支持的稳定线。完整窗口、UTC+8 起算与分支状态表见[贡献说明](CONTRIBUTING.md#支持周期)，安全支持与响应目标见[安全策略](SECURITY.md)。
- **弃用与破坏性版本规则**：公开 API 的改名、行为变更或移除须提前**至少 90 天**且**至少跨过一个已发布 minor** 通知；**通知版本本身与其后的第一个 minor 都不能移除旧 API**。最早移除版本为通知后的第二个 minor（例如通知于 v1.2.x，最早为 v1.4.0），且该版本发布日必须同时满足 90 天，否则顺延到再下一个 minor。**反例：v1.2.0 通知、v1.3.0 即移除不合规**，即使 v1.3.0 已晚于 90 天。补丁版本不新增/移除公共 API 或改变默认行为；1.x 稳定线上的破坏性变更只能进入满足上述窗口的 minor，新 major 按其发布说明与迁移指南承载。CHANGELOG 与对应文档给出替代写法、迁移示例、通知版本、最早移除版本和停止支持日期；安全例外与顺延规则见[贡献说明](CONTRIBUTING.md#弃用与移除)。
- **责任轮值**：每个 minor/major 发布由 `Release owner` 与 `Backup` 两名不同维护者轮值；发布记录（支持窗口、弃用/移除清单、未决风险、制品校验与回滚）与 GitHub Release 说明保留双人字段。v1.3.0 发布记录：`Release owner` 为 `@2041996029`，`Backup` 为 npm 发布账号 `vuno-js`（两名不同维护者标识；公开记录不写真实第二人姓名或联系方式，不虚构人员）。后续发布同样需填写两名不同维护者标识并同步发布说明。字段、核对方式与完整流程见[贡献说明](CONTRIBUTING.md#发布责任轮值双维护者证据)。
- **安全与依赖**：安全问题不要开公开 Issue；请按[安全策略](SECURITY.md)通过 [GitHub Security Advisories 私密报告](https://github.com/2041996029/VunoJS/security/advisories/new)提交；若该入口未启用，请在 GitHub 私下联系维护者 `@2041996029`，不要在公开 Issue/PR/Discussion 披露细节。依赖锁版本、公告归档、保留项责任与复查/升级计划见[依赖公告治理](docs/dependencies.md)；运行时使用统计的权威口径见[遥测说明](docs/telemetry.md)。

## 许可与反馈

框架自有代码和随附主题 CSS 使用 MIT。Vuno 标志保留全部权利，仅获准随项目展示。`HnIcon` 与 `HnMotionIcon` 的图标全部为 Vuno 自研原创，不依赖任何第三方图标数据；图标随 Vuno JS 源码按 MIT 提供，详见随包 `THIRD_PARTY_NOTICES.md`；其余第三方依赖遵循各自许可。

- **缺陷与功能建议**：使用[缺陷报告模板](.github/ISSUE_TEMPLATE/bug_report.yaml)或[功能建议模板](.github/ISSUE_TEMPLATE/feature_request.yaml)，附脱敏的最小复现、系统、浏览器或微信版本；不要上传账号信息、私钥、日志原件或用户照片。Pull Request 请按 [PR 模板](.github/PULL_REQUEST_TEMPLATE.md) 填写。
- **安全漏洞**：走[安全策略](SECURITY.md)的私下渠道，**不要在公开 Issue/PR/Discussion 披露细节**。
- **行为准则**：参与项目即表示同意[行为准则](CODE_OF_CONDUCT.md)；违规举报走其中的私下渠道。
- **CI**：[`.github/workflows/ci.yaml`](.github/workflows/ci.yaml) 在 `ubuntu-latest` 以 Node 24 + pnpm 9.15.4 运行 `pnpm install --frozen-lockfile` → `pnpm run build` → 在两个示例宿主安装当前双包并构建（Vue、uni H5/微信）→ `node tests/security-advisories.mjs` → `pnpm run verify`；权限仅 `contents: read`，不发布、不写回。CI 不运行微信开发者工具、真机或发布门禁，相关结果需另行记录。
- **依赖与支持**：公告与保留项见[依赖公告治理](docs/dependencies.md)；支持窗口、弃用/移除与轮值见[贡献说明](CONTRIBUTING.md)；遥测见[遥测说明](docs/telemetry.md)。
