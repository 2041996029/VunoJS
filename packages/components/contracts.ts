// 公开联合类型契约：让 multiple / range 与 modelValue、update:modelValue 负载对应。
// 运行时 props 仍在两个 SFC 中；这里只收窄入口 index.ts 的公开类型，不改变属性名与事件名。
import type { VNodeProps, AllowedComponentProps, ComponentCustomProps } from "vue";

type PublicProps = VNodeProps & AllowedComponentProps & ComponentCustomProps;

// 选项值与 modelValue 允许字符串、数字、布尔；比较使用 Object.is，不做隐式类型转换。
export type HnSelectValue = string | number | boolean;
export type HnSelectOption = {
  value: HnSelectValue;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
};

type SelectBase = {
  label: string;
  options: (string | HnSelectOption)[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  searchable?: boolean;
  /** 未选中时显示；默认「请选择」。 */
  placeholder?: string;
  /** 选中且在非禁用态显示独立的清除按钮；清空时单值回写 ""、多选回写 []。 */
  clearable?: boolean;
  clearLabel?: string;
};
type SelectSingle<V> = SelectBase & {
  multiple?: false;
  modelValue: V;
  "onUpdate:modelValue"?: (value: V) => any;
};
type SelectMulti<V> = SelectBase & {
  multiple: true;
  modelValue: V[];
  "onUpdate:modelValue"?: (value: V[]) => any;
};
export type HnSelectProps = PublicProps &
  (
    | SelectSingle<string>
    | SelectSingle<number>
    | SelectSingle<boolean>
    | SelectMulti<string>
    | SelectMulti<number>
    | SelectMulti<boolean>
    | SelectMulti<HnSelectValue>
  );
export type HnSelectComponent = new () => {
  $props: HnSelectProps;
  $emit: ((event: "update:modelValue", value: string) => void) &
    ((event: "update:modelValue", value: number) => void) &
    ((event: "update:modelValue", value: boolean) => void) &
    ((event: "update:modelValue", value: string[]) => void) &
    ((event: "update:modelValue", value: number[]) => void) &
    ((event: "update:modelValue", value: boolean[]) => void) &
    ((event: "update:modelValue", value: HnSelectValue[]) => void);
};

export type HnDatePreset = {
  label: string;
  /** 静态日期值：单日 YYYY-MM-DD；range 时为 [开始, 结束]。 */
  value?: string | string[];
  /** 相对今天的天数：range → 最近 N 天（含今天）；单日 → 今天。 */
  days?: number;
  /** 仅时间语义（如最近 1h/24h）：不写入日期值，只发 preset 事件。 */
  hours?: number;
};

type DatePickerBase = {
  label: string;
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  min?: string;
  max?: string;
  presets?: HnDatePreset[];
  "onPreset"?: (preset: HnDatePreset) => any;
};
export type HnDatePickerProps = PublicProps &
  (
    | (DatePickerBase & {
        range?: false;
        modelValue: string;
        "onUpdate:modelValue"?: (value: string) => any;
      })
    | (DatePickerBase & {
        range: true;
        modelValue: string[];
        "onUpdate:modelValue"?: (value: string[]) => any;
      })
  );
export type HnDatePickerComponent = new () => {
  $props: HnDatePickerProps;
  $emit: ((event: "update:modelValue", value: string) => void) &
    ((event: "update:modelValue", value: string[]) => void) &
    ((event: "preset", preset: HnDatePreset) => void);
};
