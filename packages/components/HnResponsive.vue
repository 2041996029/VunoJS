<template>
  <view v-if="!only || only === (small ? 'narrow' : 'wide')" class="hx-responsive"
    ><slot v-if="small" name="narrow"><slot /></slot><slot v-else
  /></view>
</template>
<script setup lang="ts">
defineProps<{ only?: "wide" | "narrow" }>();
import { useNarrow } from "./layout";
const small = useNarrow();
</script>
