# Vuno JS

**82 个组件家族 · 6 个页面模板 · Vue 3 / H5 / 微信小程序**

用一份 Vue 3 组件源码构建 PC Web、移动 H5 和微信小程序界面。[v1.0.0 正式版](https://github.com/2041996029/VunoJS/releases/tag/v1.0.0) 提供两个独立安装包，尚未发布至 npm。

## 选择安装包

| 使用场景 | 本地制品 | 接入方式 |
|---|---|---|
| 普通 Vue 3、响应式网页 | @vunojs/vue | ESM 具名导入、TypeScript 声明和公共样式 |
| uni-app Vue 3 的 H5、微信小程序 | @vunojs/uni | 导入 SFC 和公共样式，由宿主编译 |

组件中心支持按中英文名和分类搜索，展示当前端的可复制源码、属性、事件、插槽及使用限制。示例使用本地数据，不提供真实认证、上传或业务服务。当前不支持原生 App。

## 组件分类

| 类型 | 数量 | 使用场景 |
|---|---:|---|
| 基础与布局 | 12 | 图标、排版、响应式栅格、侧栏、面板分隔 |
| 表单与日期 | 15 | 输入校验、多选、数字、评分、日期范围、时间、年月 |
| 高级表单 | 5 | 级联、树形选择、异步搜索、动态表单、穿梭框 |
| 数据展示 | 16 | 表格、分页、统计、时间线、固定行高虚拟列表 |
| 反馈与导航 | 20 | 通知、抽屉、确认、指引、标签页、步骤条与菜单 |
| 移动端 | 9 | 底部导航、轮播、下拉刷新、滑动操作与滚轮选择 |
| 高级业务 | 5 | ProTable、ProForm、上传队列、权限展示与搜索表单 |

## 页面模板

从项目管理页进入下列示例。复用时修改 example 内的 Vue 模板，两个宿主的生成目录会在构建时更新。浮层、深色主题和表单使用相同的组件包。

| 模板 | 源文件 | 可体验的流程 |
|---|---|---|
| 管理后台 | Admin.vue | 桌面侧栏、移动抽屉与页面入口 |
| 登录 | Login.vue | 演示验证码、表单校验和失败重试 |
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

从 [GitHub Release](https://github.com/2041996029/VunoJS/releases/tag/v1.0.0) 下载对应的 tgz 和 SHA256SUMS，或使用本地构建的 artifacts。将包复制到目标项目根目录，按宿主选择一条命令。

```sh
# Vue 3 / PC Web
npm install ./vunojs-vue-1.0.0.tgz

# uni-app / H5 / 微信小程序
npm install ./vunojs-uni-1.0.0.tgz
```

以下为普通 Vue 示例。

```vue
<script setup lang="ts">
import { ref } from "vue"
import { HnDatePicker } from "@vunojs/vue"
import "@vunojs/vue/style.css"
const date = ref("")
</script>
<template>
  <div class="hx-root">
    <HnDatePicker v-model="date" label="发布日期" />
  </div>
</template>
```

uni-app 请在 App.vue 的全局样式块导入 `@vunojs/uni/style.css`，在页面使用 `import HnDatePicker from "@vunojs/uni/HnDatePicker.vue"`，外层容器使用 view。切换深色时在 hx-root 同一节点添加 hx-dark。

## 许可与反馈

框架自有代码和随附主题 CSS 使用 MIT。Vuno 标志保留全部权利，仅获准随项目展示。第三方依赖遵循各自许可。提交问题请附脱敏的最小复现、系统、浏览器或微信版本。不要上传账号信息、私钥、日志原件或用户照片。
