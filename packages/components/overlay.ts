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

/** 遮罩、取消按钮和 Esc 共用关闭条件，避免同一轮渲染重复发出取消。 */
export function useModal(open: () => boolean, cancel: () => void, locked?: () => boolean) {
  let closing = false;
  function dismiss() {
    if (!open() || closing || locked?.()) return;
    closing = true;
    nextTick(() => {
      closing = false;
    });
    cancel();
  }
  return { pane: useOverlay("dialog", open, dismiss), dismiss };
}
