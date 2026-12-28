<template>
  <view ref="root" class="hx-field"
    ><input class="hx-control" aria-label="筛选项目" placeholder="筛选项目" :value="query" @input="search" /><view
      class="hx-transfer"
      ><view v-for="side in sides" :key="side.title" class="hx-field"
        ><text>{{ side.title }}</text
        ><button
          v-for="x in side.items"
          :key="x"
          class="hx-btn"
          :disabled="disabled?.includes(x)"
          :class="{ 'hx-primary': checked.includes(x) }"
          :aria-pressed="checked.includes(x)"
          @click="toggle(x)"
        >
          {{ x }}</button
        ><button class="hx-inline" @click="move(side.items, side.add)">
          {{ side.add ? "加入所选" : "移出所选" }}
        </button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ items: string[]; modelValue: string[]; disabled?: string[] }>();
const emit = defineEmits<{ "update:modelValue": [keys: string[]] }>();
import { ref, computed, onBeforeUnmount, onMounted } from "vue";
import { bindNativeInput, hasNativeInput, inputText } from "./platform";
const checked = ref<string[]>([]),
  query = ref("");
const root = ref<unknown>(null);
let unbind: (() => void) | undefined;
onMounted(() => {
  unbind = bindNativeInput(root.value, (value) => {
    query.value = value;
  });
});
onBeforeUnmount(() => unbind?.());
function search(e: Event) {
  if (hasNativeInput()) return;
  query.value = inputText(e);
}
const sides = computed(() =>
  [true, false].map((add) => ({
    add,
    title: add ? "可选" : "已选",
    items: props.items.filter(
      (x) => x.includes(query.value) && props.modelValue.includes(x) !== add,
    ),
  })),
);
function toggle(x: string) {
  checked.value = checked.value.includes(x)
    ? checked.value.filter((i) => i !== x)
    : [...checked.value, x];
}
function move(items: string[], add: boolean) {
  const set = items.filter((x) => checked.value.includes(x) && !props.disabled?.includes(x));
  emit(
    "update:modelValue",
    add ? [...props.modelValue, ...set] : props.modelValue.filter((x) => !set.includes(x)),
  );
  checked.value = [];
}
</script>
