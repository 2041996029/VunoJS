// VUNO-18 新增组件示例：HnCodeBlock（纯文本转义 + 差异）与 HnCopyButton（真实剪贴板 + 手动降级）。
// 由 catalog.mjs 合并进组件中心；只使用公开接口，body 中出现的组件名即导出名。
export const examples = [
  {
    name: "HnCodeBlock",
    title: "代码块",
    group: "数据展示",
    body: '<HnCodeBlock :code="snippet" language="ts" label="请求示例" />\n<HnCodeBlock :code="patch" language="diff" diff label="变更对比" />',
    platform:
      "纯文本转义渲染（不使用 v-html），HTML/脚本/模板语法按原文显示；差异模式逐行识别 +（新增）/ -（删除）/ 空格（上下文）前缀，同时显示符号、底色与左侧色条，并给读屏补充「新增：/删除：」文字；可横向与纵向滚动，缺省最大高度 360px，maxHeight 可传数字（px）或长度字符串；复制按钮只在剪贴板成功后显示「已复制」，失败提示手动选择代码复制。",
    error:
      "不要把代码内容拼进 v-html 或 innerHTML；复制失败不会伪造成功，也不要通过日志或错误文案输出 Token、密钥等敏感内容。",
    state: [
      "const snippet = [",
      "  'const endpoint = \"https://example.invalid/api\";',",
      "  'fetch(endpoint, { method: \"POST\" });',",
      '].join("\\n")',
      "const patch = [",
      "  '@@ -1,3 +1,3 @@',",
      "  ' const api = \"/v1\";',",
      "  '-const timeout = 3000;',",
      "  '+const timeout = 8000;',",
      '].join("\\n")',
    ].join("\n"),
  },
  {
    name: "HnCopyButton",
    title: "复制按钮",
    group: "数据展示",
    body: '<HnCopyButton :text="snippet" label="复制请求示例" manual-fallback @copied="onCopied" @failed="onFailed" />\n<text role="status">{{ status }}</text>',
    platform:
      "点击后真实调用 navigator.clipboard.writeText，Promise 成功后才显示「已复制」并发出 copied；失败或环境不支持时显示可读错误并发出 failed(\"unsupported\" | \"denied\")，不伪造成功。manualFallback 开启时展开只读文本框并自动聚焦/全选，引导手动复制；成功提示 2 秒后复位，卸载与文本变化会清理计时器。",
    error:
      "复制内容可能包含 Token、口令或密钥：组件不记录、不持久化；失败时请让用户手动复制，不要输出到日志或遥测；微信端没有剪贴板 API 时只提示手动复制。",
    state: [
      'const status = ref("等待操作")',
      "const snippet = ['const endpoint = \"https://example.invalid/api\";', 'fetch(endpoint, { method: \"POST\" });'].join(\"\\n\")",
      'function onCopied() { status.value = "已复制，宿主收到 copied" }',
      'function onFailed() { status.value = "复制失败，宿主收到 failed" }',
    ].join("\n"),
  },
];
