<template>
  <view role="tree"
    ><view
      class="hx-tree-row"
      v-for="r in rows"
      :key="r.node.key"
      :style="{ paddingLeft: r.depth * 16 + 'px' }"
      ><button
        v-if="r.branch"
        class="hx-inline"
        :disabled="r.node.disabled || busy.includes(r.node.key)"
        :aria-expanded="r.expanded"
        @click="toggle(r.node)"
      >
        {{
          busy.includes(r.node.key)
            ? "加载中"
            : errors.includes(r.node.key)
              ? "重试"
              : r.expanded
                ? "收起"
                : "展开"
        }}</button
      ><button
        class="hx-inline"
        role="treeitem"
        :aria-level="r.depth + 1"
        :aria-checked="state(r.node)"
        :disabled="r.node.disabled"
        @keydown="key($event, r.node)"
        @click="select(r.node)"
      >
        {{ state(r.node) === "mixed" ? "部分 · " : state(r.node) ? "已选 · " : ""
        }}{{ r.node.label }}
      </button></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  nodes: TreeNode[];
  modelValue: string[];
  load?: Loader;
  query?: string;
  single?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [keys: string[]] }>();
import { useTree, type TreeNode, type Loader } from "./tree";
const { rows, toggle, leaves, busy, errors, open } = useTree(props);
function state(node: TreeNode) {
  const ids = props.single ? [node.key] : leaves(node);
  const hits = ids.filter((id) => props.modelValue.includes(id)).length;
  return !hits ? false : hits === ids.length ? true : "mixed";
}
function select(node: TreeNode) {
  if (node.disabled) return;
  const ids = leaves(node);
  emit(
    "update:modelValue",
    props.single
      ? [node.key]
      : state(node) === true
        ? props.modelValue.filter((k) => !ids.includes(k))
        : [...new Set([...props.modelValue, ...ids])],
  );
}
function key(e: KeyboardEvent, n: TreeNode) {
  if (
    (e.key === "ArrowRight" && !open.value.includes(n.key)) ||
    (e.key === "ArrowLeft" && open.value.includes(n.key))
  )
    toggle(n);
}
</script>
