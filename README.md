# Vuno JS

用一份 Vue 3 组件源码构建 PC Web、移动 H5 和微信小程序界面。当前版本为本地候选版，尚未发布至 npm。

## 选择安装包

| 使用场景 | 本地制品 | 接入方式 |
|---|---|---|
| 普通 Vue 3、响应式网页 | @vunojs/vue | ESM 具名导入、TypeScript 声明和公共样式 |
| uni-app Vue 3 的 H5、微信小程序 | @vunojs/uni | 导入 SFC 和公共样式，由宿主编译 |

组件中心提供 17 个组件的演示、接口和示例源码。另有登录、设置、数据管理、概览、编辑与媒体页面。示例使用本地数据，不提供真实认证、上传或业务服务。当前不支持原生 App。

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

将 artifacts 中对应的 tgz 复制到目标项目，再用 npm install 加文件相对路径安装。以下为普通 Vue 示例。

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
