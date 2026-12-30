<template>
  <view ref="root" role="tree"
    ><view
      class="hx-tree-row"
      v-for="r in decorated"
      :key="r.node.key"
      :style="{ paddingLeft: r.depth * 16 + 'px' }"
      ><button
        v-if="r.branch"
        class="hx-inline"
        :disabled="r.node.disabled || busy.includes(r.node.key)"
        :aria-expanded="r.expanded"
        aria-hidden="true"
        tabindex="-1"
        @click="expand($event, r.node)"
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
        :aria-checked="r.checked"
        :aria-expanded="r.branch ? r.expanded : undefined"
        :disabled="r.node.disabled"
        @keydown="key($event, r.node)"
        @click="select(r.node)"
      >
        {{ r.checked === "mixed" ? "部分 · " : r.checked ? "已选 · " : ""
        }}{{ r.node.label }}
      </button></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  nodes: TreeNode[];
  modelValue: string[];
  load?: Loader;
  query?: string;
  single?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [keys: string[]] }>();
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useTree, type TreeNode, type Loader } from "./tree";
const { rows, toggle, leaves, leafIndex, busy, errors, open, children, loaded } = useTree(props);
const root = ref<unknown>(null);
let rootEl: HTMLElement | null = null;
let nativeKeys = false;
const selected = computed(() => new Set(props.modelValue));
function state(node: TreeNode): boolean | "mixed" {
  if (props.single) return selected.value.has(node.key);
  const ids = leafIndex.value.get(node) ?? leaves(node);
  let hits = 0;
  for (const id of ids) if (selected.value.has(id)) hits++;
  if (!hits) return false;
  return hits === ids.length ? true : "mixed";
}
// 每行只读一次勾选态，避免模板里 state(r.node) 重复遍历叶子集合。
const decorated = computed(() => rows.value.map((row) => ({ ...row, checked: state(row.node) })));
function select(node: TreeNode) {
  if (node.disabled) return;
  if (props.single) {
    emit("update:modelValue", [node.key]);
    return;
  }
  const ids = leaves(node);
  // 未加载的懒分支（或整支禁用）没有可选叶子：先展开加载，绝不把分支键当叶子写入
  if (!ids.length) return;
  emit(
    "update:modelValue",
    state(node) === true
      ? props.modelValue.filter((k) => !ids.includes(k))
      : [...new Set([...props.modelValue, ...ids])],
  );
}
// #ifdef H5
/** 当前焦点是否仍属于本行展开交互：本行内（隐藏展开按钮/同行 treeitem），或尚未离开页面（body/无焦点）。 */
function focusInRow(row: Element | null): boolean {
  const active = document.activeElement;
  if (!active || active === document.body) return true;
  return !!row && row.contains(active);
}
// #endif
/**
 * 视觉展开按钮是 aria-hidden + tabindex=-1 的辅助控件；鼠标点击后把焦点交还同行 treeitem，
 * 展开/折叠状态由 treeitem 自身报告，焦点不留在隐藏按钮里（也保持键盘位置连续）。
 * VUNO-A11Y-401：懒加载挂起期间用户可能已把焦点移到其他输入框或弹层。只有发起与完成时焦点都还属于
 * 本行（隐藏展开按钮/同行 treeitem）或尚未离开（body/无焦点）才交还同行 treeitem；焦点已被用户主动
 * 移到其他控件、目标已脱离文档（节点替换/卸载）时都不抢焦点。成功与失败共用同一恢复路径。
 */
async function expand(e: Event, node: TreeNode) {
  // #ifdef H5
  // uni H5 会把内置 button 上的模板事件包装成没有原生 target/currentTarget 的普通对象：
  // 优先从事件取触发按钮所在行；取不到时按节点在可见行（rows）中的位置回查根内 DOM，保证
  // uni H5 与普通 Vue 都能在未离开本行时把焦点交还同行 treeitem。
  const source =
    e?.currentTarget instanceof Element ? e.currentTarget : e?.target instanceof Element ? e.target : null;
  let row: Element | null = source?.closest(".hx-tree-row") ?? null;
  if (!row && rootEl) {
    const at = rows.value.findIndex((item) => item.node === node);
    row = (at >= 0 ? rootEl.querySelectorAll(".hx-tree-row")[at] : null) ?? null;
  }
  const target = row?.querySelector<HTMLElement>('[role="treeitem"]') ?? null;
  // 发起时记录焦点归属：点击隐藏按钮后通常落在按钮（本行）或 body；若用户原本就在其他输入框则不接管。
  const owned = focusInRow(row);
  // #endif
  await toggle(node);
  // #ifdef H5
  // 完成后再次确认焦点仍在原交互内：用户转移到其他输入框/弹窗时不抢回，保持其连续编辑。
  if (owned && target?.isConnected && row?.isConnected && focusInRow(row)) target.focus();
  // #endif
}
/**
 * 多选模型只应包含叶子键。懒加载完成（或节点结构变化）后，把模型里仍残留的
 * 已解析分支键展开为它的叶子键，避免“父键残留、勾选态与 v-model 失配”。
 */
function normalize(keys: string[]): string[] {
  const branches = new Map<string, string[]>();
  for (const [node, ids] of leafIndex.value)
    if (children(node).length && ids.length) branches.set(node.key, ids);
  if (!keys.some((key) => branches.has(key))) return keys;
  const result: string[] = [];
  for (const key of keys) {
    for (const id of branches.get(key) || [key]) if (!result.includes(id)) result.push(id);
  }
  return result;
}
function syncModel() {
  if (props.single) return;
  const next = normalize(props.modelValue);
  if (next.length === props.modelValue.length && next.every((k, i) => k === props.modelValue[i]))
    return;
  emit("update:modelValue", next);
}
watch([loaded, () => props.modelValue], syncModel, { deep: true });
watch(() => props.nodes, syncModel, { deep: true });
onMounted(syncModel);
function key(e: KeyboardEvent, n: TreeNode) {
  // H5 交给根元素的原生 keydown（uni H5 会把内置 button 的模板事件包装成只带 key 的普通对象，
  // 没有 target/currentTarget）；模板事件只服务微信端，nativeKeys 防止 H5 重复触发。
  if (nativeKeys || e.isComposing) return;
  if (e.key === "ArrowRight" && !open.value.includes(n.key)) toggle(n);
  else if (e.key === "ArrowLeft" && open.value.includes(n.key)) toggle(n);
}
/**
 * H5 键盘：↑/↓ 移到相邻可见 treeitem（跳过 disabled，到边界停），Home/End 首尾；
 * ←/→ 保留原展开语义；Enter/Space 交给原生 button 点击选择，不在这里重复触发。
 * rows 已过滤隐藏子项，DOM 顺序（decorated）即可见顺序；不设 roving tabindex，全部可 Tab。
 */
function onKeydown(e: KeyboardEvent) {
  if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
  if (!["ArrowDown", "ArrowUp", "Home", "End", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
  if (!rootEl) return;
  const target =
    e.target instanceof Element ? e.target.closest<HTMLElement>('[role="treeitem"]') : null;
  if (!target) return;
  const all = Array.from(rootEl.querySelectorAll<HTMLElement>('[role="treeitem"]'));
  const at = all.indexOf(target);
  const row = decorated.value[at];
  if (at < 0 || !row) return;
  if (e.key === "ArrowRight") {
    if (open.value.includes(row.node.key) || row.node.disabled) return;
    e.preventDefault();
    toggle(row.node);
    return;
  }
  if (e.key === "ArrowLeft") {
    if (!open.value.includes(row.node.key) || row.node.disabled) return;
    e.preventDefault();
    toggle(row.node);
    return;
  }
  const items = all.filter((item, i) => {
    const current = decorated.value[i];
    return (
      current &&
      !current.node.disabled &&
      !item.hasAttribute("disabled") &&
      item.getAttribute("aria-disabled") !== "true" &&
      item.getAttribute("tabindex") !== "-1"
    );
  });
  const index = items.indexOf(target);
  if (index < 0) return;
  e.preventDefault();
  // 外层可能残留为旧版 HnTree 补键盘的包装层，阻止它同一次按键里再移动一次焦点。
  e.stopPropagation();
  const next =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? items.length - 1
        : e.key === "ArrowDown"
          ? Math.min(items.length - 1, index + 1)
          : Math.max(0, index - 1);
  if (next !== index) items[next].focus();
}
onMounted(() => {
  // #ifdef H5
  const node = root.value as unknown;
  const el =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (!(el instanceof HTMLElement)) return;
  rootEl = el;
  el.addEventListener("keydown", onKeydown);
  nativeKeys = true;
  // #endif
});
onBeforeUnmount(() => {
  // #ifdef H5
  if (rootEl) rootEl.removeEventListener("keydown", onKeydown);
  rootEl = null;
  nativeKeys = false;
  // #endif
});
</script>
