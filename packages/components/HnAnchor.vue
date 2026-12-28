<template>
  <view class="hx-space" role="navigation"
    ><button
      v-for="x in items"
      :key="x.id"
      class="hx-inline"
      :aria-current="(current || active) === x.id ? 'location' : undefined"
      @click="go(x.id)"
    >
      {{ x.label }}</button
    ><text v-if="missing" role="status">未找到目标位置</text></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{ items: { id: string; label: string }[]; current?: string }>();
const emit = defineEmits<{ select: [id: string]; missing: [id: string] }>();
import { ref } from "vue";
import { observeScroll, goAnchor } from "./nav";
import { jump, rectFor } from "./floating";
const missing = ref(false),
  active = ref("");
observeScroll(() => {
  const ids = props.items.filter((x) => parseFloat(rectFor(x.id)?.top || "9999") <= 100);
  active.value = ids.at(-1)?.id || "";
});
async function go(id: string) {
  missing.value = !jump(id) && !(await goAnchor(id));
  emit("select", id);
  if (missing.value) emit("missing", id);
}
</script>
