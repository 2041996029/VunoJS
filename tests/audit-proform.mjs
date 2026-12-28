// VUNO-COMP-001 / VUNO-COMP-003 回归：动态规则下的保存守卫与重置语义。
// 默认针对已安装的 @vunojs-ui/vue（apps/vue/node_modules/@vunojs-ui/vue）；
// 可选第二参数指定包目录，仅用于源码 harness 在重新打包前的预验证。
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";

const lab = resolve(process.argv[2] || ".");
const pkgDir = process.argv[3]
  ? resolve(process.argv[3])
  : resolve(lab, "apps/vue/node_modules/@vunojs-ui/vue");
const req = createRequire(resolve(lab, "package.json"));
const { chromium } = req("playwright-core");
const vueFile = resolve(lab, "apps/vue/node_modules/vue/dist/vue.esm-browser.prod.js");

const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(6000);
  const files = {
    "/vue": vueFile,
    "/ui": resolve(pkgDir, "index.js"),
    "/css": existsSync(resolve(pkgDir, "style.css")) ? resolve(pkgDir, "style.css") : null,
  };
  assert.ok(existsSync(files["/ui"]), "missing @vunojs-ui/vue package: " + files["/ui"]);
  await page.route("https://fixture.invalid/**", (route) => {
    const path = new URL(route.request().url()).pathname;
    if (files[path]) return route.fulfill({ path: files[path] });
    if (path === "/css") return route.fulfill({ contentType: "text/css", body: "" });
    return route.fulfill({
      contentType: "text/html",
      body: '<link rel="stylesheet" href="/css"><script type="importmap">{"imports":{"vue":"/vue"}}</script><div class="hx-root" id="app"></div>',
    });
  });
  await page.goto("https://fixture.invalid/");

  const result = await page.evaluate(async () => {
    const V = await import("/vue");
    const U = await import("/ui");
    const { h, ref, createApp, nextTick } = V;
    const q = (s) => document.querySelector(s);
    const qa = (s) => [...document.querySelectorAll(s)];
    const tick = (ms = 5) => new Promise((r) => setTimeout(r, ms));
    const defer = () => {
      let done;
      const promise = new Promise((r) => (done = r));
      return { promise, done };
    };
    const text = () => q("#app").innerText;
    const status = () => q("#app [role=status]")?.textContent || "";
    const inputs = () => qa("#app input").map((el) => el.value);
    const errorsShown = () => qa("#app .hx-error").map((el) => el.textContent);
    const clickSave = () => q("#app .hx-primary").click();
    const clickReset = () => q("#app .hx-space .hx-btn:not(.hx-primary)").click();
    const saveReady = () => {
      const button = q("#app .hx-primary");
      return !!button && !button.disabled && button.textContent.trim() === "保存";
    };
    const wait = async (predicate, label, timeout = 4000) => {
      const start = Date.now();
      for (;;) {
        let ok = false;
        try {
          ok = !!predicate();
        } catch {}
        if (ok) return;
        if (Date.now() - start > timeout)
          throw new Error("等待超时: " + label + " | " + text().replace(/\n/g, " / "));
        await tick(10);
      }
    };
    const fill = async (index, value) => {
      const input = qa("#app input")[index];
      if (!input) throw new Error("缺少输入框 #" + index);
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await tick();
    };
    let active = null;
    const drop = () => {
      if (active) {
        active();
        active = null;
      }
    };
    const mount = (render) => {
      drop();
      const app = createApp({ render });
      app.mount("#app");
      active = () => app.unmount();
      return () => {
        if (active) {
          active();
          active = null;
        }
      };
    };
    const out = {};

    // 1) 主复现：异步校验期间新增必填项，错误可见但绝不保存；补齐后只保存一次并回读。
    {
      const fields = ref([{ key: "name", label: "项目名称", required: true }]);
      const gate = defer();
      let stored = { name: "记录1" };
      const saves = [];
      let reads = 0;
      let validations = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validate = () => {
        validations++;
        return gate.promise;
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "main" }),
      );
      await wait(() => inputs()[0] === "记录1" && saveReady(), "主复现-初始载入");
      clickSave();
      await wait(() => validations === 1, "主复现-异步校验开始");
      fields.value = [...fields.value, { key: "owner", label: "负责人", required: true }];
      await wait(() => errorsShown().includes("负责人不能为空"), "主复现-新必填错误可见");
      const whilePending = {
        saves: saves.slice(),
        inputs: inputs(),
        errors: errorsShown(),
        text: text(),
      };
      gate.done("");
      await wait(() => saveReady() && status() !== "", "主复现-校验结束后可重试");
      await tick(40);
      const blocked = {
        saves: saves.slice(),
        status: status(),
        inputs: inputs(),
        errors: errorsShown(),
        text: text(),
        reads,
        validations,
      };
      await fill(1, "张三");
      await wait(() => !errorsShown().includes("负责人不能为空"), "主复现-补齐后错误消失");
      clickSave();
      await wait(() => status() === "已保存并回读", "主复现-补齐后保存并回读");
      const saved = {
        saves: saves.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
        text: text(),
        reads,
        validations,
      };
      unmount();
      out.asyncRequired = { whilePending, blocked, saved };
    }

    // 2) 等价 fields 重建（新数组、新对象、内容相同的新校验函数）不得误取消保存。
    {
      const makeFields = () => [
        {
          key: "name",
          label: "项目名称",
          required: true,
          validate: (v) => (v.trim().length >= 2 ? "" : "至少两个字符"),
        },
      ];
      const fields = ref(makeFields());
      const gate = defer();
      let stored = { name: "记录1" };
      const saves = [];
      let reads = 0;
      let validations = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validate = () => {
        validations++;
        return gate.promise;
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "eq" }),
      );
      await wait(() => inputs()[0] === "记录1" && saveReady(), "等价重建-初始载入");
      clickSave();
      await wait(() => validations === 1, "等价重建-异步校验开始");
      fields.value = fields.value.map((field) => ({ ...field }));
      await tick();
      fields.value = makeFields();
      await tick(20);
      gate.done("");
      await wait(() => status() === "已保存并回读", "等价重建后仍应保存");
      const saved = {
        saves: saves.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
        text: text(),
        reads,
      };
      unmount();
      out.equivalentRebuild = saved;
    }

    // 3) 原地把已有字段改为必填：规则签名变化且新规则不通过，必须阻止保存并提示重试。
    {
      const fields = ref([{ key: "name", label: "项目名称", required: false }]);
      const gate = defer();
      let stored = { name: "" };
      const saves = [];
      let reads = 0;
      let validations = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validate = () => {
        validations++;
        return gate.promise;
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "mut" }),
      );
      await wait(() => saveReady(), "原地改必填-初始载入");
      clickSave();
      await wait(() => validations === 1, "原地改必填-异步校验开始");
      fields.value[0].required = true;
      await wait(() => errorsShown().includes("项目名称不能为空"), "原地改必填-错误可见");
      gate.done("");
      await wait(() => saveReady() && status() !== "", "原地改必填-可重试");
      await tick(40);
      const blocked = {
        saves: saves.slice(),
        status: status(),
        errors: errorsShown(),
        inputs: inputs(),
        text: text(),
      };
      await fill(0, "补齐名称");
      await wait(() => errorsShown().length === 0, "原地改必填-补齐后错误消失");
      clickSave();
      await wait(() => status() === "已保存并回读", "原地改必填-补齐后保存");
      const saved = {
        saves: saves.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
        reads,
        validations,
      };
      unmount();
      out.inPlaceRequired = { blocked, saved };
    }

    // 4) 删除必填字段：规则签名变化即使新规则通过也取消旧操作，重新点击后只保存一次。
    {
      const fields = ref([
        { key: "name", label: "项目名称", required: true },
        { key: "memo", label: "备注", required: true },
      ]);
      const gate = defer();
      let stored = { name: "记录1", memo: "初值" };
      const saves = [];
      let reads = 0;
      let validations = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validate = () => {
        validations++;
        return gate.promise;
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "del" }),
      );
      await wait(() => inputs()[1] === "初值" && saveReady(), "删除规则-初始载入");
      clickSave();
      await wait(() => validations === 1, "删除规则-异步校验开始");
      fields.value = fields.value.filter((field) => field.key !== "memo");
      await tick(20);
      gate.done("");
      await wait(() => saveReady() && status() !== "", "删除规则-可重试");
      await tick(40);
      const blocked = {
        saves: saves.slice(),
        status: status(),
        inputs: inputs(),
        text: text(),
        reads,
      };
      clickSave();
      await wait(() => status() === "已保存并回读", "删除规则-重试保存");
      const saved = {
        saves: saves.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
        reads,
        validations,
      };
      unmount();
      out.removedRequired = { blocked, saved };
    }

    // 5) 规则函数只改闭包状态（源码/引用不变）：save 前仍必须按当前规则复核。
    {
      const min = ref(3);
      const fields = ref([
        {
          key: "name",
          label: "项目名称",
          required: true,
          validate: (v) => (v.length >= min.value ? "" : "至少" + min.value + "个字符"),
        },
      ]);
      const gate = defer();
      let stored = { name: "abc" };
      const saves = [];
      let reads = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validate = () => gate.promise;
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "closure" }),
      );
      await wait(() => inputs()[0] === "abc" && saveReady(), "闭包规则-初始载入");
      clickSave();
      await wait(() => inputs()[0] === "abc", "闭包规则-等待点击");
      min.value = 5;
      await wait(() => errorsShown().includes("至少5个字符"), "闭包规则变化后错误可见");
      gate.done("");
      await wait(() => saveReady() && status() !== "", "闭包规则-保存前复核阻止保存");
      await tick(40);
      const blocked = {
        saves: saves.slice(),
        status: status(),
        errors: errorsShown(),
        inputs: inputs(),
        text: text(),
        reads,
      };
      await fill(0, "abcde");
      await wait(() => errorsShown().length === 0, "闭包规则-补齐后错误消失");
      clickSave();
      await wait(() => status() === "已保存并回读", "闭包规则-补齐后保存");
      const saved = {
        saves: saves.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
        reads,
      };
      unmount();
      out.closureRecheck = { blocked, saved };
    }

    // 6) 隐藏的条件字段不属于“有效字段”：改动其规则不应取消保存。
    {
      const fields = ref([
        { key: "name", label: "项目名称", required: true },
        {
          key: "approver",
          label: "审批人",
          required: true,
          when: { field: "kind", equals: "approval" },
        },
      ]);
      const gate = defer();
      let stored = { name: "记录1" };
      const saves = [];
      let reads = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validate = () => gate.promise;
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "hidden" }),
      );
      await wait(() => inputs()[0] === "记录1" && saveReady(), "隐藏规则-初始载入");
      clickSave();
      await tick(20);
      fields.value = [
        fields.value[0],
        { ...fields.value[1], required: false },
        {
          key: "hidden2",
          label: "隐藏2",
          required: true,
          when: { field: "kind", equals: "approval" },
        },
      ];
      await tick(20);
      gate.done("");
      await wait(() => status() === "已保存并回读", "仅隐藏规则变化仍可保存");
      const saved = {
        saves: saves.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
        reads,
      };
      unmount();
      out.hiddenRules = saved;
    }

    // 7) 普通保存失败后的重置：恢复初值、清除失败提示与提交标记，可再次保存基线。
    {
      const fields = ref([{ key: "name", label: "项目名称", required: true }]);
      let stored = { name: "已载入" };
      const attempts = [];
      let fail = true;
      const read = async () => ({ ...stored });
      const save = async (data) => {
        attempts.push({ ...data });
        if (fail) {
          fail = false;
          throw new Error("模拟保存失败");
        }
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, save, recordKey: "reset-fail" }),
      );
      await wait(() => inputs()[0] === "已载入" && saveReady(), "失败重置-初始载入");
      await fill(0, "新草稿");
      clickSave();
      await wait(() => status() === "保存失败，草稿已保留" && saveReady(), "保存失败提示");
      const failed = { input: inputs()[0], status: status(), text: text() };
      fields.value = [...fields.value, { key: "extra", label: "补充", required: true }];
      await wait(() => errorsShown().includes("补充不能为空"), "失败后提交标记仍显示新错误");
      clickReset();
      await wait(() => inputs()[0] === "已载入" && status() === "", "失败重置恢复初值并清提示");
      await tick(20);
      const reset = {
        inputs: inputs(),
        status: status(),
        errors: errorsShown(),
        text: text(),
        attempts: attempts.length,
      };
      fields.value = fields.value.filter((field) => field.key !== "extra");
      await tick();
      await wait(() => saveReady(), "重置后可再次保存");
      clickSave();
      await wait(() => status() === "已保存并回读", "重置后保存基线");
      const resaved = {
        attempts: attempts.map((item) => ({ ...item })),
        status: status(),
        inputs: inputs(),
      };
      unmount();
      out.resetAfterFailure = { failed, reset, resaved };
    }

    // 8) 成功回读后的重置：初值更新为回读结果，仅清除成功提示。
    {
      const fields = ref([{ key: "name", label: "项目名称", required: true }]);
      let stored = { name: "已载入" };
      const saves = [];
      let reads = 0;
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data, name: data.name + "·回读" };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, save, recordKey: "reset-ok" }),
      );
      await wait(() => inputs()[0] === "已载入" && saveReady(), "成功重置-初始载入");
      await fill(0, "新记录");
      clickSave();
      await wait(() => status() === "已保存并回读" && saveReady(), "保存成功回读");
      const saved = { input: inputs()[0], status: status(), reads };
      clickReset();
      await wait(() => status() === "", "成功重置清除提示");
      await tick(20);
      const reset = { input: inputs()[0], status: status(), text: text() };
      unmount();
      out.resetAfterSuccess = { saved, reset };
    }

    // 9) 保存超时后的重置：恢复初值与提交标记，但未确认写入的超时警告必须保留。
    {
      const fields = ref([{ key: "name", label: "项目名称", required: true }]);
      let stored = { name: "初值" };
      const saves = [];
      const gate = defer();
      let validations = 0;
      const read = async () => ({ ...stored });
      const validate = () => {
        validations++;
        return gate.promise;
      };
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "reset-timeout" }),
      );
      await wait(() => inputs()[0] === "初值" && saveReady(), "超时重置-初始载入");
      await fill(0, "超时草稿");
      clickSave();
      await wait(() => validations === 1, "超时重置-异步校验开始");
      await wait(() => status().includes("保存超时") && saveReady(), "保存超时提示", 11500);
      const timedOut = { input: inputs()[0], status: status(), saves: saves.slice() };
      fields.value = [...fields.value, { key: "extra", label: "补充", required: true }];
      await wait(() => errorsShown().includes("补充不能为空"), "超时后提交标记仍显示新错误");
      clickReset();
      await wait(() => inputs()[0] === "初值" && errorsShown().length === 0, "超时重置恢复初值");
      await tick(20);
      const reset = {
        inputs: inputs(),
        status: status(),
        errors: errorsShown(),
        text: text(),
      };
      gate.done("");
      await tick(60);
      const late = { saves: saves.slice(), status: status(), text: text() };
      unmount();
      out.resetAfterTimeout = { timedOut, reset, late };
    }

    // 10) 乱序：首轮校验超时后用户修改并再次保存；旧校验晚到不得覆盖新结果或重复写入。
    {
      const fields = ref([{ key: "x", label: "X" }]);
      const first = defer();
      const second = defer();
      const saves = [];
      let validations = 0;
      const read = async () => ({ x: "first" });
      const validate = () => (++validations === 1 ? first.promise : second.promise);
      const save = async (data) => {
        saves.push(data.x);
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save, recordKey: "out-of-order" }),
      );
      await wait(() => inputs()[0] === "first" && saveReady(), "乱序-初始载入");
      clickSave();
      await wait(() => validations === 1, "乱序-首轮校验开始");
      await wait(() => status().includes("保存超时") && saveReady(), "乱序-首轮保存超时", 11500);
      await fill(0, "second");
      clickSave();
      await wait(() => validations === 2, "乱序-第二轮校验开始");
      second.done("");
      await wait(() => status() === "已保存并回读", "乱序-第二轮保存回读");
      const afterSecond = {
        saves: saves.slice(),
        status: status(),
        text: text(),
        input: inputs()[0],
      };
      first.done("");
      await tick(80);
      const afterOld = {
        saves: saves.slice(),
        status: status(),
        text: text(),
        input: inputs()[0],
      };
      unmount();
      out.outOfOrderWrites = { afterSecond, afterOld };
    }

    // 11) recordKey 切换：旧校验失效，A 的挂起校验晚到不得写入，B 只保存一次。
    {
      const current = ref("A");
      const fields = ref([{ key: "x", label: "X" }]);
      const gates = { A: defer(), B: defer() };
      const reads = [];
      const saves = [];
      const validations = [];
      const read = async () => {
        reads.push(current.value);
        return { x: current.value + " data" };
      };
      const validate = () => {
        validations.push(current.value);
        return gates[current.value].promise;
      };
      const save = async (data) => {
        saves.push([current.value, data.x]);
      };
      const unmount = mount(() =>
        h(U.HnProForm, {
          fields: fields.value,
          read,
          validate,
          save,
          recordKey: current.value,
        }),
      );
      await wait(() => inputs()[0] === "A data" && saveReady(), "recordKey-A 载入");
      clickSave();
      await wait(() => validations.length === 1, "recordKey-A 校验开始");
      current.value = "B";
      await wait(() => inputs()[0] === "B data" && saveReady(), "recordKey-B 载入");
      clickSave();
      await wait(() => validations.length === 2, "recordKey-B 校验开始");
      gates.A.done("");
      await tick(60);
      const afterOld = {
        reads: reads.slice(),
        saves: saves.slice(),
        validations: validations.slice(),
        input: inputs()[0],
        status: status(),
      };
      gates.B.done("");
      await wait(() => status() === "已保存并回读", "recordKey-B 保存回读");
      const saved = {
        reads: reads.slice(),
        saves: saves.slice(),
        validations: validations.slice(),
        input: inputs()[0],
        status: status(),
      };
      unmount();
      out.recordKeySwitch = { afterOld, saved };
    }

    // 12) 同记录 recordKey 下回调替换：保留草稿、作废旧校验；重试只走新 save 一次。
    {
      const fields = ref([{ key: "x", label: "X" }]);
      const mode = ref("A");
      const gateA = defer();
      let reads = 0;
      const saves = [];
      let stored = { x: "ORIGINAL" };
      const read = async () => {
        reads++;
        return { ...stored };
      };
      const validateA = () => gateA.promise;
      const validateB = async () => "";
      const saveA = async (data) => {
        saves.push(["A", data.x]);
        stored = { ...data };
      };
      const saveB = async (data) => {
        saves.push(["B", data.x]);
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, {
          fields: fields.value,
          recordKey: "fixed",
          read,
          validate: mode.value === "A" ? validateA : validateB,
          save: mode.value === "A" ? saveA : saveB,
        }),
      );
      await wait(() => inputs()[0] === "ORIGINAL" && saveReady(), "回调切换-初始载入");
      await fill(0, "DRAFT");
      clickSave();
      await tick(20);
      mode.value = "B";
      await tick(40);
      const swapped = { input: inputs()[0], reads, status: status() };
      gateA.done("");
      await tick(60);
      const afterOld = {
        saves: saves.slice(),
        input: inputs()[0],
        reads,
        status: status(),
      };
      await wait(() => saveReady(), "回调切换后可重试");
      clickSave();
      await wait(() => status() === "已保存并回读", "回调切换后保存回读");
      const saved = {
        saves: saves.slice(),
        input: inputs()[0],
        reads,
        status: status(),
      };
      unmount();
      out.callbackSwap = { swapped, afterOld, saved };
    }

    // 13) 卸载时挂起的校验晚到不得保存。
    {
      const fields = ref([{ key: "x", label: "X" }]);
      const gate = defer();
      const saves = [];
      let validations = 0;
      const read = async () => ({ x: "old" });
      const validate = () => {
        validations++;
        return gate.promise;
      };
      const save = async (data) => {
        saves.push({ ...data });
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, validate, save }),
      );
      await wait(() => inputs()[0] === "old" && saveReady(), "卸载-初始载入");
      clickSave();
      await wait(() => validations === 1, "卸载-校验开始");
      unmount();
      gate.done("");
      await tick(60);
      out.unmount = { validations, saves: saves.slice() };
    }

    // 14) 输入边界：未失焦的 DOM 最新文本在点击保存时进入提交快照。
    {
      const fields = ref([{ key: "name", label: "项目名称", required: true }]);
      let stored = { name: "" };
      const saves = [];
      const read = async () => ({ ...stored });
      const save = async (data) => {
        saves.push({ ...data });
        stored = { ...data };
      };
      const unmount = mount(() =>
        h(U.HnProForm, { fields: fields.value, read, save, recordKey: "flush" }),
      );
      await wait(() => saveReady(), "输入同步-初始载入");
      // 只改 DOM 文本、不派发 input，模拟 uni H5 节流窗口内尚未回写模型；点击保存时 flush 必须纳入快照。
      qa("#app input")[0].value = "未失焦文本";
      await tick(5);
      clickSave();
      await wait(() => status() === "已保存并回读", "输入同步-保存回读");
      const saved = { saves: saves.map((item) => ({ ...item })), status: status(), inputs: inputs() };
      unmount();
      out.inputFlush = saved;
    }

    return out;
  });

  const r = result;
  {
    const s = r.asyncRequired;
    assert.deepEqual(s.whilePending.saves, [], "pending validation must not save");
    assert.deepEqual(s.whilePending.inputs, ["记录1", ""], "draft kept while pending");
    assert.ok(s.whilePending.errors.includes("负责人不能为空"), "new required error visible");
    assert.equal(s.blocked.saves.length, 0, "新规则不通过时 save 次数必须为 0");
    assert.match(s.blocked.status, /请补全后重试/, "blocked save must prompt retry");
    assert.ok(!s.blocked.text.includes("已保存"), "旧成功消息不得出现");
    assert.deepEqual(s.blocked.inputs, ["记录1", ""], "blocked save must keep draft");
    assert.equal(s.blocked.reads, 1, "blocked save must not read back");
    assert.deepEqual(s.saved.saves, [{ name: "记录1", owner: "张三" }], "补齐后 save 仅 1 次");
    assert.equal(s.saved.status, "已保存并回读", "补齐后照常回读");
    assert.deepEqual(s.saved.inputs, ["记录1", "张三"]);
    assert.equal(s.saved.reads, 2, "保存后回读一次");
    assert.equal(s.saved.validations, 2, "补齐后重新校验一次");
  }
  {
    const s = r.equivalentRebuild;
    assert.deepEqual(s.saves, [{ name: "记录1" }], "等价 fields 重建不得取消保存");
    assert.equal(s.status, "已保存并回读");
    assert.equal(s.reads, 2);
    assert.ok(!s.text.includes("校验规则已更新"), "等价重建不应提示规则变化");
  }
  {
    const s = r.inPlaceRequired;
    assert.equal(s.blocked.saves.length, 0, "原地改为必填后 save 次数必须为 0");
    assert.match(s.blocked.status, /请补全后重试/);
    assert.ok(s.blocked.errors.includes("项目名称不能为空"));
    assert.ok(!s.blocked.text.includes("已保存"));
    assert.deepEqual(s.blocked.inputs, [""], "草稿保留");
    assert.deepEqual(s.saved.saves, [{ name: "补齐名称" }]);
    assert.equal(s.saved.status, "已保存并回读");
  }
  {
    const s = r.removedRequired;
    assert.equal(s.blocked.saves.length, 0, "删除必填规则后旧操作必须取消");
    assert.match(s.blocked.status, /请重新保存/, "规则变化但新规则通过时提示重新保存");
    assert.ok(!s.blocked.text.includes("已保存"));
    assert.deepEqual(s.blocked.inputs, ["记录1"], "剩余字段草稿保留");
    assert.equal(s.saved.saves.length, 1, "重试后仅保存一次");
    assert.equal(s.saved.saves[0].name, "记录1");
    assert.equal(s.saved.status, "已保存并回读");
  }
  {
    const s = r.closureRecheck;
    assert.equal(s.blocked.saves.length, 0, "闭包规则在 save 前复核不通过时必须阻止保存");
    assert.match(s.blocked.status, /请补全后重试/);
    assert.ok(s.blocked.errors.includes("至少5个字符"), "当前规则错误可见");
    assert.ok(!s.blocked.text.includes("已保存"));
    assert.deepEqual(s.saved.saves, [{ name: "abcde" }]);
    assert.equal(s.saved.status, "已保存并回读");
  }
  {
    const s = r.hiddenRules;
    assert.deepEqual(s.saves, [{ name: "记录1" }], "仅隐藏条件字段变化不得取消保存");
    assert.equal(s.status, "已保存并回读");
    assert.equal(s.reads, 2);
  }
  {
    const s = r.resetAfterFailure;
    assert.equal(s.failed.input, "新草稿");
    assert.equal(s.failed.status, "保存失败，草稿已保留");
    assert.deepEqual(s.reset.inputs, ["已载入", ""], "失败重置恢复初值");
    assert.equal(s.reset.status, "", "失败重置清空旧提示");
    assert.deepEqual(s.reset.errors, [], "失败重置清除提交标记（隐藏错误）");
    assert.ok(!s.reset.text.includes("保存失败"), "重置后不得保留失败提示");
    assert.ok(!s.reset.text.includes("草稿已保留"), "重置后不得再称草稿已保留");
    assert.equal(s.reset.attempts, 1);
    assert.equal(s.resaved.attempts.length, 2);
    assert.deepEqual(s.resaved.attempts[1], { name: "已载入" }, "重置后保存基线");
    assert.equal(s.resaved.status, "已保存并回读");
  }
  {
    const s = r.resetAfterSuccess;
    assert.equal(s.saved.input, "新记录·回读");
    assert.equal(s.saved.status, "已保存并回读");
    assert.equal(s.saved.reads, 2);
    assert.equal(s.reset.input, "新记录·回读", "成功重置保留回读基线");
    assert.equal(s.reset.status, "", "成功重置清除成功提示");
    assert.ok(!s.reset.text.includes("已保存并回读"));
  }
  {
    const s = r.resetAfterTimeout;
    assert.equal(s.timedOut.input, "超时草稿", "超时后草稿保留");
    assert.equal(s.timedOut.status, "保存超时，结果待确认；草稿已保留");
    assert.deepEqual(s.timedOut.saves, []);
    assert.deepEqual(s.reset.inputs, ["初值", ""], "超时重置恢复初值");
    assert.equal(s.reset.status, "保存超时，结果待确认；草稿已保留", "超时警告不得被重置清除");
    assert.deepEqual(s.reset.errors, [], "超时重置清除提交标记");
    assert.deepEqual(s.late.saves, [], "超时后旧校验晚到不得保存");
    assert.equal(s.late.status, "保存超时，结果待确认；草稿已保留", "旧校验不得覆盖超时警告");
    assert.ok(!s.late.text.includes("已保存"));
  }
  {
    const s = r.outOfOrderWrites;
    assert.deepEqual(s.afterSecond.saves, ["second"], "第二轮保存仅一次");
    assert.equal(s.afterSecond.status, "已保存并回读");
    assert.ok(!s.afterSecond.text.includes("保存超时"), "新的成功结果替换旧超时提示");
    assert.deepEqual(s.afterOld.saves, ["second"], "首轮旧校验晚到不得再次保存");
    assert.equal(s.afterOld.status, "已保存并回读", "旧校验不得覆盖第二次成功消息");
    assert.ok(!s.afterOld.text.includes("保存超时"));
  }
  {
    const s = r.recordKeySwitch;
    assert.deepEqual(s.afterOld.reads, ["A", "B"]);
    assert.deepEqual(s.afterOld.saves, [], "切换记录后旧校验不得保存 A");
    assert.deepEqual(s.afterOld.validations, ["A", "B"]);
    assert.equal(s.afterOld.input, "B data");
    assert.equal(s.afterOld.status, "");
    assert.deepEqual(s.saved.reads, ["A", "B", "B"]);
    assert.deepEqual(s.saved.saves, [["B", "B data"]], "B 只保存一次");
    assert.equal(s.saved.input, "B data");
    assert.equal(s.saved.status, "已保存并回读");
  }
  {
    const s = r.callbackSwap;
    assert.equal(s.swapped.input, "DRAFT", "同记录回调切换保留草稿");
    assert.equal(s.swapped.reads, 1, "同记录回调切换不重读");
    assert.equal(s.swapped.status, "");
    assert.deepEqual(s.afterOld.saves, [], "旧回调的挂起校验不得保存");
    assert.equal(s.afterOld.input, "DRAFT");
    assert.equal(s.afterOld.reads, 1);
    assert.deepEqual(s.saved.saves, [["B", "DRAFT"]], "重试只走新 save 且仅一次");
    assert.equal(s.saved.input, "DRAFT");
    assert.equal(s.saved.status, "已保存并回读");
  }
  {
    assert.equal(r.unmount.validations, 1, "卸载后旧校验只启动一次");
    assert.deepEqual(r.unmount.saves, [], "卸载后旧校验晚到不得保存");
  }
  {
    assert.deepEqual(r.inputFlush.saves, [{ name: "未失焦文本" }]);
    assert.equal(r.inputFlush.status, "已保存并回读");
    assert.deepEqual(r.inputFlush.inputs, ["未失焦文本"]);
  }
  assert.deepEqual(errors, [], "page errors: " + errors.join(" | "));
  console.log(
    "Audit ProForm contract cases passed: dynamic rules, pre-save recheck, reset semantics, recordKey/context concurrency (" +
      pkgDir +
      ")",
  );
  await page.close();
} finally {
  await browser.close();
}
