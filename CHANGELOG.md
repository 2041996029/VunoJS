# Vuno JS 版本记录

## 1.3.0（2026-12-30）

> **Vuno JS 1.3.0 次版本正式版（2026-12-30 发布）**：已发布至 npm（`@vunojs-ui/vue@1.3.0`、`@vunojs-ui/uni@1.3.0`）、[GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.3.0)、main/标签与 [GitHub Pages](https://2041996029.github.io/VunoJS/) / 生产官网 vunojs.com。按 VUNOJS_GAP_LIST 的 VUNO-01 至 VUNO-20 补齐 VunoJS 组件侧能力：新增 7 个组件、9 个回归脚本与 9 个样式分片，组件 117→**124**、文档 **133**、模板 **8**；控制台标识更新为 `VunoJS v1.3.0 · 官网：VunoJS.com`，使用统计上报版本 `1.3.0`。LiteWAF 接入层 INT-01 至 INT-08 与 GeoIP 世界地图不在本轮范围。全部变更按兼容新增处理，无已知破坏性变更；旧 API 与默认行为保留。

### 新增

- **输入语义**：`HnInput` 支持 `type`（password 显隐）、`name/id/autocomplete/inputmode/autofocus/readonly`，`limit` 不再默认 64；`HnTextarea`/`HnInputNumber` 补字段态与 aria 关联；`useField` 的 label/hint/error 语义分离；`HnOtpInput` 补 `one-time-code`。
- **复杂表单与重复行**：`FieldSpec` 类型化字段、对象 options、分组/折叠/两列、默认值/谓词/校验；`HnDynamicForm` 渲染对应控件与静态 `#field` 插槽；`HnProForm` 自定义文案/取消/actions/serverErrors/结构化校验回填；新增 `HnRepeatable`。
- **表格与分页**：`HnTable` 列宽/对齐/排序/行点击/键盘激活/加载错误空态/固定表头/dense/stack-scroll，`showActions=false` 可关闭操作列；`HnProTable` 插槽与游标模式；`HnPagination` 游标模式。
- **可视化**：新增离线 `HnSparkline`、`HnAreaChart`、`HnDonut`、`HnBarRank`；GeoIP 地图留在接入层。
- **浮层/反馈/选择/壳层**：Dialog size/beforeClose/异步确认/footer/关闭按钮，Drawer size/footer，Popconfirm 富内容与异步，Toast 位置/action/queue，`--hn-z-*`；Empty/Result/Skeleton/Statistic/Progress/Descriptions/Tabs 扩展；Select/Checkbox/Radio 对象 options 与数值/布尔值，单布尔/indeterminate/checkAll，Segmented 对象 options/badge，Tag/Alert tone，Menu badge/href、Sidebar 插槽、Breadcrumb 对象项，DatePicker presets。
- **文件/图标/代码**：`HnUpload` 可选择省略 choose 并用 H5 原生 picker（只返回元数据）；`icon-registry` 注册 API 与安全校验；`HnCodeBlock`、`HnCopyButton`。
- **主题与开关**：公开 `--hn-*` 契约与 `.hx-compact`；控制台标识可用 meta/`__VUNOJS_CONSOLE__` 关闭（默认仍开启，使用统计开关独立）。
- **测试与类型**：`index.ts` 导出 Field/Form/Select/Date/Upload 类型；新增 9 个 gap 回归并接入 `pnpm run verify`；组件中心新增 7 个示例。

### 修复/验证

- 修复 uni H5 `<text>` 还原源码 `\n` 导致的代码展示/复制不一致（组件中心 `.cat-code` 改 `view`）；重锚微信 `mp-logic` 字段；Donut 零值对比度与表单下拉可访问名；HnSkeleton/Select/DatePicker 占位类冲突；HnTable Boolean 默认值。样式预算与顺序随 9 个 `gap-*` 分片更新；账本 359 项。
- 同版 14 项发布门槛（Windows/Linux 构建与测试、Chrome/Edge/Firefox/WebKit、微信开发者工具编译/运行、业务场景、升级回滚、官网/模板源绑定与公开源码构建）在 1.3.0 制品上通过；组件/站点基线为 124 组件 / 133 文档 / 8 模板、992 次 axe 扫描 0 违规。未覆盖实体真机、系统 WebView、读屏器、实体触控与真实后端。

## 1.2.1（2026-12-30）

> **Vuno JS 1.2.1 补丁正式版（2026-12-30）**：已发布至 npm（`@vunojs-ui/vue@1.2.1`、`@vunojs-ui/uni@1.2.1`）、GitHub Release、main/标签与 GitHub Pages/生产官网。按 2026-12-29 第二轮独立审查（VunoJS-Audit-20261229-v120）整改 24 项（3 P1 / 19 P2 / 1 P3 / 1 GAP），并完成 2026-12-30 第三轮独立审查（VunoJS-Audit-20261230-v121）全部 13 项（3 P1 / 9 P2 / 1 P3）整改：统一混合浮层键盘与焦点协调、明确遥测公开后缀边界并新增加载前退出与严格模式、修复公开导出源标准构建、官网源清单比较纳入构建输入、发布门禁改为同轮结构化证据并把公开源构建列为必要门槛、补齐公开治理与依赖公告治理，以及搜索 Tab 顺序、Moments 锚点、邀请真实复制、安装命令随已发布稳定版切换、Tree 焦点与 ProTable 批量复核。保留运行时使用统计默认开启，并按公开后缀判定、`fetch` 凭据/Referrer 策略与“成功接收”口径加固；修复虚拟列表原地收缩空白、HnInputNumber 长按后首次键盘操作、HnNotification 原地修改 duration、HnYearMonthPicker 非法值、HnSwiper 非整数/NaN 索引；补齐官网搜索语义与重开定位、Moments 失败重试与复用入口、编辑模板提示、快速开始链接、支持政策、预览 noindex、账本导出、跨系统可复现构建、官网源绑定、HnTable 数据边界、浏览器门禁与发布验收。组件、公共 API 与 117 组件 / 126 文档 / 8 模板数量保持不变。

### 修复

- **[lab / HnVirtualList]** 滚动到底后原地收缩（`splice`/`pop`/`length=`）不触发引用 watcher 时，由 `maxTop` 变化统一回夹渲染 `top`、受控 `scrollTop` 与真实滚动节点，`scroll` 偏移同样加限，数据更新与触底补拉分离。对应 VUNO-BIZ-001（P1）；四引擎（Chrome/Edge/Firefox/WebKit）+ uni H5 各 500 项回归通过，10000→1 行两帧内显示有效结果。
- **[lab / HnInputNumber]** 长按移出或 `pointercancel` 后回收抑制态，区分长按尾部 click 与新的键盘/程序化激活；长按释放不再多加，独立键盘激活恰好一步。对应 VUNO-BIZ-002。
- **[lab / HnNotification]** 按 key 同步有效时长与定时器，仅 duration 改变或对象替换时重建该 key 计时器；`duration=0` 持续显示，正时长只触发一次，手动 close/卸载清理。对应 VUNO-VUE-302。
- **[lab / HnYearMonthPicker]** `dates.ts` 新增共享 `parseYearMonth`/`yearMonthKey`；非法 `modelValue` 只作当前年月锚点且不隐式回写，非法 `min/max` 回退默认区间，合法逆序端点排序，不再出现 NaN 年。对应 VUNO-VUE-304。
- **[lab / HnSwiper]** 索引先 `Number.isFinite` 过滤并 `Math.trunc` 取整再夹界；NaN/±Infinity 归 0，事件负载始终为合法整数，空数据与循环/非循环导航保持。对应 VUNO-VUE-321。
- **[lab / HnSelect、HnDatePicker、类型文档]** 评估跨构建器收敛不可稳定实现后，按审查验收在生成目录的 Vue/uni 入口契约中准确披露：Vue 根入口经 `contracts.ts` 判别 `multiple`/`range`，uni 单 SFC 直引保持 `string | string[]` 宽类型、不承诺拒绝错配；严格类型正反例覆盖合法值、错配与坏 label。对应 VUNO-DX-301。
- **[官网 / 搜索]** 搜索框补全 `combobox`/`listbox`/`option`、`aria-activedescendant`、`aria-selected` 与 live region 播报当前项；重开/过滤/方向键后将当前候选滚入视口，Enter 打开视觉所见项，Esc 归还焦点，IME 组合期间不误触发。对应 VUNO-A11Y-201、VUNO-UX-201。
- **[官网 / Moments]** 卡片加载失败显示中文提示与「重试本卡」「刷新页面」，保留来源/搜索词且不丢其它卡；144 项补复用等级（正式组件 31 / 变体 5 / 组合 52 / 视觉 27 / 实验 12 / 仅演示 17），可复用组合提供平台限定示例入口，其余明确仅演示。对应 VUNO-UX-202、VUNO-DX-201。
- **[模板 / 内容编辑器]** 顶栏与元信息区分“未保存更改”和“手动保存的本机草稿”，存储失败时不承诺已保存；读取失败有明确提示。对应 VUNO-UX-203。
- **[官网 / 快速开始与升级]** Vue 与 uni 分别提供 npm 发布页、固定版本 `npm pack` 命令与离线 tgz 名称，修复 uni 链接错指 Vue 包；升级区同时列出两个包。对应 VUNO-SITE-120。
- **[官网 / 预览构建]** `preview` 模式为全部 HTML（文档、404 与实时模板宿主，128 份）注入 `noindex,nofollow` 并在构建/验证中断言；生产与 Pages 保持索引策略。对应 VUNO-SITE-122。
- **[治理 / 支持政策]** 明确 1.2.x 为当前稳定、1.1.x 为上一稳定（至少至 2027-03-29）、1.0.x 常规支持结束；1.2.1 在发布前按“候选（未发布）”如实展示。对应 VUNO-SITE-121。
- **[lab / 账本]** `build/ledger-exports.mjs` 用 TypeScript AST 解析 `index.ts` 全部命名值导出（多行/多名称/重命名/type-only/混合），与 Vue 声明双向比对；`moduleExports=13`（补齐 `motionIconCatalog`/`motionIconGroups`/`motionIconNames`），组件 117 不变。对应 VUNO-ARCH-501。

### 修复（2026-12-30 第三轮独立审查 v121 · 13 项）

- **[lab / 混合浮层（VUNO-OVERLAY-401，P1）]** `floating.ts` 与 `browser.ts` 改为同一打开顺序栈（`overlay`/`float` 统一顶层判定）：一次 Esc 只关栈顶 Dialog 并把焦点归还可用的触发点，再次 Esc 才关仍打开的 Popover；背景 Popover 不被顶层 Dialog 遮罩的 pointerdown 误关；方向键只在浮层内可导航按钮之间生效，`input`/`textarea`/`select`/`contenteditable` 与 IME 组合一律放行；`useFloat` 在 KeepAlive 失活/卸载时释放监听、激活且仍打开时重绑，下一路由首个 Esc 到达目标。新增 `tests/overlay-mixed.mjs`（Chrome + Edge）并复验 `audit-overlay` 42 场景、`audit`、`release-a11y`、`scroll-lock` 与独立 uni H5 探针。
- **[lab / 遥测边界（VUNO-PRIV-002，P1）]** 保留默认开启；披露与判定统一为“公开后缀”口径——公开后缀 TLD 上的私有部署（如 `corp-app.example.com`）默认仍会上报完整主机名与版本，不能以 TLD 判定证明站点为公有部署。新增宿主声明的严格模式（`<meta name="vunojs-usage-report-mode" content="strict">` 或 `window.__VUNOJS_USAGE_REPORT_MODE__ = "strict"`，仅上报显式主机清单内的主机，清单为空不上报；关闭 > 严格模式 > 默认判定），并给出库加载前退出配置；同步 `docs/telemetry.md`、根/包/lab README、官网与后台披露。`tests/usage-report.mjs` 新增公开后缀私有主机默认上报、加载前关闭三种方式与 strict 用例。
- **[lab / 公开导出源构建（VUNO-REL-005，P1）]** `site-source.mjs` 识别混合工作区与公开导出树：公开树打印 skip 并 exit 0、不写清单，混合目录仍严格校验；`release-gate.mjs` 先解析 `--help` 并按脚本位置解析 `package.json`/`releases` 目录；`candidate.mjs` 导出固定公开映射（README/CHANGELOG/CONTRIBUTING/SECURITY/CODE_OF_CONDUCT/CODEOWNERS、`.github/**`、`docs/telemetry.md`、`docs/dependencies.md`）。新增 `tests/public-source.mjs`（默认只读检查 + `--acceptance` 真实导出、冻结锁安装、标准构建、消费端离线安装/构建/Chrome 冒烟、文档链接检查）。
- **[lab / 官网源清单（VUNO-REL-006，P2）]** `site-source` 清单升级 `vunojs-site-source/2`：影响产物的 `buildInputs`（`buildEnv`/`buildId`/`siteConfig` 来源、摘要与配置摘要）独立于工具元数据并参与 `--check` 比较，差异逐字段报告；新增 `tests/site-source.mjs` 覆盖 preview/buildId/外部配置负例，清单逐字节不被改写。
- **[发布 / 同轮门禁（VUNO-QA-421，P2）]** 验收记录升级 `vunojs-acceptance/2`：每门槛增加同轮 `runId`、`toolVersions`、`exitCode`、`coverage`、`artifactSha256`、`evidenceFiles`（逐文件 sha256/bytes）与 `evidenceDigest`；`release-gate.mjs` 校验证据摘要、制品摘要、退出码、工具版本与 runId 一致并拒绝证据目录内未登记文件；必需门槛增至 14 项（新增 `public-source-build`）。`tests/release-gate.mjs` 自测覆盖新旧负例，`acceptance-finalize.mjs` 统一生成。
- **[lab / HnTree 焦点（VUNO-A11Y-401，P2）]** 懒加载发起时记录焦点归属，加载成功/失败后仅当焦点仍在本行或未离开（body/原触发点）时才把焦点交还同行 treeitem；用户已移到其它输入框/弹层时不抢焦点。保留展开/收起、aria-expanded、↑↓/Home/End/←→ 与失败重试；新增 `tests/component-findings.mjs`（Vue + uni H5）。
- **[lab / HnProTable 批量（VUNO-BIZ-401，P2）]** 刷新失败时禁用批量并提示“刷新失败，已选 N 项待确认”；当前结果为空且有选择时同样进入待确认并禁用；成功恢复后保留跨页选择并剔除可验证当前页已失效项；新增可选 `batchDisabled` 与 `verifyBatch(keys)`（仅返回 `true` 放行，异步期间与选择变化后旧载荷作废）；旧 `batch`/`select`/`refresh` 契约保持。文档见 `docs/components.md`。
- **[官网 / 搜索（VUNO-A11Y-221，P2）]** 文档搜索 `role="option"` 候选全部 `tabindex="-1"` 移出 Tab 序列，方向键/Enter/Esc/鼠标/IME 与 `aria-activedescendant`/`aria-selected` 保持，焦点留在输入框。
- **[官网 / Moments（VUNO-UX-221，P2）]** 挂载、同文档 `hashchange`、历史前进/后退共用同一锚点入口：按目标卡片切换来源、清除遮挡搜索词并在 DOM 更新后滚动；失效片段显示安全空态并保留当前视图；非 `#moment-` hash 不改视图；卸载移除监听并恢复滚动设置。
- **[模板 / 运营中台邀请（VUNO-UX-222，P3）]** “复制邀请链接”改为真实复制指向当前文档的本地演示链接，仅在剪贴板写入（或选区复制）成功后提示，失败显示失败反馈与可手选链接；不发送邀请或请求，切分区清理提示；`tests/admin-pro.mjs` 增加三种剪贴板路径断言。
- **[官网 / 候选安装命令（VUNO-SITE-221，P2）]** 候选模式下快速开始固定版本 `npm pack`/离线 tgz 改用已发布稳定版 v1.2.0（`stableVersion` 由 CHANGELOG 解析，正式发布后自动切换），本地候选 tgz 另列并说明不能通过 `npm pack` 获取；升级区与官网 verify 同步。
- **[治理 / 公开入口与弃用（VUNO-GOV-002，P2）]** 新增公开 `SECURITY.md`（GitHub Security Advisories 私密入口与备用私下联系、响应目标）、`CODE_OF_CONDUCT.md`、`CODEOWNERS`、`.github/ISSUE_TEMPLATE/*`、`PULL_REQUEST_TEMPLATE.md` 与最低权限 `ci.yaml`；`docs/telemetry.md`、`docs/dependencies.md` 纳入公开导出；统一 `CONTRIBUTING.md` 弃用/移除规则（删除自相矛盾的 v1.2.0→v1.3.0 正例并给出反例、通知期跨 minor 计算与 Release owner/Backup 轮值记录），README 支持/反馈/遥测段同步。
- **[供应链 / 依赖公告（VUNO-SEC-002，P2）]** 新增 `docs/dependencies.md` 公告归档与可达性分级（构建工具/浏览器运行时/H5/微信/可选 SSR）、责任人与复查频率、保留项升级计划；`lab` 增加 `minimatch@11.0.31` override，`apps/uni` 增加 14 项安全版本 overrides（`@babel/core`、`adm-zip`、`body-parser`、`cookie`、`esbuild`、`path-to-regexp`、`postcss`、`postcss-selector-parser`、`qs`、`send`、`source-map-js`、`ws`、`@intlify/core-base`、`@intlify/message-resolver`），39 个独立公告中 35 个退出命中范围；`phin`、`@vue/server-renderer`、`@intlify/core-base` 两项保留并记录边界与计划。新增 `tests/security-advisories.mjs`（静态门禁 + `--audit` 实时审计）。

### 调整

- **[lab / 遥测（默认开启不变）]** 运行时使用统计按公开后缀判定上报：多标签合法 DNS 主机名且末级 TLD 属于 IANA 公开 TLD 清单（2026122900 版 1434 项），拒绝单标签、IP、`.internal`/`.local`/`.test`/`.example`/`.invalid`/`.home`/`.corp`/`.lan`/`.intranet`/`.private`/`.arpa`/`.onion` 与未知 TLD。**该判定只识别后缀、不能证明站点为公有部署：公开后缀上的私有部署（如 `corp-app.example.com`）默认仍会上报完整主机名与版本**；受管部署须在库加载前退出（`<meta name="vunojs-usage-report" content="off">` 或 `window.__VUNOJS_USAGE_REPORT__ = false`）、改用非公开后缀，或用严格模式（`vunojs-usage-report-mode=strict` / `window.__VUNOJS_USAGE_REPORT_MODE__ = "strict"`，仅上报显式主机清单内的主机）。可用 `window.__VUNOJS_USAGE_REPORT_HOSTS__` 或 `<meta name="vunojs-usage-report-hosts">` 精确允许。请求改用 `fetch`（`keepalive: true`、`mode: "cors"`、`credentials: "omit"`、`referrerPolicy: "no-referrer"`），不再使用 `sendBeacon`；仅服务端 2xx 成功后写入 origin×UTC 日标记，503/429/网络失败下次加载重试。保留 meta/window/DNT/GPC/webdriver 退出并优先于严格模式与允许清单。披露区分正文 `{site,version}` 与传输层 IP/UA/Origin 及访问日志。对应 VUNO-PRIV-001（P1）、VUNO-OPS-001 与 VUNO-PRIV-002（P1）；详见 `docs/telemetry.md`。
- **[服务端 / 计量口径]** `report_count` 明确为成功接收次数（事务写入成功并返回 202），不记录尝试/失败，`active30` 为近 30 天有成功接收的站点数而非活跃用户；`GET /api/usage` 新增机器可读 `observation`，后台文案与后台旧版接入代码同步改为 `fetch` 策略。
- **[lab / 构建]** `pack.mjs` 统一文本 LF、排序 `files` 与 `sources`、按字节写入并统一包内文件模式 0644；Windows 两次重建与 Linux 容器重建双包逐字节相同（Vue SHA-256 `63503485…`、uni `98b99042…`）。对应 VUNO-REL-003。
- **[lab / 工具链]** Vite 升级至 6.4.6、Rollup 至 4.71.1/4.70.0（`apps/uni` 经 `overrides` 跨 DCloud peer 5.2.8 约束，已验证 H5 与微信构建）；`security-wx.mjs` 守卫三套锁的全部 vite/rollup 实例。对应 VUNO-REL-002。
- **[lab / HnTable 边界]** 业务模板默认分页全部 ≤100 行；新增 `tests/table-bounds.mjs` 与 `tests/table-perf.mjs`（`pnpm run perf:table`）；`docs/components.md` 与新增 `docs/performance.md` 记录非虚拟行边界、分页优先与测量方法（100/1000/10000 行约 2–13 / 20–28 / 230–237 ms）。不新增虚拟表格。对应 VUNO-PERF-001。
- **[lab / 浏览器门禁]** 默认超时 2800→8000ms（WebKit 10000，`HN_TIMEOUT` 可覆盖，超时不是断言）、显式可编辑性/恢复等待、失败保留 trace/截图/诊断 JSON 并可用 `pnpm run verify:browser:rerun` 一键复跑；未删除或放宽行为断言。默认全套 10 组合连续 3 轮 EXIT 0、完整 `pnpm run verify` EXIT 0。对应 VUNO-QA-001。

### 新增

- **[发布 / 同版验收]** 新增 `lab/build/release-gate.mjs` 与 `lab/tests/release-gate.mjs`：按版本读取 `releases/<version>/acceptance.json`、双包 tgz 与 `SHA256SUMS`，校验版本/摘要/证据及 13 项门槛（Windows 构建与测试、Linux 构建与测试、Linux 生产静态服务、Chrome/Edge/Firefox/WebKit、微信开发者工具编译+运行+业务、关键业务场景、升级回滚、官网源绑定），任一缺失/失败/摘要不符只能发候选版。按用户决策，正式版同版验收可用本机真实浏览器与微信开发者工具替代实体真机并写明边界。对应 VUNO-REL-001（P1）。
- **[发布 / 官网源绑定]** 新增 `lab/build/site-source.mjs`（`pnpm run site-source` / `--check`）生成 `lab/artifacts/site-source-1.2.1.json`：543 个网站/模板/内容/配置输入文件 SHA-256、8 模板逐项源绑定、构建环境/命令与 production/pages 双路径产物摘要。对应 VUNO-REL-004。
- **[微信 / 验收]** `verify:wx` 与 `catalog-wx.cjs` 支持 `HN_WX_PORT`/`HN_WX_ENDPOINT`、连接重试与等待初始页面栈就绪；使用独立自动化端口与新工程 `cli auto --trust-project` 后，微信开发者工具运行与业务断言通过（根因：首次编译/重开工程时 pageStack 为空，`currentPage` 报 `rawPath` null）。对应 VUNO-WX-001。
- **[测试]** 新增 `tests/virtual-list-shrink.mjs`、`tests/component-boundaries.mjs`（含 11 个 Vue/uni 夹具）、`tests/ledger-exports.mjs`、`tests/table-bounds.mjs`、`tests/table-perf.mjs`、`tests/stage.mjs`、`tests/wait.mjs`、`tests/browser-rerun.mjs`；`virtual-list-shrink` 与 `component-boundaries` 已纳入 `pnpm run verify`。

### 文档与治理

- 新增 `docs/telemetry.md`、`docs/performance.md`、`docs/dependencies.md`；更新 `docs/testing.md`、`docs/releases.md`、`docs/github.md`、`docs/components.md`、`docs/website-seo.md`、新增 `moments/REUSE.md` 复用映射；根 README、包 README、`lab/README.md`、`repository/README.md`/`CONTRIBUTING.md` 与官网快速开始/更新日志同步 1.2.1 候选状态、遥测披露、支持政策、安全/贡献/行为准则/Issue 与 PR 模板/CI 说明。公开治理文件由 `candidate.mjs` 固定映射导出，遥测与依赖权威文档纳入公开导出。

### 验证

- 1.2.1 完成 `pnpm run build`、`./build/clients.ps1`、`pnpm run verify`（含新增 `overlay-mixed`/`component-findings`/`security-advisories`/`site-source`/`public-source`）、`./tests/compile-weixin.ps1`、官网根/Pages/预览三模式构建与验证、`site-source --check`、公开导出树标准构建与消费端离线验收、微信开发者工具 `verify:wx` / `catalog-wx`、Chrome/Edge/Firefox/WebKit、Windows 与 Linux 双环境构建及升级回滚；证据归档于 `VunoJS-Remediation-20261230/`、`VunoJS-Remediation-20261230-v121/` 与 `releases/1.2.1/acceptance.json`（schema v2，14 项必需门槛，同轮可追溯）。1.2.1 已发布至 npm / GitHub Release / 线上站点（2026-12-30）；发布记录与线上验证见 `test-results/release-1.2.1/RELEASE-REPORT.md` 与仓库状态记录。

## 1.2.0（2026-12-29）

> **Vuno JS 1.2.0 次版本**：新增运行时内置使用统计并默认开启——公开网站引用任一运行时组件或根入口时，浏览器自动向 VunoJS 官网 `POST /api/usage/report` 上报 `site`（当前页面域名）与 `version`（包版本），每个浏览器每天最多一次。只统计升级到 1.2.0+ 的站点，现有 1.1.3 及更早版本不会自动上报。组件、公共 API、样式与 117 个组件家族、126 篇文档、8 个页面模板保持不变。

### 新增

- **运行时内置使用统计（默认开启）**：新增 `packages/components/usage-report.ts`，由 `brand-console.ts` 侧效应引入，覆盖 Vue 根入口、uni 单组件/单模块入口与 H5；微信小程序、SSR/Node、`localhost`、`*.local`、`*.test`、`*.example`、`*.invalid`、IP 字面量、自动化浏览器（`navigator.webdriver`）与 DNT/GPC 不上报。`sendBeacon` 优先，失败回退 `fetch`；所有异常静默忽略。
- **退出开关**：站点可在库加载前通过 `<meta name="vunojs-usage-report" content="off">` 或 `window.__VUNOJS_USAGE_REPORT__ = false` 关闭；详见包 README。
- **服务端接口**：复用已上线的 `POST https://www.vunojs.com/api/usage/report`（只存站点、版本、来源与聚合计数；不存访客身份、IP 或页面路径）；后台“增长 → 框架使用”统一展示内置上报、旧版接入代码上报与人工登记。

### 调整

- **控制台标识**：`brand-console.ts` 更新为 `VunoJS v1.2.0 · 官网：VunoJS.com`，并引入使用统计副作用；`build/pack.mjs` 的 `sideEffects` 增加 `usage-report.ts/js`，防止打包器把统计摇树掉。
- **使用统计说明**：包 README、根 README、官网快速开始与更新日志补充上报字段、频率、跳过环境与退出方式。

### 验证

- `lab`：`pnpm run build`、`pnpm run verify`（含新增 `tests/usage-report.mjs`，覆盖默认上报、同日去重、meta/全局退出、localhost 跳过）、`./tests/compile-weixin.ps1` 通过；`clients.ps1` 在 uni 依赖安装步骤因环境 stderr 警告提前退出，随后按等价步骤手动完成 uni/Vue 的 `npm ci`、本地 tgz 安装与构建（版本均为 1.2.0）并复跑测试。
- 官网与生产：使用 1.2.0 安装包重建官网并发布；生产 `/api/usage/report` 接收内置上报，后台可见。
- 发布：npm `@vunojs-ui/vue@1.2.0`、`@vunojs-ui/uni@1.2.0` 已上线（`latest=1.2.0`）；GitHub Release `v1.2.0`、main 源码、标签与 gh-pages 同步更新；生产官网已部署 1.2.0（release `2026.12.29-04`）。

## 1.1.3（2026-12-29）

> **Vuno JS 1.1.3 补丁正式版**：控制台标识加入版本号（`VunoJS v1.1.3 · 官网：VunoJS.com`）；官网改为全幅流式布局并修复平板/小屏显示；8 个实时模板从 1280px 起全宽展示，修复返回导航与移动端遮挡。公开包名、组件 API、117 个组件家族、126 篇文档、8 个页面模板与既有兼容性不变。发布记录见 <https://github.com/2041996029/VunoJS/releases/tag/v1.1.3>。

### 新增

- **[lab / 控制台] 品牌标识加入版本号**：`brand-console.ts` 输出 `VunoJS v1.1.3 · 官网：VunoJS.com`，覆盖 Vue 根入口、uni 单组件/单模块入口、H5 与微信小程序编译产物；版本号与 `lab/package.json` 同步，`tests/brand-console.mjs` 对源码、已安装包、构建产物与运行时打印断言带版本号的完整文案。

### 调整

- **[官网 / 全屏] 官网全幅流式改版**：`.wrap` 与 `.design-wrap` 取消 1160px 居中上限，改为 100% 宽 + `--site-gutter`（`clamp(16px, 2.6vw, 56px)`；≤759px `clamp(16px, 4.5vw, 22px)`）统一左右留白；首页首屏、模板区、组件地图、图标墙、快速开始、FAQ 与页脚随视口展开，正文保持可读行宽。文档/组件详情解除 752px 正文上限并加宽三栏；组件总览改为自适应多列；图标库宽屏 12 列、动效图标 6 列、Moments 3/4 列（`uim-grid` 恢复多列）。
- **[模板 / 全宽] 8 个实时模板桌面全宽**：`/examples/live/` 从 1280px 起全幅——管理后台/运营中台主区 = 视口−252px；登录/注册改全幅分栏（1280–1599 品牌区 42% + 表单、内容 480/560px；≥1600 沿用 44%/47% 分栏）；设置页 1280–1599 通栏 344px 品牌栏 + 主区 + 1fr/300px 侧栏（表单单列），≥1600 保持双列表单；工作台/项目详情/编辑器顶栏与正文从 1280px 起解除 1320px 上限，编辑器 ≥1900 为三栏。
- **[官网 / 版本] 最新版框架锁步保持**：`build.mjs` 断言已安装 `@vunojs-ui/vue`/`@vunojs-ui/uni` = `lab/package.json` = 最新稳定版；页面 meta、页脚与指南标明当前构建版本；`check-latest.mjs` 与 `verify.mjs --pages --live` 继续要求 npm `latest` = 线上版本。

### 修复

- **[官网 / 小屏] 1101–1200px 顶栏溢出**：搜索框收拢断点从 1100px 提升到 1200px；此前 1101–1200 下 GitHub 链接被裁切、Logo 被压缩（1101 横向溢出 12px）；现 320–2560 顶栏、Logo 与工具区不再溢出或重叠。
- **[官网 / Moments] 网格被多余 `}` 破坏**：`moments.css` 第 226 行多余的 `}` 导致基础 `.uim-grid{display:grid}` 被丢弃，144 展廊长期退化成单列；修复后 1024–1599 两列、1600–2199 三列、≥2200 四列（≤1023 单列）。
- **[官网 / 小屏] 搜索占位与组件总览**：组件总览侧栏改用「查找组件」、图标库搜索改用「搜索图标名或英文名」，避免平板宽度下占位文案被裁切；`wide.css` 增加 1101–1280 的侧栏/搜索细节。
- **[模板 / 小屏] 返回导航与移动菜单遮挡**：`.play-back` 改为吸顶 44px；存在站内导航时管理后台/运营中台/工作台/项目详情/编辑器顶栏、侧栏与编辑器侧卡相应下移 44px；≤759px 管理后台汉堡下移到 56px，不再遮住「返回官网」，360/390 三链接完整可点；管理后台侧栏加 `border-box`，修复主区少 1px 的宽度偏差。
- **[模板 / 小屏] 平板与小屏适配**：登录/注册在 900–1199、设置页在 900–1599 的中间档保持可用；桌面全宽改为 ≥1280；320–2560 多个断点无横向溢出；详细记录见 `test-results/diag-ui/demo-fullscreen/`。

### 验证

- `lab`：`pnpm run build`、`./build/clients.ps1`、`pnpm run verify`、`./tests/compile-weixin.ps1` 全部通过（117 组件 / 126 文档 / 8 模板；936 次 axe 0 违规；246 WXML / 130 WXSS）；`tests/brand-console.mjs` 断言带版本号文案。
- 官网：根路径与 `--pages` 构建 + `verify.mjs` 通过；新增全屏/多端回归——首页、模板、指南、组件总览、组件详情、设计、图标、动效图标、Moments、更新日志 10 类页面在 320–2560 的 13 档宽度下 `.wrap` 全幅、无横向溢出、顶栏不裁切，2560 主内容宽度 >1800，Moments 列数符合 1/2/3/4；线上 `check-latest.mjs --pages --live` 要求 npm latest = 1.1.3 = 线上版本。
- 发布：npm `@vunojs-ui/vue@1.1.3`、`@vunojs-ui/uni@1.1.3`；GitHub Release `v1.1.3` 与 gh-pages 同轮更新。

## 1.1.2（2026-12-28）

> **Vuno JS 1.1.2 正式版**：公开包名由 `@vunojs/vue`、`@vunojs/uni` 迁移为 **`@vunojs-ui/vue`、`@vunojs-ui/uni`**（原 npm 作用域 `@vunojs` 属于其他发布者），已同步发布到 npm 与 GitHub Release；组件源码、公共 API、属性、事件、插槽与 CSS 变量与 1.1.1 兼容，升级需替换导入、样式与子路径。修复 2026-12-28 深度审查全部 18 条记录并保留控制台标识 `VunoJS · 官网：VunoJS.com`。117 个组件家族、126 篇文档、8 个页面模板不变。发布记录见 <https://github.com/2041996029/VunoJS/releases/tag/v1.1.2>。组件源码、公共 API、属性、事件、插槽与 CSS 变量与 1.1.1 兼容，升级需替换导入、样式与子路径。修复 2026-12-28 深度审查全部 18 条记录并保留控制台标识 `VunoJS · 官网：VunoJS.com`。117 个组件家族、126 篇文档、8 个页面模板不变。发布记录见 <https://github.com/2041996029/VunoJS/releases/tag/v1.1.2>。

### 变更

- **公开包名迁移（不兼容导入变化）**：因 npm 作用域 `@vunojs` 已被其他发布者占用，1.1.2 起 npm 与 tgz 公开包改为 `@vunojs-ui/vue`、`@vunojs-ui/uni`；`@vunojs-ui/vue` 含 ESM 具名导出、TypeScript 声明与样式入口，`@vunojs-ui/uni` 保留 SFC 与 TypeScript 源码。导入、`style.css`/`base.css`/`motion.css` 与 uni 子路径同步替换；旧 1.1.1 的 `@vunojs/*` tgz 仍可从 GitHub Release 获取，npm 不再提供旧名称。迁移时把导入、样式与子路径中的 `@vunojs/vue` / `@vunojs/uni` 替换为 `@vunojs-ui/vue` / `@vunojs-ui/uni`，卸载旧包、安装新包并重建锁文件；回退时恢复旧 tgz、锁与导入路径。安装与迁移说明另见包 README 与仓库 README。
- **npm 发布元数据**：`build/pack.mjs` 移除 `private`，设置 `publishConfig.access = "public"`，补充 `keywords`、`homepage`、`repository`（`directory: packages/components`）、`bugs`、`author` 与包 README；新增 `packages/components/README.md`（安装、样式入口、控制台标识、许可）并随双包发布；npm 用户 `vuno-js` 于 2026-12-29 创建并拥有 `vunojs-ui` 组织，两包以公开作用域发布为 `@vunojs-ui/vue@1.1.2` 与 `@vunojs-ui/uni@1.1.2`（`latest`），npm tarball 与 GitHub Release 资产逐字节一致。
- **npm 发布与校验**：`@vunojs-ui/vue@1.1.2`（integrity `sha512-6eDBiiaPuPepWx47fTZ32T9cCnvmXg+ZI814y1OHVTVnDm5z+IDCllo1YNidLEYU+tfyzxmTwOpULTDgdy6uMA==`）与 `@vunojs-ui/uni@1.1.2`（`sha512-woH92a6qKEA/3rJABiEPwjMv1r7JcTgZu5q7f86/etykZuCg87xECuewQqnwJ2uVgBDoCJ8nxzYkcbJ8QicOsw==`）已上线 npm；临时目录 `npm install @vunojs-ui/vue @vunojs-ui/uni vue@3.4.21` 成功，Vue 入口导入输出 `VunoJS · 官网：VunoJS.com` 并得到 130 个导出。
- **GitHub Release 资产命名**：改为 `vunojs-ui-vue-1.1.2.tgz`、`vunojs-ui-uni-1.1.2.tgz` 与 `SHA256SUMS`；`build/candidate.mjs`、`check-review.mjs`、`clients.ps1` 与测试安装路径同步到 `@vunojs-ui/*` 与新 tgz 名称（两包 149 / 148 个文件）。大小与 SHA-256 见发布记录。
- **交付验证**：1.1.2 在干净克隆完成 `pnpm install --frozen-lockfile` → `pnpm run build` → `./build/clients.ps1` → `pnpm run verify` → `./tests/compile-weixin.ps1`；双端浏览器五档、117 组件/126 文档/8 模板、936 次 axe 扫描 0 违规、42 场景弹层、14 组 ProForm、控制台标识、安全与样式预算等检查通过；官网根路径与 `--pages` 构建验证通过，gh-pages 全量文件哈希一致。具体日志与残余边界见发布报告。
- **文档与官网**：公开 README、官网 /guide/ 与 FAQ 改为 npm 安装 `npm install @vunojs-ui/vue` / `npm install @vunojs-ui/uni`，并保留 GitHub Release 离线安装与 `SHA256SUMS` 核对；/changelog/ 新增 v1.1.2 条目并保留 v1.1.1、v1.1.0 历史；维护文档补充迁移说明与发布记录。
- **官网更新（2026-12-29）**：下线旧在线演示入口 `/dome/`、`/play/`、`/demo/`（保持 404）；页面模板的 8 个实时演示迁到 **`/examples/live/#/<id>`**（由 `lab/apps/vue` 以 base `/examples/live/` 构建，顶部带「返回官网 / 页面模板 / 开发文档」导航，无 hash 落 `#/admin`），`/examples/` 模板卡与首页模板区在新标签页直接打开可交互页面；保留组件中心页内示例、图标库、动效图标、Moments 展廊与 8 个页面模板截图/说明；`llms.txt` 模板链接指向 `/examples/live/#/<id>`，`robots.txt` 仅 `Disallow` `/examples/live/`。
- **官网视觉打磨（2026-12-29）**：修复 `/design/` 首屏「从组件开始搭建 / 阅读开发指南」按钮与统计分割线间距（根因 `.design-page dl` 重置覆盖 `.design-facts` 外边距，实测 0px；现桌面 44px、移动 36px，并新增验证断言）。
- **官网宽屏布局重设计（2026-12-29）**：响应「能不能不是只显示中间两边空白啊 重新设计一下」，重做 8 个实时模板在 ≥1600px 的宽屏布局：管理后台/运营中台保留侧栏、主内容随视口铺满，KPI/图表/表格与设置卡片按宽屏重排（后台 5 位成员一行；运营中台设置 4 卡并排、客户每页 6 卡一行、活动 4 卡一行）；登录/注册改为全幅分栏（品牌区 44%→47%，表单内容保持 480–640px 阅读宽度）；设置页改为通栏外壳 + 资料/通知双列 + 340–420px 侧栏；工作台/项目详情/编辑器放开顶栏与正文宽度，编辑器在 ≥1900px 拆为正文/发布设置/发布检查三栏；≤1440 与 390 移动端保持不变。`verify.mjs` 增加 1920/2560 下主容器铺满视口（≥85%）且无横向溢出的回归断言。
- **官网最新版框架锁步（2026-12-29）**：核对 npm `latest`、`lab/package.json` 与 `lab/apps/vue`/`lab/apps/uni` 实际安装包均为 **1.1.2**；修复官网展示层滞后——8 张模板首屏 `showcase/*.jpg` 由 12 月 26 日旧图（1280×800）重拍为最新本地构建 **1920×1200** 并加 `?v=2026-12-29` 缓存版本，页脚、接入指南与更新日志标明官网构建所用的 `@vunojs-ui/vue@1.1.2` / `@vunojs-ui/uni@1.1.2`。构建前强制断言已安装包 = `lab/package.json` = 最新稳定版；`verify.mjs` 断言页面 `vunojs-framework-version` meta、页脚与 8 张截图尺寸，`--live` 时再查询 npm `latest` 并断言与线上版本一致；新增 `check-latest.mjs` 输出源码/安装包/npm/构建/线上完整对照。AGENTS、发布规范、测试规范与公开 README 写入「官网与演示必须使用最新版框架」强制规则。

## 1.1.1（2026-12-28）

> **Vuno JS 1.1.1 补丁正式版**：修复 2026-12-28 深度审查的 18 条记录（2 P1、10 P2、1 P3、3 条件风险、2 能力/治理缺口），并按用户要求在框架被使用时强制打印控制台标识 `VunoJS` 与官网域名 `VunoJS.com`；同时加入 `base.css` / `motion.css` 按需样式、实例方法元数据、HnTable 插槽、Vite 5.4.21 override 与支持周期/弃用治理。117 个组件家族、126 篇文档、8 个页面模板不变。GitHub Release 提供 `vunojs-vue-1.1.1.tgz` / `vunojs-uni-1.1.1.tgz` 与 `SHA256SUMS`；未发布 npm。发布说明见 <https://github.com/2041996029/VunoJS/releases/tag/v1.1.1>。

### 新增

- **[lab / 全入口] 控制台品牌标识**：使用 `@vunojs/vue` 根入口或任一 `@vunojs/uni` 运行时组件/模块时，控制台输出同一条消息 `VunoJS · 官网：VunoJS.com`（`console.info`，不可用时回退 `console.log`；不依赖 DOM/Vue，SSR 与微信编译安全）。`index.ts`、117 个 `Hn*.vue` 与 21 个运行时 `.ts` 全部加副作用导入；两包 `sideEffects` 标记 `./brand-console.ts`、`./index.ts`、`./index.js`，避免宿主把 uni 单组件导入摇树掉；单实例只打印一次。新增 `tests/brand-console.mjs` 覆盖源码、两宿主安装包、H5/微信构建产物与最小 Vite 运行时探针。
- **[lab / 样式] 按需样式入口**：保留完整 `style.css`（旧顺序与旧规则兼容），新增 `base.css`（主题 + 基础组件 + 核心规则）与 `motion.css`（Moments / 动效 / MotionIcon），两包均发布三个 CSS 入口。按需只用基础组件时仅引 `base.css`（38,335 B / gzip 7,899 B；单按钮消费构建 CSS 31.25 kB / gzip 7.10 kB，不含 Moments/动效规则）；使用互动组件或可选变体时按 `base.css` → `motion.css` 顺序叠加（合计 201,640 B，与 full 差 1 B）；完整入口仍为 201,641 B / gzip 32,946 B。新增 `tests/style-budget.mjs` 与 `tests/motion-contrast.mjs`。
- **[lab / HnTable] 单元格与操作列插槽**：新增静态具名作用域插槽 `cell`（`row` / `column` / `value`）与 `actions`（`row` / `select`），默认文本与默认「查看详情」完全保留；示例展示金额格式化（含 0 元）与两种行操作；选择、键盘与 760px 卡片布局保持兼容。对应 VUNO-BIZ-001。
- **[lab / 组件中心] 实例方法元数据**：`build/catalog.mjs` 从 `defineExpose` 与生成的 Vue 声明提取 methods（名称、签名、参数、返回、平台、调用提示与 ref 示例），两端 `entries.ts` 与接口说明可查、可按方法名搜索目录；覆盖 7 个组件 8 个公开方法，签名与 `.vue.d.ts` 逐项一致。新增 `tests/api-methods-table.mjs`。对应 VUNO-COMP-007。
- **[治理] 支持周期与弃用窗口**：公开候选包的 `CONTRIBUTING.md`/`README.md` 列出支持分支与窗口（`main`、1.1.x 稳定线、1.0.x 历史线）、90 天且跨一个已发布 minor 的弃用通知期、替代写法、最早移除版本、安全例外与发布责任轮值（`Release owner` / `Backup`），并附从通知到停止支持的核对示例。对应 VUNO-GOV-001。

### 修复

- **VUNO-DX-001（P1）同级弹层显示与键盘确认错层**：`browser.ts` 把显示层级、焦点和键盘统一按打开顺序管理；仅把直接包裹 pane 的 `.hx-shade` 当作层级根（弹窗内嵌 `HnLoading` 不再误用祖先 Dialog 的遮罩并争抢同一 `z-index`），按已打开层动态分配高于栈顶的 `z-index`（尊重宿主自定义值与 `!important`），解绑时原样恢复 inline 值与 priority；用 `MutationObserver` 防止重渲染回刷；中间层卸载后焦点回落到仍打开的顶层。新增 `tests/audit-overlay.mjs`（42 场景：两模板顺序 × 两开启顺序 × 1280/375、Tab/Enter/Esc、遮罩、自定义 z-index、动态样式、卸载、嵌套下拉与嵌套 Loading）。
- **VUNO-COMP-001（P1）异步校验期间新增必填仍提交**：`HnProForm` 将有效字段与规则签名纳入操作代次，异步校验后、调用 `save` 前按当前 `fields` 重新校验；新规则不通过时保存 0 次并提示补全，规则变化但通过时要求重新保存，旧成功提示不出现；等价数组重建、隐藏条件字段变化不误取消。保存/回读、`recordKey`、回调替换、超时与卸载语义保留。新增 `tests/audit-proform.mjs`。
- **VUNO-COMP-003（P2）失败后重置仍称草稿已保留**：`HnProForm` 封装 reset，空闲时恢复初值、清除 `submitted` 与普通失败/规则/成功提示；超时且写入结果未确认的警告保留。
- **VUNO-COMP-002（P2）Cascader 懒加载更换后父节点被当叶子提交**：`tree.ts` 的 `toggle` 返回 `loaded`/`ready`/`failed`/`stale`/`disabled`，复用同修订在途请求；`HnCascader` 只在加载完成（含真实空子树）时继续，`load` 变化作废旧选择/同步、按新加载器重解析，旧响应不触发更新，新叶子只上报完整路径一次。
- **VUNO-COMP-004（P2）验证码中间格退格后再输入错位**：`HnOtpInput` 保留内部槽位位置，区分自身回写与外部同步；1234 第二格退格再输 5 得到模型 1534、槽位 1/5/3/4，`complete` 仅一次；支持整段输入、中间删除、跨格退格、外部清空/赋值；`numeric` 切换原位清洗非法字符并回写。
- **VUNO-COMP-005（P2）不足一屏时动态开启 more 不补拉**：`HnVirtualList` 监听 `more` 上升沿、`height`/`rowHeight` 变化（H5 叠加 `ResizeObserver`），按条数修订号去重；首次开放且不足一屏补拉一次，空响应或同条数替换不自旋，条数增长逐页补拉至填满，完整列表可离开底部再触底重试，卸载断开观察。
- **VUNO-COMP-006（P2）树展开状态不可被辅助技术读取**：`HnTree` 分支 `treeitem` 同步 `aria-expanded`、叶子省略；隐藏展开按钮保持 `aria-hidden`/`tabindex=-1`；鼠标点击隐藏按钮后焦点回到同行 treeitem，键盘左右/上下键与懒加载失败重试保持正确。
- **VUNO-DX-002（P2）按需按钮仍加载全库样式**：见「新增 / 按需样式入口」；full 入口经字节级对照仅差 ChipInput 动画一处。
- **VUNO-QA-001（P2）固定等待短于入场动效导致门禁飘移**：ChipInput 入场只保留位移/缩放，文字 `opacity` 恒为 1，保留 4.5:1 阈值与 `prefers-reduced-motion`；`tests/a11y.mjs` 改为每次演示显式采样点击后 ~100ms 转场态与 ≥350ms 稳态（936 scans），记录 opacity；`tests/motion-contrast.mjs` 另用暂停动画做确定性转场、双主题/双宿主/减动对比（18 runs / 42 phases）。
- **VUNO-SITE-001（P2）Moments 搜索范围声明不实**：搜索范围写入可见标签、placeholder 与 `aria-label`（随当前来源）；当前来源零命中时列出其他来源命中数并提供切换按钮（保留搜索词并将焦点交还搜索框），支持清空。
- **VUNO-SITE-002（P2）设置抽屉演示承诺会话保存**：文案改为仅当前示例生效、不写入浏览器存储，切换来源/筛选/刷新会重置；状态与承诺一致。
- **VUNO-OPS-001（P3）窄屏标题孤字与内部批次占首屏**：Moments 标题收紧为「144 个交互示例，在 Vuno 里全部复刻。」，首屏移除 UI-52/53/54 批次，批次信息由更新日志承载；320/375 无孤字、无横向溢出。
- **VUNO-OPS-002（风险）主脚本不可用时演示页白屏**：Vue 与 uni H5 的 `index.html` 根容器加入延迟显现的静态加载说明、网络/脚本拦截提示与原生「重新加载」链接，并用 `<noscript>` 提供禁 JS 兜底；正常加载无闪现，慢加载可见，脚本被阻断仍有恢复路径。
- **VUNO-WX-001（风险）Web 标签选择器进入微信样式**：`HnBreadcrumb` 当前项/分隔符与 `HnStatistic` 趋势文本加语义类，`admin.css`/`admin-pro.css` 的 `span`/`uni-text` 标签选择器替换为类选择器；管理模板编译不再出现不支持 `span` 的告警，当前项强调/截断与趋势色保持。

### 安全

- **VUNO-SEC-001（风险）uni 工具链 Vite 落在 GHSA-93m4-6634-74q7 影响区间**：`apps/uni` 通过 `overrides` 将实际安装的 Vite 从 5.2.8 升到修复版 **5.4.21**（DCloud 插件版本保持 `3.0.0-5030420261029002`；其精确 peer 仍为 5.2.8，故用 override 并做 H5 + 微信构建验证），锁文件同步更新；`apps/uni` 与 `apps/vue` 的开发服务器显式绑定 `127.0.0.1` 并启用 `server.fs.strict`。`apps/vue`/`apps/uni` 的 `package.json` 记录仅允许 `esbuild` 安装脚本（npm 11.17 的 `allowScripts`），保证 `clients.ps1` 在严格告警环境下可重复构建。新增 `tests/security-wx.mjs`。残余：强制 override 属于超出 DCloud 声明的兼容验证，升级 DCloud 后建议移除；未做微信开发者工具/真机运行与其它公告全量审计。

### 文档与工程

- 新增审查回归并纳入 `pnpm run verify`：`audit-overlay`、`audit-proform`、`audit-components`、`api-methods-table`、`brand-console`、`boot-fallback`、`security-wx`、`style-budget`、`motion-contrast`，增强 `a11y`；新增文件已审核入 `repository/files.json` 与候选账本（299 条）。
- 组件文档、样式接入说明、贡献政策与状态/工作记录同步；`lab/apps/vue/package.json` 与 `lab/apps/uni/package.json` 允许 `esbuild` 安装脚本。未改旧 Web、旧 uni 与 `huanian-site`（独立站点未同步本轮官网改动）。

## 1.1.0（2026-12-26）

**1.1.0 正式版总览**：117 个组件家族（1.0.0 基础上 +35）、8 个页面模板（+2）、210 个 Vuno 自研原创 HnIcon 线性图标（8 组 / 21 个旧别名 / 231 个可用名）、18 个 HnMotionIcon 原创循环动效；新增 HnCommandPalette、HnWatermark、HnOtpInput、HnMotionIcon 与 31 个 UI Moments「互动」组件；官网新增 /icons/ 图标库、/motion-icons/ 动效图标页与 /moments/ 144 展廊；8 个模板升级（含 Admin Pro 与注册）；可访问性门禁 468 次 axe（117 组件 × 双端 × 1440/390）、微信 246 WXML / 130 WXSS、双包 1.1.0。GitHub Release 提供 `vunojs-vue-1.1.0.tgz` / `vunojs-uni-1.1.0.tgz` 与 `SHA256SUMS`；未发布 npm。

- **UI-57 发布前可访问性与交互态**：`HnCommandPalette` 空结果不再把 status 放进 listbox；`HnDropdown` 补 aria-haspopup/controls 与取消 menuitem；`HnTree` 新增 ↑/↓/Home/End 键盘导航（uni H5 亦可用）；`HnTour` Esc 只关闭并归还焦点；`/motion-icons/` 暂停按钮 label-in-name 对齐。新增 `tests/release-a11y.mjs`（36 axe scans 0，纳入 verify）；全站 126 页/8 模板 1440+390 无溢出、无页面错误，1440 全站 axe 0。
- **UI-56**：HnIcon 的 210 个图标全部从零重设计为 Vuno 自研原创（`lab/build/icon-paths.mjs`；8 组 / 21 旧别名 / 231 可用名），重写生成器 `build/icons.mjs`，移除第三方图标数据/来源/许可（`THIRD_PARTY_NOTICES.md`、官网 `licenses.txt` 同步）；HnIcon API 不变；`tests/icons-original.mjs` 守卫；`pnpm run verify` EXIT 0、微信 246/130、官网 root/pages verify 通过。详见 [UI-56 报告](../test-results/ui56-original-icons/REPORT.md)。

- UI-47 Demo Admin 接入新图标：`HnMenu` 的 `items[]` 支持可选 `icon`（`IconName`、16px、`collapsed` 时不显示）；Admin / Admin Pro 的导航、指标卡、空态与顶栏改用 `HnIcon`，删除 CSS 伪图标与汉字占位；修复 Admin Pro 命令按钮 aria-label 与侧栏 complementary 地标。已发布 gh-pages `c83c24b`（deployment 8845562023 success；1889 文件）；未改版本号，main / tag / npm 未动。
- UI-46 图标重新整理（**该第三方选型已在 UI-56 全部替换为 Vuno 自研原创；第三方数据/来源/许可已移除，本条仅作历史记录**）：调研 Lucide / Tabler / Phosphor / Remix / Heroicons / Iconoir / Material Symbols 后选 Lucide 1.96.0（ISC；Feather 派生 MIT），固定版本精选 210 个 24×24 图标、8 组、21 个旧别名（共 231 个可用名称，原 63 个名称全部兼容）。`HnIcon` 仍为 CSS mask + currentColor，新增 `stroke-width`（1–3，默认 2）；旧 7 个 CSS 形状改为 Lucide 线性形态，`HnRating` 改用独立 `.hx-rate-star`。`build/icons.mjs` / `icon-manifest.mjs` 生成 `icons.ts`，两包与官网许可附 `THIRD_PARTY_NOTICES.md`。官网新增 `/icons/` 图标库（搜索 / 分组 / 预览 / 复制）与首页 24 精选，组件示例 30 图标。Vue 入口 363.61 kB / gzip 73.94 kB；build、clients、verify（Chrome 159、axe 340 scans 0）、compile-weixin（182 / 98）、官网根与 Pages verify 通过。未验证微信 mask 运行时、Firefox / WebKit、读屏器；未改版本号。已发布 gh-pages `5cb39f1`（deployment 8844737857 success；1750 文件）；main / tag / npm 未动。
- UI-45 官网首页新增 63 个 `HnIcon` 图标墙（旧 7 + 新 56，直接使用框架 HnIcon），链接组件页 `/components/icon/`；`verify` 断言 63 图标；已发布 gh-pages `5c08d0d`。未改包内容/版本号。
- UI-44 `HnIcon` 扩充开发常用图标：保留 7 个纯 CSS 形状图标（add/check/close/search/right/left/star），新增 56 个常用线性图标（共 63 个名称；24×24 描边 path + CSS mask currentColor；支持 size 12–96、color、label；无新依赖）。示例改 30 图标墙。`/dome/` 等独立演示无 hash 时进入 `#/admin`；官网在线演示入口改为 `/dome/#/admin`。微信 mask 运行时未验证；未改版本号。
- UI-43 新增第 85 个组件 `HnOtpInput`（验证码输入）：`modelValue`/`length`（默认 6，1–12）/`numeric`/`complete`、错误与必填（useField）、逐位输入、多字符填充/粘贴、退格回上一格、左右键、H5 自动聚焦下一格并选中；微信端逐格点击；每格 aria-label/aria-invalid/inputmode、首格 one-time-code。演示登录改用 4 位 OTP；组件 85、文档 91、模板 8、清单 226；axe 340 scans 0。附 10 个开源 UI 库的可行性评估与不引入 React 依赖的路线。未改版本号、未发布。
- UI-42 官网与演示站上线级改版：首页新增特征、11 分组组件地图、8 模板、三步快速开始、6 FAQ、CTA 与四栏页脚（SSR）；90 页独立 description、canonical、robots、OG/Twitter、1200×630 分享图、manifest、apple-touch-icon、theme-color、JSON-LD（WebSite / Organization / SoftwareApplication / FAQPage / TechArticle / CollectionPage / BreadcrumbList）；sitemap lastmod、llms.txt、404 noindex 无 canonical；更新日志补 1.0.1-rc.3 预览。演示新增第 8 个模板「注册」及登录态/退出（`#/register`、本地模拟会话，非真实认证）；模板 7→8，公开清单 225 条。未改版本号、未发布。
- UI-41 axe 可访问性门禁：新增 `tests/a11y.mjs`（84 组件 × 双端 H5 × 1440/390，336 scans，0 violations，verify 末尾）；修复 Typography `aria-level`、Select/Calendar label-content-name、Tree 展开按钮 aria-hidden + 箭头键盘、List `role=list` 结构、VirtualList 滚动节点 tabindex、uni Image 内层 img alt（`platform.syncImageAlt`）、Transfer/ProTable 输入 aria-label。未改版本号、未发布。
- UI-40 过滤 / 搜索输入即时同步：`platform.ts` 新增 `bindNativeInput` 捕获桥；`HnSelect`（searchable）/ `HnSearchSelect` / `HnTransfer` / `HnTreeSelect` / `HnCascader` 即时过滤，关闭后旧查询不回流，SearchSelect 防抖保留且不重排；示例更新共享前缀数据；`tests/input-sync.mjs` 加 5 组即时过滤断言。仍 84 / 90 / 7；未改版本号、未发布。
- UI-39 H5 输入边界同步扩展：新增 `input-boundary.ts`；`HnInput` / `HnTextarea` / `HnInputNumber` 失焦 / 确认 / Enter 同步草稿与迟到回落（Textarea 组合结束读 DOM 全文）；`HnProTable.search` 与 `HnCommandPalette` 键盘动作前对齐原生输入；示例增加读取当前值 / 查询显示；`tests/input-sync.mjs` 扩展、`tests/mp-logic.cjs` 更新编译字段映射。仍 84 / 90 / 7；未改版本号、未发布。
- UI-38 第二份独立审查 V01–V05 修复：`HnDynamicForm` H5 输入边界同步（blur/confirm/`flush`、迟到回落、组合保护）与 `HnProForm` / `HnSearchForm` 提交前 flush；`HnProForm` 显式 `recordKey` 同键只换回调不再重读并保留草稿，暴露 `refresh()` / `reload()`；`HnCommandPalette` 使用分组展平顺序；`useTask` 代次化；`ledger` 未知文件只待审（`pendingFiles` / `ledger:approve`）；新增 `tests/input-sync.mjs`，强化 F04/F08 断言。未改版本号、未发布。
- UI-37 自动入账与 `chinaRegions`：`build/ledger.mjs` 自动核对导出/示例/验收清单、登记组件自动入 `files.json`（未知待审）、生成 `repository/ledger.json` 与 `docs/ledger.md` 并刷新标记计数，`build` 末尾与 `verify --check` 接入；新增中国省市数据（34 省级、451 下级）与 `HnCascader` 默认中国 / 浙江省 / 杭州市示例。
- UI-36 独立审查修复 F01–F15：ProForm 记录/超时/卸载旧提交防护（`recordKey`）、H5 a11y WeakMap、KeepAlive 弹层锁释放、Dialog 焦点与同轮互斥、ProTable `dataSourceKey`/`refresh()`、Cascader 选择序号、Tree 叶子索引/归一化、Picker/TimePicker 列变化、schema 自有键、task 迟清理；`HnInputNumber` 增 `validity`/`validate()`，`HnSelect`/`HnDatePicker` 增可判别类型；新增审计/契约回归并入 verify。
- UI-35 修复 Admin Pro 顶栏通知角标：通知按钮自带绝对定位计数和含未读数的 aria-label，不再以 HnBadge 行内胶囊当叠层徽标；全部已读收起。根主题新增对比度门禁（130 组文字配对 ≥4.5:1）纳入 `npm test`。
- UI-34 同类产品调研：新增第 84 个组件 `HnWatermark`（文本水印）；重复 SVG 瓦片、可调字号/颜色/旋转/间距/透明度/层级，`aria-hidden` 且不拦截交互。组件中心与官网当前为 84 个组件、90 份静态文档、7 个模板。
- UI-33 依赖安全：lab 与 Vue 消费端 Vite 5.4.21（锁同步）；pnpm overrides/npm overrides 升级 lab 的 minimist 1.2.8、jpeg-js 0.4.4 与 apps/uni 传递链中的 jpeg-js 0.4.4。apps/uni 的 Vite 保持 5.2.8（DCloud peer 精确要求）；Vue 包因构建变化重打，uni 包哈希不变。
- UI-32 跨浏览器：修复 WebKit 点击不聚焦按钮时弹层关闭后焦点未归还触发元素（共享 `browser.ts`）；uni H5 禁用 DCloud CDN 阴影预热（`apps/uni/src/h5.css`）；浏览器回归支持 Firefox/WebKit 引擎及 `verify:firefox` / `verify:webkit`，补亚像素与 uni H5 输入节流时序。
- Admin Pro（UI-31）：订单、活动、团队权限、通知、待办、偏好与分区保存在带版本的当前浏览器工作区，刷新后保留；系统设置可重置演示数据，损坏快照回落并重写。订单/客户/近 7 天报表改为浏览器端真实 CSV 导出；新增 `admin-pro-data.ts`、`admin-pro-workspace.ts`、`admin-pro-export.ts` 与 `tests/admin-pro-helpers.mjs`。
- 新增第 83 个组件 `HnCommandPalette`（命令面板）：分组命令列表、关键词过滤、↑↓/Enter/Esc 键盘与可访问角色；样式经 `_palette.scss` 进入共享 `style.css`。
- 新增第 7 个页面模板「运营中台 Pro」（AdminPro.vue）：工作台、订单中心、客户管理、营销活动、团队与权限、系统设置六个分区，使用本地模拟数据；入口 `#/admin-pro` / `pages/templates/AdminPro`。
- 组件中心、官网示例与五档回归同步扩展到 83 个组件、89 份静态文档、7 个模板入口。正式发布与 npm 尚未更新。

## 1.0.0（2026-12-23）

从早期实验包升级时，将 @huanian-ui/vue 和 @huanian-ui/uni 的导入改为 @vunojs/vue 和 @vunojs/uni，包括样式和子路径。没有过渡别名。已使用 RC2 的项目可直接安装对应正式包，组件名及事件保持不变。

- 首个正式版包含 82 个组件家族和 6 个页面模板，支持 Vue 3、PC Web、H5 与微信小程序。本轮扩容已获真机验收确认。
- [GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.1.0) 提供两个 tgz 和 SHA256SUMS，未发布至 npm。升级前保留原包及锁文件，回退时同步恢复依赖和导入路径。

## 候选版历史

### 0.1.0-rc.2

- 在首批基础上新增 65 个组件家族，合计 82 个。6 个页面模板单独计数。保留普通 Vue 和 uni-app 两个包及 Hn 导出。
- HnSelect 默认仍为单选。使用 multiple 时以字符串数组绑定，点选即更新。
- 组件中心支持分类搜索和命名插槽说明。旧版编辑草稿缺少封面时按无封面恢复。
- 回退时同步恢复旧版组件、示例源码和锁文件。正式版前仍需核对真机、触摸操作和已知限制。

### 首批候选

- 提供 17 个跨端组件和 7 个示例页。Vue 和 uni-app 两个包分别由独立宿主安装。
- 旧实验包接入方需将 @huanian-ui/vue 和 @huanian-ui/uni 改为 @vunojs/vue 和 @vunojs/uni，包括样式及子路径。组件名 Hn 前缀保持不变。回退时一起恢复旧包、导入路径和锁文件。
- 当前候选使用本地 tgz。微信真机、线上缓存和 npm 分发尚未完成验证。
