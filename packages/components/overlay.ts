import "./brand-console";
import {
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  ref,
  watch,
} from "vue";
import { attach } from "./platform";

export function useOverlay(kind: string, open: () => boolean, cancel: () => void) {
  const pane = ref<unknown>(null);
  let release: (() => void) | undefined;
  // KeepAlive 失活时只从 DOM 移除而不触发 unmount；必须主动释放滚动锁、Tab 监听与
  // 焦点归还，再在激活且仍打开时重新绑定。失活、关闭和销毁走同一条 release 路径。
  let suspended = false;
  function bind() {
    if (!suspended && open() && !release) release = attach(kind, cancel, pane.value);
  }
  onMounted(bind);
  onActivated(() => {
    suspended = false;
    bind();
  });
  onDeactivated(() => {
    suspended = true;
    release?.();
    release = undefined;
  });
  watch(
    open,
    (active) => {
      if (suspended) return;
      release?.();
      release = active ? attach(kind, cancel, pane.value) : undefined;
    },
    { flush: "post" },
  );
  onBeforeUnmount(() => {
    suspended = true;
    release?.();
    release = undefined;
  });
  return pane;
}

/**
 * 模态关闭条件。省略时保持旧行为：遮罩与 Esc 都可关闭。
 * - locked：为 true 时遮罩、Esc 与取消按钮都不关闭（如已锁定的 Dialog 或异步确认中）。
 * - closeOnBackdrop / closeOnEsc：分别控制点击遮罩与按 Esc 是否关闭；取消按钮仍走组件自己的关闭路径。
 */
export type ModalOptions = {
  locked?: () => boolean;
  closeOnBackdrop?: () => boolean;
  closeOnEsc?: () => boolean;
};

/**
 * 遮罩、取消按钮和 Esc 共用关闭条件，避免同一轮渲染重复发出取消。
 * 第三个参数兼容旧的 `locked` 回调，也接受 ModalOptions；返回值继续只暴露 `pane` 和 `dismiss`。
 */
export function useModal(
  open: () => boolean,
  cancel: () => void,
  lockedOrOptions?: (() => boolean) | ModalOptions,
) {
  const options: ModalOptions =
    typeof lockedOrOptions === "function" ? { locked: lockedOrOptions } : lockedOrOptions || {};
  let closing = false;
  function invoke() {
    if (!open() || closing || options.locked?.()) return;
    closing = true;
    nextTick(() => {
      closing = false;
    });
    cancel();
  }
  function dismiss() {
    if (options.closeOnBackdrop && !options.closeOnBackdrop()) return;
    invoke();
  }
  // Esc 与遮罩分开判定：closeOnEsc=false 时只屏蔽浏览器 Esc，遮罩和按钮不受影响。
  function escape() {
    if (options.closeOnEsc && !options.closeOnEsc()) return;
    invoke();
  }
  return { pane: useOverlay("dialog", open, escape), dismiss };
}
