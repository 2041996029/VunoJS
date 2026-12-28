import "./brand-console";
import { computed, ref, watch } from "vue";

type Field = {
  label: string;
  modelValue: string | number | boolean | null | object;
  required?: boolean;
  resetKey?: string | number;
  error?: string;
  hint?: string;
  disabled?: boolean;
};

/** 业务错误由外层提供。必填提示只在用户首次离开字段后显示。 */
export function useField(props: Field, problem?: () => string) {
  const touched = ref(false);
  // 微信端普通 view 的 key 变化不会重新挂载插槽里的字段。
  watch(
    () => props.resetKey,
    () => {
      touched.value = false;
    },
  );
  const message = computed(() => {
    const issue = problem?.() || props.error;
    if (issue) return issue;
    const value = props.modelValue;
    const empty = Array.isArray(value)
      ? !value.length
      : typeof value === "string"
        ? !value.trim()
        : value == null;
    return props.required && touched.value && !props.disabled && empty
      ? props.label + "不能为空"
      : "";
  });
  const description = computed(() =>
    [props.label, props.required && "必填", message.value || props.hint].filter(Boolean).join("，"),
  );
  function touch() {
    if (!props.disabled) touched.value = true;
  }
  return { message, description, touch };
}
