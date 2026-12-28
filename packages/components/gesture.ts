import "./brand-console";
import { ref } from "vue";
export function reduced() {
  // #ifdef H5
  if (typeof window !== "undefined") return matchMedia("(prefers-reduced-motion: reduce)").matches;
  // #endif
  return false;
}
export function swipe(axis: "x" | "y", accept: (delta: number) => void, threshold = 44) {
  let origin: Touch | undefined;
  const distance = ref(0);
  function reset() {
    origin = undefined;
    distance.value = 0;
  }
  function start(e: TouchEvent) {
    reset();
    if (e.touches.length === 1) origin = e.touches[0];
  }
  function update(t: Touch) {
    if (!origin || !t) return;
    const x = t.clientX - origin.clientX,
      y = t.clientY - origin.clientY;
    const delta = axis === "x" ? x : y,
      other = axis === "x" ? y : x;
    if (Math.abs(other) > Math.max(8, Math.abs(delta))) return reset();
    distance.value = Math.round(delta);
  }
  function track(e: TouchEvent) {
    if (e.touches.length !== 1) return reset();
    update(e.touches[0]);
  }
  function finish(e: TouchEvent) {
    update(e.changedTouches[0]);
    if (Math.abs(distance.value) >= threshold) accept(distance.value);
    reset();
  }
  return { reset, start, track, finish, distance };
}
