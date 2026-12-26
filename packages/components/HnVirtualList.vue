<template>
  <scroll-view
    ref="box"
    class="hx-window"
    scroll-y
    :scroll-top="scrollTop"
    :style="{ height: heightPx + 'px' }"
    @scroll="scroll"
    ><view
      :style="{
        height: items.length * row + 'px',
        boxSizing: 'border-box',
        paddingTop: begin * row + 'px',
      }"
      ><view
        v-for="item in visible"
        :key="item.key"
        class="hx-virtual-item"
        :style="{ height: row + 'px' }"
        ><slot :item="item">{{ item.label }}</slot></view
      ></view
    ></scroll-view
  >
</template>
<script setup lang="ts">
const props = defineProps<{
  items: { key: string; label: string }[];
  height?: number;
  rowHeight?: number;
  index?: number;
  more?: boolean;
}>();
const emit = defineEmits<{ more: [] }>();
import { computed, nextTick, onMounted, ref, watch } from "vue";
const box = ref<unknown>();
const row = computed(() => Math.max(16, props.rowHeight || 44)),
  heightPx = computed(() => Math.max(40, props.height || 240));
const maxTop = computed(() => Math.max(0, props.items.length * row.value - heightPx.value));
const target = computed(() =>
  Math.min(maxTop.value, Math.max(0, (props.index || 0) * row.value)),
);
const top = ref(target.value);
const scrollTop = ref(target.value);
// 触底发过一次 more 后先收起；离开底部（或数据变化）才再次允许触发。
let armed = true;

/** H5：普通 Vue 包是 div；uni-app H5 的 scroll-view 需要取内部实际滚动节点。 */
function scrollElement(): HTMLElement | undefined {
  // #ifdef H5
  const value = box.value;
  if (value instanceof HTMLElement) return value;
  const host =
    value && typeof value === "object" && "$el" in value
      ? (value as { $el: unknown }).$el
      : value;
  if (host instanceof HTMLElement) {
    return host.querySelector<HTMLElement>(".uni-scroll-view > .uni-scroll-view") ?? host;
  }
  // #endif
  return undefined;
}

function isShort() {
  const el = scrollElement();
  if (el) return el.scrollHeight <= el.clientHeight + 1;
  return props.items.length * row.value <= heightPx.value;
}

function maybeMore() {
  if (!props.more || !armed) return;
  armed = false;
  emit("more");
}

function applyScroll(n: number) {
  top.value = n;
  scrollTop.value = n;
  const el = scrollElement();
  if (el) el.scrollTop = n;
}

/** 定位到第 index 行；同一 index 可以反复调用（props.index 值未变时也能重新定位）。 */
function scrollTo(index: number) {
  const n = Math.min(maxTop.value, Math.max(0, (Number(index) || 0) * row.value));
  top.value = n;
  const el = scrollElement();
  if (el) {
    el.scrollTop = n;
    scrollTop.value = n;
    return;
  }
  // 微信等没有可写 DOM 的端依赖 scroll-top 变化；先写邻近值再写目标，保证同值也能触发。
  if (scrollTop.value === n) {
    scrollTop.value = n > 0 ? n - 1 : 1;
    void nextTick(() => (scrollTop.value = n));
  } else scrollTop.value = n;
}
defineExpose({ scrollTo });

function checkShort() {
  void nextTick(() => {
    if (props.more && isShort()) maybeMore();
  });
}

watch(target, (n) => applyScroll(n), { flush: "post" });
watch(
  () => props.items.length,
  () => {
    armed = true;
    top.value = Math.min(top.value, maxTop.value);
    scrollTop.value = Math.min(scrollTop.value, maxTop.value);
    checkShort();
  },
);
onMounted(() => {
  // #ifdef H5
  // uni 的 scroll-view 实际滚动节点是内部 .uni-scroll-view；让该节点可键盘聚焦（PageDown/方向键滚动）。
  const el = scrollElement();
  if (el) el.tabIndex = 0;
  // #endif
  applyScroll(target.value);
  checkShort();
});
const begin = computed(() => Math.max(0, Math.floor(top.value / row.value) - 3));
const visible = computed(() =>
  props.items.slice(begin.value, begin.value + Math.ceil(heightPx.value / row.value) + 7),
);
function scroll(e: { detail?: { scrollTop: number }; target?: { scrollTop: number } }) {
  const y = e.detail?.scrollTop ?? e.target?.scrollTop ?? 0;
  top.value = y;
  const gap = props.items.length * row.value - (y + heightPx.value);
  if (gap > row.value) armed = true;
  else if (gap <= row.value) maybeMore();
}
</script>
