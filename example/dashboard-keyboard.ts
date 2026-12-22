// #ifdef H5
import { onMounted, onUnmounted } from "vue";
// #endif

export function usePageKeyboard(selector: string) {
  // #ifdef H5
  // uni-button 默认无法用 Tab 聚焦。只在当前页面处理，保留原生 button 的键盘行为。
  let root: HTMLElement | null = null;
  let observer: MutationObserver | undefined;
  function sync() {
    root?.querySelectorAll<HTMLElement>("uni-button").forEach((button) => {
      button.tabIndex = button.hasAttribute("disabled") ? -1 : 0;
    });
  }
  function activate(event: KeyboardEvent) {
    const button = event.target;
    if (
      !(button instanceof HTMLElement) ||
      button.tagName !== "UNI-BUTTON" ||
      button.closest(".hx-shade") ||
      button.hasAttribute("disabled")
    )
      return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) button.click();
  }
  onMounted(() => {
    root = document.querySelector<HTMLElement>(selector);
    if (!root || !root.querySelector("uni-button")) return;
    sync();
    observer = new MutationObserver(sync);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled"],
    });
    root.addEventListener("keydown", activate);
  });
  onUnmounted(() => {
    observer?.disconnect();
    root?.removeEventListener("keydown", activate);
    root = null;
  });
  // #endif
}
