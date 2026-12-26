import { ref } from "vue";
/* imports */
/** 演示身份与验证码由登录、注册共用，避免两页的文案和校验各写一份。 */
export const roles = ["个人工作区", "团队工作区"];
export const DEMO_CODE = "1234";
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

export type DemoSession = { name: string; email: string; role: string };
const SESSION_KEY = "vuno-demo-session";
function storedSession(): DemoSession | null {
  try {
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as DemoSession;
    return value && typeof value.name === "string" && typeof value.email === "string"
      ? { name: value.name, email: value.email, role: value.role || "个人工作区" }
      : null;
  } catch {
    return null;
  }
}
/** 仅本地演示会话：不发送到服务器；微信端没有 localStorage 时只保留在内存。 */
export const session = ref<DemoSession | null>(storedSession());
export function signIn(next: DemoSession) {
  session.value = next;
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(SESSION_KEY, JSON.stringify(next));
  } catch {
    /* 受限浏览器只保留内存会话 */
  }
}
export function signOut() {
  session.value = null;
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(SESSION_KEY);
  } catch {
    /* 忽略存储不可用 */
  }
}
