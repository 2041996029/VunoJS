<template>
  <view ref="root" class="hx-radial" :class="{ 'hx-radial-open': open }" @keydown="onKeydown">
    <view class="hx-radial-head">
      <text class="hx-radial-title">{{ title }}</text>
      <text class="hx-radial-status" role="status" aria-live="polite">{{ statusText }}</text>
    </view>
    <view class="hx-radial-stage">
      <view class="hx-radial-arc" aria-hidden="true" />
      <button
        class="hx-radial-main"
        :aria-expanded="open ? 'true' : 'false'"
        aria-haspopup="menu"
        :aria-label="(open ? '收起' : '展开') + title"
        :disabled="list.length === 0"
        @click="toggle"
      >
        <view class="hx-radial-cross" aria-hidden="true">
          <view class="hx-radial-bar hx-radial-bar-h" />
          <view class="hx-radial-bar hx-radial-bar-v" />
        </view>
      </button>
      <view
        class="hx-radial-menu"
        :class="{ 'hx-radial-menu-open': open }"
        role="menu"
        :aria-label="title"
        :aria-hidden="open ? 'false' : 'true'"
      >
        <button
          v-for="(item, i) in list"
          :key="item.key"
          class="hx-radial-item"
          role="menuitem"
          :tabindex="open ? 0 : -1"
          :aria-label="item.label"
          :style="itemStyle(i)"
          @click="pick(item)"
          @focus="onItemFocus(i)"
        >
          <view class="hx-radial-disc" aria-hidden="true">
            <text class="hx-radial-glyph">{{ glyph(item.label) }}</text>
          </view>
          <text class="hx-radial-name">{{ item.label }}</text>
        </button>
      </view>
    </view>
    <text class="hx-radial-hint">{{ hint }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  label?: string;
  items: { key: string; label: string }[];
}>();
const emit = defineEmits<{ select: [key: string] }>();

/** 扇形半径与主轴距：与 _moments-gestures-b.scss 的 176px 舞台、56px 主按钮对应。 */
const RADIUS = 82;

const root = ref<unknown>(null);
const open = ref(false);
const chosen = ref("");
const focusIndex = ref(0);
/** H5 下保存真实根 DOM；指针/键盘均用原生监听，避免 uni H5 模板事件包装。 */
let rootEl: HTMLElement | null = null;

const title = computed(() => props.label || "快捷操作");
const list = computed(() =>
  (Array.isArray(props.items) ? props.items : [])
    .filter((item) => item && item.key != null)
    .map((item) => ({ key: String(item.key), label: String(item.label ?? item.key) })),
);
const statusText = computed(() => {
  if (open.value) return "已展开，请选择操作";
  const picked = list.value.find((item) => item.key === chosen.value);
  return picked ? "已选择：" + picked.label : "已收起";
});
const hint = computed(() =>
  open.value
    ? "Tab 或方向键切换，Escape 收起并回到主按钮。"
    : "点按 + 展开 " + list.value.length + " 个操作。",
);

function glyph(label: string) {
  return Array.from(String(label || "").trim())[0] || "•";
}

/** 沿 198°→342° 的拱形排布；y 轴向上为负，bottom = 主轴距 - 按钮半高 - y。 */
function point(i: number, n: number): [number, number] {
  if (n <= 1) return [0, -RADIUS];
  const angle = ((198 + (144 * i) / (n - 1)) * Math.PI) / 180;
  return [Math.round(Math.cos(angle) * RADIUS), Math.round(Math.sin(angle) * RADIUS)];
}

function itemStyle(i: number) {
  const [x, y] = point(i, list.value.length);
  const on = open.value;
  return {
    bottom: 1 - y + "px",
    opacity: on ? "1" : "0",
    transform: on
      ? "translate(" + x + "px,0px)"
      : "translate(" + Math.round(-x * 0.86) + "px," + Math.round(-y * 0.86) + "px)",
    transitionDelay: (on ? i * 42 : (list.value.length - 1 - i) * 26) + "ms",
  };
}

function hostEl(node: unknown): HTMLElement | null {
  // #ifdef H5
  const el =
    node && typeof node === "object" && "$el" in node ? (node as { $el?: unknown }).$el : node;
  return el instanceof HTMLElement ? el : null;
  // #endif
  return null;
}

function itemNodes(): HTMLElement[] {
  // #ifdef H5
  const host = rootEl || hostEl(root.value);
  if (host) return Array.from(host.querySelectorAll<HTMLElement>(".hx-radial-item"));
  // #endif
  return [];
}

function focusItem(index: number) {
  // #ifdef H5
  const nodes = itemNodes();
  const el = nodes[Math.max(0, Math.min(nodes.length - 1, index))];
  if (el) {
    try {
      el.focus({ preventScroll: true });
    } catch {
      el.focus();
    }
  }
  // #endif
}

function focusMain() {
  // #ifdef H5
  const host = rootEl || hostEl(root.value);
  const el = host ? host.querySelector<HTMLElement>(".hx-radial-main") : null;
  if (el) {
    try {
      el.focus({ preventScroll: true });
    } catch {
      el.focus();
    }
  }
  // #endif
}

function show() {
  if (!list.value.length || open.value) return;
  open.value = true;
  focusIndex.value = 0;
  nextTick(() => focusItem(0));
}

function close(returnFocus: boolean) {
  if (!open.value) return;
  open.value = false;
  if (returnFocus) nextTick(() => focusMain());
}

function toggle() {
  if (open.value) close(false);
  else show();
}

function pick(item: { key: string; label: string }) {
  chosen.value = item.key;
  emit("select", item.key);
  close(true);
}

function handleKeydown(e: {
  key?: string;
  preventDefault?: () => void;
  stopPropagation?: () => void;
}) {
  const key = e.key || "";
  if (key === "Escape") {
    if (open.value) {
      if (typeof e.preventDefault === "function") e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
      close(true);
    }
    return;
  }
  if (!open.value) return;
  const n = list.value.length;
  if (!n) return;
  if (key === "Home" || key === "End") {
    if (typeof e.preventDefault === "function") e.preventDefault();
    const next = key === "Home" ? 0 : n - 1;
    focusIndex.value = next;
    focusItem(next);
    return;
  }
  let step = 0;
  if (key === "ArrowRight" || key === "ArrowDown") step = 1;
  else if (key === "ArrowLeft" || key === "ArrowUp") step = -1;
  if (!step) return;
  if (typeof e.preventDefault === "function") e.preventDefault();
  const next = (focusIndex.value + step + n) % n;
  focusIndex.value = next;
  focusItem(next);
}

// 模板事件仅作非 H5 降级；H5 的 keydown 在 onMounted 中绑定到真实根元素。
function onKeydown(e: KeyboardEvent) {
  // #ifdef H5
  return;
  // #endif
  handleKeydown(e);
}
function onKeydownNative(e: KeyboardEvent) {
  handleKeydown(e);
}
function onItemFocus(i: number) {
  // #ifdef H5
  return;
  // #endif
  focusIndex.value = i;
}
function onFocusIn(e: FocusEvent) {
  // #ifdef H5
  const target = e.target;
  if (!(target instanceof Element)) return;
  const item = target.closest(".hx-radial-item");
  if (!item) return;
  const list = itemNodes();
  const index = list.indexOf(item as HTMLElement);
  if (index >= 0) focusIndex.value = index;
  // #endif
}

/* 点击外部关闭（仅 H5）；不抢焦点。 */
function outside(e: PointerEvent) {
  // #ifdef H5
  if (!open.value) return;
  const host = hostEl(root.value);
  const target = e.target;
  if (host && target instanceof Node && host.contains(target)) return;
  close(false);
  // #endif
}

watch(open, (value) => {
  // #ifdef H5
  if (typeof document !== "undefined") {
    if (value) document.addEventListener("pointerdown", outside, true);
    else document.removeEventListener("pointerdown", outside, true);
  }
  // #endif
});

watch(
  () => list.value.length,
  (n) => {
    if (!n) {
      open.value = false;
      chosen.value = "";
    } else if (focusIndex.value >= n) {
      focusIndex.value = 0;
    }
  },
);

onMounted(() => {
  // #ifdef H5
  rootEl = hostEl(root.value);
  rootEl?.addEventListener("keydown", onKeydownNative);
  rootEl?.addEventListener("focusin", onFocusIn);
  // #endif
});

onBeforeUnmount(() => {
  // #ifdef H5
  rootEl?.removeEventListener("keydown", onKeydownNative);
  rootEl?.removeEventListener("focusin", onFocusIn);
  if (typeof document !== "undefined") document.removeEventListener("pointerdown", outside, true);
  // #endif
});
</script>
