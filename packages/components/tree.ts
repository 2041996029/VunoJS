import "./brand-console";
import { computed, ref, watch, onBeforeUnmount, shallowRef } from "vue";
export interface TreeNode {
  key: string;
  label: string;
  disabled?: boolean;
  children?: TreeNode[];
  lazy?: boolean;
}
export type Loader = (node: TreeNode) => Promise<TreeNode[]>;
/**
 * toggle 的结果，让调用方区分“已确认”“失效”“失败”等状态，避免把未确认的懒节点当叶子提交：
 * - loaded：本次懒加载完成，`children(node)` 已反映加载结果（空数组即真实空子树）。
 * - ready：无需新加载（非懒节点、无加载器、已加载过或仅切换展开）。
 * - failed：加载器拒绝，错误已记入 errors，可稍后重试。
 * - stale：请求被 nodes / load 替换或卸载作废，结果已丢弃，不能据此更新或提交。
 * - disabled：节点禁用，未执行。
 */
export type ToggleOutcome = "loaded" | "ready" | "failed" | "stale" | "disabled";
export function useTree(props: { nodes: TreeNode[]; load?: Loader; query?: string }) {
  const open = ref<string[]>([]),
    loaded = shallowRef<Record<string, TreeNode[]>>(Object.create(null));
  const busy = ref<string[]>([]),
    errors = ref<string[]>([]);
  let revision = 0;
  // 同一修订内同键只保留一个在途请求，重复 toggle / 同步可共享结果；修订变化后旧表项自动失效。
  const inflight = new Map<string, { token: number; task: Promise<ToggleOutcome> }>();
  onBeforeUnmount(() => revision++);
  watch(
    () => [props.nodes, props.load],
    () => {
      revision++;
      loaded.value = Object.create(null);
      busy.value = [];
      errors.value = [];
      open.value = [];
    },
  );
  function children(node: TreeNode) {
    return Object.hasOwn(loaded.value, node.key) ? loaded.value[node.key] : node.children || [];
  }
  async function toggle(node: TreeNode): Promise<ToggleOutcome> {
    const k = node.key;
    if (node.disabled) return "disabled";
    const running = inflight.get(k);
    if (running && running.token === revision) return running.task;
    if (open.value.includes(k)) {
      open.value = open.value.filter((x) => x !== k);
      return "ready";
    }
    const loader = props.load;
    if (node.lazy && loader && !Object.hasOwn(loaded.value, k)) {
      const token = revision;
      busy.value.push(k);
      errors.value = errors.value.filter((x) => x !== k);
      // 先声明 task 再赋值，且把实际加载放进微任务：既避免同步抛错时 finally 早于 inflight
      // 登记（会残留已结束的任务），也避免 finally 引用尚未赋值的 task（TS2454）。
      let task!: Promise<ToggleOutcome>;
      const run = async (): Promise<ToggleOutcome> => {
        try {
          const items = await loader(node);
          if (token !== revision) return "stale";
          loaded.value = { ...loaded.value, [k]: items };
          open.value.push(k);
          return "loaded";
        } catch {
          if (token !== revision) return "stale";
          errors.value.push(k);
          return "failed";
        } finally {
          if (token === revision) busy.value = busy.value.filter((x) => x !== k);
          if (inflight.get(k)?.task === task) inflight.delete(k);
        }
      };
      task = Promise.resolve().then(run);
      inflight.set(k, { token, task });
      return task;
    }
    open.value.push(k);
    return "ready";
  }
  function computeLeaves(node: TreeNode): string[] {
    if (node.disabled) return [];
    const list = children(node);
    if (list.length) return list.flatMap(computeLeaves);
    // 懒加载分支的子节点还没加载时没有可选的叶子键：不能把分支键当叶子写入多选值。
    // 先展开加载子节点，加载后再按叶子级联（加载为空时该节点自然成为叶子）。
    if (node.lazy && !Object.hasOwn(loaded.value, node.key)) return [];
    return [node.key];
  }
  // 叶子索引按树结构缓存（含 loaded 的懒加载子树）。HnTree 的勾选态与 normalize 共用它，
  // 把每个节点的叶子集合从「每行/每次模型变化重新递归」降到一次遍历。
  const leafIndex = computed(() => {
    const map = new Map<TreeNode, string[]>();
    const visit = (node: TreeNode): string[] => {
      let ids: string[];
      if (node.disabled) ids = [];
      else {
        const list = children(node);
        if (list.length) ids = list.flatMap(visit);
        else if (node.lazy && !Object.hasOwn(loaded.value, node.key)) ids = [];
        else ids = [node.key];
      }
      map.set(node, ids);
      return ids;
    };
    for (const node of props.nodes) visit(node);
    return map;
  });
  function leaves(node: TreeNode): string[] {
    return leafIndex.value.get(node) ?? computeLeaves(node);
  }
  const rows = computed(() => {
    const q = props.query?.trim().toLowerCase();
    const result: { node: TreeNode; depth: number; branch: boolean; expanded: boolean }[] = [];
    function walk(list: TreeNode[], depth: number) {
      for (const node of list) {
        const next = children(node),
          expanded = open.value.includes(node.key);
        if (!q || node.label.toLowerCase().includes(q))
          result.push({ node, depth, branch: !!next.length || !!node.lazy, expanded });
        if (q || expanded) walk(next, depth + 1);
      }
    }
    walk(props.nodes, 0);
    return result;
  });
  return { rows, open, toggle, leaves, leafIndex, busy, errors, children, loaded };
}
