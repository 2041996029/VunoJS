# 第三方与图标来源声明

Vuno JS 自有源码与主题按 [MIT](LICENSE) 提供。本文件说明交付包中图标数据的来源，以及随附第三方组件的许可边界。

## Vuno JS 图标：全部自研原创

- `@vunojs-ui/vue` 与 `@vunojs-ui/uni` 的 `icons.ts` 内置 **210 个 24×24 线性图标**（8 组、21 个旧名称别名，共 231 个可用名称），以及 `HnMotionIcon` 的 **18 个循环加载动效**。
- 上述图形的路径、构图、关键帧与样式全部由 Vuno JS 项目从零设计并独立实现：HnIcon 源为 `lab/build/icon-paths.mjs`（UI-56），动效源为 `motion-icons.ts`、`_moments-*.scss` 与 `_motion-icons*.scss`（UI-53）。未复制任何第三方图标库的路径、图形、字体或素材；交付包不包含任何第三方图标数据、署名或图标许可文本。
- 这些图标随 Vuno JS 自有源码按 [MIT](LICENSE) 提供；图标名称（如 home、search）为通用语义名，保留用于 API 兼容，不代表任何第三方来源。
- 维护约定：图标修改请改 `lab/build/icon-paths.mjs` 后运行 `node lab/build/icons.mjs`，再重建双包与官网；`tests/icons-original.mjs` 校验 210 个名称/路径数量、几何唯一性、允许标签与“当前交付面无第三方图标署名”。

## 其他第三方

交付包不捆绑 Vue 运行时；Vue 由使用方安装。官网 `licenses.txt` 另行列出 Vuno JS 源码许可、本声明、Vue 的 MIT 许可文本与品牌标识声明。构建/测试工具（Vite、axe-core、Playwright 等）不随组件包发布。
