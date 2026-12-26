# Vuno JS 版本记录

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
