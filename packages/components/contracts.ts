// 公开联合类型契约：让 multiple / range 与 modelValue、update:modelValue 负载对应。
// 运行时 props 仍在两个 SFC 中；这里只收窄入口 index.ts 的公开类型，不改变属性名与事件名。
import type { VNodeProps, AllowedComponentProps, ComponentCustomProps } from "vue";

type PublicProps = VNodeProps & AllowedComponentProps & ComponentCustomProps;

type SelectBase = {
  label: string;
  options: string[];
  disabled?: boolean;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  searchable?: boolean;
};
export type HnSelectProps = PublicProps &
  (
    | (SelectBase & {
        multiple?: false;
        modelValue: string;
        "onUpdate:modelValue"?: (value: string) => any;
      })
    | (SelectBase & {
        multiple: true;
        modelValue: string[];
        "onUpdate:modelValue"?: (value: string[]) => any;
      })
  );
export type HnSelectComponent = new () => {
  $props: HnSelectProps;
  $emit: ((event: "update:modelValue", value: string) => void) &
    ((event: "update:modelValue", value: string[]) => void);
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
    ((event: "update:modelValue", value: string[]) => void);
};
