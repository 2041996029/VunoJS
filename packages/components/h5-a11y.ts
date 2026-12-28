import "./brand-console";
// H5 无障碍桥接（仅 uni-app H5 入口显式调用，不自动执行）。
// uni-app H5 把 <button>/<input>/<textarea> 渲染成自定义元素：uni-button 没有原生角色、
// Tab 焦点与键盘激活；aria-label 等只挂在 uni-input/uni-textarea 的包装元素上，内部原生
// 控件读不到名称。本模块只补齐这些语义，不改动原有点击逻辑与组件显式声明的 ARIA。

type ButtonState = { role: boolean; tabindex: boolean; ariaDisabled: boolean };
type MirroredAttr = { original: string | null; value: string };
type ControlState = Map<string, MirroredAttr>;

// 从包装元素复制到内部 input/textarea 的属性：名称、错误/必填状态与描述。
const MIRRORED_ATTRS = [
  "aria-label",
  "aria-labelledby",
  "aria-describedby",
  "aria-invalid",
  "aria-required",
  "aria-errormessage",
  "aria-placeholder",
  "aria-readonly",
  "aria-autocomplete",
  "aria-disabled",
] as const;

const OBSERVED_ATTRS = ["role", "tabindex", "disabled", ...MIRRORED_ATTRS];

let stopInstalled: (() => void) | null = null;

function restoreAttribute(element: Element, name: string, value: string | null) {
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
}

/**
 * 幂等地安装 H5 无障碍桥接，返回 teardown（重复调用复用同一次安装）。
 * 非浏览器环境（微信小程序、SSR）里是空操作，不会访问 DOM。
 */
export function installH5A11y(): () => void {
  if (
    typeof document === "undefined" ||
    typeof window === "undefined" ||
    typeof MutationObserver === "undefined" ||
    !document.documentElement
  ) {
    return () => {};
  }
  if (stopInstalled) return stopInstalled;

  let active = true;
  // 弱引用避免桥接长期持有已经脱离文档的按钮/输入框；状态随节点回收自动释放。
  const buttonStates = new WeakMap<Element, ButtonState>();
  const controlStates = new WeakMap<Element, ControlState>();
  const root = document.documentElement;

  // 只认显式 disabled 或外部（非本模块补写）的 aria-disabled，避免禁用态无法解除。
  function buttonDisabled(button: Element) {
    if (button.hasAttribute("disabled")) return true;
    return (
      button.getAttribute("aria-disabled") === "true" &&
      !buttonStates.get(button)?.ariaDisabled
    );
  }

  function syncButton(button: Element) {
    if (!active) return;
    let state = buttonStates.get(button);
    if (!state) {
      state = { role: false, tabindex: false, ariaDisabled: false };
      buttonStates.set(button, state);
    }
    // 组件自己声明的角色优先（checkbox / radio / switch / tab），只给缺省者补 button。
    if (!button.hasAttribute("role")) {
      button.setAttribute("role", "button");
      state.role = true;
    } else if (state.role && button.getAttribute("role") !== "button") {
      state.role = false;
    }
    if (buttonDisabled(button)) {
      // uni-button 的 disabled 不会退出 Tab 顺序；收回本模块添加的 tabindex。
      if (state.tabindex) {
        if (button.getAttribute("tabindex") === "0")
          button.removeAttribute("tabindex");
        state.tabindex = false;
      }
      if (!button.hasAttribute("aria-disabled")) {
        button.setAttribute("aria-disabled", "true");
        state.ariaDisabled = true;
      } else if (
        state.ariaDisabled &&
        button.getAttribute("aria-disabled") !== "true"
      ) {
        state.ariaDisabled = false;
      }
      return;
    }
    if (state.ariaDisabled) {
      if (button.getAttribute("aria-disabled") === "true")
        button.removeAttribute("aria-disabled");
      state.ariaDisabled = false;
    }
    if (!button.hasAttribute("tabindex")) {
      button.setAttribute("tabindex", "0");
      state.tabindex = true;
    } else if (state.tabindex && button.getAttribute("tabindex") !== "0") {
      state.tabindex = false;
    }
  }

  function syncControl(host: Element) {
    if (!active) return;
    const inner = host.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      "input:not([type='hidden']), textarea",
    );
    if (!inner) return;
    let state = controlStates.get(inner);
    if (!state) {
      state = new Map();
      controlStates.set(inner, state);
    }
    for (const name of MIRRORED_ATTRS) {
      const next = host.getAttribute(name);
      const current = state.get(name);
      if (next === null) {
        // 上层移除了属性：只撤销我们写入的值，不覆盖载体自己的改动。
        if (current) {
          if (inner.getAttribute(name) === current.value)
            restoreAttribute(inner, name, current.original);
          state.delete(name);
        }
        continue;
      }
      if (!current) {
        state.set(name, { original: inner.getAttribute(name), value: next });
        if (inner.getAttribute(name) !== next) inner.setAttribute(name, next);
      } else if (
        current.value !== next ||
        inner.getAttribute(name) !== next
      ) {
        current.value = next;
        if (inner.getAttribute(name) !== next) inner.setAttribute(name, next);
      }
    }
  }

  function scan(node: Element) {
    if (node.matches("uni-button")) syncButton(node);
    else if (node.matches("uni-input, uni-textarea")) syncControl(node);
    for (const button of node.querySelectorAll("uni-button")) syncButton(button);
    for (const host of node.querySelectorAll("uni-input, uni-textarea"))
      syncControl(host);
  }

  function activate(event: KeyboardEvent) {
    if (!active || event.defaultPrevented || event.isComposing) return;
    if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar")
      return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    // 只接管获得焦点的 uni-button 本身：内部原生控件与普通 <button> 保持浏览器默认行为。
    if (!(target instanceof Element) || !target.matches("uni-button")) return;
    if (buttonDisabled(target)) return;
    event.preventDefault();
    if (event.repeat) return;
    (target as HTMLElement).click();
  }

  const observer = new MutationObserver((records) => {
    if (!active) return;
    for (const record of records) {
      if (record.type === "childList") {
        for (const node of record.addedNodes)
          if (node instanceof Element) scan(node);
        continue;
      }
      const target = record.target;
      if (!(target instanceof Element)) continue;
      if (target.matches("uni-button")) syncButton(target);
      else if (target.matches("uni-input, uni-textarea")) syncControl(target);
      else if (controlStates.has(target)) {
        // 内部原生控件的 aria-* 被改写后，以包装元素为准重新同步（自身写入会收敛）。
        const host = target.closest("uni-input, uni-textarea");
        if (host) syncControl(host);
      }
    }
  });
  observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: OBSERVED_ATTRS,
  });
  document.addEventListener("keydown", activate);
  scan(root);

  function teardown() {
    if (!active) return;
    active = false;
    observer.disconnect();
    document.removeEventListener("keydown", activate);
    // 只遍历仍挂载在文档里的节点恢复属性；已脱离的节点交给 GC，不再被强引用。
    for (const button of root.querySelectorAll("uni-button")) {
      const state = buttonStates.get(button);
      if (!state) continue;
      if (state.role && button.getAttribute("role") === "button")
        button.removeAttribute("role");
      if (state.tabindex && button.getAttribute("tabindex") === "0")
        button.removeAttribute("tabindex");
      if (
        state.ariaDisabled &&
        button.getAttribute("aria-disabled") === "true"
      )
        button.removeAttribute("aria-disabled");
    }
    for (const inner of root.querySelectorAll("input, textarea")) {
      const state = controlStates.get(inner);
      if (!state) continue;
      for (const [name, mirrored] of state)
        if (inner.getAttribute(name) === mirrored.value)
          restoreAttribute(inner, name, mirrored.original);
    }
    if (stopInstalled === teardown) stopInstalled = null;
  }
  stopInstalled = teardown;
  return teardown;
}

export default installH5A11y;
