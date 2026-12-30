<template>
  <view class="hx-code" :class="{ 'hx-code-diff': diff }">
    <view class="hx-code-head">
      <text class="hx-code-label">{{ heading }}</text>
      <text v-if="language" class="hx-code-lang">{{ language }}</text>
      <button
        v-if="copyable"
        class="hx-btn hx-code-copy"
        :class="{ 'hx-code-copied': copied }"
        :disabled="busy"
        :aria-busy="busy ? 'true' : undefined"
        :aria-label="copyAria"
        @click="copy"
      >
        {{ copyText }}
      </button>
    </view>
    <view
      class="hx-code-scroll"
      :style="scrollStyle"
      tabindex="0"
      role="group"
      :aria-label="regionLabel"
    >
      <view v-if="!diff" class="hx-code-body"><text class="hx-code-text">{{ source }}</text></view>
      <view v-else class="hx-code-lines"
        ><view
          v-for="(line, index) in lines"
          :key="index"
          class="hx-code-line"
          :class="'hx-code-line-' + line.kind"
          ><text class="hx-code-mark" aria-hidden="true">{{ line.mark }}</text
          ><text v-if="line.kind !== 'context'" class="hx-code-sr">{{
            line.kind === "add" ? "新增：" : "删除："
          }}</text
          ><text class="hx-code-text">{{ line.text || " " }}</text></view
        ></view
      >
    </view>
    <text class="hx-code-live" role="status" aria-live="polite">{{ live }}</text>
    <text v-if="copyError" class="hx-error hx-code-error" role="alert">{{ copyError }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, ref, watch } from "vue";

// VUNO-18 · 代码/差异展示：
// - 代码内容只经文本插值渲染（Vue 自动转义），不使用 v-html / innerHTML / eval；任何 HTML、脚本或
//   模板语法都按原文显示，不执行。
// - 差异模式按行识别：以 "+" 开头为新增、"-" 开头为删除、空格开头为上下文（去掉一个前缀空格）；
//   "+++" / "---" 视为文件头（中性，不当作增删）。每行同时显示可见符号（+ / − / 空格）与底色/左侧色条，
//   并给新增/删除行加视觉隐藏的文字前缀（新增：/ 删除：），不只依赖颜色。可复制原始 code（不含展示符号）。
// - 滚动区域可聚焦（tabindex=0 + role=group + aria-label），超宽横向滚动、超高纵向滚动；
//   maxHeight 支持数字（px）或安全的 CSS 长度字符串，缺省 360px（样式分片）。
// - 复制只在 navigator.clipboard.writeText 成功后显示「已复制」，失败给出可读提示并允许手动选择代码复制；
//   不伪造成功。计时器在卸载、代码/模式变化时清理，迟到结果不覆盖新状态。
type DiffLine = { kind: "add" | "remove" | "context"; mark: string; text: string };

const props = withDefaults(
  defineProps<{
    code: string;
    language?: string;
    diff?: boolean;
    label?: string;
    copyable?: boolean;
    maxHeight?: number | string;
  }>(),
  { diff: false, copyable: true },
);
const emit = defineEmits<{ copied: [text: string]; failed: [reason: "unsupported" | "denied"] }>();

const source = computed(() => (typeof props.code === "string" ? props.code : String(props.code ?? "")));
const heading = computed(() => props.label || (props.diff ? "差异" : "代码"));
const regionLabel = computed(() => {
  const kind = props.diff ? "代码差异" : "代码";
  return props.label ? props.label + "（" + kind + "）" : kind;
});

const lines = computed<DiffLine[]>(() => {
  const raw = source.value.replace(/\r\n?/g, "\n");
  const normalized = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
  return normalized.split("\n").map((line) => {
    // 统一差异的文件头（+++ / ---）保持中性，避免被当成增删行着色。
    if (line.startsWith("+++") || line.startsWith("---")) {
      return { kind: "context" as const, mark: " ", text: line };
    }
    if (line.startsWith("+")) return { kind: "add" as const, mark: "+", text: line.slice(1) };
    if (line.startsWith("-")) return { kind: "remove" as const, mark: "−", text: line.slice(1) };
    if (line.startsWith(" ")) return { kind: "context" as const, mark: " ", text: line.slice(1) };
    return { kind: "context" as const, mark: " ", text: line };
  });
});

const scrollStyle = computed(() => {
  const raw = props.maxHeight;
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw > 0 ? { maxHeight: Math.round(raw) + "px" } : undefined;
  }
  if (typeof raw === "string") {
    const value = raw.trim();
    // 只接受长度/百分比，避免把任意 CSS 声明拼进 style。
    if (/^\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|ch)$/.test(value)) return { maxHeight: value };
  }
  return undefined;
});

const copied = ref(false);
const busy = ref(false);
const copyError = ref("");
const live = ref("");
const copyText = computed(() => {
  if (copied.value) return "已复制";
  return props.diff ? "复制差异" : "复制代码";
});
const copyAria = computed(() => (props.label ? props.label + "：" : "") + copyText.value);

let timer: ReturnType<typeof setTimeout> | undefined;
let attempt = 0;
let disposed = false;

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
}
function resetCopy() {
  clearTimer();
  copied.value = false;
  copyError.value = "";
  live.value = "";
}

async function writeClipboard(text: string): Promise<"copied" | "unsupported" | "denied"> {
  // #ifdef H5
  const clip = typeof navigator !== "undefined" ? navigator.clipboard : undefined;
  if (!clip || typeof clip.writeText !== "function") return "unsupported";
  try {
    await clip.writeText(text);
    return "copied";
  } catch {
    return "denied";
  }
  // #endif
  // #ifdef MP-WEIXIN
  return "unsupported";
  // #endif
}

async function copy() {
  if (busy.value || !props.copyable) return;
  const text = source.value;
  const mine = ++attempt;
  resetCopy();
  busy.value = true;
  try {
    const outcome = await writeClipboard(text);
    if (disposed || mine !== attempt) return;
    if (outcome === "copied") {
      copied.value = true;
      copyError.value = "";
      live.value = "已复制";
      emit("copied", text);
      timer = setTimeout(() => {
        timer = undefined;
        if (disposed || mine !== attempt) return;
        copied.value = false;
        live.value = "";
      }, 2000);
    } else {
      copied.value = false;
      live.value = "";
      copyError.value =
        outcome === "unsupported"
          ? "当前环境不支持自动复制，请手动选择代码复制"
          : "复制失败，请检查剪贴板权限或手动选择代码复制";
      emit("failed", outcome);
    }
  } finally {
    if (mine === attempt) busy.value = false;
  }
}

watch(
  () => [props.code, props.diff, props.copyable] as const,
  () => {
    attempt++;
    busy.value = false;
    resetCopy();
  },
);
onBeforeUnmount(() => {
  disposed = true;
  attempt++;
  clearTimer();
});
</script>
