<template>
  <view class="hx-field"
    ><button class="hx-btn" @click="open = true">
      {{ label }} · 已选 {{ modelValue.length }} 项</button
    ><view v-if="open" class="hx-shade" @click.self="dismiss"
      ><view ref="pane" class="hx-float hx-tree-panel" role="dialog" :aria-label="label"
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
import { ref } from "vue";
import { useModal } from "./overlay";
import { inputText } from "./platform";
const query = ref(""),
  open = ref(false);
function search(e: Event) {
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
