// QA-001：浏览器门禁的阶段标记。失败时把「最近进行到哪一步」写入诊断 JSON，
// 让超时/断言失败能直接对应页面、组件与操作，而不是只看到总超时。
let current = "boot";
let history = [];

export function setStage(name, detail) {
  current = name;
  history.push({ at: new Date().toISOString(), name, detail: detail ?? null });
  if (history.length > 80) history.shift();
}

export function resetStage() {
  current = "boot";
  history = [];
}

export function getStage() {
  return { current, history: history.slice(-30) };
}
