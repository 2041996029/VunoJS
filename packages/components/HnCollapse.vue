<template>
  <view
    ><view v-for="item in items" :key="item.key" class="hx-entry"
      ><button
        class="hx-inline hx-link-block"
        :aria-expanded="modelValue.includes(item.key)"
        :disabled="item.disabled"
        @click="toggle(item.key)"
      >
        <slot name="title" :item="item">{{ item.title }}</slot
        ><text>{{ modelValue.includes(item.key) ? " · 收起" : " · 展开" }}</text></button
      ><view v-if="!destroy || modelValue.includes(item.key)" v-show="modelValue.includes(item.key)"
        ><slot :item="item">{{ item.content }}</slot></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string[];
  items: { key: string; title: string; content?: string; disabled?: boolean }[];
  accordion?: boolean;
  destroy?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [keys: string[]] }>();
function toggle(k: string) {
  const v = props.modelValue;
  emit(
    "update:modelValue",
    v.includes(k) ? v.filter((x) => x !== k) : props.accordion ? [k] : [...v, k],
  );
}
</script>
