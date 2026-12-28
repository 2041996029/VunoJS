<template>
  <HnPopup :model-value="modelValue" :title="title" position="bottom" @cancel="cancel"
    ><button
      v-for="x in items"
      :key="x.label"
      class="hx-option"
      :class="{ 'hx-destructive': x.danger }"
      :disabled="x.disabled"
      @click="choose(x.label)"
    >
      {{ x.label }}
    </button></HnPopup
  >
</template>
<script setup lang="ts">
import "./brand-console";
defineProps<{
  modelValue: boolean;
  title: string;
  items: { label: string; danger?: boolean; disabled?: boolean }[];
}>();
const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  select: [label: string];
  cancel: [];
}>();
import HnPopup from "./HnPopup.vue";
function cancel() {
  emit("update:modelValue", false);
  emit("cancel");
}
function choose(label: string) {
  emit("select", label);
  emit("update:modelValue", false);
}
</script>
