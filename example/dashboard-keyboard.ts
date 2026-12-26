// #ifdef H5
import { onMounted, onUnmounted } from "vue";
// #endif

export function usePageKeyboard(selector: string) {
  // #ifdef H5
  // uni-button 默认无法用 Tab 聚焦。这里只补没有自带 tabindex 的按钮；
  // HnRadio/HnCheckbox roving（0/-1）与 HnTabs 的显式 tabindex 由组件自己维护，
  // 首次见到时记下，之后 disabled 变化也不再改写它们。
  let root: HTMLElement | null = null;
  let observer: MutationObserver | undefined;
  const explicitTabindex = new WeakSet<HTMLElement>();
  const pageOwned = new WeakSet<HTMLElement>();
  function sync() {
    root?.querySelectorAll<HTMLElement>("uni-button").forEach((button) => {
      if (explicitTabindex.has(button)) return;
      if (!pageOwned.has(button)) {
        if (button.hasAttribute("tabindex")) {
          explicitTabindex.add(button);
          return;
        }
        pageOwned.add(button);
      }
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
