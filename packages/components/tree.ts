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
  function leaves(node: TreeNode): string[] {
    if (node.disabled) return [];
    const list = children(node);
    return list.length ? list.flatMap(leaves) : [node.key];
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
  return { rows, open, toggle, leaves, busy, errors, children };
}
