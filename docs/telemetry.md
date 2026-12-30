# 运行时使用统计（遥测）与计量口径

> 适用：`@vunojs-ui/vue`、`@vunojs-ui/uni`（Vue 3 / uni-app H5 / 微信小程序共用 `usage-report.ts` 实现）与 `vunojs-admin` 后台的“框架使用统计”。  
> 状态：VunoJS **v1.2.0 起默认开启**；**v1.2.1 起加固**（公开后缀主机判定、`fetch` 显式请求策略、仅 2xx 成功后去重、显式主机允许清单、宿主声明的严格模式）。**v1.2.1 已于 2026-12-30 发布为正式版**（npm `latest`、GitHub `v1.2.1` 与生产官网）；线上行为以实际部署版本为准。  
> 证据与整改记录（内部工作区，不随公开导出）：`VunoJS-Remediation-20261230/evidence/privacy/telemetry-spec.md`、`evidence/privacy/requests-*.json`、`evidence/logs/telemetry/`；VUNO-PRIV-002（公开后缀上的私有部署）独立审查证据见 `VunoJS-Audit-20261230-v121/evidence/findings.json` 与 `evidence/build/delivery-findings.md`；本轮回归见 `lab/tests/usage-report.mjs` 实测输出。  
> 相关：[根 README](../README.md)（公开导出即仓库 README） · [组件包 README](../packages/components/README.md) · [贡献指南](../CONTRIBUTING.md) · 后台服务端视角见 `vunojs-admin/docs/USAGE-ANALYTICS.md`（后台仓库，不随本仓库发布）
>
> 路径说明：本文与公开导出树共用。正文中的 `lab/...` 为内部工作区路径；公开导出树省略 `lab/` 前缀（如 `lab/packages/components/usage-report.ts` → `packages/components/usage-report.ts`、`lab/tests/usage-report.mjs` → `tests/usage-report.mjs`），`lab/repository/{README,CHANGELOG,CONTRIBUTING,...}.md` 在导出树中提升为根目录同名文件；`lab/README.md`、`lab/repository/files.json`、整改/审查证据目录不随公开导出。**下文 Markdown 链接以公开导出树为准**（内部阅读组件相关链接时补 `lab/` 前缀）。

本文是客户端遥测行为的**权威说明**。其他位置（根 README、包 README、官网使用统计/更新日志、后台页面、服务端文档；内部工作区另有 lab README）如与本文不一致，以本文与 `lab/packages/components/usage-report.ts`（导出树 `packages/components/usage-report.ts`）源码、`lab/tests/usage-report.mjs`（导出树 `tests/usage-report.mjs`）实测为准。

## 1. 一句话版本

引入任一运行时组件或根入口时，VunoJS 会在主机名满足**公开后缀**条件时（**只能识别公开后缀，无法识别公有云/私有部署**），用 `fetch` 向 `https://www.vunojs.com/api/usage/report` 发送一次 `{"site":"<当前页面 hostname>","version":"<包版本>"}`；发送时声明 `keepalive: true`、`mode: "cors"`、`credentials: "omit"`、`referrerPolicy: "no-referrer"`，不发送 Cookie 与 Referer。按浏览器 **origin（协议 + 主机 + 端口）** 与 **UTC 日** 在 `localStorage["vunojs-usage-reported"]` 去重，**只有服务端返回 2xx 成功接收后才写入当日标记**；503/429/网络/CORS 失败不写入，下次加载重试。默认开启：**使用公开后缀域名的私有部署（如 `corp-app.example.com`）会被视为公开后缀主机，默认上报完整主机名与版本**。企业/受管部署若要求不参与，必须在**库加载前**显式退出（`<meta name="vunojs-usage-report" content="off">` 或 `window.__VUNOJS_USAGE_REPORT__ = false`），或改用非公开后缀，或在加载前声明严格模式（`window.__VUNOJS_USAGE_REPORT_MODE__ = "strict"` / `<meta name="vunojs-usage-report-mode" content="strict">`）仅允许显式主机清单上报；DNT、GPC、`navigator.webdriver`、SSR/Node/微信小程序自动跳过。

请求正文只有 `site` 与 `version`。**不发送** Cookie、Referer、访客身份、页面路径或表单内容；但浏览器与网络层仍会携带 **IP、User-Agent、Origin** 等传输层元数据，服务器访问日志可能记录。服务端 `report_count` 是**成功接收次数**，不是独立访客、站点样本或活跃用户数。

## 2. 开关、退出与严格模式

| 方式 | 写法/条件 | 生效范围 |
| --- | --- | --- |
| meta 关闭 | `<meta name="vunojs-usage-report" content="off">`（`off`/`false`/`0`，大小写不敏感） | **必须放在 `<head>` 中、库加载前**；对本页所有库实例生效 |
| 全局变量关闭 | 引入 VunoJS 前执行 `window.__VUNOJS_USAGE_REPORT__ = false` | 仅 `false` 关闭；缺省/其他值不关闭；必须在首次库执行前设置 |
| 严格模式（宿主声明，可选） | `<meta name="vunojs-usage-report-mode" content="strict">`（`<head>` 中、库加载前）或引入前执行 `window.__VUNOJS_USAGE_REPORT_MODE__ = "strict"` | 任一来源声明 `strict`（去空白、大小写不敏感）即启用；仅显式主机允许清单内主机可上报；缺省/其他值保持当前行为；关闭开关仍优先 |
| 显式主机允许清单 | `<meta name="vunojs-usage-report-hosts" content="host-a,host-b">`（`<head>` 中、库加载前）或引入前执行 `window.__VUNOJS_USAGE_REPORT_HOSTS__ = ["host-a"]` | 仅精确匹配（去空白/小写/去末尾点）；默认模式用于放行非公开后缀主机，严格模式下是唯一允许上报的主机清单 |
| Do Not Track | `navigator.doNotTrack === "1"`、`navigator.msDoNotTrack === "1"` 或 `window.doNotTrack === "1"` | 浏览器/扩展提供该信号时跳过 |
| Global Privacy Control | `navigator.globalPrivacyControl === true` | 浏览器/扩展提供该信号时跳过 |
| 自动化浏览器 | `navigator.webdriver === true` | 自动化/验收环境跳过 |
| 非公开后缀主机默认不上报 | 见第 3 节 | 单标签、IP、特殊用途/保留后缀、未知 TLD（**公开后缀上的私有部署不在此列**） |
| 非浏览器环境 | 无 `window`/`location`/`navigator`；协议非 `http:`/`https:` | SSR、Node、微信小程序、非网页环境跳过 |

- 优先级（冲突时）：**关闭（不参与）> 严格模式 > 默认公开后缀判定**。关闭开关优先于严格模式与显式主机允许清单：即使主机在清单中且声明了 strict，`meta=off` 或 `window.__VUNOJS_USAGE_REPORT__ = false` 仍不上报。
- **加载时机（关键）**：`meta` 与全局变量只在库首次执行时读取一次。关闭、严格模式与允许清单都必须在 `<head>` 或引入 VunoJS 之前的脚本中设置，才能在首次上报前生效；库已执行后再关闭/修改不会撤回本次已发出的请求，也不保证影响正在进行的去重与标记逻辑。异步 chunk、微前端或 SSR 注水场景请确保配置先于引入 VunoJS 的入口脚本执行。
- **任一来源**：关闭开关的 window 全局与 meta 任一命中即关闭；严格模式的 window 全局与 meta 任一为 `strict` 即启用（两者冲突时按更严格处理）。
- v1.2.0 与 v1.2.1 的退出写法完全兼容；v1.2.0 的 `meta`/全局开关行为保留。严格模式与显式主机允许清单为 v1.2.1 新增，旧版本不识别，不能用作旧版本上的退出手段（旧版本请用关闭开关）。
- 关闭不会清除已写入的 `localStorage` 单日标记；重新开启后若当日标记仍存在，当日不再上报，次日恢复。

### 2.1 企业 / 受管部署操作清单（库加载前）

适用：内网、受管终端、私有云、混合云等部署，尤其是**使用公开后缀域名（如 `corp-app.example.com`）但仅限内部访问**的站点。请在首次加载 VunoJS 之前选择并落实以下方式，写入站点模板、构建配置或接入检查单：

1. **完全退出（推荐，默认即不参与）**：在 `<head>` 最前面加入 `<meta name="vunojs-usage-report" content="off">`，或在引入 VunoJS 的脚本之前执行 `window.__VUNOJS_USAGE_REPORT__ = false`。二者可同时配置；不要在库已执行后再动态关闭。
2. **严格模式（声明式收敛）**：如确需统计但只允许特定主机，在 `<head>` 加入 `<meta name="vunojs-usage-report-mode" content="strict">` 并给出精确主机清单（`<meta name="vunojs-usage-report-hosts" ...>` 或引入前 `window.__VUNOJS_USAGE_REPORT_HOSTS__`）；清单为空时完全不上报。未列出主机（含公开后缀域、子域）均 0 请求；关闭开关仍优先。详见第 3.2 节。
3. **改用非公开后缀**：将内部站点改为 `.internal`、`.local`、`.lan`、`.corp`、`.intranet`、`.private` 等特殊用途后缀（或 IP/单标签），默认即不上报；如仍要上报，再显式加入主机允许清单。公开后缀的内部命名（`corp-app.example.com`、`portal.corp.example.cn` 等）**不会**被自动豁免。
4. **校验与留存**：上线前用浏览器 DevTools/抓包或合规模拟确认**首次页面加载**时没有 `POST https://www.vunojs.com/api/usage/report` 请求；把所选配置写入接入文档、代码评审清单与发布检查项。修改配置后须对首次加载复验（已发出的请求不会因事后关闭而撤回）。
5. **网络侧兜底**：受管环境可用 CSP `connect-src`、出口防火墙或代理阻止 `https://www.vunojs.com/api/usage/report`；此时客户端不写标记，每次加载会重试（直到被允许或站点关闭），请知悉重试流量。

## 3. 主机判定：默认只报“公开后缀主机”（不等于公开部署）

v1.2.1 起，`reportOnce` 在未关闭、未被 DNT/GPC/webdriver 等跳过的前提下，按以下规则决定是否上报：

**默认模式（未声明 strict）**：主机名命中显式主机允许清单，或满足以下全部条件时上报：

1. 协议为 `http:` 或 `https:`；主机名取 `location.hostname`（已小写、不含端口），去掉末尾点。
2. 主机名是**多标签合法 DNS 主机名**：总长 ≤ 253；每个标签 1–63 位，仅 `a-z`、`0-9`、`-`，不以 `-` 开头或结尾；至少两个标签。
3. 不是 IPv4/IPv6 字面量（`127.0.0.1`、`192.168.1.10`、`[::1]` 等）。
4. 末级 TLD 属于 **IANA 根区公开 TLD 清单**。
5. 主机名不是特殊用途/保留后缀，也不是其子域：`.internal`、`.local`、`.localhost`、`.test`、`.example`、`.invalid`、`.home`、`.corp`、`.lan`、`.intranet`、`.private`、`.arpa`、`.onion`（以及 `localhost` 本身）。

**主口径：以上是“公开后缀”判定，不是“部署性质/可达性”判定。** 浏览器只能拿到 `location.hostname`，无法判断站点是否真的公网可达、是否位于私有网络或只对公司内网开放。因此：

- 使用公开后缀域名的私有部署（如仅内网可达的 `corp-app.example.com`、`portal.corp.example.cn`、`intra.example.org`）仍会被判定为公开后缀主机，**默认上报完整主机名与版本**。
- 公开后缀清单不能证明“这是公开站点”；服务端也不做域名归属或可达性验证，收录与计数不代表站点对外公开。
- 需要不参与的企业/受管部署，必须在库加载前显式退出或声明 strict（见第 2、2.1 节），不能依赖“私有部署自动豁免”；改用非公开后缀（`.internal` 等）则默认不上报。
- 本文的“公开域名/公开后缀”均指“末级 TLD 在 IANA 公开根区清单内且非特殊用途后缀”的主机名，不表示站点实际向公众开放。

TLD 清单来自 <https://data.iana.org/TLD/tlds-alpha-by-domain.txt> 的 **2026122900 版**（2026-12-29 更新，SHA-256 `869A3C1BF6D80AC6755EBFE600399D50547D2169376DC495C82A4A1AE8D3853A`）。清单共 1435 项，排除特殊用途 `arpa` 后内嵌 **1434 项**（含 gTLD、全部已委派 ccTLD 与 IDN TLD）。清单与版本号写在 `lab/packages/components/usage-report.ts` 的 `PUBLIC_TLD_SOURCE` 注释中；原始下载文件保存在 `VunoJS-Remediation-20261230/evidence/privacy/iana-tlds-2026122900.txt`，生成脚本为同目录 `gen-tlds.mjs`。

判定边界（易混淆）：

- `example.com`、`www.example.com`、`shop.example.co.jp`、`example.de`、`xn--fsqu00a.xn--fiqs8s` 属于公开后缀（`.com`/`.jp`/`.de`/`.cn`），**允许**上报。
- `corp-app.example.com`（公开后缀上的私有部署）仍属公开后缀，**默认上报**；要不上报须在库加载前关闭、声明 strict 并给出清单外主机、或改用非公开后缀。
- `app.example`、`app.test`、`app.invalid`、`dev.example.internal`、`printer.local`、`nas.lan`、`intranet`、`127.0.0.1`、`shop.example.notarealtld` **不上报**。
- 子域按自身主机名判断：`app.example.com` 会被上报为 `site: "app.example.com"`（客户端不去 `www.`、不截取可注册域；服务端归一化时才去开头 `www.` 并合并站点）。
- 公开后缀清单是**逐日更新的静态数据**：新委派的 TLD 在代码更新前会被视为未知 TLD 而不上报；这是保守取舍。

### 3.1 显式主机允许清单（opt-in；严格模式下的白名单）

非公开后缀主机默认不上报；确需上报时，或需要在 strict 模式下限定允许上报的主机时，可在库加载前显式列出**精确主机名**（不支持通配符、不支持 CIDR）：

```html
<!-- 方式一：放在 <head> 中，多个主机用空白或逗号分隔 -->
<meta name="vunojs-usage-report-hosts" content="wiki.intranet, app.private.lan">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行；字符串数组或逗号/空白分隔字符串 -->
<script>window.__VUNOJS_USAGE_REPORT_HOSTS__ = ["app.corp.internal", "inventory"];</script>
```

- 允许清单中的主机名会被归一化（去空白、转小写、去末尾点）后与 `location.hostname` **精确匹配**；`other.corp.internal` 不会因为列出 `app.corp.internal` 而被放行。
- 默认模式下，清单用于**放行非公开后缀主机**；公开后缀主机本来就会上报，无需列入清单。严格模式下，清单是**唯一允许上报的主机集合**：公开后缀主机未列入也 0 请求，列入的非公开后缀主机按清单上报。
- 允许清单不绕过 `http:`/`https:`、meta/window 关闭、DNT、GPC、`navigator.webdriver` 限制。
- 显式允许的私有主机上报时，正文 `site` 即该主机名（例如 `app.corp.internal`）。请在站点隐私政策中如实披露。

### 3.2 宿主声明的严格模式（strict，v1.2.1 新增）

`lab/packages/components/usage-report.ts` 的 `isStrictMode()` 在库首次执行时读取 `window.__VUNOJS_USAGE_REPORT_MODE__` 与 `<meta name="vunojs-usage-report-mode">`。实现只依赖浏览器全局对象、零依赖；读取异常静默按“未声明 strict”处理（保守回退到当前默认行为，不影响宿主页面）。

- **启用条件**：任一来源值为 `strict`（去掉首尾空白、大小写不敏感）即启用严格模式；缺省或其他值（如 `default`、`relaxed`）保持当前默认行为。window 与 meta 冲突时按“任一为 strict 即 strict”处理。
- **判定**：严格模式下，仅当 `location.hostname` **精确命中**显式主机允许清单（第 3.1 节）时才继续上报；清单为空则完全不上报。未列入清单的公开后缀主机 0 请求；子域不因父域在清单中而放行。
- **不变项**：关闭开关（meta off / window false）仍最先判定并优先；DNT/GPC、`navigator.webdriver`、`http:`/`https:`、请求正文与传输层策略、去重、仅 2xx 后写标记、失败下次加载重试等规则全部不变。
- **加载时机**：与关闭开关相同，strict 配置必须在库首次执行前就位；库执行后再设置不会撤回已发出的请求。

```html
<!-- 方式一：放在 <head> 中、库加载前；严格模式 + 精确主机清单 -->
<meta name="vunojs-usage-report-mode" content="strict">
<meta name="vunojs-usage-report-hosts" content="portal.example.org, app.corp.internal">
```

```html
<!-- 方式二：在引入 VunoJS 之前执行（关闭开关仍优先于严格模式） -->
<script>
  window.__VUNOJS_USAGE_REPORT_MODE__ = "strict";
  window.__VUNOJS_USAGE_REPORT_HOSTS__ = ["portal.example.org", "app.corp.internal"];
</script>
```

- 严格模式只影响“哪些主机允许上报”，不改变上报内容、传输层元数据、去重与计量口径。旧版本库不识别 strict，升级前请保留关闭开关或先升级。

## 4. 请求正文与传输层元数据

### 4.1 请求

- 方法/端点：`POST https://www.vunojs.com/api/usage/report`。
- 仅使用 `fetch`：

```js
fetch(ENDPOINT, {
  method: "POST",
  mode: "cors",
  credentials: "omit",
  referrerPolicy: "no-referrer",
  keepalive: true,
  headers: { "Content-Type": "text/plain;charset=UTF-8" },
  body: JSON.stringify({ site: host, version: REPORT_VERSION }),
});
```

- **不再使用 `navigator.sendBeacon`**：v1.2.0 在 `sendBeacon` 成功进入队列（或 `fetch` 已发起）时即写当日标记；且 Beacon 无法由代码声明凭据与 Referrer 策略。v1.2.1 起只走 `fetch`，`navigator.sendBeacon` 不可用或未定义时仍正常上报；`fetch` 不可用（不存在或非函数）时直接跳过，不回退其他传输方式，也不写标记。
- `keepalive: true` 允许页面卸载后请求继续完成（受浏览器与请求体大小限制）。
- 仅当拿到响应且 `response.ok === true`（HTTP 200–299；服务端成功接收返回 **202**）才写入当日标记。`503`、`429`、`500`、网络失败、CORS 失败、被拦截器拒绝、fetch 同步抛错都不写标记，下次加载重试。
- 响应正文不读取、不存储；服务端返回 `{ "ok": true }`（错误时返回错误 JSON）。

### 4.2 正文

```json
{"site":"shop.example.com","version":"1.2.1"}
```

- `site`：当前页面 `location.hostname`（小写；不含协议、端口、路径、查询串；可能是显式允许的私有主机名，也可能是公开后缀上的私有部署主机名，如 `corp-app.example.com`）。
- `version`：`usage-report.ts` 中的 `REPORT_VERSION`，必须等于 `lab/package.json` 版本（测试校验）。当前为 `1.3.0`。
- 只有这两个字段。不包含访客/用户 ID、安装 ID、会话 ID、邮箱、页面路径、查询参数、表单内容、Cookie 或 Referer 值。服务端只读取 `site` 与 `version`，额外字段一律忽略。

### 4.3 传输层元数据与服务器日志

“不发送 IP/UA/Referer”是不准确的表述。准确口径是：

| 项 | 请求正文 | 请求头/传输层 | 服务器应用表 | 服务器访问日志 |
| --- | --- | --- | --- | --- |
| `site`、`version` | ✅ | — | ✅（`usage_sites` / `usage_daily`） | 可能出现在 URL 日志（端点路径不含正文；POST 正文默认不记） |
| IP 地址 | ❌ | ✅（TCP/HTTP 对端） | ❌ | ⚠️ 可能记录（取决于 Nginx/应用日志配置与保留策略） |
| User-Agent | ❌ | ✅（浏览器自动发送） | ❌ | ⚠️ 可能记录 |
| `Origin` | ❌ | ✅（跨域 POST 由浏览器自动发送） | ❌ | ⚠️ 可能记录 |
| Cookie | ❌ | ❌（`credentials: "omit"`） | ❌ | ❌（请求未携带） |
| Referer | ❌ | ❌（`referrerPolicy: "no-referrer"`，覆盖宿主页面更宽松的 Referrer-Policy） | ❌ | ❌（请求未携带） |

- 测试用合成端点域 Cookie 与宿主 `Referrer-Policy: unsafe-url` 验证：上报请求没有 `Cookie`、没有 `Referer`；`Origin` 与 `User-Agent` 仍在传输层出现，已如实披露。
- 服务器访问日志是否记录 IP/UA/Origin 以及保留多久，沿用生产 Nginx/应用日志配置；本功能没有关闭访问日志，也不承诺网络层匿名化。需要“应用与日志都不留 IP”时须另行配置日志过滤/关闭并评估运维影响。
- 严格的 `connect-src` CSP、广告/隐私拦截器、企业代理可能阻止请求；此时客户端不写标记，每次加载都会再次尝试（直到被允许或站点关闭开关）。

## 5. 去重、成功判定与重试

- 存储键：`localStorage["vunojs-usage-reported"]`，值为 UTC 日期字符串 `YYYY-MM-DD`（由 `new Date().toISOString().slice(0, 10)` 生成）。
- **去重范围**：`localStorage` 按 origin（scheme + host + port）隔离，因此去重也是**每个浏览器 profile 的每个 origin、每个 UTC 日**。不是“每浏览器每日一次”。`https://a.example.com`、`http://a.example.com`、`https://a.example.com:8443`、`https://b.example.com` 是四个不同 origin，可各自成功一次。
- **仅 2xx 成功后写入**：`localStorage.setItem(STORAGE_KEY, day)` 位于 `response.ok === true` 分支内。失败不标记；下次页面加载（同 origin、同 UTC 日、存储仍空）时重试。成功后同 origin 同 UTC 日重载不再发送。
- **重试语义是“下次加载重试”**，不是同页自动重试/退避；v1.2.1 不做定时重发。
- **并发**：`localStorage` 的“读—发—写”不是原子事务。受控测试中，两个标签页同时冷启动且响应被延迟时，各成功发送 1 次（共 2 次接收），之后重载不再新增。客户端不实现跨标签锁；并发窗口下同 origin 同日可能多于 1 次成功接收。
- **跨 UTC 日**：以 UTC 日期为准，与浏览器本地时区无关。测试在 `Asia/Shanghai` 时区下：`2026-12-30T23:59:50Z` 记 `2026-12-30`，`2026-12-31T00:00:10Z` 重新上报并记 `2026-12-31`。
- **存储不可用/被禁用**：`localStorage` 访问或读写抛异常时，客户端仍会尝试上报（保留本次机会），但无法去重，**每次页面加载可能各成功一次**。若 `getItem` 抛错但实际存储可写，也按“无法去重”处理。
- **清空站点数据/隐私模式**：清除 `localStorage` 后，同 UTC 日可再次成功上报。隐私模式可能每次会话可写或直接禁用存储。
- **跨版本升级**：v1.2.0 在“发起/排队”时即写当日标记；v1.2.1 只在 2xx 后写。若同一 origin 当日已由 1.2.0 写入日期，升级到 1.2.1 后当日会被视为已上报（即使 1.2.0 的那次实际失败）。v1.2.0 已写入的失败日标记无法补救，次 UTC 日恢复重试。v1.2.1 不迁移、不清除旧标记。
- **`www` 合并发生在服务端**：`www.example.com` 与 `example.com` 的客户端 `site` 不同、origin 也不同（可能各成功一次）；服务端入库时去掉开头 `www.` 合并为同一站点，因此同一站点记录的 `report_count` 可包含多个 origin/浏览器的接收。

## 6. 服务端计量口径（成功接收次数）

端点 `POST /api/usage/report` 的处理顺序：解析与校验（仅 `site`/`version`，4 KB 上限）→ 限流检查（每站点 10 分钟 600 次、每 IP 10 分钟 120 次）→ 在同一数据库事务中写入 `usage_sites`（upsert，`report_count + 1`）与 `usage_daily`（按 UTC 日、hostname、version 聚合，`report_count + 1`）→ 事务提交后返回 `202`。任一写入失败会回滚，路由返回 5xx，不留下半条接收记录，客户端不写当日标记、下次加载重试。

| 指标/字段 | 口径 | 不能解释为 |
| --- | --- | --- |
| 客户端尝试 | **不记录**。客户端无尝试日志、无失败队列；服务端无法区分“未接入/被拦截/DNT/未升级”和“尝试失败” | 请求量、曝光量 |
| `usage_sites.report_count`（API `reportCount`） | **成功接收次数**：服务端通过校验与限流、完成写入并返回 202 的次数累加 1。`422`/`429`/`5xx`/网络或 CORS 失败不累计；人工登记初始为 0，不计入接收 | 独立访客、独立用户、独立站点数、页面浏览量、活跃用户 |
| `usage_daily.report_count` / 趋势 `reports` | 按 UTC 日期与（hostname、version）聚合的成功接收次数；仅主动上报，不含人工登记；**已归档站点的历史日聚合仍计入趋势**（归档只影响站点列表/版本分布/统计卡） | 站点活跃度、用户活跃度；趋势为成功接收次数的时间分布 |
| `stats.active30` | 近 30 天内 `last_seen_at` 落在窗口内且状态为 `active` 的**站点数**；`last_seen_at` 只由成功接收更新；人工登记站点无 `last_seen_at` 不计入 | 活跃用户数、月活（MAU）、在线站点数 |
| `stats.reported` / `stats.manual` | 非归档站点中来源为 `report`/`both` 与 `manual`/`both` 的站点数（`both` 两边都计） | 流量来源、真实采用量 |
| `stats.total` | 非归档站点数（人工 + 上报合并后的站点样本） | 全网使用方总数；只覆盖已收录站点 |
| `stats.archived` | 已归档站点数 | 已下线/已流失站点（人工归档动作） |
| `versions` | 非归档站点按各自**最近一次成功接收/人工填写**的版本计数；人工登记未填版本不计入；`unknownVersion` 单列 | 各版本真实运行时长/安装量 |
| 独立访客/活跃用户 | **未测量**：不采集/不存储访客或安装标识；无 installId、无 Cookie、无指纹 | 任何“用户数”结论 |

口径要点：

- `report_count` 是**服务端成功接收事件的累计**，不是“站点被访问次数”。同一浏览器不同 origin、多标签并发、多设备/浏览器、清空存储或禁用存储都会增加接收次数；限流（429）会截断高频站点的成功接收。
- 一个站点只要有一次成功接收就会出现在 `/api/usage`；`active30` 只用最近一次成功接收时间判断，不反映用户活跃。
- 公开上报为**站点自报**，可被任意伪造；服务端不做域名归属验证。仅用于采用趋势参考，**不能用于授权、计费、法律证据、安全决策或对第三方作结论**。
- 客户端“公开后缀”判定、严格模式与关闭开关由 v1.2.1+ 执行；**服务端保持旧版兼容**，只做主机名归一化（多标签 FQDN 或 IPv4；单标签 422），不重复 TLD 白名单，也不校验域名归属或实际可达性。因此 1.2.0 旧客户端、旧版手工接入代码或使用公开后缀的私有部署仍可能把 `dev.example.internal`、`corp-app.example.com` 这类主机名上报入库；`inventory` 这类单标签会被服务端 422。人工登记可登记 `.test`/`.internal` 等内部或演示站点。运营侧不应把收录域名当作“已确认公开站点”，也不能据此判断站点实际对外可达或已参与统计。
- `GET /api/usage` 的 `usage.observation` 字段给出机器可读口径（`reportCount.semantics = "successful_receipts"`、`includesAttempts = false`、`includesFailures = false`、`uniqueVisitors = false`、`uniqueSites = false`、`active30.semantics = "sites_with_successful_receipt_last_30_days"`、`uniqueUsers = false`、`dedupeUnit = "browser-origin-per-utc-day"`、`attempts/failures = "not_recorded"`）。

## 7. 观测定义与偏差（OPS-001）

| 观测项 | 是否记录 | 说明与偏差 |
| --- | --- | --- |
| 客户端尝试 | ❌ | 不记录；无法估算被 CSP/拦截器/DNT/GPC/未升级/存储策略挡掉的量 |
| 成功接收次数 | ✅（`report_count`） | 202 接收并入库；不等于活跃用户或独立站点；多 origin/并发/多设备/清空存储会重复计；限流会少计 |
| 站点样本 | ✅（`usage_sites` 行） | 只包含升级到 1.2.0+ 且至少成功一次、或人工登记的站点；不是全网发现；自报可伪造 |
| 近 30 天有接收的站点 | ✅（`active30`） | 站点数，不是用户数；以成功接收时间判断 |
| 版本分布 | ✅ | 最近一次成功接收/人工填写的版本；不是各版本安装量 |
| 独立访客/活跃用户/留存 | ❌ | 未测量；无标识、无 Cookie、无跨站追踪 |

因此：`成功接收次数 ≥ 站点样本数`、`活跃用户数` 与 `独立访客数` 均不可由本统计推出；发布运营结论时须标注“成功接收次数（receipts）”，不得改写为“活跃用户/站点采用量”。2026-12-30 整改后口径切换：1.2.0 的“尝试即标记”数据与 1.2.1 的“成功接收才标记”数据在成功/失败混合流量下不可直接同比；若需长期趋势，建议在 1.2.1 部署后单独标注切换日期，旧记录不重算。

## 8. 披露同步位置

| 位置 | 内容 |
| --- | --- |
| 本文 | 权威披露、策略、计量、限制 |
| [根 README](../README.md)（公开导出即仓库 README） | 默认开启、公开后缀判定（不区分公有云/私有部署）、加载前退出、strict 模式、正文/传输层元数据、去重重试、加固点 |
| [组件包 README](../packages/components/README.md) | 随 npm 包分发的披露；公开后缀口径与私有部署提示；加载前退出写法；strict 模式；显式主机配置；计量口径 |
| lab README（仅内部工作区，不随公开导出） | 工程入口的简述与链接（内部工作区；公开导出时工程入口以仓库 README 与贡献指南为准） |
| 官网使用统计/更新日志（`lab/apps/vue/website/Pages.vue`） | 面向访问者的权威披露文本（由 website 任务按 `telemetry-spec.md` 与本文同步；必须包含“公开后缀≠公有部署”、加载前退出与 strict 模式） |
| 仓库 README 遥测段（`lab/repository/README.md`） | 面向仓库访问者的披露（由 website/governance 任务同步；必须包含公开后缀口径、加载前退出与 strict 模式） |
| `vunojs-admin/admin/pages-usage.js` | 后台页面口径、失败不记录、非活跃用户、传输层元数据、旧版接入代码 |
| `vunojs-admin/docs/USAGE-ANALYTICS.md` | 服务端视角的能力/API/存储/边界 |
| `vunojs-admin/server/src/usage.mjs` | `USAGE_OBSERVATION` 机器可读口径与 `GET /api/usage` 的 `observation` |

## 9. 更新公开 TLD 清单

1. 从 IANA 下载最新 `tlds-alpha-by-domain.txt`，记录版本号（文件头 `# Version ...`）与 SHA-256。
2. 在 `lab/packages/components/usage-report.ts` 中把 `PUBLIC_TLD_SOURCE` 替换为新清单（小写、空格分隔、排除 `arpa`）；同步注释中的版本号/日期/条目数；`SPECIAL_USE_SUFFIXES` 保持拒绝清单。
3. 同步更新 `lab/tests/usage-report.mjs` 中静态断言（条目数 > 1000、常见 TLD、特殊用途不在清单）与新增 TLD 的用例（如有）。
4. 在 `lab` 执行 `pnpm run build`、重新安装当前 tgz 到 `apps/vue` 与 `apps/uni`（本地 tgz 安装见 `lab/README.md`，仅内部工作区），执行 `node tests/usage-report.mjs`，全部通过后再发布。
5. 整改记录中的生成脚本 `VunoJS-Remediation-20261230/evidence/privacy/gen-tlds.mjs` 可用于从 IANA 原文件回放生成（替换 `__TLD_LIST__` 占位符）。

## 10. 验证与证据

在隔离副本 `VunoJS-Remediation-20261230/work/telemetry/huanian-ui/lab`（内部工作区）执行：

```powershell
pnpm run build
# 把 artifacts/vunojs-ui-{vue,uni}-1.2.1.tgz 安装到 apps/vue 与 apps/uni（等价于 build/clients.ps1 的安装步骤）
node tests/usage-report.mjs
```

本轮 VUNO-PRIV-002 回归（2026-12-30，Windows、Chrome 通道）在同一工作区 `huanian-ui/lab` 串行抢锁执行 `pnpm run build` → `./build/clients.ps1` → `node tests/usage-report.mjs`：构建与安装退出码 0，测试退出码 0、输出 `USAGE REPORT OK`；新增的公开后缀私有主机默认上报、加载前关闭（meta off / 引入前内联脚本 window false / init 脚本 false 共 3 种）、strict 模式（window / meta / 关闭优先 / 精确匹配 / 空清单 / 触发条件）用例全部通过。测试全程用 `context.route("**/*")` 拦截请求，只响应合成页面与合成端点，不访问真实网络、不向生产端点发送请求。

`lab/tests/usage-report.mjs` 全程用 Playwright 拦截 `**/*`，只响应合成页面与合成上报端点，不访问真实网络。覆盖：

- 静态：版本/端点/公开 TLD 清单/特殊后缀/fetch 选项/无 `sendBeacon`/`response.ok` 判定/退出开关/strict 模式常量与实现（window 与 meta 名称）/安装包与构建产物。
- 运行时：默认公开域上报、正文仅 `site`/`version`、Cookie 与 Referer 不随请求（含合成端点域 Cookie 与宿主 `unsafe-url`）、`Origin`/UA 仍在传输层、sendBeacon 调用 0 次；**公开后缀上的私有主机 `corp-app.example.com` 默认上报（口径记录，非私有域豁免）**；**公开后缀主机在库执行前关闭（`<head>` meta off、引入前内联脚本 window false、页面脚本前全局 false）均 0 请求、0 标记、0 次 sendBeacon**；meta/window/DNT/GPC/webdriver 退出；meta 关闭优先于允许清单；20 类非公开主机（localhost、IPv4/IPv6、单标签、13 个特殊后缀、未知 TLD）0 请求；5 个公网 ccTLD/IDN 上报；显式私有主机 window/meta 允许清单精确匹配；**strict 模式（window / meta）：仅清单内主机上报、未列出公开域与私有域 0 请求、关闭开关优先（meta off / window false）、清单精确匹配（子域/前缀拼接/其它公开域 0 请求）、空清单 0 请求、任一来源声明 strict 即启用、非 strict 值保持当前行为**；503/429/500/网络失败不标记且重载重试、成功后不再重复；跨协议/端口/多 origin 分别计数；UTC 跨日；并发标签页各一次；存储禁用每次加载各一次；sendBeacon 缺失正常上报；fetch 缺失跳过。

证据路径：`VunoJS-Remediation-20261230/evidence/logs/telemetry/`（`build.log`、`install-clients.log`、`usage-report.log`、`server-tests.log`、`admin-verify-usage.log` 等）与 `evidence/privacy/`（原始请求/观察记录、IANA 清单、`telemetry-spec.md`）。

## 11. 已知限制与残余风险

- **旧版客户端不可修复**：1.2.0 及更早版本（或旧版手工接入代码）仍可能上报私有主机名、携带 Cookie/Referer、尝试即标记；升级到 1.2.1 后行为才改变。服务端未强制公开 TLD 白名单（保持旧版兼容）。
- **公开后缀无法识别部署性质（VUNO-PRIV-002）**：客户端只看 `location.hostname`，使用公开后缀的私有部署（如 `corp-app.example.com`）默认仍会上报完整主机名与版本；服务端也不做归属/可达性验证。缓解手段是库加载前显式退出、strict 模式仅允许显式主机清单、改用非公开后缀；这些均依赖宿主正确配置，**不是服务端强制**。
- **strict 模式是宿主自声明，不是强制策略**：只在宿主于库加载前正确设置并维护清单时生效；配置遗漏、库加载后才设置、动态拼接页面/微前端中清单未覆盖、或宿主页面被注入脚本篡改全局变量时不能提供保护。旧版本库不识别 strict。需要硬性不参与时请用加载前关闭并提供网络侧兜底（CSP/代理/出口策略）。
- **服务端日志**：Nginx/应用访问日志可能保留 IP、User-Agent、Origin；本功能未改日志配置与保留期。
- **去重非严格**：无跨标签锁；并发、多 origin、多设备/浏览器、清空存储、存储禁用、隐私模式都会产生额外成功接收；`report_count` 只表示接收次数。
- **受限环境**：CSP `connect-src`、广告/隐私拦截器、企业代理会阻止请求；DNT/GPC 依赖浏览器暴露；`navigator.webdriver` 可被非常规自动化绕过，只用于减少开发/验收流量。
- **自报可伪造**：无域名归属验证；任何客户端都可向端点提交任意站点/版本。
- **TLD 清单静态**：新委派 TLD 在代码更新前不上报；`example.com` 等保留文档域名因末级 TLD 为 `.com` 仍属“公开后缀”而允许上报（如被用于测试，只是测试流量）。
- **加载前配置的时序边界**：`meta`/全局变量只在库首次执行时读取一次。若配置晚于库执行（异步 chunk、延迟初始化、微前端挂载顺序不当），首次上报已经发生；关闭不会撤回已发出的请求，也不会清除已写入的单日标记。
- **不测量独立用户**：有意不引入 installId/Cookie/指纹；因此无法从本统计得出活跃用户、留存或独立访客。
- **1.3.0 已发布/已部署（2026-12-30）**：上报逻辑沿用 1.2.1 加固口径，`REPORT_VERSION` 随 1.3.0 发布更新为 `1.3.0`；npm `latest=1.3.0`，生产官网已部署 1.3.0，线上行为以实际部署版本为准。
