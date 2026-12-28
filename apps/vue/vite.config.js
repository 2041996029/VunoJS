import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig({
  plugins: [vue()],
  // 开发服务器默认只监听回环地址，不向局域网/公网暴露；构建行为不受影响。
  server: {
    host: "127.0.0.1",
    fs: { strict: true },
  },
})
