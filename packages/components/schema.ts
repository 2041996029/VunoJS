import "./brand-console";
export type RecordValues = Record<string, string>;
export type FieldSpec = {
  key: string;
  label: string;
  group?: string;
  required?: boolean;
  when?: { field: string; equals: string };
  validate?: (value: string) => string;
};
export function shown(fields: FieldSpec[], values: RecordValues) {
  return fields.filter((x) => !x.when || values[x.when.field] === x.when.equals);
}
export function problems(fields: FieldSpec[], values: RecordValues) {
  return Object.fromEntries(
    shown(fields, values).map((f) => {
      // 只读自有字段；否则 "constructor" 等键会读到 Object.prototype 上的继承成员。
      const own = Object.hasOwn(values, f.key) ? values[f.key] : "";
      const val = typeof own === "string" ? own : "";
      return [f.key, f.required && !val.trim() ? f.label + "不能为空" : f.validate?.(val) || ""];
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
