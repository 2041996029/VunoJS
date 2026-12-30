import "./brand-console";
import {
  ref,
  watch,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  type Ref,
} from "vue";
// #ifdef H5
import { bindFloat } from "./browser";
// #endif
export function useFloat(open: Ref<boolean>, close: () => void, focus = true) {
  const root = ref<unknown>(),
    panel = ref<unknown>();
  // #ifdef H5
  let release: ((restoreFocus?: boolean) => void) | undefined;
  // KeepAlive 失活时组件仍在但 DOM 被移出文档：必须释放监听与统一栈条目（不抢焦点），
  // 再在激活且仍打开时按当前打开顺序重新登记；关闭、失活、卸载共用同一条释放路径。
  let suspended = false;
  const element = (v: unknown) =>
    v && typeof v === "object" && "$el" in v ? (v as { $el?: unknown }).$el : v;
  function bind() {
    if (suspended || release || !open.value) return;
    const box = element(root.value),
      el = element(panel.value);
    if (!(box instanceof HTMLElement) || !(el instanceof HTMLElement)) return;
    release = bindFloat(box, el, close, focus);
  }
  function unbind(restoreFocus: boolean) {
    const stop = release;
    release = undefined;
    stop?.(restoreFocus);
  }
  watch(
    open,
    (on) => {
      unbind(true);
      if (on) bind();
    },
    { flush: "post" },
  );
  onActivated(() => {
    if (!suspended) return;
    suspended = false;
    bind();
  });
  onDeactivated(() => {
    suspended = true;
    unbind(false);
  });
  onBeforeUnmount(() => {
    suspended = true;
    unbind(false);
  });
  // #endif
  return { root, panel };
}
export function jump(id?: string, smooth = true) {
  // #ifdef H5
  if (typeof window !== "undefined") {
    const el = id ? document.getElementById(id) : window;
    if (!el) return false;
    const behavior =
      smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "smooth"
        : "instant";
    if (el instanceof HTMLElement) el.scrollIntoView({ behavior });
    else el.scrollTo({ top: 0, behavior });
    return true;
  }
  // #endif
  return false;
}
export function hoverDevice() {
  // #ifdef H5
  return matchMedia("(hover:hover)").matches;
  // #endif
  // #ifdef MP-WEIXIN
  return false;
  // #endif
}
export function rectFor(id?: string) {
  // #ifdef H5
  if (id && typeof document !== "undefined") {
    const r = document.getElementById(id)?.getBoundingClientRect();
    if (r)
      return {
        top: r.top + "px",
        left: r.left + "px",
        width: r.width + "px",
        height: r.height + "px",
      };
  }
  // #endif
  return null;
}
