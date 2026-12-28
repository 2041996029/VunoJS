import "./brand-console";
export function fitText(e: Event) {
  // #ifdef H5
  const el = e.target;
  if (el instanceof HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + 2 + "px";
  }
  // #endif
}
export function nextChoice(e: KeyboardEvent, options: string[], current: string) {
  // #ifdef H5
  if (!options.length || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
  e.preventDefault();
  const index =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? options.length - 1
        : (options.indexOf(current) + (e.key === "ArrowRight" ? 1 : -1) + options.length) %
          options.length;
  const el = e.currentTarget;
  if (el instanceof HTMLElement) {
    const list = Array.from(el.parentElement?.children || []).filter(
      (x) => !x.hasAttribute("disabled") && !x.querySelector("[disabled]"),
    );
    const target = list[index];
    if (target instanceof HTMLElement) target.focus();
  }
  return options[index];
  // #endif
}
