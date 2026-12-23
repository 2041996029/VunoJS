import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { attach } from "./platform";

export function useOverlay(kind: string, open: () => boolean, cancel: () => void) {
  const pane = ref<unknown>(null);
  let release: (() => void) | undefined;
  onMounted(() => {
    if (open() && !release) release = attach(kind, cancel, pane.value);
  });
  watch(
    open,
    (active) => {
      release?.();
      release = active ? attach(kind, cancel, pane.value) : undefined;
    },
    { flush: "post" },
  );
  onBeforeUnmount(() => release?.());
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
