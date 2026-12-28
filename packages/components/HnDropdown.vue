<template>
  <view ref="root" class="hx-anchor"
    ><button
      class="hx-btn"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="open ? menuId : undefined"
      @click="open = !open"
      >{{ label }}</button
    ><view ref="panel" v-if="open" :id="menuId" class="hx-float" role="menu"
      ><button
        v-for="item in items"
        :key="item.key"
        class="hx-inline"
        role="menuitem"
        :disabled="item.disabled"
        :class="{ 'hx-destructive': item.danger }"
        @click="choose(item.key)"
      >
        {{ item.label }}</button
      ><button class="hx-inline" role="menuitem" @click="close">取消</button></view
    ></view
  >
</template>
<script lang="ts">
// 同页可能有多个下拉菜单：递增编号，避免 aria-controls 指向别的实例的菜单。
let dropdownSeed = 0;
</script>
<script setup lang="ts">
import "./brand-console";
import { ref } from "vue";
import { useFloat } from "./floating";
defineProps<{
  label: string;
  items: { key: string; label: string; disabled?: boolean; danger?: boolean }[];
}>();
const emit = defineEmits<{ select: [key: string] }>();
const open = ref(false);
const menuId = "hx-dropdown-menu-" + ++dropdownSeed;
function close() {
  open.value = false;
}
const { root, panel } = useFloat(open, close);
function choose(k: string) {
  emit("select", k);
  close();
}
</script>
