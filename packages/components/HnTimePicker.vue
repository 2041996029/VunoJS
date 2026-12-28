<template>
  <view class="hx-field"
    ><button class="hx-btn" :disabled="disabled" :aria-expanded="open" @click="start">
      {{ label }} · {{ modelValue || "选择时间" }}</button
    ><view v-if="open" class="hx-shade" @click.self="dismiss"
      ><view ref="pane" class="hx-pane hx-time" role="dialog" :aria-label="label"
        ><text>{{ label }}</text
        ><view class="hx-line"
          ><view v-for="(part, i) in parts" :key="part" class="hx-time-col"
            ><text>{{ part }}</text
            ><button
              v-for="n in column(i)"
              :key="n"
              class="hx-btn"
              :aria-pressed="draft[i] === n"
              :class="{ 'hx-primary': draft[i] === n, 'hx-selected': draft[i] === n }"
              @click="draft[i] = n"
            >
              {{ n }}
            </button></view
          ></view
        ><view class="hx-space"
          ><button class="hx-btn" @click="save('')">清空</button
          ><button class="hx-btn" @click="dismiss">取消</button
          ><button class="hx-btn hx-primary" :disabled="!valid" @click="save(value)">
            确认 {{ value }}
          </button></view
        ></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: string;
  label: string;
  min?: string;
  max?: string;
  step?: number;
  seconds?: boolean;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [time: string] }>();
import { computed, nextTick, ref, watch } from "vue";
import { useModal } from "./overlay";
const open = ref(false);
const { pane, dismiss } = useModal(
  () => open.value,
  () => (open.value = false),
);
const parts = computed(() => (props.seconds ? ["时", "分", "秒"] : ["时", "分"]));
const draft = ref<string[]>([]);
function column(i: number) {
  const step = i === 1 ? Math.max(1, Math.min(60, Math.round(props.step || 1))) : 1;
  return Array.from({ length: Math.ceil((i ? 60 : 24) / step) }, (_, n) =>
    String(n * step).padStart(2, "0"),
  );
}
function start() {
  if (props.disabled) return;
  const time = (props.modelValue || props.min || "00:00").split(":");
  draft.value = parts.value.map((_, i) => time[i] || "00");
  open.value = true;
  nextTick(reveal);
}
// 打开后把每列已选值滚到列中间（H5 的列是原生滚动容器；小程序无 DOM）。
function reveal() {
  // #ifdef H5
  const node = pane.value;
  const el: unknown =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  if (!(el instanceof HTMLElement)) return;
  for (const col of el.querySelectorAll<HTMLElement>(".hx-time-col")) {
    const selected = col.querySelector<HTMLElement>(".hx-selected");
    if (!selected) continue;
    const box = col.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    col.scrollTop += item.top - box.top - (col.clientHeight - item.height) / 2;
  }
  // #endif
}
const value = computed(() => draft.value.join(":"));
const valid = computed(
  () =>
    draft.value.length === parts.value.length &&
    draft.value.every((n, i) => column(i).includes(n)) &&
    value.value >= (props.min || "00:00") &&
    value.value <= (props.max || "23:59:59"),
);
// 打开期间切换 seconds：列数从 2 变 3 或反向时补齐/截断草稿，确认值始终与当前列一致。
watch(parts, (next) => {
  if (!open.value) return;
  draft.value = next.map((_, i) => {
    const current = draft.value[i];
    return current !== undefined && column(i).includes(current) ? current : "00";
  });
  nextTick(reveal);
});
function save(v: string) {
  if (props.disabled) return;
  if (v && (!valid.value || v !== value.value)) return;
  emit("update:modelValue", v);
  open.value = false;
}
watch(() => props.disabled, dismiss);
</script>
