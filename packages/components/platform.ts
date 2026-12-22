// 微信编译时剔除浏览器适配器。普通 Vue 构建保留 H5 分支。
// #ifdef H5
import { bindOverlay } from "./browser";
// #endif
export function attach(kind: string, cancel: () => void, target: unknown): () => void {
  // #ifdef H5
  return bindOverlay(kind, cancel, target);
  // #endif
  // #ifdef MP-WEIXIN
  return () => {};
  // #endif
}

export function inputText(event: Event | { detail: { value: string } }) {
  if ("detail" in event && typeof event.detail === "object" && event.detail) {
    return event.detail.value;
  }
  return "target" in event ? (event.target as HTMLInputElement).value : "";
}
