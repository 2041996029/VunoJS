<template>
  <view v-if="access"><slot /></view
  ><view v-else-if="disable" class="hx-disabled" inert aria-disabled="true"
    ><slot name="disabled">无权限</slot></view
  ><view v-else><slot name="fallback">无权限</slot></view>
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  grants: string[];
  requires: string[];
  any?: boolean;
  disable?: boolean;
}>();
import { computed } from "vue";
import { allowed } from "./schema";
const access = computed(() => allowed(props.grants, props.requires, props.any));
</script>
