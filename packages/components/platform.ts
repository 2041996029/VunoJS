import "./brand-console";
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

/**
 * 提交边界读取 H5 真实输入值。uni H5 的 input 事件有 100ms 节流，点击按钮触发 blur 时
 * 可能还没有把最后一个字符同步给 v-model；H5 直接读当前 DOM 值补齐这个快照边界。
 * 微信小程序没有 DOM，返回 null，由正常 input/confirm 事件路径负责。
 */
export function readInputValues(target: unknown): string[] | null {
  // #ifdef H5
  const host =
    target && typeof target === "object" && "$el" in target
      ? (target as { $el?: unknown }).$el
      : target;
  if (!(host instanceof Element)) return null;
  return [...host.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")].map(
    (input) => input.value,
  );
  // #endif
  // #ifdef MP-WEIXIN
  return null;
  // #endif
}

/**
 * 失焦后迟到的节流 input 与当前模型不一致（典型：刚点重置）时，把原生输入值拉回模型值，
 * 让 uni H5 内部 state 也经正常 input 路径收敛，避免表单显示旧文本但模型已清空。
 */
export function writeInputValue(target: unknown, index: number, value: string) {
  // #ifdef H5
  const host =
    target && typeof target === "object" && "$el" in target
      ? (target as { $el?: unknown }).$el
      : target;
  if (!(host instanceof Element) || index < 0) return;
  const input = host.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "input, textarea",
  )[index];
  if (!input || input.value === value) return;
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  // #endif
}

/**
 * H5 原生 input 捕获桥。uni H5 会在目标输入框的冒泡监听里 stopPropagation 并对事件做
 * 100ms 节流；在根节点捕获阶段直接读当前原生值，就能让过滤 / 搜索在每次键入时更新，
 * 不必等节流。组合输入期间跳过，compositionend 后用最终文本回调一次。
 * 微信端没有 DOM，直接 no-op，由普通 input 事件路径负责。
 */
export function bindNativeInput(target: unknown, handler: (value: string) => void): () => void {
  // #ifdef H5
  const host =
    target && typeof target === "object" && "$el" in target
      ? (target as { $el?: unknown }).$el
      : target;
  if (!(host instanceof Element)) return () => {};
  let composing = false;
  function read(event: Event) {
    const field = event.target;
    if (!(field instanceof HTMLInputElement) && !(field instanceof HTMLTextAreaElement)) return;
    const value = field.value;
    // 让 uni-input 自己的 onInput、value 回写和组件更新先完成，再在下一任务把同一值交给
    // 过滤组件；否则父级立即重渲染会与 uni 的 value 回写竞争（fill 后输入框会变空）。
    setTimeout(() => handler(value), 0);
  }
  const onInput = (event: Event) => {
    if (!composing) read(event);
  };
  const onComposeStart = () => {
    composing = true;
  };
  const onComposeEnd = (event: Event) => {
    composing = false;
    read(event);
  };
  host.addEventListener("input", onInput, true);
  host.addEventListener("compositionstart", onComposeStart, true);
  host.addEventListener("compositionend", onComposeEnd, true);
  return () => {
    host.removeEventListener("input", onInput, true);
    host.removeEventListener("compositionstart", onComposeStart, true);
    host.removeEventListener("compositionend", onComposeEnd, true);
  };
  // #endif
  // #ifdef MP-WEIXIN
  return () => {};
  // #endif
}

/** H5 是否由根节点原生 input 捕获桥驱动；微信端 false，继续走模板 @input。 */
export function hasNativeInput(): boolean {
  // #ifdef H5
  return typeof Element !== "undefined" && typeof document !== "undefined";
  // #endif
  // #ifdef MP-WEIXIN
  return false;
  // #endif
}

/**
 * uni H5 的 <image> 会把 alt 留在 uni-image 宿主上，内部原生 img 没有 alt。
 * H5 在挂载 / src 或 alt 变化后把同一文本同步到内部 img，保证无障碍树有替代文本。
 * 普通 Vue 的 alt 已由模板提供；微信端不走此 H5 适配。
 */
export function syncImageAlt(target: unknown, alt: string) {
  // #ifdef H5
  const host =
    target && typeof target === "object" && "$el" in target
      ? (target as { $el?: unknown }).$el
      : target;
  if (!(host instanceof Element)) return;
  for (const img of host.querySelectorAll("img")) {
    if (img.getAttribute("alt") !== alt) img.setAttribute("alt", alt);
  }
  // #endif
}
