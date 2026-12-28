<template>
  <view v-if="modelValue && step" class="hx-guide"
    ><view v-if="rect" class="hx-highlight" :style="rect" /><view ref="tour" class="hx-tour"
      ><view class="hx-heading">{{ index + 1 }} / {{ steps.length }} · {{ step.title }}</view
      ><view>{{ step.message }}</view
      ><text v-if="step.target && !rect" class="hx-type-muted">当前使用步骤说明</text
      ><view class="hx-space"
        ><button class="hx-inline" @click="finish(false)">跳过</button
        ><button v-if="index" class="hx-btn" @click="index--">上一步</button
        ><button class="hx-btn hx-primary" @click="next">
          {{ index === steps.length - 1 ? "完成" : "下一步" }}
        </button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
const props = defineProps<{
  modelValue: boolean;
  steps: { title: string; message: string; target?: string }[];
}>();
const emit = defineEmits<{ "update:modelValue": [open: boolean]; finish: [complete: boolean] }>();
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { rectFor } from "./floating";
const index = ref(0),
  step = computed(() => props.steps[index.value]);
const rect = ref<ReturnType<typeof rectFor>>(null);
const tour = ref<unknown>(null);
let frame: number | undefined;
let listening = false;
// 打开前的焦点（通常是触发按钮），关闭时归还；Esc 不是 finish，只发 update:modelValue。
let opener: HTMLElement | null = null;

function tourElement() {
  // #ifdef H5
  // uni H5 的 view 引用是组件实例，普通 Vue 返回元素本身。
  const host = tour.value as { $el?: unknown } | null | undefined;
  return (host && "$el" in host ? host.$el : host) as HTMLElement | null | undefined;
  // #endif
}

function focusTour() {
  // #ifdef H5
  nextTick(() => {
    if (typeof document === "undefined") return;
    const el = tourElement();
    if (!el) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body && !el.contains(active))
      opener = active;
    // 把焦点移进引导面板，Tab 可到「跳过 / 上一步 / 下一步」，而不是留在背后的触发器上。
    el.querySelector<HTMLElement>("button:not([disabled]), uni-button:not([disabled])")?.focus({
      preventScroll: true,
    });
  });
  // #endif
}

function restoreFocus() {
  // #ifdef H5
  const previous = opener;
  opener = null;
  if (typeof document === "undefined" || !previous || !previous.isConnected) return;
  const active = document.activeElement;
  const el = tourElement();
  // 只有焦点仍落在引导里（或按钮移除后回到 body）才归还，不抢走用户主动移到的其他控件。
  if (!el || el.contains(active) || active === document.body) previous.focus({ preventScroll: true });
  // #endif
}

function onEscape(event: KeyboardEvent) {
  if (event.key !== "Escape" || event.defaultPrevented) return;
  event.preventDefault();
  close();
}
function close() {
  if (!props.modelValue) return;
  // Esc 只关闭引导：不触发 finish（既不是完成也不是跳过）。已有跳过/完成按钮仍走 finish。
  emit("update:modelValue", false);
}

function measure() {
  rect.value = props.modelValue ? rectFor(step.value?.target) : null;
}
function schedule() {
  // #ifdef H5
  if (frame !== undefined) return;
  frame = requestAnimationFrame(() => {
    frame = undefined;
    measure();
  });
  // #endif
}
function listen(on: boolean) {
  // #ifdef H5
  if (typeof window === "undefined" || listening === on) return;
  listening = on;
  if (on) {
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    // 用冒泡阶段的 document 监听：打开中的下拉菜单等弹层会在捕获阶段拦下 Esc，不误关引导。
    document.addEventListener("keydown", onEscape);
  } else {
    window.removeEventListener("scroll", schedule, true);
    window.removeEventListener("resize", schedule);
    document.removeEventListener("keydown", onEscape);
    if (frame !== undefined) {
      cancelAnimationFrame(frame);
      frame = undefined;
    }
  }
  // #endif
}
// 仅在从关闭变为打开时归零；父级重渲染生成的新 steps 数组不会重置进行中的进度。
watch(
  () => props.modelValue,
  (open, was) => {
    if (open) {
      if (!was) index.value = 0;
      listen(true);
      measure();
      focusTour();
    } else {
      restoreFocus();
      listen(false);
      rect.value = null;
    }
  },
  { immediate: true },
);
// steps 缩短时把下标收回有效范围；不因引用变化归零。
watch(
  () => props.steps.length,
  (n) => {
    if (index.value > n - 1) index.value = Math.max(0, n - 1);
  },
);
// 步骤/目标/数据变化时重新量测，高亮随 scroll 与 resize 在 rAF 中更新。
watch(
  () => [index.value, step.value?.target, props.steps.length, props.modelValue],
  () => {
    if (props.modelValue) measure();
  },
  { flush: "post" },
);
onBeforeUnmount(() => listen(false));
function next() {
  if (index.value === props.steps.length - 1) finish(true);
  else index.value++;
}
function finish(complete: boolean) {
  emit("update:modelValue", false);
  emit("finish", complete);
}
</script>
