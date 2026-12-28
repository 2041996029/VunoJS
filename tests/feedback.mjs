import assert from "node:assert/strict";
import { effectScope, nextTick, reactive } from "../apps/vue/node_modules/vue/index.mjs";
import { useTask, HnToast } from "../apps/vue/node_modules/@vunojs-ui/vue/index.js";

const scope = effectScope();
const task = scope.run(useTask);
let late;
const previous = task.run(
  () =>
    new Promise((resolve) => {
      late = resolve;
    }),
);
const current = task.run(async () => "新数据");
late("旧数据");
assert.deepEqual(await previous, { status: "cancelled" });
assert.deepEqual(await current, { status: "success", value: "新数据" });
const failure = new Error("本地模拟失败");
assert.deepEqual(
  await task.run(async () => {
    throw failure;
  }),
  { status: "failure", error: failure },
);

let stopped = 0;
function pending(register) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve("不应完成"), 10000);
    register(() => {
      clearTimeout(timer);
      stopped++;
    });
  });
}
assert.deepEqual(await task.run(pending, 10), { status: "timeout" });
assert.equal(stopped, 1);
const abandoned = task.run(pending);
task.cancel();
assert.deepEqual(await abandoned, { status: "cancelled" });
const leaving = task.run(pending);
scope.stop();
assert.deepEqual(await leaving, { status: "cancelled" });
assert.equal(stopped, 3);
assert.deepEqual(await task.run(pending), { status: "cancelled" });

// 在同一个 Vue 作用域中更换提示，然后销毁，检查旧定时器是否仍会发出清空事件。
const events = [];
const props = reactive({ modelValue: "初始消息", duration: 25 });
const toast = effectScope();
toast.run(() => HnToast.setup(props, { emit: (...args) => events.push(args) }));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
props.modelValue = "替换消息";
props.duration = 0;
await nextTick();
await wait(50);
assert.deepEqual(events, []);
props.duration = 15;
await nextTick();
await wait(40);
assert.deepEqual(events, [["update:modelValue", ""]]);
props.modelValue = "即将卸载";
await nextTick();
toast.stop();
await wait(40);
assert.equal(events.length, 1);
console.log("Task cancellation, timeout, late results, toast replacement and disposal passed");
