import { defineConfig } from "vite"
import uni from "@dcloudio/vite-plugin-uni"

export default defineConfig({
  plugins: [uni()],
  // 开发服务器默认只监听回环地址，不向局域网/公网暴露；
  // 这是 GHSA-93m4-6634-74q7（Windows 下 server.fs.deny 反斜杠绕过）的触发前提之一。
  server: {
    host: "127.0.0.1",
    fs: { strict: true },
  },
})
