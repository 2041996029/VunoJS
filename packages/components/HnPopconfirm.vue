<template>
  <view ref="root" class="hx-anchor"
    ><button class="hx-btn" @click="open = true">{{ label }}</button
    ><view ref="panel" v-if="open" role="dialog" class="hx-float"
      ><text>{{ message }}</text
      ><text v-if="error" class="hx-error">操作失败，请重试</text
      ><view class="hx-actions"
        ><button class="hx-btn" :disabled="busy" @click="close">取消</button
        ><button
          class="hx-btn"
          :class="danger ? 'hx-destructive' : 'hx-primary'"
          :disabled="busy"
          @click="accept"
        >
          {{ busy ? "处理中" : "确认" }}
        </button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  label: string;
  message: string;
  danger?: boolean;
  confirm?: () => Promise<void>;
}>();
const emit = defineEmits<{ confirmed: [] }>();
import { useFloat } from "./floating";
import { ref } from "vue";
const open = ref(false);
function close() {
  if (!busy.value) open.value = false;
}
const { root, panel } = useFloat(open, close);
import { useTask } from "./task";
const busy = ref(false),
  error = ref(false),
  task = useTask();
async function accept() {
  if (busy.value) return;
  busy.value = true;
  const r = await task.run(async () => props.confirm?.());
  busy.value = false;
  error.value = r.status !== "success";
  if (!error.value) {
    emit("confirmed");
    close();
  }
}
</script>
