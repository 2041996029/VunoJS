const layers: HTMLElement[] = [];
let outerTrigger: HTMLElement | null = null;
let unlockPage: (() => void) | undefined;
let recentClick: { element: HTMLElement; at: number } | null = null;

// Safari / WebKit 点击按钮不会把焦点移到按钮，弹层打开时 activeElement 还是旧控件
// 或 body。记录点击时的可交互元素，供 bindOverlay 在关闭后归还焦点。
if (typeof document !== "undefined") {
  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>(
        "button,uni-button,a[href],[role='button'],input,select,textarea,[tabindex]",
      );
      recentClick = element ? { element, at: Date.now() } : null;
    },
    true,
  );
}

// 仅最外层持有滚动锁，子面板关闭时保持原页面宽度和滚动位置。
function lockPage() {
  const root = document.documentElement;
  const body = document.body;
  const restore: Array<() => void> = [];
  function set(el: HTMLElement, key: string, value: string) {
    const previous = el.style.getPropertyValue(key);
    const priority = el.style.getPropertyPriority(key);
    restore.push(() => el.style.setProperty(key, previous, priority));
    el.style.setProperty(key, value);
  }

  const width = root.clientWidth;
  const style = getComputedStyle(root);
  const rootScrolls =
    style.overflowY === "auto" || style.overflowY === "scroll";
  if (innerWidth > width && !style.scrollbarGutter?.includes("stable")) {
    set(root, "scrollbar-gutter", "stable");
  }
  // 宿主给 html 指定滚动策略时，H5 的 body 也可能有自己的滚动条。
  const bodyWidth = body.clientWidth;
  const cssWidth = parseFloat(getComputedStyle(body).width);
  if (rootScrolls) set(root, "overflow-y", "hidden");
  set(body, "overflow-x", "hidden");
  set(body, "overflow-y", "hidden");

  if (
    rootScrolls &&
    body.clientWidth > bodyWidth &&
    !getComputedStyle(body).scrollbarGutter?.includes("stable")
  ) {
    set(body, "scrollbar-gutter", "stable");
  }

  // 旧浏览器中 H5 的 body 可能固定为 100% 宽，单加内边距会把内容撑出视口。
  if (body.clientWidth > bodyWidth && parseFloat(getComputedStyle(body).width) > cssWidth) {
    set(body, "max-width", "calc(100% - " + (root.clientWidth - cssWidth) + "px)");
  }
  const lost = body.clientWidth - bodyWidth;
  if (lost > 0) {
    const padding = parseFloat(getComputedStyle(body).paddingInlineEnd) || 0;
    set(body, "padding-inline-end", padding + lost + "px");
  }
  return () => restore.reverse().forEach((reset) => reset());
}

export function bindOverlay(kind: string, cancel: () => void, target: unknown) {
  // uni H5 的 view 引用可能是组件实例，普通 Vue 返回元素本身。
  const element =
    target && typeof target === "object" && "$el" in target
      ? target.$el
      : target;
  if (!(element instanceof HTMLElement)) return () => {};
  const pane = element;
  let clicked: HTMLElement | null = null;
  if (recentClick && Date.now() - recentClick.at <= 500) clicked = recentClick.element;
  recentClick = null;
  if (clicked && (pane.contains(clicked) || !clicked.isConnected)) clicked = null;
  const trigger =
    pane.closest(".hx-field")?.querySelector<HTMLElement>(".hx-trigger") ||
    clicked ||
    (document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null);
  if (!layers.length) {
    unlockPage = lockPage();
    outerTrigger = trigger;
  }
  layers.push(pane);
  function place() {
    if (!trigger || kind === "dialog" || kind === "loading") return;
    pane.style.removeProperty("left");
    pane.style.removeProperty("top");
    pane.style.removeProperty("width");
    if (innerWidth < 760) return;
    const rect = trigger.getBoundingClientRect();
    if (kind === "select") pane.style.width = rect.width + "px";
    pane.style.left =
      Math.max(8, Math.min(rect.left, innerWidth - pane.offsetWidth - 8)) +
      "px";
    const y =
      rect.bottom + 6 + pane.offsetHeight <= innerHeight
        ? rect.bottom + 6
        : rect.top - pane.offsetHeight - 6;
    pane.style.top =
      Math.max(8, Math.min(y, innerHeight - pane.offsetHeight - 8)) + "px";
  }
  place();
  window.addEventListener("resize", place);
  function focusables() {
    const controls = [
      ...pane.querySelectorAll<HTMLElement>(
        "button,uni-button,input,textarea,select,a[href],[tabindex]",
      ),
    ].filter(
      (el) =>
        !el.matches(":disabled,[disabled],[tabindex='-1']") &&
        el.getClientRects().length,
    );
    // H5 重新筛选、切月后会生成新的 uni-button，需要在键盘导航前补齐焦点能力。
    for (const el of controls)
      if (el.tagName === "UNI-BUTTON" && el.tabIndex < 0) el.tabIndex = 0;
    return controls;
  }
  function key(event: KeyboardEvent) {
    if (layers.at(-1) !== pane || event.defaultPrevented || event.isComposing)
      return;
    const list = focusables();
    const index = list.findIndex((el) => el === document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      cancel();
      return;
    }
    if (!list.length) {
      // locked 的 Dialog 或自定义操作区可能没有可聚焦控件；此时把焦点收在面板容器上，
      // 避免焦点留在被遮罩的外部按钮、Tab 又被拦住的“焦点在弹层外”状态。
      if (!pane.contains(document.activeElement)) pane.focus({ preventScroll: true });
      if (event.key === "Tab") event.preventDefault();
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const next =
        index < 0
          ? event.shiftKey
            ? list.length - 1
            : 0
          : index + (event.shiftKey ? -1 : 1);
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
      const step =
        kind === "date" && list[index]?.classList.contains("hx-day") ? 7 : 1;
      const shift =
        { ArrowDown: step, ArrowUp: -step, ArrowLeft: -1, ArrowRight: 1 }[
          event.key
        ] || 0;
      list[index + shift]?.focus();
    }
    if (
      list[index]?.tagName === "UNI-BUTTON" &&
      ["Enter", " "].includes(event.key)
    ) {
      event.preventDefault();
      list[index].click();
    }
  }
  const list = focusables();
  const first =
    (innerWidth >= 760 &&
      pane.querySelector<HTMLElement>(".hx-search input,input.hx-search")) ||
    list.find((el) => el.classList.contains("hx-selected")) ||
    list[0];
  // 没有可交互子控件时给面板一个 tabindex=-1 的兜底焦点位置。
  if (!first && !pane.hasAttribute("tabindex")) pane.setAttribute("tabindex", "-1");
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
      unlockPage?.();
      unlockPage = undefined;
      outerTrigger = null;
    }
    if (index === layers.length && restore?.isConnected)
      restore.focus({ preventScroll: true });
  };
}
