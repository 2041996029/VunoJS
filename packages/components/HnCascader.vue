<template>
  <view ref="root" class="hx-field"
    ><text>{{ label }} · {{ labels.join(" / ") }}</text
    ><input
      class="hx-control"
      placeholder="搜索已加载的选项"
      :aria-label="label"
      :value="query"
      @input="search"
    /><view class="hx-space"
      ><button class="hx-inline" v-if="path.length" @click="back">上一级</button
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
import "./brand-console";
const props = defineProps<{
  nodes: TreeNode[];
  modelValue: string[];
  load?: Loader;
  label: string;
}>();
const emit = defineEmits<{ "update:modelValue": [path: string[]] }>();
import { ref, computed, watch, onBeforeUnmount, onMounted } from "vue";
import { bindNativeInput, hasNativeInput, inputText } from "./platform";
import { type TreeNode, type Loader, useTree } from "./tree";
const path = ref<string[]>([]),
  query = ref("");
const root = ref<unknown>(null);
let unbind: (() => void) | undefined;
onMounted(() => {
  unbind = bindNativeInput(root.value, (value) => {
    query.value = value;
  });
});
onBeforeUnmount(() => unbind?.());
const { children, toggle, busy, errors, loaded } = useTree(props);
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
let syncRun = 0;
let choiceRun = 0;
let synced: string[] | null = null;
let initialized = false;
let seenLoad: Loader | undefined;
onBeforeUnmount(() => {
  syncRun++;
  choiceRun++;
});
function sameKeys(a: string[], b: string[]) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
/**
 * 让内部 path（当前选项层级）与外部 modelValue 对齐：值完整解析时停在它的父级，
 * 这样“标签=值、选项层级=值的父级”。懒节点尚未加载时先尝试加载；加载失败/进行中
 * 保留值待重试；节点已删除等明确失效的值按契约清空。
 */
async function sync(values: string[]) {
  const run = ++syncRun;
  const intent = choiceRun;
  synced = values.slice();
  let list = props.nodes;
  let depth = 0;
  let pending = false;
  while (depth < values.length) {
    const node = list.find((n) => n.key === values[depth]);
    if (!node) break;
    depth++;
    if (depth === values.length) break;
    if (
      node.lazy &&
      props.load &&
      !children(node).length &&
      !Object.hasOwn(loaded.value, node.key)
    ) {
      // 已有同键在途请求时 toggle 会复用同一次加载，避免重复请求或提前当作空子树。
      const outcome = await toggle(node);
      if (run !== syncRun || intent !== choiceRun) return;
      // 只有加载完成（含真实空结果）才继续解析；失败或已失效时保留模型等待重试，
      // 不能把未确认的懒节点或其父节点当作完整路径清空或提交。
      if (outcome !== "loaded" && outcome !== "ready") {
        pending = true;
        break;
      }
    }
    list = children(node);
  }
  if (run !== syncRun || intent !== choiceRun) return;
  if (depth === values.length) {
    path.value = values.slice(0, -1);
    return;
  }
  if (pending) {
    path.value = [];
    return;
  }
  clear();
}
watch(
  [() => props.modelValue, () => props.load],
  ([values, load]) => {
    // 外部模型替换（或自身 emit 回写）都让正在等待的旧 pick / sync 失效。
    choiceRun++;
    const loadChanged = initialized && load !== seenLoad;
    initialized = true;
    seenLoad = load;
    if (loadChanged) {
      // 加载器更换：useTree 已清空已加载子树，旧选择与旧同步一并作废；按新加载器重新对齐模型。
      // 模型为空时只清浏览层级，不 emit，避免旧响应或旧选择写回宿主。
      synced = null;
      if (!values.length) {
        path.value = [];
        return;
      }
      void sync(values);
      return;
    }
    // 父级重渲染若只是新建了内容相同的数组，不重置用户手动“上一级”后的浏览层级。
    if (synced && sameKeys(synced, values)) return;
    void sync(values);
  },
  { deep: true, immediate: true },
);
watch(
  () => props.nodes,
  () => {
    choiceRun++;
    // 引用替换或原地增删后重新校验：失效则清空模型，仍有效则只在 path 失效时回退。
    if (
      props.modelValue.length &&
      level(props.modelValue).names.length !== props.modelValue.length
    ) {
      void sync(props.modelValue);
      return;
    }
    if (level(path.value).names.length !== path.value.length) {
      path.value = props.modelValue.length ? props.modelValue.slice(0, -1) : [];
    }
  },
  { deep: true },
);
function clear() {
  choiceRun++;
  path.value = [];
  query.value = "";
  emit("update:modelValue", []);
}
function back() {
  choiceRun++;
  path.value = path.value.slice(0, -1);
}
type Choice = { node: TreeNode; keys: string[] };
function search(e: Event) {
  if (hasNativeInput()) return;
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
  const run = ++choiceRun;
  if (node.lazy && !children(node).length) {
    const outcome = await toggle(node);
    // 期间发生模型/节点/加载器变化或卸载：放弃这次选择，不更新层级也不提交。
    if (run !== choiceRun) return;
    // 只有加载完成（含真实空结果）或无需加载时才允许提交；失败/失效保持原状。
    if (outcome !== "loaded" && outcome !== "ready") return;
    // 节点已不在当前树中（被删除）同样放弃，避免把过期路径当完整路径提交。
    if (level(keys).names.length !== keys.length) return;
  }
  query.value = "";
  if (children(node).length) path.value = keys;
  else emit("update:modelValue", keys);
}
</script>
