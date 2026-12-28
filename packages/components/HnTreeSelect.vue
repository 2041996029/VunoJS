<template>
  <view ref="root" class="hx-field"
    ><button class="hx-btn" @click="open = true">{{ label }} · 已选 {{ modelValue.length }} 项</button
    ><view v-show="open" class="hx-shade" @click.self="dismiss"
      ><view ref="pane" class="hx-float hx-tree-panel" role="dialog" :aria-label="label"
        ><text class="hx-heading">{{ label }}</text
        ><input class="hx-control" placeholder="搜索节点" :value="query" @input="search" /><HnTree
          :nodes="nodes"
          :model-value="modelValue"
          :query="query"
          :single="!multiple"
          :load="load"
          @update:model-value="choose"
        /><button class="hx-btn" @click="dismiss">完成</button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  nodes: TreeNode[];
  modelValue: string[];
  multiple?: boolean;
  label: string;
  load?: Loader;
}>();
const emit = defineEmits<{ "update:modelValue": [keys: string[]] }>();
import HnTree from "./HnTree.vue";
import { type TreeNode, type Loader } from "./tree";
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useModal } from "./overlay";
import { bindNativeInput, hasNativeInput, inputText } from "./platform";
const query = ref(""),
  open = ref(false);
const root = ref<unknown>(null);
let unbind: (() => void) | undefined;
onMounted(() => {
  unbind = bindNativeInput(root.value, (value) => {
    if (open.value) query.value = value;
  });
});
onBeforeUnmount(() => unbind?.());
// 用 v-show 保留 HnTree 实例：关闭再打开时懒加载缓存与展开状态仍在，
// 多选叶子对应的父级勾选/半选状态不会因重新挂载退化为“未加载分支”。
function search(e: Event) {
  if (hasNativeInput()) return;
  if (!open.value) return;
  query.value = inputText(e);
}
const { pane, dismiss } = useModal(
  () => open.value,
  () => {
    open.value = false;
    query.value = "";
  },
);
function choose(v: string[]) {
  emit("update:modelValue", v);
  if (!props.multiple) dismiss();
}
</script>
