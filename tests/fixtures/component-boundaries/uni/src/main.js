import { createSSRApp } from "vue";
import App from "./App.vue";
// 与 apps/uni/src/main.js 一致：真实 uni H5 消费端会安装无障碍桥接（键盘 Enter/Space 激活 uni-button）。
import { installH5A11y } from "@vunojs-ui/uni/h5-a11y";

export function createApp() {
  installH5A11y();
  return { app: createSSRApp(App) };
}
