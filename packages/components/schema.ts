import "./brand-console";

/** 字段值域：字符串、数字、布尔值或字符串数组（多选/复选/标签）。旧代码只写 string 仍兼容。 */
export type FieldValue = string | number | boolean | string[];

/** 表单/行的字段映射。只读取自有键，绝不读取原型链。 */
export type RecordValues = Record<string, FieldValue>;

/**
 * 下拉 / 单选 / 多选 / 复选选项。
 * 旧调用方传 string[] 时按 `{ value: item, label: item }` 自动归一化。
 * 多选/复选数组值始终是字符串数组，数字/布尔选项会按 String(value) 存取，见 normalizeOptions。
 */
export type FieldOption = {
  value: string | number | boolean;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
};

/**
 * 字段类型。不传 type 等价于 "text"，保持旧版文本输入行为。
 * - text/password/email/url：单行输入（password 使用原生密码输入）
 * - textarea：多行输入
 * - number：数字输入，值为 number 或 ""（空）
 * - select：单选下拉（自绘 listbox，兼容 H5 与微信编译）
 * - multiselect / checkbox(带 options)：多选，值为 string[]
 * - checkbox(无 options)：单布尔复选框，值为 boolean
 * - switch：布尔开关
 * - date / time：值为 "YYYY-MM-DD" / "HH:mm" 字符串
 * - otp：一次性验证码输入（autocomplete="one-time-code"）
 * - custom：渲染 `#field` 作用域插槽
 */
export type FieldType =
  | "text"
  | "password"
  | "email"
  | "url"
  | "textarea"
  | "number"
  | "select"
  | "multiselect"
  | "radio"
  | "checkbox"
  | "switch"
  | "date"
  | "time"
  | "otp"
  | "custom";

/**
 * 字段级校验。为兼容旧签名 `(value: string) => string`：
 * - 未声明 type 的文本字段始终传入字符串（与旧版一致）；
 * - 类型化字段传入对应类型的值，跨字段校验读取第二个参数 values（已合并默认值）；
 * - value 使用 any 是兼容取舍：旧代码 `(v) => v.trim()` 与新代码 `(value: FieldValue, values) => ...`
 *   都能通过类型检查；新校验请按字段 type 收窄。这里不引入隐式值转换。
 */
export type FieldValidate = (value: any, values: RecordValues) => string;

/** 条件显示：保留 `{ field, equals }`，并支持谓词 `(values) => boolean`（入参已合并默认值）。 */
export type FieldWhen =
  | { field: string; equals: FieldValue }
  | ((values: RecordValues) => boolean);

export type FieldSpec = {
  key: string;
  label: string;
  /** 不传时为 "text"（旧文本输入行为）。 */
  type?: FieldType;
  /** 支持对象数组与旧的 string[]。 */
  options?: Array<FieldOption | string>;
  /** 字段所属分组（与 groups prop 的 key 对应）；不传则不渲染分组标题。 */
  group?: string;
  required?: boolean;
  when?: FieldWhen;
  validate?: FieldValidate;
  placeholder?: string;
  hint?: string;
  /** 字段缺省值；显示、校验、条件判断与提交数据都会使用它（数组会复制）。 */
  defaultValue?: FieldValue;
  /** 栅格占用的列数；"full" 或 >= columns 时独占一行。默认 1。 */
  span?: number | "full";
  readonly?: boolean;
  disabled?: boolean;
  /** text/password/textarea 等显示字符计数；有 maxlength 时显示 "n / max"。 */
  showCount?: boolean;
  /** 输入最大长度；不传不限制（不会被默认 64 截断）。 */
  maxlength?: number;
  /** textarea 行数，默认 3。 */
  rows?: number;
  /** number 控件的 min/max/step 属性，仅作输入辅助，不替代 validate。 */
  min?: number;
  max?: number;
  step?: number;
  /** otp 位数，默认 6（限制在 1–12）。 */
  length?: number;
  /** otp 是否只接受数字，默认 true。 */
  numeric?: boolean;
  /** 分组级折叠设置（也可由 groups prop 按组配置）；默认展开。 */
  collapsible?: boolean;
  defaultOpen?: boolean;
};

/**
 * 分组配置，按 field.group 的 key 匹配。分组顺序由字段首次出现的位置决定，
 * 数组只用于补充标题/描述/折叠设置。字段级 collapsible/defaultOpen 在没有 groups 配置时生效。
 */
export type FormGroupSpec = {
  key: string;
  title?: string;
  description?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
};

/** validate 返回结构：旧版字符串，或带表单级消息与字段级错误的回填对象。 */
export type ValidationResult =
  | string
  | {
      message?: string;
      fields?: Record<string, string>;
    };

/** ProForm 读取适配器；旧版 Promise<Record<string, string>> 可赋值给 Promise<RecordValues>。 */
export type ProFormRead = () => Promise<RecordValues>;

/**
 * ProForm 保存适配器。旧调用方常写 `(data: Record<string, string>) => ...`，
 * 用 bivarianceHack 让窄参数回调仍可赋值；类型化字段请写 RecordValues。
 */
export type ProFormSave = {
  bivarianceHack(data: RecordValues): Promise<void> | void;
}["bivarianceHack"];

/** ProForm 表单级异步校验。 */
export type ProFormValidate = (data: RecordValues) => Promise<ValidationResult> | ValidationResult;

/**
 * SearchForm 的 serialize 适配器；同样保留旧窄参数回调的兼容性。
 */
export type FormSerialize = {
  bivarianceHack(data: RecordValues): RecordValues;
}["bivarianceHack"];

const TEXT_TYPES: readonly FieldType[] = [
  "text",
  "password",
  "email",
  "url",
  "textarea",
  "date",
  "time",
  "otp",
];

export function fieldType(field: FieldSpec): FieldType {
  return field.type ?? "text";
}

/** 旧 Record<string,string> 兼容入口：判断是否文本类单值字段。 */
export function isTextType(type: FieldType): boolean {
  return TEXT_TYPES.includes(type);
}

export function cloneFieldValue(value: FieldValue): FieldValue {
  return Array.isArray(value) ? [...value] : value;
}

export function cloneRecord(values: RecordValues): RecordValues {
  const out: RecordValues = {};
  for (const key of Object.keys(values)) out[key] = cloneFieldValue(values[key]);
  return out;
}

/** 值比较：数组逐项比较，其他按严格相等。用于草稿/错误清理与去重，不做隐式类型转换。 */
export function sameFieldValue(a: FieldValue | undefined, b: FieldValue | undefined): boolean {
  if (Array.isArray(a) || Array.isArray(b)) {
    return (
      Array.isArray(a) &&
      Array.isArray(b) &&
      a.length === b.length &&
      a.every((item, index) => item === b[index])
    );
  }
  return a === b;
}

/** 归一化选项：string 视为 { value, label }；非法项跳过。 */
export function normalizeOptions(options?: Array<FieldOption | string>): FieldOption[] {
  if (!Array.isArray(options)) return [];
  const out: FieldOption[] = [];
  for (const item of options) {
    if (typeof item === "string") {
      out.push({ value: item, label: item });
      continue;
    }
    if (!item || typeof item !== "object") continue;
    const value = item.value;
    if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") continue;
    out.push({
      ...item,
      value,
      label: item.label == null ? String(value) : String(item.label),
    });
  }
  return out;
}

/** 选项按相邻 group 分组；无 group 的项归入 key 为 "" 的默认组。 */
export function optionGroups(options?: Array<FieldOption | string>) {
  const groups: { key: string; label: string; options: FieldOption[] }[] = [];
  for (const option of normalizeOptions(options)) {
    const key = option.group ?? "";
    const last = groups[groups.length - 1];
    if (!last || last.key !== key) groups.push({ key, label: key, options: [] });
    groups[groups.length - 1].options.push(option);
  }
  return groups;
}

/** 字段未提供值时的空值（按类型区分，避免把 switch 的空值当成 ""）。 */
export function emptyValue(field: FieldSpec): FieldValue {
  switch (fieldType(field)) {
    case "switch":
      return false;
    case "multiselect":
      return [];
    case "checkbox":
      return normalizeOptions(field.options).length ? [] : false;
    case "number":
      return "";
    default:
      return "";
  }
}

function ownValue(values: RecordValues, key: string): FieldValue | undefined {
  if (!values || !Object.hasOwn(values, key)) return undefined;
  return values[key];
}

/**
 * 合并显式声明的 defaultValue（只补缺失键，不改已有值；数组复制）。
 * 供验证/条件判断使用；不会凭空为未声明 defaultValue 的字段追加键，保持旧提交载荷不变。
 */
export function applyDefaults(fields: FieldSpec[], values: RecordValues): RecordValues {
  let next: RecordValues | null = null;
  for (const field of fields) {
    if (field.defaultValue === undefined) continue;
    if (values && Object.hasOwn(values, field.key)) continue;
    if (!next) next = { ...(values || {}) };
    next[field.key] = cloneFieldValue(field.defaultValue);
  }
  return next ?? { ...(values || {}) };
}

/**
 * 提交/回写时物化默认值：只为当前显示的字段补显式 defaultValue（隐藏字段不写入数据）。
 * 与 applyDefaults 不同，它不会把隐藏字段的默认值带进保存载荷。
 */
export function materializeDefaults(fields: FieldSpec[], values: RecordValues): RecordValues {
  const out = cloneRecord(values);
  for (const field of shown(fields, values)) {
    if (field.defaultValue !== undefined && !Object.hasOwn(out, field.key)) {
      out[field.key] = cloneFieldValue(field.defaultValue);
    }
  }
  return out;
}

/** 新行/新记录的完整默认值：每个字段都取默认值或类型空值（用于 HnRepeatable 新行）。 */
export function defaultRecord(fields: FieldSpec[]): RecordValues {
  const out: RecordValues = {};
  for (const field of fields) {
    out[field.key] = field.defaultValue !== undefined ? cloneFieldValue(field.defaultValue) : emptyValue(field);
  }
  return out;
}

/** 归一化字段值：不合法/缺失类型回退到空值，不抛错、不做隐式数值转换。 */
export function normalizeFieldValue(field: FieldSpec, raw: FieldValue): FieldValue {
  switch (fieldType(field)) {
    case "text":
    case "password":
    case "email":
    case "url":
    case "textarea":
    case "date":
    case "time":
    case "otp":
      if (typeof raw === "string") return raw;
      if (typeof raw === "number" || typeof raw === "boolean") return String(raw);
      return "";
    case "number":
      if (typeof raw === "number") return Number.isFinite(raw) ? raw : "";
      if (typeof raw === "string") return raw;
      return "";
    case "switch":
      return raw === true;
    case "checkbox":
      if (normalizeOptions(field.options).length) {
        return Array.isArray(raw) ? raw.filter((item) => typeof item === "string") : [];
      }
      return raw === true;
    case "multiselect":
      return Array.isArray(raw) ? raw.filter((item) => typeof item === "string") : [];
    default:
      return raw;
  }
}

/** 读取字段当前值：缺失时取显式默认值或类型空值；已有值按字段类型归一化。 */
export function readFieldValue(field: FieldSpec, values: RecordValues): FieldValue {
  const raw = ownValue(values, field.key);
  if (raw === undefined) {
    return field.defaultValue !== undefined ? cloneFieldValue(field.defaultValue) : emptyValue(field);
  }
  return normalizeFieldValue(field, raw);
}

/** 判断必填空值：字符串 trim、空数组、false、NaN/缺失为空；数值 0 不算空。 */
function isBlank(field: FieldSpec, raw: FieldValue | undefined): boolean {
  if (raw === undefined || raw === null) return true;
  const type = fieldType(field);
  if (type === "switch") return raw !== true;
  if (type === "multiselect") return !Array.isArray(raw) || raw.length === 0;
  if (type === "checkbox") {
    if (normalizeOptions(field.options).length) return !Array.isArray(raw) || raw.length === 0;
    return raw !== true;
  }
  if (type === "number") {
    if (typeof raw === "number") return !Number.isFinite(raw);
    if (typeof raw === "string") return !raw.trim();
    return true;
  }
  if (typeof raw === "string") return !raw.trim();
  if (Array.isArray(raw)) return raw.length === 0;
  if (typeof raw === "boolean") return raw === false;
  if (typeof raw === "number") return !Number.isFinite(raw);
  return false;
}

/** 传给 validate 的值：旧文本字段统一为字符串；类型化字段按类型给出（多选为 string[]）。 */
function validationValue(field: FieldSpec, raw: FieldValue | undefined): FieldValue {
  if (raw === undefined || raw === null) return emptyValue(field);
  switch (fieldType(field)) {
    case "text":
    case "password":
    case "email":
    case "url":
    case "textarea":
    case "date":
    case "time":
    case "otp":
      if (typeof raw === "string") return raw;
      if (typeof raw === "number" || typeof raw === "boolean") return String(raw);
      return "";
    case "number":
      if (typeof raw === "number") return Number.isFinite(raw) ? raw : "";
      if (typeof raw === "string") return raw;
      return "";
    case "switch":
      return raw === true;
    case "checkbox":
      if (normalizeOptions(field.options).length) {
        return Array.isArray(raw) ? raw.filter((item) => typeof item === "string") : [];
      }
      return raw === true;
    case "multiselect":
      return Array.isArray(raw) ? raw.filter((item) => typeof item === "string") : [];
    default:
      return raw;
  }
}

/**
 * 当前显示的字段。`when` 保留 { field, equals } 的严格相等，也支持谓词函数。
 * 值判断前先合并显式 defaultValue，使“默认开启 → 显示子字段”可用。
 */
export function shown(fields: FieldSpec[], values: RecordValues): FieldSpec[] {
  const data = applyDefaults(fields, values);
  return fields.filter((field) => {
    const when = field.when;
    if (!when) return true;
    if (typeof when === "function") return !!when(data);
    return ownValue(data, when.field) === when.equals;
  });
}

/** 隐藏字段不参与校验；必填优先于 validate（与旧版顺序一致）。 */
export function problems(fields: FieldSpec[], values: RecordValues): Record<string, string> {
  const data = applyDefaults(fields, values);
  return Object.fromEntries(
    shown(fields, data).map((field) => {
      const raw = ownValue(data, field.key);
      if (field.required && isBlank(field, raw)) return [field.key, field.label + "不能为空"];
      if (!field.validate) return [field.key, ""];
      try {
        const issue = field.validate(validationValue(field, raw), data);
        return [field.key, issue ? String(issue) : ""];
      } catch {
        // 宿主校验抛错时不静默通过，也不回填可能含敏感值的原始异常。
        return [field.key, "校验失败，请稍后重试"];
      }
    }),
  );
}

export function allowed(grants: string[], requires: string[], any = false) {
  return any ? requires.some((x) => grants.includes(x)) : requires.every((x) => grants.includes(x));
}
export type Row = Record<string, string> & { id: string };
export type LocalFile = { name: string; size: number; type: string; path?: string };
export type UploadItem = {
  id: number;
  file: LocalFile;
  progress: number;
  status: "等待" | "上传中" | "失败" | "完成" | "已取消";
};
