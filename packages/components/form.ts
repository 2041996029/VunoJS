import "./brand-console";
import { computed, nextTick, ref, type Ref } from "vue";

type Values = Record<string, string | string[] | boolean | number>;
type Errors<T> = Partial<Record<keyof T, string>>;

// 字段仅允许基本值或字符串数组，复制数组以隔离编辑草稿。
function snapshot<T extends Values>(data: T): T {
  const copy = { ...data };
  for (const key of Object.keys(copy)) {
    if (Array.isArray(data[key])) Object.assign(copy, { [key]: [...data[key]] });
  }
  return copy;
}

/** 同步校验，提交时锁定到处理完成且 Vue 完成一次渲染。 */
export function useForm<T extends Values>(initial: T, validate: (data: T) => Errors<T>) {
  let baseline = snapshot(initial);
  // Values 不允许嵌套 Ref，因此 Vue 解包后仍保留原字段类型。
  const values = ref(snapshot(initial)) as Ref<T>;
  const busy = ref(false);
  const revision = ref(0);
  const errors = computed(() => validate(values.value));
  const valid = computed(() => !Object.values(errors.value).some(Boolean));

  function reset() {
    if (busy.value) return;
    values.value = snapshot(baseline);
    revision.value++;
  }
  function begin(data: T) {
    if (busy.value) return;
    baseline = snapshot(data);
    reset();
  }
  async function submit(save: (data: T) => void | Promise<void>) {
    if (busy.value || !valid.value) return false;
    busy.value = true;
    try {
      await save(snapshot(values.value));
      return true;
    } finally {
      await nextTick();
      busy.value = false;
    }
  }
  return { values, errors, valid, busy, revision, begin, reset, submit };
}
