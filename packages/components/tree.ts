import { computed, ref, watch, onBeforeUnmount, shallowRef } from "vue";
export interface TreeNode {
  key: string;
  label: string;
  disabled?: boolean;
  children?: TreeNode[];
  lazy?: boolean;
}
export type Loader = (node: TreeNode) => Promise<TreeNode[]>;
export function useTree(props: { nodes: TreeNode[]; load?: Loader; query?: string }) {
  const open = ref<string[]>([]),
    loaded = shallowRef<Record<string, TreeNode[]>>(Object.create(null));
  const busy = ref<string[]>([]),
    errors = ref<string[]>([]);
  let revision = 0;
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
  async function toggle(node: TreeNode) {
    const k = node.key;
    if (node.disabled || busy.value.includes(k)) return;
    if (open.value.includes(k)) {
      open.value = open.value.filter((x) => x !== k);
      return;
    }
    if (node.lazy && props.load && !Object.hasOwn(loaded.value, k)) {
      const token = revision;
      busy.value.push(k);
      errors.value = errors.value.filter((x) => x !== k);
      try {
        const items = await props.load(node);
        if (token !== revision) return;
        loaded.value = { ...loaded.value, [k]: items };
      } catch {
        if (token === revision) errors.value.push(k);
        return;
      } finally {
        if (token === revision) busy.value = busy.value.filter((x) => x !== k);
      }
    }
    open.value.push(k);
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
