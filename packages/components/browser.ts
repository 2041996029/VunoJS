import "./brand-console";
type OverlayLayer = {
  kind: "overlay";
  pane: HTMLElement;
  // 真正参与层级比较的遮罩根：HnDialog 等是包裹 pane 的 .hx-shade，
  // HnLoading 没有外层遮罩，pane 自身就是 fixed 遮罩。
  root: HTMLElement;
  trigger: HTMLElement | null;
  // 绑定前的 inline z-index 与 priority，解绑时原样恢复。
  originalZ: string;
  originalPriority: string;
  // 本层按打开顺序得到的有效层级。
  z: number;
  // 实际写入 root 的 inline z-index；null 表示无需改动 inline。
  appliedZ: string | null;
  // 绑定时的首个可聚焦控件；触发控件随父层卸载后，焦点回落到仍打开的最上层。
  focusEntry: HTMLElement | null;
  observer?: MutationObserver;
};

// 浮层（Popover / Dropdown / Popconfirm / Tooltip）与模态遮罩共用同一打开顺序栈：
// 后打开的一层既在最上面，也独占键盘与焦点。滚动锁与 z-index 仍只由模态层负责，
// 因此单开浮层不会锁页面（保持既有行为）。
type FloatLayer = {
  kind: "float";
  // 触发控件随父层卸载后，仍可把焦点交给仍打开的最上层。
  focusEntry: HTMLElement | null;
};

type Layer = OverlayLayer | FloatLayer;
const layers: Layer[] = [];
const MAX_Z_INDEX = 2147483647;
const DEFAULT_Z_INDEX = 1100;
let outerTrigger: HTMLElement | null = null;
let unlockPage: (() => void) | undefined;
let recentClick: { element: HTMLElement; at: number } | null = null;

// 文本编辑或输入法组合中的方向键归输入控件与输入法所有，浮层快捷键不得消费。
function editingContext(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target.matches("input,textarea,select")) return true;
  return !!target.closest("[contenteditable]:not([contenteditable='false'])");
}

function composing(event: KeyboardEvent) {
  // keyCode 229 是 IME 处理键的兼容信号；部分 WebView 只给出它而没有 isComposing。
  return event.isComposing || event.keyCode === 229;
}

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

function liveZ(element: HTMLElement) {
  const value = Number.parseInt(getComputedStyle(element).zIndex, 10);
  return Number.isFinite(value) ? value : Number.NaN;
}

/**
 * 同级遮罩按打开顺序分配层级。
 *
 * 组件把 .hx-shade 写在模板原位，CSS 只给了固定 z-index 1100，可见顺序因此是 DOM 顺序，
 * 而焦点与键盘按打开顺序取栈顶；两者相反时就会出现“看见 A、却在确认 B”。
 * 这里给后打开的遮罩一个高于已打开层的 inline z-index，并保留宿主自定义的 z-index
 * 作为基础层级：宿主写高了不会被压低，写低了在打开期间也会按要求抬到上层，
 * 解绑时恢复绑定前的 inline 值与 priority。
 *
 * 取舍：不把遮罩统一挂到 body。组件依赖所在 .hx-root 的 --hn-* 主题变量，搬出会丢失
 * 局部主题与祖先样式；因此只解决同一层叠上下文内的同级遮罩。若宿主祖先另建层叠上下文
 * （transform / isolation / 自身 z-index），或先打开的父层内再开嵌套层而中间又插入同级层，
 * 层级仍受该上下文限制。z-index 上限 2147483647，到顶后只能由 DOM 顺序决定。
 */
function raiseLayer(layer: OverlayLayer) {
  const { root } = layer;
  const originalZ = root.style.getPropertyValue("z-index");
  const originalPriority = root.style.getPropertyPriority("z-index");
  const computed = liveZ(root);
  const base = Number.isFinite(computed)
    ? computed
    : Number.parseInt(originalZ, 10) || DEFAULT_Z_INDEX;
  let highest = 0;
  for (const other of layers) {
    if (other.kind !== "overlay") continue;
    highest = Math.max(highest, other.z);
    const live = liveZ(other.root);
    if (Number.isFinite(live)) highest = Math.max(highest, live);
  }
  const z = Math.min(MAX_Z_INDEX, Math.max(base, highest + 1));
  layer.originalZ = originalZ;
  layer.originalPriority = originalPriority;
  layer.z = z;
  // 计算值已经等于目标层级时不动 inline，避免给普通弹层留下无谓的内联样式。
  if (!Number.isFinite(computed) || computed !== z) {
    // 用 important 写入，压过宿主样式表里带 !important 的固定层级；
    // 恢复时还原成绑定前的值与 priority（包括原来的 !important）。
    root.style.setProperty("z-index", String(z), "important");
    layer.appliedZ = String(z);
    if (typeof MutationObserver === "undefined") return;
    // Vue 重新渲染 :style（如 :style="{ zIndex: 2000 }"）会把 inline 值刷回原值，
    // 使后打开的层回落到先打开的层下面。打开期间保持已分配的层级，解绑时再恢复。
    layer.observer = new MutationObserver(() => {
      if (layers.indexOf(layer) < 0 || layer.appliedZ === null) return;
      if (
        root.style.getPropertyValue("z-index") === layer.appliedZ &&
        root.style.getPropertyPriority("z-index") === "important"
      )
        return;
      root.style.setProperty("z-index", layer.appliedZ, "important");
    });
    layer.observer.observe(root, { attributes: true, attributeFilter: ["style"] });
  }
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
  const layer: OverlayLayer = {
    kind: "overlay",
    pane,
    // 只认直接包裹 pane 的 .hx-shade；不能用 closest，否则 HnLoading 等嵌在
    // 已打开 Dialog 内的浮层会误把祖先 Dialog 的遮罩当成自己的层级根，
    // 两个层争抢同一节点的 inline z-index，关闭时还会互相覆盖并可能卡死页面。
    root: pane.parentElement?.classList.contains("hx-shade") ? pane.parentElement : pane,
    trigger,
    originalZ: "",
    originalPriority: "",
    z: 0,
    appliedZ: null,
    focusEntry: null,
  };
  // 浮层不参与滚动锁：只有当前没有任何模态层时才加锁并记录最外层触发控件。
  if (!layers.some((item) => item.kind === "overlay")) {
    unlockPage = lockPage();
    outerTrigger = trigger;
  }
  raiseLayer(layer);
  layers.push(layer);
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
    if (layers.at(-1) !== layer || event.defaultPrevented || event.isComposing)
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
    // textarea / input / 输入法组合已在上面和入口放行；这里再放行 contenteditable 等编辑上下文。
    if (editingContext(event.target) || editingContext(document.activeElement)) return;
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
  layer.focusEntry = first || pane;
  (first || pane).focus({ preventScroll: true });
  document.addEventListener("keydown", key);
  return () => {
    document.removeEventListener("keydown", key);
    window.removeEventListener("resize", place);
    const index = layers.indexOf(layer);
    if (index < 0) return;
    layers.splice(index, 1);
    layer.observer?.disconnect();
    layer.observer = undefined;
    if (layer.appliedZ !== null) {
      // 空字符串等同 removeProperty；非空值按原 priority 写回。
      layer.root.style.setProperty("z-index", layer.originalZ, layer.originalPriority);
      layer.appliedZ = null;
    }
    // 父弹窗和加载层可能同一轮销毁，此时父窗内的提交按钮已不可用。
    const restore = layers.length ? trigger : outerTrigger;
    if (!layers.some((item) => item.kind === "overlay")) {
      unlockPage?.();
      unlockPage = undefined;
      outerTrigger = null;
    }
    if (index === layers.length) {
      if (restore?.isConnected) restore.focus({ preventScroll: true });
      else {
        // 触发控件可能随被卸载的父层一起消失；把焦点交给仍打开的最上层，
        // 避免键盘焦点落到 body 而脱离当前弹层。
        const entry = layers.at(-1)?.focusEntry;
        if (entry?.isConnected) entry.focus({ preventScroll: true });
      }
    }
  };
}

/**
 * 把浮层登记到与模态遮罩相同的打开顺序栈。
 *
 * Escape、外部 pointerdown 与方向键只由全局栈顶且活动的层处理；滚动锁和 z-index 不经过这里。
 * 返回的释放函数同时供关闭、KeepAlive 失活和卸载使用：失活/卸载传 false，只摘除监听与栈条目，
 * 不把焦点从当前活动页抢走；激活后由调用方按仍打开状态重新调用本函数。
 */
export function bindFloat(
  anchor: HTMLElement,
  panel: HTMLElement,
  close: () => void,
  focus: boolean,
): (restoreFocus?: boolean) => void {
  const trigger = anchor.querySelector<HTMLElement>("button,uni-button");
  const place = () => {
    const r = anchor.getBoundingClientRect(),
      w = panel.offsetWidth,
      h = panel.offsetHeight;
    panel.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
    panel.style.top =
      (innerHeight - r.bottom > h + 12
        ? r.bottom + 6
        : r.top > h + 12
          ? r.top - h - 6
          : Math.max(8, (innerHeight - h) / 2)) + "px";
  };
  const layer: FloatLayer = {
    kind: "float",
    focusEntry: trigger,
  };
  const top = () => layers.at(-1) === layer;
  const outside = (event: Event) => {
    if (top() && event.target instanceof Node && !anchor.contains(event.target)) close();
  };
  const key = (event: KeyboardEvent) => {
    // 只有栈顶浮层能接管快捷键；方向键只供浮层内可导航按钮使用。
    if (!top() || event.defaultPrevented || composing(event)) return;
    if (event.key === "Escape") {
      event.stopImmediatePropagation();
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (editingContext(event.target) || editingContext(document.activeElement)) return;
    const list = Array.from(
      panel.querySelectorAll<HTMLElement>("button:not([disabled]),uni-button:not([disabled])"),
    );
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const index = active ? list.indexOf(active) : -1;
    // 焦点不在浮层内的可导航按钮上（例如仅打开 hover 浮层或焦点在外部控件）时放行方向键。
    if (index < 0) return;
    event.preventDefault();
    list[(index + (event.key === "ArrowDown" ? 1 : -1) + list.length) % list.length].focus();
  };
  layers.push(layer);
  place();
  if (focus)
    panel.querySelector<HTMLElement>("button:not([disabled]),uni-button:not([disabled])")?.focus({
      preventScroll: true,
    });
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("keydown", key, true);
  window.addEventListener("resize", place);
  window.addEventListener("scroll", place, true);
  let released = false;
  return (restoreFocus = true) => {
    if (released) return;
    released = true;
    document.removeEventListener("pointerdown", outside, true);
    document.removeEventListener("keydown", key, true);
    window.removeEventListener("resize", place);
    window.removeEventListener("scroll", place, true);
    const index = layers.indexOf(layer);
    if (index < 0) return;
    const wasTop = index === layers.length - 1;
    layers.splice(index, 1);
    // 只有本身是栈顶且仍聚焦在已关闭面板/页面上时才归还焦点；被更高层盖住或失活时不抢焦点。
    if (!restoreFocus || !focus || !wasTop || !trigger?.isConnected) return;
    const active = document.activeElement;
    if (
      active === document.body ||
      !(active instanceof HTMLElement) ||
      !active.isConnected ||
      panel.contains(active)
    )
      trigger.focus({ preventScroll: true });
  };
}
