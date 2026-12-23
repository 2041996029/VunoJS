import { ref } from "vue";
/* imports */
export function useDemo() {
  const task = useTask();
  const failNext = ref(false);
  const failed = ref(false);
  function clear() {
    failNext.value = false;
    failed.value = false;
  }
  async function attempt() {
    const fail = failNext.value;
    clear();
    const result = await task.run(
      (cancel) =>
        new Promise<void>((resolve, reject) => {
          const timer = setTimeout(() => (fail ? reject(new Error("模拟失败")) : resolve()), 800);
          cancel(() => clearTimeout(timer));
        }),
    );
    failed.value = result.status === "failure" || result.status === "timeout";
    return result.status === "success";
  }
  return { failNext, failed, clear, attempt };
}
