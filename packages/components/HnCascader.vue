<template>
  <view class="hx-field"
    ><text>{{ label }} · {{ labels.join(" / ") }}</text
    ><input
      class="hx-control"
      placeholder="搜索已加载的选项"
      :aria-label="label"
      :value="query"
      @input="search"
    /><view class="hx-space"
      ><button class="hx-inline" v-if="path.length" @click="path = path.slice(0, -1)">上一级</button
      ><button class="hx-inline" @click="clear">清空</button></view
    ><button
      v-for="x in list"
      :key="x.node.key"
      class="hx-option"
      :disabled="x.node.disabled || busy.includes(x.node.key)"
      @click="pick(x)"
    >
      {{ x.node.label
      }}{{ errors.includes(x.node.key) ? " · 重试" : busy.includes(x.node.key) ? " · 加载中" : "" }}
    </button></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  nodes: TreeNode[];
  modelValue: string[];
  load?: Loader;
  label: string;
}>();
const emit = defineEmits<{ "update:modelValue": [path: string[]] }>();
import { ref, computed, watch } from "vue";
import { inputText } from "./platform";
import { type TreeNode, type Loader, useTree } from "./tree";
const path = ref<string[]>([]),
  query = ref("");
const { children, toggle, busy, errors } = useTree(props);
function level(keys: string[]) {
  let list = props.nodes;
  const names: string[] = [];
  for (const key of keys) {
    const node = list.find((n) => n.key === key);
    if (!node) break;
    names.push(node.label);
    list = children(node);
  }
  return { list, names };
}
const labels = computed(() => level(props.modelValue).names);
watch(
  () => props.nodes,
  () => {
    path.value = [];
    if (labels.value.length !== props.modelValue.length) clear();
  },
);
function clear() {
  path.value = [];
  query.value = "";
  emit("update:modelValue", []);
}
type Choice = { node: TreeNode; keys: string[] };
function search(e: Event) {
  query.value = inputText(e);
}
const list = computed(() => {
  const result: Choice[] = [];
  function walk(items: TreeNode[], prev: string[]) {
    for (const node of items) {
      const keys = [...prev, node.key];
      if (node.label.includes(query.value)) result.push({ node, keys });
      if (query.value && !node.disabled) walk(children(node), keys);
    }
  }
  walk(level(path.value).list, path.value);
  return result;
});
async function pick({ node, keys }: Choice) {
  if (node.disabled) return;
  if (node.lazy && !children(node).length) {
    await toggle(node);
    if (errors.value.includes(node.key) || !level(keys).names.length) return;
  }
  query.value = "";
  if (children(node).length) path.value = keys;
  else {
    path.value = [];
    emit("update:modelValue", keys);
  }
}
</script>
