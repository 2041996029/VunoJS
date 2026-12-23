import { getCurrentScope, onScopeDispose } from "vue";

type Outcome<T> =
  | { status: "success"; value: T }
  | { status: "failure"; error: unknown }
  | { status: "timeout" | "cancelled" };

type RegisterCancel = (cancel: () => void) => void;

/** 每次只接收最新任务的结果。取消、超时与作用域销毁都会结束等待。 */
export function useTask() {
  let pending: (() => void) | undefined;
  let disposed = false;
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
    cancel();
    if (disposed) return Promise.resolve({ status: "cancelled" });
    return new Promise((resolve) => {
      let done = false;
      let abort: (() => void) | undefined;
      const deadline = setTimeout(() => finish({ status: "timeout" }), timeout);
      function finish(result: Outcome<T>) {
        if (done) return;
        done = true;
        pending = undefined;
        clearTimeout(deadline);
        if (result.status === "timeout" || result.status === "cancelled") {
          try {
            abort?.();
          } catch (error) {
            resolve({ status: "failure", error });
            return;
          }
        }
        resolve(result);
      }
      pending = () => finish({ status: "cancelled" });
      try {
        start((handler) => {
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
