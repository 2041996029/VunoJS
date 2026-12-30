<template>
  <view
    class="hx-pagination"
    :class="{ 'hx-pagination-cursor': isCursor }"
    role="group"
    aria-label="分页"
  >
    <!--
      页码模式内容保持原有结构与绑定顺序（微信编译字段与既有测试依赖）；游标模式用 v-show 隐藏，
      新游标分支以 v-if 追加在后，避免影响页码模式的编译字段。
    -->
    <view v-show="!isCursor" class="hx-page-groups">
      <view v-if="choices.length" class="hx-page-group">
        <text>每页</text>
        <button
          v-for="n in choices"
          :key="n"
          class="hx-btn hx-size"
          :aria-label="'每页 ' + n + ' 条'"
          :aria-pressed="size === n"
          :class="{ 'hx-current': size === n }"
          :disabled="disabled"
          @click="resize(n)"
        >
          {{ n }}
        </button>
        <text>条</text>
      </view>
      <view class="hx-page-group">
        <button
          class="hx-nav hx-page-prev"
          aria-label="上一页"
          :disabled="disabled || current <= 1"
          @click="move(-1)"
        >
          <text class="hx-chevron" aria-hidden="true"></text>
        </button>
        <text class="hx-page-count" aria-live="polite">第 {{ current }} 页，共 {{ pages }} 页</text>
        <button
          class="hx-nav hx-page-next"
          aria-label="下一页"
          :disabled="disabled || current >= pages"
          @click="move(1)"
        >
          <text class="hx-chevron" aria-hidden="true"></text>
        </button>
      </view>
    </view>
    <view v-if="isCursor" class="hx-page-group hx-cursor-group">
      <button
        class="hx-btn hx-cursor-nav hx-cursor-prev"
        :disabled="disabled || loading || !hasPrevious"
        @click="previous"
      >
        {{ previousLabel }}
      </button>
      <text class="hx-cursor-status" role="status" aria-live="polite">{{ cursorStatus }}</text>
      <button
        class="hx-btn hx-cursor-nav hx-cursor-next"
        :disabled="disabled || loading || !hasMore"
        @click="next"
      >
        {{ nextLabel }}
      </button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
import { pageCount, pageNumber, positive } from "./pagination";
const props = withDefaults(
  defineProps<{
    /** 页码模式当前页（从 1 开始）；游标模式不使用，可省略。 */
    modelValue?: number;
    /** 页码模式总记录数；游标模式不需要。 */
    total?: number;
    /** 页码模式每页条数；游标模式不需要。 */
    pageSize?: number;
    sizes?: number[];
    disabled?: boolean;
    /** paged（默认，页码模式）或 cursor（上一页/下一页游标模式）。 */
    mode?: "paged" | "cursor";
    /** 游标模式：是否还有下一页/能否返回上一页。 */
    hasMore?: boolean;
    hasPrevious?: boolean;
    /** 游标模式加载中：两个按钮禁用，状态区可播报 loadingLabel。 */
    loading?: boolean;
    previousLabel?: string;
    nextLabel?: string;
    loadingLabel?: string;
    /** 覆盖游标状态区文案；不传时按 loading / hasMore 自动生成。 */
    statusText?: string;
  }>(),
  {
    modelValue: 1,
    total: 0,
    pageSize: 10,
    mode: "paged",
    hasMore: false,
    hasPrevious: false,
    loading: false,
    previousLabel: "上一页",
    nextLabel: "下一页",
    loadingLabel: "加载中…",
  },
);
const emit = defineEmits<{
  "update:modelValue": [page: number];
  "update:pageSize": [size: number];
  prev: [];
  next: [];
}>();
const isCursor = computed(() => props.mode === "cursor");
const size = computed(() => positive(props.pageSize));
const choices = computed(() => [...new Set((props.sizes || []).filter((n) => positive(n) === n))]);
const pages = computed(() => pageCount(props.total, size.value));
const current = computed(() => pageNumber(props.modelValue, pages.value));
function move(step: number) {
  const next = current.value + step;
  if (!props.disabled && next >= 1 && next <= pages.value) emit("update:modelValue", next);
}
function resize(n: number) {
  if (props.disabled || n === size.value) return;
  emit("update:pageSize", n);
  emit("update:modelValue", 1);
}
const cursorStatus = computed(() => {
  if (props.statusText) return props.statusText;
  if (props.loading) return props.loadingLabel;
  return props.hasMore ? "还有更多" : "已到末尾";
});
function previous() {
  if (props.disabled || props.loading || !props.hasPrevious) return;
  emit("prev");
}
function next() {
  if (props.disabled || props.loading || !props.hasMore) return;
  emit("next");
}
</script>
