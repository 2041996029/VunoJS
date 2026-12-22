// #ifdef H5
export { readDraft, writeDraft, choosePhoto, openPreview } from "./content-web";
// #endif
// #ifdef MP-WEIXIN
import { draftKey, maxBytes, sizeError, formatError, type Photo } from "./content-model";
export const readDraft = () => uni.getStorageSync(draftKey);
export const writeDraft = (value: string) => uni.setStorageSync(draftKey, value);
export function choosePhoto(register: (cancel: () => void) => void): Promise<Photo | null> {
  return new Promise((resolve, reject) => {
    let disposed = false;
    register(() => {
      disposed = true;
      resolve(null);
    });
    uni.chooseImage({
      count: 1,
      sourceType: ["album"],
      success(result) {
        if (disposed) return;
        const file = Array.isArray(result.tempFiles) ? result.tempFiles[0] : result.tempFiles;
        const url = result.tempFilePaths?.[0];
        if (!file || !Number.isSafeInteger(file.size) || file.size <= 0 || file.size > maxBytes)
          return reject(new Error(sizeError));
        if (!url || typeof url !== "string") return reject(new Error(formatError));
        uni.getImageInfo({
          src: url,
          success(info) {
            if (
              !["jpeg", "jpg", "png", "webp"].includes(info.type?.toLowerCase() || "") ||
              !info.width ||
              !info.height
            )
              return reject(new Error(formatError));
            // 相册临时路径由微信管理，不写入永久文件。
            resolve({ url, release: () => {} });
          },
          fail() {
            reject(new Error(formatError));
          },
        });
      },
      fail(error) {
        if (/cancel/i.test(error.errMsg || "")) resolve(null);
        else reject(new Error("无法读取相册，请检查权限后重试"));
      },
    });
  });
}
export function openPreview(urls: string[], index: number, failed: () => void) {
  uni.previewImage({ urls, current: urls[index], fail: failed });
  return true;
}
// #endif
