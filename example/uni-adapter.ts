function visit(key: string) {
  const paths: Record<string, string> = {
    dashboard: "dashboard/Dashboard",
    login: "account/Login",
    register: "account/Register",
    detail: "templates/Detail",
    "admin-pro": "templates/AdminPro",
    settings: "account/Settings",
    editor: "content/Editor",
  };
  if (Object.hasOwn(paths, key)) uni.navigateTo({ url: "/pages/" + paths[key] });
}
function back() {
  if (getCurrentPages().length > 1) uni.navigateBack();
  else uni.reLaunch({ url: "/pages/index/index" });
}
function home() {
  uni.reLaunch({ url: "/pages/index/index" });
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
