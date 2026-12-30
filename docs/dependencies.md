# 依赖、锁版本与安全公告治理

> 适用：公开仓库 `2041996029/VunoJS` 的依赖声明、三套锁文件（`lab/pnpm-lock.yaml`、`lab/apps/uni/package-lock.json`、`lab/apps/vue/package-lock.json`）及其上游公告。  
> 状态：依赖基线沿用 **v1.2.1** 的三套锁快照；VunoJS **v1.3.0 正式版**（2026-12-30，已发布至 npm `latest`、GitHub `v1.3.0` 与生产官网）未新增依赖，沿用同一基线。  
> 本轮检查日期：**2026-12-30（Asia/Shanghai）**。审查依据：`VunoJS-Audit-20261230-v121` 的 VUNO-SEC-002。  
> 相关：[SECURITY.md](../SECURITY.md) · [CONTRIBUTING.md](../CONTRIBUTING.md) · [遥测与计量口径](telemetry.md) · [行为准则](../CODE_OF_CONDUCT.md)

本文是依赖公告归档、可达性判断、责任角色、复查频率与升级计划的**权威说明**。原始审计 JSON、安装/构建/测试日志与锁文件快照归档在维护工作区 `VunoJS-Remediation-20261230/evidence/deps/`（不随公开仓库导出）；公开仓库只需保留本文与静态门禁 `lab/tests/security-advisories.mjs`。

## 1. 结论摘要（2026-12-30）

三套锁的边界不同，不能把 `npm audit` 的包级条目直接当作“浏览器运行时漏洞”：

| 锁 | 用途 | 检查前 | 本轮处置后 | 结论 |
| --- | --- | --- | --- | --- |
| `lab/pnpm-lock.yaml` | lab 构建、类型、测试工具链（`devDependencies`，不进入发布包） | 4 个独立公告：1 high、3 moderate | 2 个独立公告：1 high、1 moderate | `minimatch` 2 项已修复；`phin`（automator 图像依赖）与 `@vue/server-renderer`（Vue 3.4.21 工具链/可选 SSR）保留并分级。 |
| `lab/apps/vue/package-lock.json` | 普通 Vue 3 示例宿主（Vue 3.5.46，模拟外部安装） | 0 条 | 0 条 | 无公告；`vue` 与 `@vue/server-renderer` 由宿主提供，不在发布包内。 |
| `lab/apps/uni/package-lock.json` | uni-app H5 / 微信示例宿主（DCloud `3.0.0-5030420261029002` + Vue 3.4.21，模拟外部安装） | 40 个包级条目（21 high、9 moderate、10 low；16 个叶包 + 24 个祖先累计）；37 个独立 GHSA | 21 个包级条目（8 high、13 moderate；3 个叶包 + 18 个祖先累计）；4 个独立 GHSA | 33 个独立公告已修复退出命中范围；4 个保留项全部为构建/自动化工具链或条件性 SSR，不进入 `@vunojs-ui/*` 发布包，逐项给出责任、范围与计划。 |

- 合并 lab 与 uni 的独立公告（`phin`、`@vue/server-renderer` 两边共享）：**39 个独立 GHSA，35 个已修复退出命中范围，4 个保留**。
- 保留的 4 个独立公告：`GHSA-x565-32qp-m3vf`（phin）、`GHSA-g2v6-rqmx-r4w6`（@vue/server-renderer）、`GHSA-x8qp-wqqm-57ph` 与 `GHSA-8rc2-428q-7ww3`（@intlify/core-base，构建期 i18n 工具链）。
- 计数说明：`npm audit` 的 `metadata.vulnerabilities` 与包级条目包含传递祖先累计（例如 `@dcloudio/uni-cli-shared` 因间接依赖被计入）；本文同时给出**独立公告**与**包级条目**两种口径，避免把祖先重复计数当作独立漏洞数量。

### 1.1 发布包边界（重要）

- `@vunojs-ui/vue`、`@vunojs-ui/uni` 的 tgz 清单**不包含 `node_modules`**，`dependencies` 为空，只在 `peerDependencies` 声明 `vue: ^3.4.21`；Vue、uni-app、DCloud 工具链、Vite、PostCSS 等全部由宿主工程安装。**浏览器运行时包不包含构建工具链公告，也不打包 Vue。**
- **Vue 3.4.21 的 `@vue/server-renderer` 仅用于 SSR 渲染与编译/类型工具链**；VunoJS 的组件与发布包不调用 SSR 渲染，`@vunojs-ui/*` 自身不打包 Vue。普通浏览器客户端渲染走 DOM 的 `setAttribute` 路径，不受该 SSR 公告影响；只有宿主自行部署 Vue 3.4.21 服务端渲染时才需要按下方保留项升级。
- lab 的 `devDependencies` 只用于构建/类型/测试；`apps/vue`、`apps/uni` 是独立 npm 宿主，用来模拟外部消费工程。uni 宿主的公告属于 DCloud 构建工具链或其自动化工具，不是 `@vunojs-ui/uni` 发布包的依赖。
- 已核实的构建产物边界（2026-12-30，见 `evidence/deps/reachability.log`）：当前 1.2.1 `apps/uni/dist/build/h5`（49 个 JS）与 `apps/uni/dist/build/mp-weixin`（265 个 JS）中检索 `ssrRenderAttrs`、`ssrRenderDynamicAttr`、`@vue/server-renderer`、`createCoreContext`、`@intlify`、`followRedirects`、`phin` 均 **0 命中**；`lab/dist/vue` 亦 0 命中；双包 tgz 只含 `package/package.json` 一个与依赖清单相关的文件，无 `node_modules`。

## 2. 判定口径与可达性分级

| 级别 | 含义 | 典型位置 |
| --- | --- | --- |
| **A 浏览器运行时** | 会随宿主页面在浏览器执行、可被外部输入触达的代码 | `@vunojs-ui/vue` 运行时、示例站点运行时代码 |
| **B H5 / 微信构建产物** | 被编译进 H5 或微信小程序产物、可能在客户端运行的代码 | `apps/uni/dist/build/h5`、`dist/build/mp-weixin` |
| **C 构建/类型/测试工具链** | 只在安装、编译、类型检查、测试时执行，不进入产物 | Vite、PostCSS、Babel、`vue-tsc`、`@intlify/*`、Express 开发服务器、ws、adm-zip |
| **D 条件性 SSR** | 只有宿主启用 Vue 服务端渲染才可达；客户端 DOM 路径不受影响 | `@vue/server-renderer` 的 `ssrRenderAttrs()` |
| **E 自动化/开发者工具** | 只在微信自动化、截图或开发者工具链路使用，不参与正常 H5/微信生产构建 | `miniprogram-automator` → `jimp` → `phin`；`@dcloudio/uni-mp-weixin` → `jimp` → `phin` |

处置规则：

1. 能通过**锁内安全版本**（同主版本补丁/小版本，或经构建与回归验证的受控 override）消除的公告，必须更新锁并退出命中范围；已修复项进入静态门禁，禁止回退到受影响版本。
2. 涉及 DCloud 支持组合、Vue 运行时一致性，或上游包 API 不兼容（如 `phin` 3 与 Jimp 的 callback）时，**不得**用 `npm audit fix --force`、跨主版本盲升或 `@vue/server-renderer` 单独 override 制造“表面修复”；保留项必须给出可达性、责任角色、范围、复查频率与升级计划。
3. 每次发布前与每月首个工作日复查；新公告、DCloud 支持组合变化、锁或依赖声明变化都会触发复查。

## 3. 本轮依赖与锁改动

### 3.1 lab（`lab/package.json` + `lab/pnpm-lock.yaml`）

- `pnpm.overrides` 新增 `minimatch: "11.0.31"`（原锁 `9.0.9`，来自 `vue-tsc@2.2.10 → @vue/language-core@2.2.10 → minimatch`；仅开发/类型检查工具链）。
- 锁内变更仅涉及 `minimatch` 及其传递依赖 `brace-expansion`、`balanced-match`、`@isaacs/nonrecursive-glob-match`；未升级无关依赖，未改 workspace 覆盖范围与锁格式（`lockfileVersion: '9.0'`）。`minimatch@11.0.31` 要求 Node 20 或 ≥22；项目 Node 要求为 22+，CI 使用 Node 24。
- 未改动 `phin`：Jimp 0.6.8 / 0.10.3 以 `phin(options, callback)` 回调方式调用，而 `phin@3.7.1` 是只返回 Promise 的 `async` 函数、忽略回调；直接 override 会破坏 Jimp 请求路径，属于**不可安全 override**。见保留项 R1。
- 未改动 `@vue/server-renderer` / `vue@3.4.21`：由 Vue 版本一致性与编译工具链决定，单改 server-renderer 会偏离 Vue 3.4.21 组合。见保留项 R2。

### 3.2 apps/uni（`lab/apps/uni/package.json` + `lab/apps/uni/package-lock.json`）

在 `overrides` 中把 DCloud 精确 pin 的传递依赖提升到同一主版本内已验证的安全或补丁版本（保留 DCloud 自身版本 pin 不变）：

| 包 | 修复前 | 修复后 | 说明 |
| --- | --- | --- | --- |
| `@babel/core` | 7.25.2 | 7.29.21 | 7.x 内升级；@babel 生态兼容，构建通过。 |
| `adm-zip` | 0.5.16 | 0.6.3 | 0.6.1+ 修复全部命中公告；`uni-cli-shared` 压缩/解压路径，构建通过。 |
| `body-parser` | 1.20.3 | 1.20.9 | Express 4.20.0 开发服务器；同一 1.20.x 线。 |
| `cookie` | 0.6.0 | 0.7.2 | Express 4.20.0；0.7.x 修复。 |
| `esbuild` | 0.20.2 | 0.25.12 | 与 Vite 已使用的版本对齐；`uni-cli-shared` 与 Vite 共用。 |
| `path-to-regexp` | 0.1.10 | 0.1.13 | Express 4.20.0；0.1.x 补丁。 |
| `postcss` | 8.5.6（`uni-nvue-styler` 嵌套） | 8.5.34 | 与根 `postcss` 已用版本对齐并去重。 |
| `postcss-selector-parser` | 6.1.2 | 6.1.6 | 同一 6.x 线的补丁修复；`postcss-modules-*` 已用 7.2.1。 |
| `qs` | 6.11.0 / 6.13.0 | 6.17.2 | Express / body-parser；6.x 内升级。 |
| `send` | 0.18.0（`serve-static` 嵌套） | 0.19.2 | `serve-static` 1.16.0；0.19.x 修复。 |
| `source-map-js` | 1.2.1 | 1.3.0 | 与树内已有的 1.3.0 对齐。 |
| `ws` | 8.18.0 | 8.23.4 | `@dcloudio/uni-mp-weixin`；8.x 内升级。 |
| `@intlify/core-base` | 9.1.9 | 9.1.11 | 9.1.x 补丁，修复 `GHSA-p2ph-7g93-hw3m`；其它 `@intlify/*` 由 npm 解析到 9.1.10。 |
| `@intlify/message-resolver` | 9.1.9 | 9.1.11 | 9.1.x 补丁，修复 `GHSA-p2ph-7g93-hw3m`。 |

- 保持 DCloud 版本 pin `3.0.0-5030420261029002`、`vue@3.4.21`、`vite@6.4.6`、`rollup@4.71.1`、`jpeg-js@0.4.4` 不变；未升级到 Vue 3.5.x，也未使用 `npm audit fix --force`。
- 这些 override 超出 DCloud 精确 pin 的声明范围，属于维护者守卫；必须在每次发布前用 `npm ci` + H5/微信编译 + 关键回归复核（本轮已验证，见第 7 节）。若上游支持组合变化，优先按 DCloud 官方支持组合升级后移除不再需要的 override。
- 未改动 `phin` 与 `@vue/server-renderer`（见保留项 R1、R2），未尝试 `@intlify/*` 跨主版本（9→11）升级（见保留项 R3、R4）。

### 3.3 apps/vue（`lab/apps/vue/package-lock.json`）

- 无改动、0 条公告；`vue@3.5.46` 与 `@vue/server-renderer` 均为示例宿主自身依赖，不来自 VunoJS 发布包。

## 4. 公告归档表

> 公告 ID 链接到 GitHub Advisory。`修复下限` 按公告受影响范围推导（例如 `<=7.29.0` → `>=7.29.1`）；实际锁定版本见“包（修复前 → 修复后）”。本轮所有已修复项的处置均为“已修复（override/锁更新）”，责任人角色为**构建发布负责人**（发布时由 `Backup` 复核），复查频率为**每次发布前 + 每月首个工作日**；后续升级计划为“锁定在安全范围，随补丁/小版本或 DCloud 支持组合变化复核，不得回退到受影响范围”，表中不再逐行重复。保留项见 4.2，逐项写明可达性、责任、范围与计划。

### 4.1 已修复（本轮退出命中范围）

| 公告 ID | 包（修复前 → 修复后） | 严重度 | 受影响范围 | 修复下限 | 命中锁与依赖链 | 可达性 | 处置 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | `minimatch` 9.0.9 → 11.0.31 | moderate | `>=7.0.0 <11.0.1` | `>=11.0.1` | `lab/pnpm-lock.yaml`：`vue-tsc` → `@vue/language-core` → `minimatch` | C 类型检查工具链（devDependency） | 已修复 |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | `minimatch` 9.0.9 → 11.0.31 | moderate | `>=7.4.0 <=11.0.7` | `>=11.0.8` | 同上 | C 类型检查工具链（devDependency） | 已修复 |
| [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) | `@babel/core` 7.25.2 → 7.29.21 | low | `<=7.29.0` | `>=7.29.1` | `apps/uni`：`@dcloudio/uni-cli-shared`、`@dcloudio/vite-plugin-uni`、`@vitejs/plugin-*` → `@babel/core` | C 构建工具链 | 已修复 |
| [GHSA-p2ph-7g93-hw3m](https://github.com/advisories/GHSA-p2ph-7g93-hw3m) | `@intlify/core-base` 9.1.9 → 9.1.11 | high | `>=9.1.0 <9.1.11` | `>=9.1.11` | `apps/uni`：`@dcloudio/uni-cli-shared` → `@intlify/core-base` | C 编译期 i18n 工具链 | 已修复 |
| [GHSA-p2ph-7g93-hw3m](https://github.com/advisories/GHSA-p2ph-7g93-hw3m) | `@intlify/message-resolver` 9.1.9 → 9.1.11 | high | `>=9.1.0 <9.1.11` | `>=9.1.11` | `apps/uni`：`@intlify/core-base` / `message-compiler` / `runtime` / `vue-devtools` → `@intlify/message-resolver` | C 编译期 i18n 工具链 | 已修复 |
| [GHSA-vwc7-r8mq-g2x9](https://github.com/advisories/GHSA-vwc7-r8mq-g2x9) | `adm-zip` 0.5.16 → 0.6.3 | moderate | `>=0.5.9 <=0.6.0` | `>0.6.0` | `apps/uni`：`@dcloudio/uni-cli-shared` → `adm-zip` | C 构建工具链 | 已修复 |
| [GHSA-7q85-xj36-vmfc](https://github.com/advisories/GHSA-7q85-xj36-vmfc) | `adm-zip` 0.5.16 → 0.6.3 | high | `<0.6.1` | `>=0.6.1` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-rcw4-f5rp-g42v](https://github.com/advisories/GHSA-rcw4-f5rp-g42v) | `adm-zip` 0.5.16 → 0.6.3 | high | `<=0.6.0` | `>=0.6.1` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-j5f4-cc29-5x44](https://github.com/advisories/GHSA-j5f4-cc29-5x44) | `adm-zip` 0.5.16 → 0.6.3 | high | `<=0.6.0` | `>=0.6.1` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-p634-w6r4-rjp2](https://github.com/advisories/GHSA-p634-w6r4-rjp2) | `adm-zip` 0.5.16 → 0.6.3 | moderate | `<=0.6.0` | `>=0.6.1` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-c6fg-446q-cg94](https://github.com/advisories/GHSA-c6fg-446q-cg94) | `adm-zip` 0.5.16 → 0.6.3 | moderate | `<=0.6.0` | `>=0.6.1` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-8238-w5pm-2374](https://github.com/advisories/GHSA-8238-w5pm-2374) | `adm-zip` 0.5.16 → 0.6.3 | high | `<=0.6.0` | `>=0.6.1` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-xcpc-8h2w-3j85](https://github.com/advisories/GHSA-xcpc-8h2w-3j85) | `adm-zip` 0.5.16 → 0.6.3 | high | `<0.6.0` | `>=0.6.0` | 同上 | C 构建工具链 | 已修复 |
| [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6) | `body-parser` 1.20.3 → 1.20.9 | low | `<1.20.6` | `>=1.20.6` | `apps/uni`：`@dcloudio/vite-plugin-uni` → `express` → `body-parser` | C 开发服务器/构建工具链 | 已修复 |
| [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828) | `body-parser` 1.20.3 → 1.20.9 | high | `<1.20.9` | `>=1.20.9` | 同上 | C 开发服务器/构建工具链 | 已修复 |
| [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) | `cookie` 0.6.0 → 0.7.2 | low | `<0.7.0` | `>=0.7.0` | `apps/uni`：`@dcloudio/vite-plugin-uni` → `express` → `cookie` | C 开发服务器工具链 | 已修复 |
| [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) | `esbuild` 0.20.2 → 0.25.12 | moderate | `<=0.24.2` | `>=0.25.0` | `apps/uni`：`@dcloudio/uni-cli-shared` → `esbuild`；`vite` → `esbuild` | C 构建工具链 | 已修复 |
| [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w) | `path-to-regexp` 0.1.10 → 0.1.13 | high | `<0.1.12` | `>=0.1.12` | `apps/uni`：`@dcloudio/vite-plugin-uni` → `express` → `path-to-regexp` | C 开发服务器工具链 | 已修复 |
| [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) | `path-to-regexp` 0.1.10 → 0.1.13 | high | `<0.1.13` | `>=0.1.13` | 同上 | C 开发服务器工具链 | 已修复 |
| [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) | `postcss` 8.5.6 → 8.5.34 | moderate | `<8.5.10` | `>=8.5.10` | `apps/uni`：`@dcloudio/uni-nvue-styler` → `postcss` | C 构建/样式工具链 | 已修复 |
| [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) | `postcss` 8.5.6 → 8.5.34 | high | `<=8.5.11` | `>=8.5.12` | 同上 | C 构建/样式工具链 | 已修复 |
| [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) | `postcss` 8.5.6 → 8.5.34 | moderate | `<=8.5.22` | `>=8.5.23` | 同上 | C 构建/样式工具链 | 已修复 |
| [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) | `postcss` 8.5.6 → 8.5.34 | high | `<=8.5.17` | `>=8.5.18` | 同上 | C 构建/样式工具链 | 已修复 |
| [GHSA-w9m9-85wc-3x92](https://github.com/advisories/GHSA-w9m9-85wc-3x92) | `postcss-selector-parser` 6.1.2 → 6.1.6 | low | `>=6.1.0 <6.1.3` | `>=6.1.3` | `apps/uni`：`@dcloudio/uni-cli-shared`（`postcss-modules`）/ `@dcloudio/uni-h5` → `postcss-selector-parser` | C 构建/样式工具链 | 已修复 |
| [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) | `postcss-selector-parser` 6.1.2 → 6.1.6 | moderate | `<6.1.5` | `>=6.1.5` | 同上 | C 构建/样式工具链 | 已修复 |
| [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738) | `postcss-selector-parser` 6.1.2 → 6.1.6 | moderate | `>=4.0.0-rc.0 <6.1.6` | `>=6.1.6` | 同上 | C 构建/样式工具链 | 已修复 |
| [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883) | `qs` 6.11.0 / 6.13.0 → 6.17.2 | low | `>=6.7.0 <=6.14.1` | `>=6.14.2` | `apps/uni`：`@dcloudio/vite-plugin-uni` → `express` / `body-parser` → `qs` | C 开发服务器工具链 | 已修复 |
| [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) | `qs` 6.11.0 / 6.13.0 → 6.17.2 | moderate | `<6.14.1` | `>=6.14.1` | 同上 | C 开发服务器工具链 | 已修复 |
| [GHSA-q8mj-m7cp-5q26](https://github.com/advisories/GHSA-q8mj-m7cp-5q26) | `qs` 6.11.0 / 6.13.0 → 6.17.2 | moderate | `>=6.11.1 <=6.15.1` | `>=6.15.2` | 同上 | C 开发服务器工具链 | 已修复 |
| [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) | `qs` 6.11.0 / 6.13.0 → 6.17.2 | moderate | `>=2.2.5 <6.16.0` | `>=6.16.0` | 同上 | C 开发服务器工具链 | 已修复 |
| [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) | `qs` 6.11.0 / 6.13.0 → 6.17.2 | moderate | `>=6.7.0 <=6.16.0` | `>=6.16.1` | 同上 | C 开发服务器工具链 | 已修复 |
| [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) | `send` 0.18.0 → 0.19.2 | low | `<0.19.0` | `>=0.19.0` | `apps/uni`：`@dcloudio/vite-plugin-uni` → `express` → `serve-static` → `send` | C 开发服务器工具链 | 已修复 |
| [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) | `source-map-js` 1.2.1 → 1.3.0 | high | `>=1.0.0 <1.2.2` | `>=1.2.2` | `apps/uni`：`@dcloudio/uni-cli-shared`、`@vue/compiler-*`、`vite`/`postcss` → `source-map-js` | C 构建工具链 | 已修复 |
| [GHSA-58qx-3vcg-4xpx](https://github.com/advisories/GHSA-58qx-3vcg-4xpx) | `ws` 8.18.0 → 8.23.4 | moderate | `>=8.0.0 <8.20.1` | `>=8.20.1` | `apps/uni`：`@dcloudio/uni-mp-weixin` → `ws` | C/E 编译与自动化工具链 | 已修复 |
| [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p) | `ws` 8.18.0 → 8.23.4 | high | `>=8.0.0 <8.21.0` | `>=8.21.0` | 同上 | C/E 编译与自动化工具链 | 已修复 |
| [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) | `ws` 8.18.0 → 8.23.4 | high | `<8.23.0` | `>=8.23.0` | 同上 | C/E 编译与自动化工具链 | 已修复 |

### 4.2 保留项（未解决风险，逐项责任、范围与计划）

| 公告 ID | 包与锁内版本 | 严重度 | 受影响范围 → 修复下限 | 命中锁 / 宿主 | 可达性判断 | 责任人角色 | 复查频率 | 升级计划与范围 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [GHSA-x565-32qp-m3vf](https://github.com/advisories/GHSA-x565-32qp-m3vf) | `phin` 2.9.3（`load-bmfont` 使用 3.7.1，不受影响） | moderate | `<3.7.1` → `>=3.7.1` | `lab/pnpm-lock.yaml`：`miniprogram-automator` → `jimp@0.6.8` → `@jimp/core` → `phin`；`apps/uni`：`@dcloudio/uni-mp-weixin` → `jimp@0.10.3` → `@jimp/core` → `phin` | **E 自动化/开发者工具**：只在微信自动化/图像处理链路使用，不进入 H5/微信生产产物与 `@vunojs-ui/*` 发布包；公告前提是 `followRedirects` 下把含敏感头的请求重定向到不可信地址，Jimp 的本地图像处理不向不可信远程地址发送敏感头。**不可安全 override 的原因**：Jimp 0.6.8/0.10.3 以 `phin(options, callback)` 回调方式调用，`phin@3.7.1` 是 `async (opts)`（返回 Promise、忽略 callback），强制 override 会破坏 Jimp 请求路径（源码已核对）。 | 责任人：构建发布负责人；范围：lab 的 `miniprogram-automator` 验证链与 uni 宿主的微信自动化/开发工具链，不含发布运行时；复核：备份负责人复查 | 复查频率：每次发布前 + 每月首个工作日；`miniprogram-automator`、Jimp 或 DCloud 更新触发 | 升级计划：跟踪 Jimp 移除 `phin@2.x`（或对 `phin@3` 回调兼容）的新版本，或 DCloud 更新 `uni-mp-weixin` 的 Jimp/自动化实现，或把自动化工具迁移到不依赖 `phin@2` 的版本；在隔离锁升级后验证 `pnpm run build`、`./build/clients.ps1`、H5/微信编译与 `verify:wx`（需微信开发者工具），通过后移除 override/保留项并更新本表。在此之前不向 Jimp 传入不可信远程地址，自动化网络环境限制出口。 |
| [GHSA-g2v6-rqmx-r4w6](https://github.com/advisories/GHSA-g2v6-rqmx-r4w6) | `@vue/server-renderer` 3.4.21 | high | `<3.5.42` → `>=3.5.42` | `lab/pnpm-lock.yaml`：`vue@3.4.21`、`@vitejs/plugin-vue` → `vue` → `@vue/server-renderer`；`apps/uni`：`vue@3.4.21` → `@vue/server-renderer`（DCloud 组合固定 Vue 3.4.21） | **D 条件性 SSR + C 构建工具链**：公告只影响 SSR 的 `ssrRenderAttrs()` 属性名黑名单（缺少 CR）；Vue 客户端渲染走 DOM `setAttribute` 路径，不受影响。VunoJS 发布包不打包 Vue、不调用 SSR 渲染；H5/微信产物中无 `ssrRenderAttrs` 标记（0 命中）；仅当宿主自行用 Vue 3.4.21 做服务端渲染并绑定不可信属性名对象时可达。`apps/vue` 示例宿主使用 Vue 3.5.46，`@vue/server-renderer` 已在修复范围。 | 责任人：构建发布负责人（安全复核人复核）；范围：Vue 3.4.21 宿主组合的 SSR 场景；VunoJS 组件与发布包不受影响；复核：备份负责人复查 | 复查频率：每次发布前 + 每月首个工作日；Vue 安全公告、DCloud 支持组合变化触发 | 升级计划：等待/评估 DCloud 发布支持 Vue ≥3.5.42 的 `@dcloudio/*` 组合（或 Vue 3.4 维护分支的上游修复），在隔离副本把 `vue` 与 `@vue/server-renderer` 成对升级并验证 uni H5/微信编译、Vue 样例（3.5.46）与关键回归；不得只 override `@vue/server-renderer` 而保留 Vue 3.4.21。对自行部署 SSR 的用户：升级宿主到 Vue ≥3.5.42 的组合，或对动态属性名对象做白名单校验；VunoJS 不提供 SSR 运行时。 |
| [GHSA-x8qp-wqqm-57ph](https://github.com/advisories/GHSA-x8qp-wqqm-57ph) | `@intlify/core-base` 9.1.11 | moderate | `>=9.0.0 <9.14.5` → `>=9.14.5` | `apps/uni`：`@dcloudio/uni-cli-shared` → `@intlify/core-base`（DCloud 精确 pin 的编译期 i18n 工具链） | **C 构建工具链**：只在 uni 编译期消息编译/i18n 处理使用；`npm ls` 确认仅位于 `@dcloudio/uni-cli-shared` 之下；H5（49 JS）与 mp-weixin（265 JS）产物无 `@intlify`/`createCoreContext` 命中；不进入浏览器运行时或发布包。 | 责任人：构建发布负责人；范围：uni 宿主编译期 i18n 工具链；复核：备份负责人复查 | 复查频率：每次发布前 + 每月首个工作日；DCloud 支持组合变化触发 | 升级计划：本轮已把 9.1.9 补丁升至 9.1.11（修复 high 的 `GHSA-p2ph-7g93-hw3m`）；`GHSA-x8qp-wqqm-57ph` 需 `@intlify/core-base >=9.14.5`，`GHSA-8rc2-428q-7ww3` 需 `>=11.4.14`。不直接在 DCloud 9.1.x 固定组合上跨主版本 override；等待 DCloud 更新 `uni-cli-shared` 的 intlify 版本（或确认 9.14.5 同主版本组合可兼容后，在隔离锁整体对齐 `@intlify/*`）再升级，验证 `npm ci`、H5/微信编译、i18n 消息编译用例与 `verify` 后移除保留项。 |
| [GHSA-8rc2-428q-7ww3](https://github.com/advisories/GHSA-8rc2-428q-7ww3) | `@intlify/core-base` 9.1.11 | low | `>=9.0.0-beta.12 <11.4.14` → `>=11.4.14` | 同上 | **C 构建工具链**：同 R3，仅编译期 i18n；不进入 H5/微信产物与发布包。 | 责任人：构建发布负责人；范围：uni 宿主编译期 i18n 工具链；复核：备份负责人复查 | 复查频率：每次发布前 + 每月首个工作日；DCloud 支持组合变化触发 | 升级计划：与 R3 合并处理；低危，随 DCloud 升级 `@intlify/core-base` 到 `>=11.4.14`（或上游确认的最小修复版本）后退出命中范围；在此之前按构建期可达性接受残余风险，并在每次发布前复核上游状态。 |

> 保留项的共同残余风险说明：这些公告均不在 `@vunojs-ui/vue` / `@vunojs-ui/uni` 的 tgz 依赖或运行时调用路径内；若未来 VunoJS 自身代码开始调用 SSR（`ssrRenderAttrs`）、让 Jimp 拉取不可信远程 URL，或在浏览器产物中打包 `@intlify/*`，必须立即把对应项升级为 A/B 级阻塞项并停止发布，直到修复或给出已验证的缓解。

## 5. DCloud / Vue 支持组合

- 当前 uni 示例支持组合（本轮已验证）：`@dcloudio/uni-app`、`@dcloudio/uni-components`、`@dcloudio/uni-h5`、`@dcloudio/uni-mp-weixin`、`@dcloudio/uni-cli-shared`、`@dcloudio/vite-plugin-uni` 均为 `3.0.0-5030420261029002`；Vue `3.4.21`；`vite` 6.4.6、`rollup` 4.71.1（后两者为既有 override，详见 `tests/security-wx.mjs` 守卫）；本轮的传递依赖 override 见 3.2。
- 普通 Vue 示例宿主：`vue@3.5.46`、`vite@6.4.6`、`@vitejs/plugin-vue@5.2.4`；0 条公告。
- 变更规则：DCloud 版本 pin、Vue 版本或 `@vue/server-renderer` 不能通过 `npm audit fix --force` 或单独 override 自动升级；任何支持组合变更需在隔离锁验证 `npm ci`、`pnpm run build`、`./build/clients.ps1`（Vue 与 uni H5/mp-weixin）、`node tests/security-wx.mjs`、`node tests/contract.mjs`、`node tests/registry.mjs --weixin`，并更新本文与 CHANGELOG。
- 上游升级触发：当 DCloud 发布包含 Vue ≥3.5.42 或已修复 `@intlify/*` 的组合时，按 [CONTRIBUTING.md](../CONTRIBUTING.md) 的验证矩阵在隔离副本评估；通过后同轮移除不再需要的 override，并重新运行实时审计。

## 6. 复查节奏与触发条件

- **每次发布前**（候选导出、正式 tag/Release、npm 发布之前）：运行静态门禁 `node tests/security-advisories.mjs` 与实时审计（见第 7 节命令），核对三套锁、保留项、上游公告与 DCloud 支持组合；结果写入发布记录与验收证据。
- **每月首个工作日**（Asia/Shanghai）：即使没有发布，也复查三套锁的实时公告、保留项上游状态与 DCloud 支持组合；更新本文“最近检查记录”与归档 JSON。
- **触发式复查**：任何新 GHSA/CVE 命中三套锁或 `@vunojs-ui/*` 运行路径；三套锁或 overrides 变化；DCloud/uni-app/Vue 支持组合变化；发布包新增运行期依赖或开始打包 Vue/SSR/intlify 等此前不存在的模块；Jimp、`miniprogram-automator` 或微信自动化链路发生变化；保留项上游发布修复版本。
- **责任角色**：构建发布负责人（维护锁、overrides、审计归档与本文）；发布备份负责人（独立复核审计结果、锁一致性与保留项计划，发布记录 `Release owner`/`Backup` 双人轮值见 CONTRIBUTING）；涉及运行时可达性变化时由组件/运行时负责人共同评估并阻塞发布。
- **门禁**：`lab/tests/security-advisories.mjs` 默认静态模式（无需网络）在公开 CI 中显式运行，并由维护者接入 `pnpm run verify`（以接线后的脚本为准）；`--audit` 实时模式在 CI 的 `workflow_dispatch` 与发布前手工执行。实时审计依赖 npm registry 网络；网络不可用时如实记录为“未执行”，不能以静态通过代替实时结果。

## 7. 最近检查记录（2026-12-30）

环境：Windows，Node.js v24.19.0、pnpm 9.15.4、npm 11.17.0；registry 可访问（`npm audit` / `pnpm audit` 实时执行）。原始 JSON 与日志归档在 `VunoJS-Remediation-20261230/evidence/deps/`。

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| lab 实时审计（修复前） | `cd lab && pnpm audit --json` | 4 个独立公告：`phin` moderate、`@vue/server-renderer` high、`minimatch` 2 个 moderate（归档 `audit-lab-before.json`） |
| 普通 Vue 宿主审计 | `cd lab/apps/vue && npm audit --json --package-lock-only --ignore-scripts` | 0 条（归档 `audit-vue-before.json`） |
| uni 宿主审计（修复前） | `cd lab/apps/uni && npm audit --json --package-lock-only --ignore-scripts` | 40 个包级条目：21 high、9 moderate、10 low，16 个叶包 + 24 个祖先（归档 `audit-uni-before.json`） |
| lab 锁更新与安装 | `cd lab && pnpm install`（更新 `minimatch`）→ `pnpm install --frozen-lockfile` | 成功；锁仅 `minimatch` 与其 3 个传递依赖变化 |
| uni 锁更新与安装 | `cd lab/apps/uni && npm install --package-lock-only --ignore-scripts` | 成功；`overrides` 见 3.2 |
| lab 构建 | `cd lab && pnpm run build` | 成功（registry 117、vue-tsc、pack、example、ledger、site-source；日志 `lab-build-after-override.log`） |
| 双宿主干净安装与构建 | `powershell -NoProfile -ExecutionPolicy Bypass -File .\\build\\clients.ps1` | 成功（Vue build；uni build:h5、build:mp-weixin 均 `DONE Build complete`；日志 `clients-after-intlify.log`） |
| 关键回归 | `node tests/security-wx.mjs`、`node tests/contract.mjs`、`node tests/registry.mjs --weixin`、`node tests/mp-logic.cjs`、`node tests/brand-console.mjs`、`node tests/style-budget.mjs --dist` | 全部 exit 0（2026-12-30；其中 security-wx 为 lab+apps vite 6.4.6/rollup 守卫；mp-logic 使用模拟事件桥，不等同微信运行） |
| lab 实时审计（修复后） | `cd lab && pnpm audit --json` | 2 个独立公告：`phin` moderate、`@vue/server-renderer` high（归档 `audit-lab-after.json`） |
| uni 实时审计（修复后，锁与已安装树） | `cd lab/apps/uni && npm audit --json --ignore-scripts` | 21 个包级条目：8 high、13 moderate；3 个叶包（`@intlify/core-base`、`@vue/server-renderer`、`phin`）；4 个独立公告（归档 `audit-uni-after-installed.json`） |
| 可达性静态核对 | 检索 H5/微信/`dist/vue` 产物与 tgz 清单、`npm ls` 依赖链 | 无 `ssrRenderAttrs`/`@intlify`/`phin` 等标记；tgz 无 `node_modules`、`dependencies` 为空（归档 `reachability.log`） |
| 静态门禁 | `node tests/security-advisories.mjs` | 通过（见脚本输出；由 lead 接入 verify） |

**未验证 / 边界**：未运行微信开发者工具与真机；未验证真实 SSR 部署（未部署 Vue 3.4.21 SSR）；未做 DCloud 多版本组合矩阵或上游利用测试；未执行 `npm audit fix --force` 或改变 DCloud/Vue 支持组合。已修复项的结论来自实时审计退出命中范围 + 锁内版本 + 构建/回归通过；保留项的结论来自依赖链、源码调用方式、产物检索与公告可达性分析，不等同于对所有可能的运行时组合都不可达。

## 8. 变更记录

| 日期 | 变更 |
| --- | --- |
| 2026-12-30 | 建立首版：三套锁审计归档；lab `minimatch` 11.0.31；uni 新增 12 项传递依赖安全 override 与 `@intlify/core-base`、`@intlify/message-resolver` 2 项补丁 override（共 14 项）；35/39 独立公告退出命中范围；4 个保留项分级、责任与计划；新增 `tests/security-advisories.mjs` 门禁与复查节奏。 |
