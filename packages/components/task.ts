import "./brand-console";
import { getCurrentScope, onScopeDispose } from "vue";

type Outcome<T> =
  | { status: "success"; value: T }
  | { status: "failure"; error: unknown }
  | { status: "timeout" | "cancelled" };

type RegisterCancel = (cancel: () => void) => void;

/**
 * 每次只接收最新任务的结果。取消、超时与作用域销毁都会结束等待。
 * 清理回调可以晚注册：任务已取消/超时后注册会立即执行，且最多执行一次。
 */
export function useTask() {
  let pending: (() => void) | undefined;
  let disposed = false;
  // 代次：run() 先占位再取消旧任务；若旧清理回调同步启动了新任务，它会拿到更新的代次。
  // 外层（已被取代的）run 返回后必须发现代次已变，不能继续安装自己的取消句柄。
  let generation = 0;
  function cancel() {
    pending?.();
  }
  if (getCurrentScope())
    onScopeDispose(() => {
      disposed = true;
      cancel();
    });
  function run<T>(
    start: (register: RegisterCancel) => Promise<T>,
    timeout = 10000,
  ): Promise<Outcome<T>> {
    const myGeneration = ++generation;
    cancel();
    // 取消清理中重入的 run 已经接管；最后一次调用获胜，旧调用立即以 cancelled 返回。
    if (myGeneration !== generation) return Promise.resolve({ status: "cancelled" });
    if (disposed) return Promise.resolve({ status: "cancelled" });
    return new Promise((resolve) => {
      let done = false;
      let aborted = false;
      let cleaned = false;
      let abort: (() => void) | undefined;
      function runCleanup(handler: () => void) {
        if (cleaned) return;
        cleaned = true;
        handler();
      }
      const deadline = setTimeout(() => finish({ status: "timeout" }), timeout);
      function finish(result: Outcome<T>) {
        if (done) return;
        done = true;
        // 只清自己的句柄；不能把清理回调里新启动任务的句柄清掉。
        if (pending === cancelThis) pending = undefined;
        clearTimeout(deadline);
        if (result.status === "timeout" || result.status === "cancelled") {
          aborted = true;
          try {
            if (abort) runCleanup(abort);
          } catch (error) {
            resolve({ status: "failure", error });
            return;
          }
        }
        resolve(result);
      }
      const cancelThis = () => finish({ status: "cancelled" });
      pending = cancelThis;
      try {
        start((handler) => {
          // 取消/超时发生在异步注册之前：迟到的清理不能再丢。
          if (done) {
            if (aborted) runCleanup(handler);
            return;
          }
          abort = handler;
        }).then(
          (value) => finish({ status: "success", value }),
          (error) => finish({ status: "failure", error }),
        );
      } catch (error) {
        finish({ status: "failure", error });
      }
    });
  }
  return { run, cancel };
}
