<template>
  <button
    class="hx-inline hx-hyperlink"
    :class="{ 'hx-link-block': block }"
    :disabled="disabled || !valid"
    @click="follow"
  >
    {{ label }}
  </button>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  href: string;
  label: string;
  disabled?: boolean;
  block?: boolean;
  external?: boolean;
}>();
const emit = defineEmits<{ click: [href: string] }>();
import { computed } from "vue";
import { followLink, safeLink } from "./layout";
const valid = computed(() => safeLink(props.href));
function follow() {
  if (!props.disabled && valid.value) {
    emit("click", props.href);
    followLink(props.href, !!props.external);
  }
}
</script>
