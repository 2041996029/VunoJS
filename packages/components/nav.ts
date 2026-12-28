import "./brand-console";
import { onMounted, onBeforeUnmount } from "vue";
export function arrows(
  e: KeyboardEvent,
  selector = "button:not([disabled]),uni-button:not([disabled])",
) {
  // #ifdef H5
  if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(e.key)) return;
  const el = e.currentTarget;
  if (!(el instanceof HTMLElement)) return;
  const box = el.closest("[role=tablist]") || el;
  const all = Array.from(box.querySelectorAll<HTMLElement>(selector));
  if (!all.length) return;
  const i = all.findIndex((x) => x === e.target || x.contains(e.target as Node));
  const n =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? all.length - 1
        : (i + all.length + (["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : -1)) % all.length;
  e.preventDefault();
  all[n].focus();
  return n;
  // #endif
}
export function observeScroll(update: (y: number) => void, id?: () => string | undefined) {
  // #ifdef H5
  let off: (() => void) | undefined;
  onMounted(() => {
    const k = id?.();
    const el = k ? document.getElementById(k) : window;
    if (!el) return;
    const fn = () => update(el instanceof HTMLElement ? el.scrollTop : window.scrollY);
    fn();
    el.addEventListener("scroll", fn, { passive: true });
    off = () => el.removeEventListener("scroll", fn);
  });
  onBeforeUnmount(() => off?.());
  // #endif
}
declare const uni: {
  pageScrollTo: (options: {
    selector?: string;
    scrollTop?: number;
    duration: number;
    success?: () => void;
    fail?: () => void;
  }) => void;
};
export async function goAnchor(id: string) {
  // #ifdef MP-WEIXIN
  if (typeof uni !== "undefined" && /^[a-zA-Z][\w-]*$/.test(id)) {
    return new Promise<boolean>((resolve) =>
      uni.pageScrollTo({
        selector: "#" + id,
        duration: 200,
        success: () => resolve(true),
        fail: () => resolve(false),
      }),
    );
  }
  // #endif
  return false;
}
export function scrollWindow(el: unknown, top: number) {
  // #ifdef H5
  if (el instanceof HTMLElement) el.scrollTop = top;
  // #endif
}
export function scrollHome(id?: string, instant = false) {
  // #ifdef MP-WEIXIN
  if (typeof uni !== "undefined" && !id)
    uni.pageScrollTo({ scrollTop: 0, duration: instant ? 0 : 200 });
  // #endif
  // #ifdef H5
  const target = id ? document.getElementById(id) : window;
  target?.scrollTo({
    top: 0,
    behavior:
      instant || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
  // #endif
}
