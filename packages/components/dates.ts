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
