<template>
  <view
    ><view class="hx-segments" role="tablist"
      ><view v-for="x in items" :key="x.key" class="hx-space"
        ><button
          role="tab"
          class="hx-btn"
          :id="id + '-tab-' + x.key"
          :aria-controls="id + '-panel-' + x.key"
          :aria-selected="modelValue === x.key"
          :tabindex="modelValue === x.key ? 0 : -1"
          :class="{ 'hx-primary': modelValue === x.key }"
          @keydown="key($event, x.key)"
          @click="emit('update:modelValue', x.key)"
        >
          {{ x.label }}</button
        ><button
          v-if="x.closable"
          class="hx-inline"
          :aria-label="'关闭' + x.label"
          @click="emit('close', x.key)"
        >
          关闭
        </button></view
      ></view
    ><view v-for="x in items" :key="x.key"
      ><view
        role="tabpanel"
        v-if="x.key === modelValue || (keep && visited.includes(x.key))"
        v-show="x.key === modelValue"
        :id="id + '-panel-' + x.key"
        :aria-labelledby="id + '-tab-' + x.key"
        ><slot :item="x">{{ x.label }}</slot></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  modelValue: string;
  items: { key: string; label: string; closable?: boolean }[];
  keep?: boolean;
  id: string;
}>();
const emit = defineEmits<{ "update:modelValue": [key: string]; close: [key: string] }>();
import { ref, watch } from "vue";
import { arrows } from "./nav";
const visited = ref<string[]>([]);
watch(
  () => props.modelValue,
  (k) => {
    if (!visited.value.includes(k)) visited.value.push(k);
  },
  { immediate: true },
);
function key(e: KeyboardEvent, k: string) {
  const index = arrows(e, "[role=tab]");
  if (index != null && props.items[index]) emit("update:modelValue", props.items[index].key);
  if (e.key === "Delete" && props.items.some((x) => x.key === k && x.closable)) emit("close", k);
}
</script>
