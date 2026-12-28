<template>
  <view class="hx-field">
    <text class="hx-label"
      >{{ label }}<text v-if="required" class="hx-required" aria-hidden="true"> *</text></text
    >
    <button
      class="hx-control hx-trigger"
      :disabled="disabled || invalid"
      :aria-label="description + ' ' + summary"
      :aria-invalid="!!message"
      :class="{ 'hx-invalid': message }"
      :aria-expanded="open"
      @click="show"
    >
      <text class="hx-value">{{ summary }}</text
      ><text class="hx-calendar-icon"></text>
    </button>
    <text v-if="message" class="hx-error" role="alert">{{ message }}</text>
    <text v-else-if="hint" class="hx-hint">{{ hint }}</text>
    <view v-if="open" class="hx-shade hx-drop" @click="close">
      <view ref="pane" class="hx-pane hx-date-pane" role="dialog" :aria-label="label" @click.stop>
        <view class="hx-line">
          <button
            class="hx-nav hx-prev"
            :disabled="month <= min.slice(0, 7)"
            aria-label="上个月"
            @click="move(-1)"
          >
            <text class="hx-chevron" aria-hidden="true"></text>
          </button>
          <text class="hx-heading">{{ month }}</text>
          <button
            class="hx-nav hx-next"
            :disabled="month >= max.slice(0, 7)"
            aria-label="下个月"
            @click="move(1)"
          >
            <text class="hx-chevron" aria-hidden="true"></text>
          </button>
        </view>
        <view class="hx-week">
          <text v-for="day in week" :key="day">{{ day }}</text>
        </view>
        <view class="hx-days">
          <button
            v-for="d in days"
            :key="d.value"
            class="hx-day"
            :disabled="d.disabled"
            :aria-label="d.value"
            :class="{
              'hx-muted': d.outside,
              'hx-selected': picked.includes(d.value),
              'hx-between': picked[0] < d.value && d.value < picked[1],
            }"
            :aria-pressed="picked.includes(d.value)"
            @click="choose(d.value)"
          >
            {{ d.day }}
          </button>
        </view>
        <text class="hx-label hx-draft"
          >{{ picked.join(" 至 ") || "请选择日期"
          }}{{ range && picked.length === 1 ? " 至 …" : "" }}</text
        >
        <view class="hx-actions">
          <button class="hx-btn hx-clear" @click="save([])">清空</button>
          <button class="hx-btn hx-cancel" @click="close">取消</button>
          <button
            class="hx-btn hx-primary hx-confirm"
            :disabled="picked.length !== (range ? 2 : 1)"
            @click="save(picked)"
          >
            确定
          </button>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { useField } from "./field";
import { ref, computed, watch } from "vue";
import { calendar, monthAt, today, valid } from "./dates";
import { useOverlay } from "./overlay";
const props = withDefaults(
  defineProps<{
    modelValue: string | string[];
    label: string;
    range?: boolean;
    disabled?: boolean;
    required?: boolean;
    resetKey?: string | number;
    error?: string;
    hint?: string;
    min?: string;
    max?: string;
  }>(),
  { min: "1900-01-01", max: "2100-12-31" },
);
const emit = defineEmits<{ "update:modelValue": [value: string | string[]] }>();
const week = ["一", "二", "三", "四", "五", "六", "日"];
const open = ref(false),
  month = ref(today().slice(0, 7)),
  picked = ref<string[]>([]);
const invalid = computed(
  () =>
    !valid(props.min) ||
    !valid(props.max) ||
    props.min > props.max ||
    props.min < "1900-01-01" ||
    props.max > "2100-12-31",
);
const days = computed(() => calendar(month.value, props.min, props.max));
const values = computed(() =>
  (Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]).filter(
    (value) => value != null,
  ),
);
const summary = computed(() => values.value.join(" 至 ") || "选择日期");
const allowed = (value: string) => valid(value) && value >= props.min && value <= props.max;
const { message, description, touch } = useField(props, () => {
  if (invalid.value) return "日期边界无效";
  const value = props.modelValue;
  if (value == null || value === "" || !values.value.length) return "";
  if (
    !!props.range !== Array.isArray(value) ||
    values.value.length !== (props.range ? 2 : 1) ||
    !values.value.every(allowed)
  )
    return "日期格式无效或超出范围";
  return props.range && values.value[0] > values.value[1] ? "开始日期不能晚于结束日期" : "";
});
function close() {
  if (open.value) touch();
  open.value = false;
}
const pane = useOverlay("date", () => open.value, close);
watch(() => [props.modelValue, props.disabled, props.min, props.max, props.range], close);
function show() {
  if (props.disabled || invalid.value) return;
  const now = today();
  picked.value =
    values.value.length === (props.range ? 2 : 1) && values.value.every(allowed)
      ? [...values.value].sort()
      : [];
  month.value = (
    picked.value[0] || (now < props.min ? props.min : now > props.max ? props.max : now)
  ).slice(0, 7);
  open.value = true;
}
function move(offset: number) {
  month.value = monthAt(month.value, offset);
}
function choose(day: string) {
  if (allowed(day))
    picked.value = props.range && picked.value.length === 1 ? [picked.value[0], day].sort() : [day];
}
function save(value: string[]) {
  if (props.disabled || !value.every(allowed) || (props.range && value.length === 1)) return;
  close();
  emit("update:modelValue", props.range ? [...value] : value[0] || "");
}
</script>
