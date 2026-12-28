import "./brand-console";
import { ref, watch, onBeforeUnmount, type Ref } from "vue";
const stack: Array<() => void> = [];
export function useFloat(open: Ref<boolean>, close: () => void, focus = true) {
  const root = ref<unknown>(),
    panel = ref<unknown>();
  let release: (() => void) | undefined;
  watch(
    open,
    (on) => {
      release?.();
      release = undefined;
      if (!on) return;
      // #ifdef H5
      const element = (v: unknown) => (v && typeof v === "object" && "$el" in v ? v.$el : v);
      const box = element(root.value),
        el = element(panel.value);
      if (!(box instanceof HTMLElement) || !(el instanceof HTMLElement)) return;
      const trigger = box.querySelector<HTMLElement>("button,uni-button");
      const place = () => {
        const r = box.getBoundingClientRect(),
          w = el.offsetWidth,
          h = el.offsetHeight;
        el.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
        el.style.top =
          (innerHeight - r.bottom > h + 12
            ? r.bottom + 6
            : r.top > h + 12
              ? r.top - h - 6
              : Math.max(8, (innerHeight - h) / 2)) + "px";
      };
      const top = () => stack[stack.length - 1] === close;
      const outside = (e: Event) => {
        if (top() && e.target instanceof Node && !box.contains(e.target)) close();
      };
      const key = (e: KeyboardEvent) => {
        if (!top()) return;
        if (e.key === "Escape") {
          e.stopImmediatePropagation();
          e.preventDefault();
          close();
          trigger?.focus();
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          const list = Array.from(
            el.querySelectorAll<HTMLElement>("button:not([disabled]),uni-button:not([disabled])"),
          );
          if (list.length) {
            e.preventDefault();
            list[
              (list.indexOf(document.activeElement as HTMLElement) +
                (e.key === "ArrowDown" ? 1 : -1) +
                list.length) %
                list.length
            ].focus();
          }
        }
      };
      stack.push(close);
      place();
      if (focus)
        el.querySelector<HTMLElement>("button:not([disabled]),uni-button:not([disabled])")?.focus({
          preventScroll: true,
        });
      document.addEventListener("pointerdown", outside, true);
      document.addEventListener("keydown", key, true);
      window.addEventListener("resize", place);
      window.addEventListener("scroll", place, true);
      release = () => {
        const i = stack.indexOf(close);
        if (i >= 0) stack.splice(i, 1);
        document.removeEventListener("pointerdown", outside, true);
        document.removeEventListener("keydown", key, true);
        window.removeEventListener("resize", place);
        window.removeEventListener("scroll", place, true);
        if (focus && document.activeElement === document.body)
          trigger?.focus({ preventScroll: true });
      };
      // #endif
    },
    { flush: "post" },
  );
  onBeforeUnmount(() => release?.());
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
