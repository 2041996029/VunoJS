# 变更说明

> 感谢贡献！请先阅读 [CONTRIBUTING.md](../CONTRIBUTING.md)、[SECURITY.md](../SECURITY.md) 与 [docs/dependencies.md](../docs/dependencies.md)。
> 安全漏洞请**不要**通过公开 PR 披露；先按 SECURITY.md 走私下渠道。
> 请删除不适用的条目，并确保所有链接、路径与命令在本仓库（公开导出树）中可执行。

## 摘要

- 这个 PR 解决什么问题或提供什么能力？
- 关联 Issue / 审查记录（可写 `Closes #...` 或说明来源）。

## 变更类型

- [ ] 缺陷修复（不改变公开 API 行为）
- [ ] 新功能 / 新组件 / 新文档（说明是否新增公开 API）
- [ ] 构建、测试或开发体验
- [ ] 依赖公告处置 / 安全加固（说明是否改变公开行为或支持范围）
- [ ] 治理、文档或 CI
- [ ] 破坏性变更 / 弃用（必须填写下方兼容性段落）

## 影响范围

- 影响的包：`@vunojs-ui/vue` / `@vunojs-ui/uni` / 官网与文档 / 构建与测试工具 / 仅仓库治理
- 影响的平台：普通 Vue 3 / PC Web / uni-app H5 / 微信小程序 / 工具栏
- 公开导出文件是否变化？若是，请说明新增/移除的公开路径及对应的导出映射（如 `.github/**`、`SECURITY.md`、`docs/*.md`）。

## 兼容性、弃用与迁移

- 是否改变公开导出、组件 prop/event/slot、公开实例方法、主题令牌或安装入口？
- 若弃用或移除公开 API：按 [CONTRIBUTING.md](../CONTRIBUTING.md#弃用与移除) 填写通知版本、替代写法、迁移示例、最早移除版本与停止支持日期。**通知版本本身与其后的第一个 minor 都不得移除旧 API；至少 90 天且至少跨过一个已发布 minor；最早移除版本为通知后的第二个 minor（如通知于 v1.2.x，最早 v1.4.0）。**
- 安全例外：若为紧急安全修复直接禁用不安全行为，请说明原因、替代写法、迁移期限与受影响版本，并在 CHANGELOG 的「安全」记录。
- 破坏性变更是否只进入新 major 或满足上述窗口的 minor？补丁版本不得包含破坏性变更。

## 测试与验证

请列出实际执行的命令、环境与结果；未测试项必须写明。

- 运行环境：Node.js、pnpm、操作系统、浏览器或微信开发者工具版本。
- 执行的检查（例如 `pnpm install --frozen-lockfile`、`pnpm run build`、`./build/clients.ps1`、`node tests/security-wx.mjs`、`node tests/contract.mjs`、`node tests/registry.mjs --weixin`、`node tests/security-advisories.mjs`；完整 `pnpm run verify` 与 CI 一致）。
- 回归结果与证据（日志、报告或截图路径；请脱敏）。
- 未测试的平台/场景及原因（CI 不运行微信开发者工具与真机步骤；这些结果需另行记录）。

## 安全与数据

- [ ] 未包含凭据、Cookie、私钥、真实 AppID、个人数据或未脱敏的线上日志；示例使用占位值。
- [ ] 若修改运行时使用统计（遥测）或其文档：已同步 `docs/telemetry.md`、公开 README 与测试，并说明对受管部署的影响（公开后缀上的私有部署默认上报；须在库加载前退出或声明严格模式）。
- [ ] 若修改依赖声明或锁文件：已核对依赖链与兼容性，未扩大升级无关依赖；在 [docs/dependencies.md](../docs/dependencies.md) 更新公告归档、可达性、责任角色、复查频率与升级计划，并运行 `node tests/security-advisories.mjs`。
- [ ] 若新增/修改公开文件：已确认不会将本地路径、审核报告、证据或私有文件带入公开导出；已在 `docs/github.md` 的导出规则中登记映射（如适用）。

## 回退方式

- 如何回退本次变更？是否涉及数据/锁文件/发布物/公开承诺，需要怎样复验？
