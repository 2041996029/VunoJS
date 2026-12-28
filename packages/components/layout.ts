import "./brand-console";
import { onMounted, onBeforeUnmount, ref, type Ref } from "vue";
const breakpoint = 760;
type Sizing = {
  getWindowInfo(): { windowWidth: number };
  onWindowResize(fn: (data: { size: { windowWidth: number } }) => void): void;
  offWindowResize(fn: (data: { size: { windowWidth: number } }) => void): void;
};
declare const uni: Sizing;
export function useNarrow() {
  const narrow = ref(false);
  let cleanup: (() => void) | undefined;
  onMounted(() => {
    // #ifdef H5
    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(max-width: " + (breakpoint - 1) + "px)");
      const resize = () => {
        narrow.value = mq.matches;
      };
      resize();
      mq.addEventListener("change", resize);
      cleanup = () => mq.removeEventListener("change", resize);
      return;
    }
    // #endif
    // #ifdef MP-WEIXIN
    narrow.value = uni.getWindowInfo().windowWidth < breakpoint;
    const update = ({ size }: { size: { windowWidth: number } }) => {
      narrow.value = size.windowWidth < breakpoint;
    };
    uni.onWindowResize(update);
    cleanup = () => uni.offWindowResize(update);
    // #endif
  });
  onBeforeUnmount(() => cleanup?.());
  return narrow;
}
export function safeLink(href: string) {
  return (
    /^(?:https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\d{1,5})?(?:[/?#]|$)|\/(?!\/)|#)/i.test(
      href,
    ) && !/[\\\s\u0000-\u001f]/.test(href)
  );
}
export function followLink(href: string, external: boolean) {
  // #ifdef H5
  if (safeLink(href)) {
    if (external) window.open(href, "_blank", "noopener,noreferrer");
    else window.location.assign(href);
  }
  // #endif
}
export function dragRatio(root: Ref<unknown>, change: (n: number) => void) {
  let pointer: number | undefined;
  function start(e: PointerEvent) {
    // #ifdef H5
    if (e.button !== 0 || pointer !== undefined) return;
    const el = e.currentTarget;
    if (el instanceof Element) {
      el.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
    }
    // #endif
  }
  function move(e: PointerEvent) {
    // #ifdef H5
    if (pointer === undefined || pointer !== e.pointerId) return;
    const r = root.value;
    const el = r && typeof r === "object" && "$el" in r ? r.$el : r;
    if (el instanceof HTMLElement) {
      const rect = el.getBoundingClientRect();
      if (rect.width) change(Math.round((100 * (e.clientX - rect.left)) / rect.width));
    }
    // #endif
  }
  function end(e: PointerEvent) {
    if (pointer === e.pointerId) pointer = undefined;
  }
  // H5 的自定义 view 会包装事件，捕获指针需要使用实际 DOM 节点。
  // #ifdef H5
  let grip: HTMLElement | undefined;
  onMounted(() => {
    const r = root.value;
    const host = r && typeof r === "object" && "$el" in r ? r.$el : r;
    if (!(host instanceof HTMLElement)) return;
    grip = host.querySelector<HTMLElement>(".hx-split-grip") ?? undefined;
    grip?.addEventListener("pointerdown", start);
    grip?.addEventListener("pointermove", move);
    grip?.addEventListener("pointerup", end);
    grip?.addEventListener("pointercancel", end);
    grip?.addEventListener("lostpointercapture", end);
  });
  onBeforeUnmount(() => {
    if (pointer !== undefined && grip?.hasPointerCapture(pointer))
      grip.releasePointerCapture(pointer);
    grip?.removeEventListener("pointerdown", start);
    grip?.removeEventListener("pointermove", move);
    grip?.removeEventListener("pointerup", end);
    grip?.removeEventListener("pointercancel", end);
    grip?.removeEventListener("lostpointercapture", end);
  });
  // #endif
}
