const layers: HTMLElement[] = [];
let savedOverflow = "";
let outerTrigger: HTMLElement | null = null;

export function bindOverlay(kind: string, cancel: () => void, target: unknown) {
  // uni H5 的 view 引用可能是组件实例，普通 Vue 返回元素本身。
  const element = target && typeof target === "object" && "$el" in target ? target.$el : target;
  if (!(element instanceof HTMLElement)) return () => {};
  const pane = element;
  const trigger =
    pane.closest(".hx-field")?.querySelector<HTMLElement>(".hx-trigger") ||
    (document.activeElement instanceof HTMLElement ? document.activeElement : null);
  if (!layers.length) {
    savedOverflow = document.body.style.overflow;
    outerTrigger = trigger;
  }
  layers.push(pane);
  document.body.style.overflow = "hidden";
  function place() {
    if (!trigger || kind === "dialog" || kind === "loading") return;
    pane.style.removeProperty("left");
    pane.style.removeProperty("top");
    pane.style.removeProperty("width");
    if (innerWidth < 760) return;
    const rect = trigger.getBoundingClientRect();
    if (kind === "select") pane.style.width = rect.width + "px";
    pane.style.left = Math.max(8, Math.min(rect.left, innerWidth - pane.offsetWidth - 8)) + "px";
    const y =
      rect.bottom + 6 + pane.offsetHeight <= innerHeight
        ? rect.bottom + 6
        : rect.top - pane.offsetHeight - 6;
    pane.style.top = Math.max(8, Math.min(y, innerHeight - pane.offsetHeight - 8)) + "px";
  }
  place();
  window.addEventListener("resize", place);
  function focusables() {
    const controls = [
      ...pane.querySelectorAll<HTMLElement>(
        "button,uni-button,input,textarea,select,a[href],[tabindex]",
      ),
    ].filter(
      (el) => !el.matches(":disabled,[disabled],[tabindex='-1']") && el.getClientRects().length,
    );
    // H5 重新筛选、切月后会生成新的 uni-button，需要在键盘导航前补齐焦点能力。
    for (const el of controls) if (el.tagName === "UNI-BUTTON" && el.tabIndex < 0) el.tabIndex = 0;
    return controls;
  }
  function key(event: KeyboardEvent) {
    if (layers.at(-1) !== pane || event.defaultPrevented || event.isComposing) return;
    const list = focusables();
    const index = list.findIndex((el) => el === document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      cancel();
      return;
    }
    if (!list.length) {
      if (event.key === "Tab") event.preventDefault();
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const next =
        index < 0 ? (event.shiftKey ? list.length - 1 : 0) : index + (event.shiftKey ? -1 : 1);
      list[(next + list.length) % list.length].focus();
    }
    if (list[index]?.matches("input,textarea")) {
      if (kind === "select" && event.key === "ArrowDown") {
        event.preventDefault();
        list.find((el) => el.classList.contains("hx-option"))?.focus();
      }
      return;
    }
    if (
      kind !== "dialog" &&
      ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(event.key)
    ) {
      event.preventDefault();
      const step = kind === "date" && list[index]?.classList.contains("hx-day") ? 7 : 1;
      const shift =
        { ArrowDown: step, ArrowUp: -step, ArrowLeft: -1, ArrowRight: 1 }[event.key] || 0;
      list[index + shift]?.focus();
    }
    if (list[index]?.tagName === "UNI-BUTTON" && ["Enter", " "].includes(event.key)) {
      event.preventDefault();
      list[index].click();
    }
  }
  const list = focusables();
  const first =
    (innerWidth >= 760 && pane.querySelector<HTMLElement>(".hx-search input,input.hx-search")) ||
    list.find((el) => el.classList.contains("hx-selected")) ||
    list[0];
  (first || pane).focus({ preventScroll: true });
  document.addEventListener("keydown", key);
  return () => {
    document.removeEventListener("keydown", key);
    window.removeEventListener("resize", place);
    const index = layers.indexOf(pane);
    if (index < 0) return;
    layers.splice(index, 1);
    // 父弹窗和加载层可能同一轮销毁，此时父窗内的提交按钮已不可用。
    const restore = layers.length ? trigger : outerTrigger;
    if (!layers.length) {
      document.body.style.overflow = savedOverflow;
      outerTrigger = null;
    }
    if (index === layers.length && restore?.isConnected) restore.focus({ preventScroll: true });
  };
}
