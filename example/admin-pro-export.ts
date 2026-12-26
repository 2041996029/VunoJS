// 浏览器端 CSV 导出：仅通过 Blob 与 a[download] 下载本地生成的内容，不发送任何请求。
export type CsvValue = string | number | null | undefined;
export type CsvRow = readonly CsvValue[];

function csvCell(value: CsvValue): string {
  let text = value === null || value === undefined ? "" : String(value);
  // 防止电子表格把外部输入当公式执行（=、+、-、@ 或控制字符开头）。
  if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

export function toCsv(headers: readonly string[], rows: readonly CsvRow[]): string {
  return [headers, ...rows].map((row) => row.map((value) => csvCell(value)).join(",")).join("\r\n") + "\r\n";
}

export function downloadCsv(filename: string, headers: readonly string[], rows: readonly CsvRow[]): boolean {
  if (
    typeof document === "undefined" ||
    typeof Blob === "undefined" ||
    typeof URL === "undefined" ||
    typeof URL.createObjectURL !== "function"
  ) {
    return false;
  }
  const blob = new Blob(["\ufeff" + toCsv(headers, rows)], { type: "text/csv;charset=utf-8" });
  const address = URL.createObjectURL(blob);
  try {
    const link = document.createElement("a");
    link.href = address;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  } catch {
    return false;
  } finally {
    setTimeout(() => URL.revokeObjectURL(address), 1000);
  }
}
