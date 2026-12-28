import "./brand-console";
import { nextTick } from "vue";
import { inputText, readInputValues, writeInputValue } from "./platform";

/**
 * 单值文本控件的 H5 提交边界保护。uni H5 的 input 事件每 100ms 才派发一次；失焦 / 确认时
 * 直接读当前原生文本，失焦后忽略迟到的节流 input，直到重新聚焦。
 * 若迟到值与下一 tick 的模型仍不一致（典型：用户刚清空/重置），把原生值拉回模型值并交回
 * input 事件，避免模型已更新而输入框仍保留旧文本。
 */
export function useInputBoundary(options: {
  root: () => unknown;
  value: () => string;
  index?: number;
}) {
  let muted = false;
  const index = options.index ?? 0;
  function domValue(): string | undefined {
    const values = readInputValues(options.root());
    return values && typeof values[index] === "string" ? values[index] : undefined;
  }
  function readValue(event: Event): string {
    return domValue() ?? inputText(event);
  }
  function mute() {
    muted = true;
  }
  function unmute() {
    muted = false;
  }
  function late(shown: string): boolean {
    if (!muted) return false;
    void nextTick(() => {
      if (muted && shown !== options.value()) writeInputValue(options.root(), index, options.value());
    });
    return true;
  }
  return { domValue, readValue, mute, unmute, late };
}
