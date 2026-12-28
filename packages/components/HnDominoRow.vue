<template>
  <view
    class="hx-domino-row"
    :class="{ 'hx-domino-row-down': down, 'hx-domino-row-disabled': disabled }"
  >
    <button
      type="button"
      class="hx-domino-row-toggle"
      :aria-pressed="down"
      :aria-label="ariaLabel"
      :disabled="disabled"
      @click="toggle"
    >
      <view class="hx-domino-row-board" aria-hidden="true">
        <view
          v-for="(_, i) in pieces"
          :key="i"
          class="hx-domino-piece"
          :style="{ 'transition-delay': delay(i) }"
        >
          <view class="hx-domino-pip" />
          <view class="hx-domino-pip" />
        </view>
      </view>
      <view class="hx-domino-row-meta">
        <text class="hx-domino-row-label">{{ label }}</text>
        <text
          class="hx-domino-row-state"
          :class="{ 'hx-domino-row-state-down': down }"
          role="status"
          aria-live="polite"
        >{{ down ? "已倒下" : "已立起" }}</text>
      </view>
    </button>
    <text class="hx-domino-row-hint">{{ hintText }}</text>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, ref } from "vue";

const props = withDefaults(defineProps<{ count?: number; label?: string; disabled?: boolean }>(), {
  count: 7,
  label: "多米诺",
  disabled: false,
});
const emit = defineEmits<{ change: [down: boolean] }>();

const STEP_MS = 70;

const down = ref(false);

const pieces = computed(() => {
  const n = Math.trunc(Number(props.count));
  return Number.isFinite(n) ? Math.max(1, Math.min(12, n)) : 7;
});

const ariaLabel = computed(() => {
  if (props.disabled) return props.label + (down.value ? "，已倒下，已停用" : "，已立起，已停用");
  return props.label + (down.value ? "，已倒下，按下立起" : "，已立起，按下倒下");
});

const hintText = computed(() => {
  if (props.disabled) return "当前已停用";
  return down.value ? "再按一次，从右向左依次立起" : "按下，从左到右依次倒下";
});

/** 倒下时从左到右依次延迟；立起时逆序（右到左）延迟。 */
function delay(i: number) {
  const order = down.value ? i : pieces.value - 1 - i;
  return order * STEP_MS + "ms";
}

function toggle() {
  if (props.disabled) return;
  down.value = !down.value;
  emit("change", down.value);
}
</script>
