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

let fieldSeq = 0;

/**
 * 业务错误由外层提供。必填提示只在用户首次离开字段后显示。
 *
 * 返回契约：
 * - `message`：当前应显示的错误（`problem()` / 业务 `error` / 失焦后的必填空）；
 * - `description`：纯 `label`，只作控件的可访问名称，不再拼接必填、hint 或错误；
 * - `touch`：失焦/关闭后标记已触碰；禁用时不标记；
 * - `describedBy`：提示/错误的稳定 DOM id。有错误时指向错误元素，否则有 hint 时指向提示元素，
 *   都没有时为 `""`（组件绑 `:aria-describedby="describedBy || undefined"`）；
 * - `hintId` / `errorId`：对应的稳定 id，组件把它绑到当前渲染的提示/错误元素（`:id="describedBy"`
 *   在 `v-if`/`v-else-if` 互斥渲染下与之一致）。
 *
 * 每个组件实例生成一次 `hx-field-<n>` 前缀，id 在实例生命周期内稳定且页面内唯一，
 * `resetKey` 变化不会改变 id。本工程为 Vue 3.4，没有 `useId`，因此用模块内自增序号。
 */
export function useField(props: Field, problem?: () => string, blank?: () => boolean) {
  const touched = ref(false);
  const uid = "hx-field-" + ++fieldSeq;
  const hintId = uid + "-hint";
  const errorId = uid + "-error";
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
    // 草稿型字段（如 HnInputNumber）提交前 modelValue 仍是旧值，可传入 blank 以草稿是否为空判断必填。
    const empty = blank
      ? blank()
      : Array.isArray(value)
        ? !value.length
        : typeof value === "string"
          ? !value.trim()
          : value == null;
    return props.required && touched.value && !props.disabled && empty
      ? props.label + "不能为空"
      : "";
  });
  // 可访问名称只取 label；必填、说明与错误改由 aria-describedby 关联，避免读屏把整段说明当字段名。
  const description = computed(() => props.label);
  // 错误优先于提示：渲染错误时只关联错误元素，避免已隐藏 hint 的旧 id 残留。
  const describedBy = computed(() => {
    if (message.value) return errorId;
    return props.hint ? hintId : "";
  });
  function touch() {
    if (!props.disabled) touched.value = true;
  }
  return { message, description, touch, describedBy, hintId, errorId };
}
