import assert from "node:assert/strict";
import { useForm } from "../apps/vue/node_modules/@vunojs-ui/vue/index.js";

const original = { name: "初值", tags: ["保留"], remind: false };
const form = useForm(original, (data) => ({ name: data.name.trim() ? "" : "必填" }));
const { values, busy, valid, submit, errors, reset, begin } = form;
values.value.name = "   ";
assert.equal(valid.value, false);
assert.equal(errors.value.name, "必填");
assert.equal(await submit(() => assert.fail("无效数据不能提交")), false);
values.value.tags.push("新增");
assert.deepEqual(original.tags, ["保留"]);
reset();
assert.deepEqual(values.value, original);

const edit = { name: "编辑", tags: ["设计"], remind: true };
begin(edit);
edit.tags.push("外部修改");
values.value.tags.push("临时");
reset();
assert.deepEqual(values.value.tags, ["设计"]);
assert.equal(values.value.name, "编辑");
let finish;
const hold = new Promise((resolve) => {
  finish = resolve;
});
let calls = 0;
const first = submit(async (data) => {
  calls++;
  data.tags.push("提交副本");
  await hold;
});
assert.equal(busy.value, true);
assert.equal(
  await submit(() => {
    calls++;
  }),
  false,
);
reset();
begin(original);
assert.equal(values.value.name, "编辑");
assert.equal(calls, 1);
finish();
assert.equal(await first, true);
assert.equal(busy.value, false);
assert.deepEqual(values.value.tags, ["设计"]);
await assert.rejects(
  submit(async () => {
    throw new Error("测试失败恢复");
  }),
  /测试失败恢复/,
);
assert.equal(busy.value, false);
assert.equal(
  await submit(() => {
    calls++;
  }),
  true,
);
assert.equal(calls, 2);
console.log("Installed Vue form: snapshots, validation, concurrent submit and retry passed");
