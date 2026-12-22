function back() {
  if (getCurrentPages().length > 1) uni.navigateBack();
  else uni.reLaunch({ url: "/pages/index/index" });
}
function copyCode(code: string) {
  // #ifdef H5
  return navigator.clipboard.writeText(code);
  // #endif
  // #ifdef MP-WEIXIN
  return new Promise<void>((resolve, reject) => {
    uni.setClipboardData({ data: code, success: () => resolve(), fail: reject });
  });
  // #endif
}
function scrollHome() {
  uni.pageScrollTo({ scrollTop: 0, duration: 0 });
}
