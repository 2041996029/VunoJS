# Vuno JS 版本记录

## 未发布

### 首批候选

- 提供 17 个跨端组件和 7 个示例页。Vue 和 uni-app 两个包分别由独立宿主安装。
- 旧实验包接入方需将 @huanian-ui/vue 和 @huanian-ui/uni 改为 @vunojs/vue 和 @vunojs/uni，包括样式及子路径。组件名 Hn 前缀保持不变。回退时一起恢复旧包、导入路径和锁文件。
- 当前候选使用本地 tgz。微信真机、线上缓存和 npm 分发尚未完成验证。
