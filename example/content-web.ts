import { draftKey, maxBytes, sizeError, formatError, type Photo } from "./content-model";
export const readDraft = () => localStorage.getItem(draftKey);
export const writeDraft = (value: string) => localStorage.setItem(draftKey, value);

async function decode(file: File): Promise<Photo> {
  if (!file.size || file.size > maxBytes) throw new Error(sizeError);
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) throw new Error(formatError);
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const signature = (...values: number[]) => values.every((v, i) => bytes[i] === v);
  const matches =
    file.type === "image/png"
      ? signature(137, 80, 78, 71, 13, 10, 26, 10)
      : file.type === "image/jpeg"
        ? signature(255, 216, 255)
        : signature(82, 73, 70, 70) && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  if (!matches) throw new Error(formatError);
  const url = URL.createObjectURL(file);
  const release = () => URL.revokeObjectURL(url);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return { url, release };
  } catch {
    release();
    throw new Error(formatError);
  }
}

export function choosePhoto(register: (cancel: () => void) => void): Promise<Photo | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/png,image/jpeg,image/webp";
    input.hidden = true;
    document.body.append(input);
    let finished = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // 部分旧浏览器关闭系统选择框时只触发窗口重新获得焦点。
    function focus() {
      timer = setTimeout(finish, 500);
    }
    function cleanup() {
      clearTimeout(timer);
      window.removeEventListener("focus", focus);
      input.remove();
    }
    function finish() {
      if (finished) return;
      finished = true;
      const file = input.files?.[0];
      cleanup();
      if (file) resolve(decode(file));
      else resolve(null);
    }
    register(() => {
      finished = true;
      cleanup();
      resolve(null);
    });
    window.addEventListener("focus", focus, { once: true });
    input.onchange = finish;
    input.oncancel = finish;
    try {
      input.click();
    } catch {
      cleanup();
      reject(new Error("无法打开文件选择器，请重试"));
    }
  });
}
export function openPreview(_urls: string[], _index: number, _failed: () => void) {
  return false;
}
