import "./brand-console";
const iso = (date: Date) => date.toISOString().slice(0, 10);
export function today() {
  const d = new Date();
  return iso(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())));
}
export function valid(s: string) {
  const d = new Date(s + "T00:00:00Z");
  return /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(+d) && iso(d) === s;
}
const YEAR_MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/;
export type YearMonthParts = { key: string; year: number; month: number };
/**
 * 严格解析 YYYY-MM（四位数年份、月份 01–12，月份必须补零）。
 * 非法格式、越界月份（如 2027-13）或非字符串返回 null，不做宽松截断；由调用方决定降级。
 */
export function parseYearMonth(value: unknown): YearMonthParts | null {
  if (typeof value !== "string") return null;
  const match = YEAR_MONTH.exec(value);
  if (!match) return null;
  return { key: value, year: Number(match[1]), month: Number(match[2]) };
}
/** 解析 value，非法时回退到 fallback（fallback 也非法时使用 1970-01），保证调用方拿到可用年月。 */
export function yearMonthOf(value: unknown, fallback = "1970-01"): YearMonthParts {
  return parseYearMonth(value) ?? parseYearMonth(fallback) ?? { key: "1970-01", year: 1970, month: 1 };
}
/** 由年份、月份生成 YYYY-MM；越界输入夹到 0000-01…9999-12，保证不产生 NaN 或畸形键。 */
export function yearMonthKey(year: number, month: number) {
  const y = Number.isFinite(year) ? Math.min(9999, Math.max(0, Math.trunc(year))) : 0;
  const m = Number.isFinite(month) ? Math.min(12, Math.max(1, Math.trunc(month))) : 1;
  return String(y).padStart(4, "0") + "-" + String(m).padStart(2, "0");
}
export function monthAt(key: string, offset: number) {
  return iso(new Date(Date.UTC(+key.slice(0, 4), +key.slice(5, 7) - 1 + offset, 1))).slice(0, 7);
}
export function calendar(key: string, min: string, max: string) {
  const month = +key.slice(5, 7) - 1,
    year = +key.slice(0, 4);
  const start = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(Date.UTC(year, month, i - start + 1));
    const value = iso(date);
    return {
      value,
      day: date.getUTCDate(),
      outside: !value.startsWith(key),
      disabled: value < min || value > max,
    };
  });
}
