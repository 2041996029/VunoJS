# Vuno JS 贡献说明

从 main 创建短期分支，按功能或修复拆分变更，提交前执行 README 中的构建与回归步骤。通过 Pull Request 说明动机、影响、测试环境、未测平台及回退方式。

- packages/components 维护唯一 SFC 源码、TS 逻辑与组件样式。通用主题在 theme/theme.css，图标在 brand。不要将仅浏览器支持的接口直接放进共享渲染路径。
- 新组件同步公开导出、tests/expected.json、example/catalog.mjs 与调用示例。组件中心覆盖完整清单，项目管理页另用 tests/project.json 固定已有调用。新组件须添加交互断言，组合组件还要在 tests/imports.mjs 逐一列出允许的直接及间接组件依赖。维护各端相同的属性、事件与数据模型。
- 在 example 修改页面模板。build 生成两个 apps 工程的页面和图标脚本。保留宿主自己的 npm 锁文件，不要通过源码别名绕过安装。
- 修改组件时在独立宿主验证宽屏与窄屏。安装微信开发者工具并配置 cli.bat 后使用 ./tests/compile-weixin.ps1。仅对自己的示例项目启用端口 19536 并执行 pnpm run verify:wx。回到项目管理首页后，运行 node tests/catalog-wx.cjs 检查微信演示挂载。微信模拟器结果与真机结果分开记录。
- 版本以 package.json 为准。不要提交依赖目录、产物、私有配置、凭据、构建缓存或本地报告。第三方内容需附许可依据。
