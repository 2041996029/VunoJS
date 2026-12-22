export const draftKey = "hn.lab.editor.v1";
export const maxBytes = 5 * 1024 * 1024;
export const sizeError = "请选择非空且不超过 5 MB 的图片";
export const formatError = "无法读取图片，请选择有效的 PNG、JPEG 或 WebP";
export type Photo = { url: string; release: () => void };
