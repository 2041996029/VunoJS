function visit(key: string) {
  location.hash = "/" + key;
}
function back() {
  location.hash = "/";
}
function home() {
  location.hash = "/";
}
function scrollHome() {
  window.scrollTo(0, 0);
}
async function copyCode(code: string) {
  await navigator.clipboard.writeText(code);
}
