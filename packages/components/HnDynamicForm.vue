<template>
  <view class="hx-schema hx-form" :class="{ 'hx-form-readonly': readonly }">
    <view
      v-for="section in sections"
      :key="section.key"
      class="hx-form-group"
      :class="{ 'hx-form-group-collapsible': section.collapsible }"
    >
      <view v-if="section.title" class="hx-form-group-head">
        <button
          v-if="section.collapsible"
          class="hx-form-group-toggle"
          :aria-expanded="isOpen(section)"
          :aria-label="(isOpen(section) ? '收起' : '展开') + section.title"
          @click="toggleGroup(section)"
        >
          <text class="hx-form-group-caret" aria-hidden="true">{{ isOpen(section) ? "▾" : "▸" }}</text>
          <text class="hx-heading">{{ section.title }}</text>
        </button>
        <text v-else class="hx-heading">{{ section.title }}</text>
        <text v-if="section.description" class="hx-muted hx-form-group-desc">{{
          section.description
        }}</text>
      </view>
      <view
        v-show="!section.collapsible || isOpen(section)"
        class="hx-form-grid"
        :class="columnsClass"
      >
        <view
          v-for="f in section.fields"
          :key="f.key"
          :ref="fieldRef(f.key)"
          class="hx-form-item"
          :data-field="f.key"
          :class="[
            spanClass(f),
            {
              'hx-form-item-invalid': !!errorOf(f),
              'hx-form-item-disabled': isDisabled(f),
              'hx-form-item-readonly': isReadonly(f),
            },
          ]"
        >
          <view v-if="isInlineCheckbox(f)" class="hx-form-inline-check">
            <button
              class="hx-choice hx-checkbox"
              :class="{ 'hx-checked': boolValue(f) }"
              role="checkbox"
              :aria-checked="boolValue(f)"
              :aria-invalid="!!errorOf(f)"
              :aria-describedby="describedBy(f)"
              :disabled="isLocked(f)"
              @click="toggleBool(f)"
            >
              <text class="hx-mark" aria-hidden="true">{{ boolValue(f) ? "✓" : "" }}</text>
              <text class="hx-form-inline-label"
                >{{ f.label
                }}<text v-if="f.required" class="hx-required" aria-hidden="true"> *</text></text
              >
            </button>
          </view>
          <text v-else class="hx-label"
            >{{ f.label
            }}<text v-if="f.required" class="hx-required" aria-hidden="true"> *</text></text
          >
          <view class="hx-form-control">
            <input
              v-if="isLineInput(f)"
              class="hx-control"
              :type="lineInputType(f)"
              :name="f.key"
              :value="textValueOf(f)"
              :placeholder="placeholderOf(f)"
              :disabled="isDisabled(f)"
              :readonly="isReadonly(f)"
              :maxlength="maxlengthOf(f)"
              :autocomplete="autocompleteOf(f)"
              :inputmode="inputmodeOf(f)"
              :aria-label="f.label"
              :aria-invalid="!!errorOf(f)"
              :aria-describedby="describedBy(f)"
              @input="onTextInput(f, $event)"
              @focus="onFocus(f)"
              @blur="onBlur(f, $event)"
              @confirm="onSync(f, $event)"
              @keydown.enter="onSync(f, $event)"
              @compositionstart="onComposeStart(f)"
              @compositionend="onComposeEnd(f)"
            />
            <input
              v-else-if="typeOf(f) === 'number'"
              class="hx-control"
              type="number"
              :name="f.key"
              :value="textValueOf(f)"
              :placeholder="placeholderOf(f)"
              :disabled="isDisabled(f)"
              :readonly="isReadonly(f)"
              :maxlength="maxlengthOf(f)"
              :min="f.min"
              :max="f.max"
              :step="f.step"
              inputmode="decimal"
              :aria-label="f.label"
              :aria-invalid="!!errorOf(f)"
              :aria-describedby="describedBy(f)"
              @input="onTextInput(f, $event)"
              @focus="onFocus(f)"
              @blur="onBlur(f, $event)"
              @confirm="onSync(f, $event)"
              @keydown.enter="onSync(f, $event)"
              @compositionstart="onComposeStart(f)"
              @compositionend="onComposeEnd(f)"
            />
            <textarea
              v-else-if="typeOf(f) === 'textarea'"
              class="hx-control hx-area"
              :name="f.key"
              :value="textValueOf(f)"
              :placeholder="placeholderOf(f)"
              :rows="f.rows ?? 3"
              :maxlength="maxlengthOf(f)"
              :disabled="isDisabled(f)"
              :readonly="isReadonly(f)"
              :aria-label="f.label"
              :aria-invalid="!!errorOf(f)"
              :aria-describedby="describedBy(f)"
              @input="onTextInput(f, $event)"
              @focus="onFocus(f)"
              @blur="onBlur(f, $event)"
              @compositionstart="onComposeStart(f)"
              @compositionend="onComposeEnd(f)"
            />
            <view v-else-if="typeOf(f) === 'select'" class="hx-form-select">
              <button
                class="hx-control hx-form-select-trigger"
                :class="{
                  'hx-invalid': !!errorOf(f),
                  'hx-form-placeholder': !hasSelectedValue(f),
                }"
                :disabled="isLocked(f)"
                :aria-label="f.label + ' ' + selectedText(f)"
                aria-haspopup="listbox"
                :aria-expanded="openKey === f.key"
                :aria-invalid="!!errorOf(f)"
                :aria-describedby="describedBy(f)"
                @click="toggleSelect(f)"
                @keydown.escape="closeSelect"
              >
                <text class="hx-form-select-value">{{ selectedText(f) }}</text>
                <text class="hx-form-caret" aria-hidden="true">▾</text>
              </button>
              <view
                v-if="openKey === f.key"
                class="hx-form-select-pane"
                :class="{ 'hx-form-select-pane-invalid': !!errorOf(f) }"
                role="listbox"
                :aria-label="f.label"
              >
                <view
                  v-for="(g, gi) in groupsOf(f)"
                  :key="g.key + ':' + gi"
                  class="hx-form-option-group"
                >
                  <text v-if="g.label" class="hx-form-option-group-label">{{ g.label }}</text>
                  <button
                    v-for="(opt, oi) in g.options"
                    :key="optionKey(opt, oi)"
                    class="hx-option hx-form-option"
                    :class="{ 'hx-selected': isPicked(f, opt.value) }"
                    role="option"
                    :aria-selected="isPicked(f, opt.value)"
                    :disabled="isLocked(f) || !!opt.disabled"
                    @click="pickOption(f, opt)"
                    @keydown.escape="closeSelect"
                  >
                    <view class="hx-form-option-main">
                      <text class="hx-form-option-label">{{ opt.label }}</text>
                      <text v-if="opt.description" class="hx-form-option-desc">{{
                        opt.description
                      }}</text>
                    </view>
                    <text
                      v-if="isPicked(f, opt.value)"
                      class="hx-form-option-check"
                      aria-hidden="true"
                      >✓</text
                    >
                  </button>
                </view>
              </view>
            </view>
            <view
              v-else-if="hasOptionList(f)"
              class="hx-options"
              :role="typeOf(f) === 'radio' ? 'radiogroup' : 'group'"
              :aria-label="f.label"
              :aria-describedby="describedBy(f)"
            >
              <view
                v-for="(g, gi) in groupsOf(f)"
                :key="g.key + ':' + gi"
                class="hx-form-option-group"
              >
                <text v-if="g.label" class="hx-form-option-group-label">{{ g.label }}</text>
                <button
                  v-for="(opt, oi) in g.options"
                  :key="optionKey(opt, oi)"
                  class="hx-choice"
                  :class="[
                    typeOf(f) === 'radio' ? 'hx-radio' : 'hx-checkbox',
                    { 'hx-checked': isPicked(f, opt.value) },
                  ]"
                  :role="typeOf(f) === 'radio' ? 'radio' : 'checkbox'"
                  :aria-checked="isPicked(f, opt.value)"
                  :disabled="isLocked(f) || !!opt.disabled"
                  @click="chooseOption(f, opt)"
                >
                  <text class="hx-mark" aria-hidden="true">{{
                    typeOf(f) === "radio" ? "" : isPicked(f, opt.value) ? "✓" : ""
                  }}</text>
                  <view class="hx-form-option-main">
                    <text class="hx-form-option-label">{{ opt.label }}</text>
                    <text v-if="opt.description" class="hx-form-option-desc">{{
                      opt.description
                    }}</text>
                  </view>
                </button>
              </view>
            </view>
            <view v-else-if="typeOf(f) === 'switch'" class="hx-form-switch">
              <button
                role="switch"
                class="hx-switch"
                :class="{ 'hx-on': boolValue(f) }"
                :aria-label="f.label"
                :aria-checked="boolValue(f)"
                :aria-describedby="describedBy(f)"
                :disabled="isLocked(f)"
                @click="toggleBool(f)"
              >
                <view class="hx-track"><view class="hx-thumb" /></view>
              </button>
            </view>
            <view v-else-if="typeOf(f) === 'custom'" class="hx-form-custom">
              <slot
                name="field"
                :field="f"
                :value="valueOf(f)"
                :error="errorOf(f)"
                :set-value="setterFor(f)"
                :flush="flush"
                :disabled="isDisabled(f)"
                :readonly="isReadonly(f)"
              >
                <input
                  class="hx-control"
                  :name="f.key"
                  :value="textValueOf(f)"
                  :placeholder="placeholderOf(f)"
                  :disabled="isDisabled(f)"
                  :readonly="isReadonly(f)"
                  :aria-label="f.label"
                  :aria-invalid="!!errorOf(f)"
                  :aria-describedby="describedBy(f)"
                  @input="onFallbackInput(f, $event)"
                />
              </slot>
            </view>
            <input
              v-else
              class="hx-control"
              :name="f.key"
              :value="textValueOf(f)"
              :placeholder="placeholderOf(f)"
              :disabled="isDisabled(f)"
              :readonly="isReadonly(f)"
              :maxlength="maxlengthOf(f)"
              :aria-label="f.label"
              :aria-invalid="!!errorOf(f)"
              :aria-describedby="describedBy(f)"
              @input="onTextInput(f, $event)"
              @focus="onFocus(f)"
              @blur="onBlur(f, $event)"
              @confirm="onSync(f, $event)"
            />
          </view>
          <text v-if="f.showCount && isCountable(f)" class="hx-form-count">{{
            countOf(f)
          }}</text>
          <text v-if="errorOf(f)" :id="errorId(f)" class="hx-error" role="alert">{{
            errorOf(f)
          }}</text>
          <text v-else-if="f.hint" :id="hintId(f)" class="hx-hint">{{ f.hint }}</text>
          <view v-if="editable" class="hx-space hx-form-edit">
            <button class="hx-inline" :disabled="disabled" @click="edit(f.key, true)">上移</button>
            <button class="hx-inline" :disabled="disabled" @click="edit(f.key, false)">移除</button>
          </view>
        </view>
      </view>
    </view>
    <view v-if="editable" class="hx-form-edit-add">
      <button class="hx-btn" :disabled="disabled" @click="emit('add')">添加字段</button>
    </view>
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, getCurrentInstance, ref, watch } from "vue";
import { inputText, readInputValues, writeInputValue } from "./platform";
import {
  applyDefaults,
  cloneFieldValue,
  fieldType,
  isTextType,
  materializeDefaults,
  normalizeFieldValue,
  normalizeOptions,
  optionGroups,
  problems,
  readFieldValue,
  sameFieldValue,
  shown,
  type FieldOption,
  type FieldSpec,
  type FieldValue,
  type FormGroupSpec,
  type RecordValues,
} from "./schema";

const props = withDefaults(
  defineProps<{
    fields: FieldSpec[];
    modelValue: RecordValues;
    editable?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    showErrors?: boolean;
    groups?: FormGroupSpec[];
    columns?: number;
    /** 字段级外部错误（服务端回填）；优先于本地校验，按 key 显示。 */
    errors?: Record<string, string>;
    /** 变化时清理内部瞬态（迟到的 H5 输入屏蔽、组合输入、待回写值、展开状态）；不改字段值。 */
    resetKey?: string | number;
  }>(),
  { editable: false, disabled: false, readonly: false, showErrors: false, columns: 1 },
);
const emit = defineEmits<{
  "update:modelValue": [data: RecordValues];
  "update:fields": [fields: FieldSpec[]];
  add: [];
}>();

const uid = getCurrentInstance()?.uid ?? 0;
const openKey = ref("");
const openState = ref<Record<string, boolean>>({});
// uni H5 的 input 事件最多每 100ms 同步一次；blur/confirm/提交边界直接读最终值。
// muted 字段在失焦后忽略迟到的节流 input，直到重新 focus；composing 字段不参加 flush。
const muted = new Set<string>();
const composing = new Set<string>();
const pending = new Map<string, FieldValue>();
// 每个字段的包裹节点：flush / 迟到输入回拉只读本字段内的输入，不受自定义插槽里其它输入影响。
const fieldRoots = new Map<string, unknown>();
const refSetters = new Map<string, (el: unknown) => void>();

const columns = computed(() => {
  const value = Math.trunc(Number(props.columns));
  return Number.isFinite(value) ? Math.max(1, Math.min(3, value)) : 1;
});
const columnsClass = computed(() => "hx-form-cols-" + columns.value);
const resolved = computed(() => applyDefaults(props.fields, props.modelValue));
const visible = computed(() => shown(props.fields, props.modelValue));
const localErrors = computed(() => problems(props.fields, props.modelValue));
const fieldByKey = computed(() => {
  const map = new Map<string, FieldSpec>();
  for (const field of props.fields) map.set(field.key, field);
  return map;
});
const groupConfig = computed(() => {
  const map = new Map<string, FormGroupSpec>();
  for (const group of props.groups || []) {
    if (group && typeof group.key === "string") map.set(group.key, group);
  }
  return map;
});
type Section = {
  key: string;
  title: string;
  description: string;
  collapsible: boolean;
  defaultOpen: boolean;
  fields: FieldSpec[];
};
const sections = computed<Section[]>(() => {
  const map = new Map<string, Section>();
  for (const field of visible.value) {
    const groupKey = field.group ?? "";
    let section = map.get(groupKey);
    if (!section) {
      const config = groupKey ? groupConfig.value.get(groupKey) : undefined;
      section = {
        key: "g:" + groupKey,
        title: config?.title ?? groupKey,
        description: config?.description ?? "",
        collapsible: !!(config?.collapsible ?? field.collapsible),
        defaultOpen: config?.defaultOpen ?? field.defaultOpen ?? true,
        fields: [],
      };
      map.set(groupKey, section);
    }
    section.fields.push(field);
  }
  return [...map.values()];
});
type OptionEntry = { options: FieldOption[]; groups: ReturnType<typeof optionGroups> };
const optionData = computed(() => {
  const map = new Map<string, OptionEntry>();
  for (const field of props.fields) {
    map.set(field.key, {
      options: normalizeOptions(field.options),
      groups: optionGroups(field.options),
    });
  }
  return map;
});

watch(
  () => props.modelValue,
  () => pending.clear(),
  { deep: true },
);
watch(
  () => props.resetKey,
  () => {
    muted.clear();
    composing.clear();
    pending.clear();
    openKey.value = "";
    openState.value = {};
  },
);

function fieldRef(key: string) {
  let setter = refSetters.get(key);
  if (!setter) {
    setter = (el: unknown) => {
      if (el) fieldRoots.set(key, el);
      else fieldRoots.delete(key);
    };
    refSetters.set(key, setter);
  }
  return setter;
}
function typeOf(field: FieldSpec) {
  return fieldType(field);
}
function optionsOf(field: FieldSpec) {
  return optionData.value.get(field.key)?.options || [];
}
function groupsOf(field: FieldSpec) {
  return optionData.value.get(field.key)?.groups || [];
}
function valueOf(field: FieldSpec): FieldValue {
  return readFieldValue(field, resolved.value);
}
function textOfValue(field: FieldSpec, value: FieldValue): string {
  const type = typeOf(field);
  if (type === "number") return value === "" ? "" : String(value);
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}
function textValueOf(field: FieldSpec) {
  return textOfValue(field, valueOf(field));
}
function boolValue(field: FieldSpec) {
  return valueOf(field) === true;
}
function arrayValue(field: FieldSpec): string[] {
  const value = valueOf(field);
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function errorOf(field: FieldSpec): string {
  const external =
    props.errors && Object.hasOwn(props.errors, field.key) ? props.errors[field.key] : "";
  if (external) return external;
  return props.showErrors ? localErrors.value[field.key] || "" : "";
}
function safeKey(key: string) {
  return String(key).replace(/[^\w-]/g, "_");
}
function errorId(field: FieldSpec) {
  return "hx-form-" + uid + "-" + safeKey(field.key) + "-error";
}
function hintId(field: FieldSpec) {
  return "hx-form-" + uid + "-" + safeKey(field.key) + "-hint";
}
function describedBy(field: FieldSpec): string | undefined {
  if (errorOf(field)) return errorId(field);
  return field.hint ? hintId(field) : undefined;
}
function isDisabled(field: FieldSpec) {
  return props.disabled || !!field.disabled;
}
function isReadonly(field: FieldSpec) {
  return props.readonly || !!field.readonly;
}
function isLocked(field: FieldSpec) {
  return isDisabled(field) || isReadonly(field);
}
function isInlineCheckbox(field: FieldSpec) {
  return typeOf(field) === "checkbox" && optionsOf(field).length === 0;
}
function hasOptionList(field: FieldSpec) {
  const type = typeOf(field);
  return type === "radio" || type === "multiselect" || (type === "checkbox" && optionsOf(field).length > 0);
}
function isLineInput(field: FieldSpec) {
  const type = typeOf(field);
  return type === "text" || type === "password" || type === "email" || type === "url" || type === "date" || type === "time" || type === "otp";
}
function isTextControl(field: FieldSpec) {
  return isLineInput(field) || typeOf(field) === "number" || typeOf(field) === "textarea";
}
function isCountable(field: FieldSpec) {
  return isTextType(typeOf(field));
}
function spanClass(field: FieldSpec) {
  if (field.span === "full") return "hx-form-span-full";
  const span = typeof field.span === "number" && Number.isFinite(field.span) ? Math.trunc(field.span) : 1;
  if (span >= columns.value) return "hx-form-span-full";
  return span > 1 ? "hx-form-span-" + span : "";
}
function lineInputType(field: FieldSpec) {
  const type = typeOf(field);
  if (type === "password") return "password";
  if (type === "date") return "date";
  if (type === "time") return "time";
  return "text";
}
function otpLength(field: FieldSpec) {
  const value = Math.trunc(Number(field.length));
  return Number.isFinite(value) && value > 0 ? Math.min(12, value) : 6;
}
function otpNumeric(field: FieldSpec) {
  return field.numeric !== false;
}
function placeholderOf(field: FieldSpec) {
  if (field.placeholder !== undefined) return field.placeholder;
  const type = typeOf(field);
  if (type === "select") return "请选择";
  if (type === "date") return "YYYY-MM-DD";
  if (type === "time") return "HH:mm";
  return "";
}
function maxlengthOf(field: FieldSpec) {
  if (typeOf(field) === "otp") return otpLength(field);
  return field.maxlength != null ? field.maxlength : -1;
}
function autocompleteOf(field: FieldSpec): string | undefined {
  return typeOf(field) === "otp" ? "one-time-code" : undefined;
}
function inputmodeOf(field: FieldSpec): "decimal" | "numeric" | "text" | "email" | "url" | undefined {
  const type = typeOf(field);
  if (type === "number") return "decimal";
  if (type === "otp") return otpNumeric(field) ? "numeric" : "text";
  if (type === "email") return "email";
  if (type === "url") return "url";
  return undefined;
}
function countOf(field: FieldSpec) {
  const length = textValueOf(field).length;
  return field.maxlength != null ? length + " / " + field.maxlength : String(length);
}
function selectedOption(field: FieldSpec) {
  const value = valueOf(field);
  return optionsOf(field).find((option) => sameFieldValue(option.value, value));
}
function selectedText(field: FieldSpec) {
  const option = selectedOption(field);
  if (option) return option.label;
  const value = valueOf(field);
  if (value === "" || value === undefined) return placeholderOf(field) || "请选择";
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function hasSelectedValue(field: FieldSpec) {
  const value = valueOf(field);
  return !(value === "" || value === undefined);
}
function optionKey(option: FieldOption, index: number) {
  return index + ":" + String(option.value);
}
function isPicked(field: FieldSpec, value: string | number | boolean) {
  const type = typeOf(field);
  if (type === "multiselect" || (type === "checkbox" && optionsOf(field).length > 0)) {
    return arrayValue(field).includes(String(value));
  }
  return sameFieldValue(valueOf(field), value);
}
function toggleBool(field: FieldSpec) {
  if (isLocked(field)) return;
  // 以 pending 为基准：父级在同一 tick 内尚未回写时，连续点击仍能正确翻转/累积。
  emitValues({ [field.key]: pendingValue(field) !== true });
}
function chooseOption(field: FieldSpec, option: FieldOption) {
  if (isLocked(field) || option.disabled) return;
  const current = pendingValue(field);
  if (typeOf(field) === "radio") {
    if (sameFieldValue(current, option.value)) return;
    emitValues({ [field.key]: option.value });
    return;
  }
  const list = Array.isArray(current) ? current.filter((item) => typeof item === "string") : [];
  const key = String(option.value);
  const at = list.indexOf(key);
  if (at >= 0) list.splice(at, 1);
  else list.push(key);
  emitValues({ [field.key]: list });
}
function pickOption(field: FieldSpec, option: FieldOption) {
  if (isLocked(field) || option.disabled) return;
  openKey.value = "";
  if (sameFieldValue(pendingValue(field), option.value)) return;
  emitValues({ [field.key]: option.value });
}
function toggleSelect(field: FieldSpec) {
  if (isLocked(field)) return;
  openKey.value = openKey.value === field.key ? "" : field.key;
}
function closeSelect() {
  openKey.value = "";
}
function isOpen(section: Section) {
  const value = openState.value[section.key];
  return value === undefined ? section.defaultOpen : value;
}
function toggleGroup(section: Section) {
  openState.value = { ...openState.value, [section.key]: !isOpen(section) };
}
function pendingValue(field: FieldSpec): FieldValue {
  return pending.has(field.key) ? (pending.get(field.key) as FieldValue) : valueOf(field);
}
function expectedText(field: FieldSpec) {
  return textOfValue(field, pendingValue(field));
}
function cleanOtp(field: FieldSpec, raw: string) {
  const text = otpNumeric(field) ? raw.replace(/\D/g, "") : raw.replace(/[^A-Za-z0-9]/g, "");
  return text.slice(0, otpLength(field));
}
function coerceText(field: FieldSpec, raw: string): FieldValue | undefined {
  const type = typeOf(field);
  if (type === "number") {
    const text = raw.trim();
    if (!text) return "";
    const value = Number(text);
    return Number.isFinite(value) ? value : undefined;
  }
  if (type === "otp") return cleanOtp(field, raw);
  return raw;
}
function collectPending(): RecordValues {
  const out: RecordValues = {};
  for (const [key, value] of pending) out[key] = cloneFieldValue(value);
  return out;
}
function emitValues(changes: Record<string, FieldValue>) {
  if (props.disabled || props.readonly) return;
  let dirty = false;
  for (const [key, value] of Object.entries(changes)) {
    const field = fieldByKey.value.get(key);
    if (!field || isLocked(field)) continue;
    const baseline = pendingValue(field);
    if (sameFieldValue(baseline, value)) continue;
    pending.set(key, cloneFieldValue(value));
    dirty = true;
  }
  if (!dirty) return;
  // 只为当前显示且显式声明 defaultValue 的字段补齐默认值；未声明默认值的旧字段不新增键。
  const next = materializeDefaults(props.fields, { ...props.modelValue, ...collectPending() });
  emit("update:modelValue", next);
}
function setValue(key: string, value: FieldValue) {
  const field = fieldByKey.value.get(key);
  if (!field || isLocked(field)) return;
  emitValues({ [key]: normalizeFieldValue(field, value) });
}
function setterFor(field: FieldSpec) {
  return (value: FieldValue) => setValue(field.key, value);
}
function onFallbackInput(field: FieldSpec, event: Event) {
  if (isLocked(field)) return;
  emitValues({ [field.key]: inputText(event) });
}
function onTextInput(field: FieldSpec, event: Event) {
  if (isLocked(field)) return;
  const raw = inputText(event);
  if (muted.has(field.key)) {
    // 失焦/重置后 uni 的节流尾部事件仍会晚到；不能让它写回旧草稿，同时要把 DOM 拉回模型值。
    const expected = expectedText(field);
    if (raw !== expected) writeInputValue(fieldRoots.get(field.key), 0, expected);
    return;
  }
  const next = coerceText(field, raw);
  if (next !== undefined) emitValues({ [field.key]: next });
}
function onSync(field: FieldSpec, event: Event) {
  if (isLocked(field)) return;
  const host = fieldRoots.get(field.key);
  const values = host ? readInputValues(host) : null;
  const raw = values && values.length ? values[0] : inputText(event);
  const next = coerceText(field, raw);
  if (next !== undefined) emitValues({ [field.key]: next });
}
function onFocus(field: FieldSpec) {
  muted.delete(field.key);
}
function onBlur(field: FieldSpec, event: Event) {
  if (isLocked(field)) return;
  onSync(field, event);
  muted.add(field.key);
}
function onComposeStart(field: FieldSpec) {
  composing.add(field.key);
}
function onComposeEnd(field: FieldSpec) {
  composing.delete(field.key);
}
/** 提交 / 查询边界：读取每个内置文本控件包裹节点中的 H5 当前真实值并同步进模型。 */
function flush() {
  if (props.disabled || props.readonly) return;
  const changes: Record<string, FieldValue> = {};
  for (const field of visible.value) {
    if (!isTextControl(field) || composing.has(field.key) || isLocked(field)) continue;
    const host = fieldRoots.get(field.key);
    if (!host) continue;
    const values = readInputValues(host);
    if (!values || !values.length) continue;
    const next = coerceText(field, values[0]);
    if (next !== undefined) changes[field.key] = next;
  }
  if (Object.keys(changes).length) emitValues(changes);
}
function edit(key: string, move: boolean) {
  const items = props.fields.slice();
  const index = items.findIndex((field) => field.key === key);
  if (index < 0 || (move && !index)) return;
  const [field] = items.splice(index, 1);
  if (move) items.splice(index - 1, 0, field);
  emit("update:fields", items);
}
defineExpose({ flush });
</script>
