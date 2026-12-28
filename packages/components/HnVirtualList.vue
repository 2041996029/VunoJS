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
import "./brand-console";
const props = defineProps<{
  items: { key: string; label: string }[];
  height?: number;
  rowHeight?: number;
  index?: number;
  more?: boolean;
}>();
const emit = defineEmits<{ more: [] }>();
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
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
// 数据修订号只在条数变化（数据有进展或收缩）时递增。自动补拉按修订号去重：同一份数据
// 只补拉一次，空响应、同条数结果的数组替换、more 反复关闭/打开都不会再次自旋。
let dataRevision = 0;
let askedRevision = -1;
let disposed = false;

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

function requestMore() {
  armed = false;
  askedRevision = dataRevision;
  emit("more");
}
/** 触底 / 离开底部后的手动重试入口：仍受 armed 约束，但不看自动补拉的去重记录。 */
function maybeMore() {
  if (!props.more || !armed) return;
  requestMore();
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
    // 已卸载时 nextTick 回调仍可能执行：不再测量或 emit。
    if (disposed || !props.more || !isShort()) return;
    // 当前数据修订已补拉过（空响应或同条数结果不推进修订号）：不自动重拉，避免自循环。
    if (askedRevision === dataRevision) return;
    requestMore();
  });
}

watch(target, (n) => applyScroll(n), { flush: "post" });
// 任意 items 更新（含同条数替换）都视为一次数据更新：允许触底重试并回夹滚动位置。
watch(
  () => props.items,
  () => {
    armed = true;
    top.value = Math.min(top.value, maxTop.value);
    scrollTop.value = Math.min(scrollTop.value, maxTop.value);
    checkShort();
  },
);
// 条数变化（含原地 push/splice）才推进数据修订号，并重新评估“不足一屏补拉”。
watch(
  () => props.items.length,
  () => {
    dataRevision++;
    armed = true;
    checkShort();
  },
);
watch(
  () => props.more,
  (now, before) => {
    if (!now || before) return;
    // “更多”重新开放（上升沿，含异步开放）：只按当前数据修订判断，未补拉过才补拉一次；
    // 不重置去重记录，避免请求期间反复开关 more 造成递归。
    checkShort();
  },
);
watch(
  () => [props.height, props.rowHeight],
  () => {
    // height / rowHeight 变化会改变“是否不足一屏”的判定；重新测量并按需补拉。
    checkShort();
  },
);
let resizeObserver: { disconnect(): void } | undefined;
onMounted(() => {
  // #ifdef H5
  // uni 的 scroll-view 实际滚动节点是内部 .uni-scroll-view；让该节点可键盘聚焦（PageDown/方向键滚动）。
  const el = scrollElement();
  if (el) el.tabIndex = 0;
  // 容器实际高度也可能被宿主样式或视口改变（不只 height 属性），观察尺寸变化并按需补拉。
  if (el && typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(() => checkShort());
    observer.observe(el);
    resizeObserver = observer;
  }
  // #endif
  applyScroll(target.value);
  checkShort();
});
onBeforeUnmount(() => {
  disposed = true;
  // #ifdef H5
  resizeObserver?.disconnect();
  resizeObserver = undefined;
  // #endif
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
