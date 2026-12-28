// 独立审查 VUNO-COMP-002/004/005/006 组件回归：针对已安装的 @vunojs-ui/vue 包运行。
// 在 lab 目录执行：node tests/audit-components.mjs [labRoot]
// 仅在重装前做源码预验时可用 VUNO_UI_DIR 指向临时构建产物（默认读取 apps/vue/node_modules/@vunojs-ui/vue）。
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const lab = resolve(process.argv[2] || ".");
const req = createRequire(lab + "/package.json");
const { chromium } = req("playwright-core");
const installed = lab + "/apps/vue/node_modules/@vunojs-ui/vue";
const uiDir = process.env.VUNO_UI_DIR ? resolve(process.env.VUNO_UI_DIR) : installed;
const files = {
  "/vue": lab + "/node_modules/vue/dist/vue.esm-browser.prod.js",
  "/ui": uiDir + "/index.js",
  "/css": existsSync(uiDir + "/style.css") ? uiDir + "/style.css" : installed + "/style.css",
};
assert.ok(existsSync(files["/ui"]), "missing UI bundle: " + files["/ui"]);

const b = await chromium.launch({ channel: "chrome" });
try {
  const page = await b.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("https://fixture.invalid/**", (r) => {
    const k = new URL(r.request().url()).pathname;
    return files[k]
      ? r.fulfill({ path: files[k] })
      : r.fulfill({
          contentType: "text/html",
          body: '<link rel="stylesheet" href="/css"><script type="importmap">{"imports":{"vue":"/vue"}}</script><button id="outside">outside</button><div class="hx-root" id="app"></div>',
        });
  });
  await page.goto("https://fixture.invalid/");

  // ---------------------------------------------------------------------------
  // VUNO-COMP-002 · HnCascader
  // ---------------------------------------------------------------------------
  const cascader = await page.evaluate(async () => {
    const V = await import("/vue");
    const U = await import("/ui");
    const { h, ref, shallowRef, createApp } = V;
    const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));
    const q = (s) => document.querySelector(s);
    const options = () => [...document.querySelectorAll(".hx-option")].map((el) => el.textContent.trim());
    const defer = () => {
      let done;
      const promise = new Promise((r) => (done = r));
      return { promise, done };
    };
    function mount(render) {
      const app = createApp({ render });
      app.mount("#app");
      return () => app.unmount();
    }
    const out = {};

    // 点懒加载父项、等待期间换 load、新请求也挂起；旧响应晚到、新加载器返回子项，再选新叶子。
    {
      const gates = { old: defer(), fresh: defer() };
      const oldLoad = () => gates.old.promise;
      const newLoad = () => gates.fresh.promise;
      const loader = shallowRef(oldLoad);
      const model = ref([]);
      const events = [];
      // 报告条件：nodes 引用保持稳定（不随父级重渲染重建），否则会掩盖旧加载器竞态。
      const nodes = [
        { key: "A", label: "一级", lazy: true },
        { key: "B", label: "独立" },
      ];
      const drop = mount(() =>
        h("section", [
          h(U.HnCascader, {
            label: "地址",
            nodes,
            load: loader.value,
            modelValue: model.value,
            "onUpdate:modelValue": (v) => {
              events.push(v);
              model.value = v;
            },
          }),
        ]),
      );
      await tick();
      q(".hx-option").click(); // 旧加载器请求挂起
      await tick();
      loader.value = newLoad; // 父级重渲染更新 load
      await tick();
      q(".hx-option").click(); // 再次点 A，新加载器请求挂起
      await tick();
      const during = options();
      gates.old.done([{ key: "Z", label: "旧子节点" }]);
      await tick(50);
      const stale = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      gates.fresh.done([{ key: "B1", label: "新子节点" }]);
      await tick(50);
      const fresh = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      q(".hx-option").click(); // 新子节点：完整路径 [A, B1]
      await tick(50);
      const leaf = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      out.pick = { during, stale, fresh, leaf };
      drop();
      await tick();
    }

    // 报告原始复现：只点一次懒加载父项，等待期间换 load，旧请求返回子节点：不得上报 [A]。
    {
      const gate = defer();
      const loader = shallowRef(() => gate.promise);
      const model = ref([]);
      const events = [];
      const nodes = [
        { key: "A", label: "一级", lazy: true },
        { key: "B", label: "独立" },
      ];
      const drop = mount(() =>
        h("section", [
          h(U.HnCascader, {
            label: "地址",
            nodes,
            load: loader.value,
            modelValue: model.value,
            "onUpdate:modelValue": (v) => {
              events.push(v);
              model.value = v;
            },
          }),
        ]),
      );
      await tick();
      q(".hx-option").click(); // 旧加载器请求挂起
      await tick();
      loader.value = async () => [{ key: "B1", label: "新子节点" }];
      await tick();
      gate.done([{ key: "Z", label: "旧子节点" }]);
      await tick(60);
      const afterOld = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      q(".hx-option").click(); // 用新加载器重新点 A
      await tick(60);
      const afterRetry = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
      };
      q(".hx-option").click(); // 新子节点
      await tick(60);
      const afterLeaf = {
        events: events.slice(),
        model: model.value.slice(),
        text: q("section").innerText,
      };
      out.pickSingle = { afterOld, afterRetry, afterLeaf };
      drop();
      await tick();
    }

    // 新请求先返回、旧请求更晚返回：旧响应同样不得覆盖新子节点或触发更新。
    {
      const gates = { old: defer(), fresh: defer() };
      const oldLoad = () => gates.old.promise;
      const freshLoad = () => gates.fresh.promise;
      const loader = shallowRef(oldLoad);
      const model = ref([]);
      const events = [];
      const nodes = [{ key: "A", label: "一级", lazy: true }];
      const drop = mount(() =>
        h("section", [
          h(U.HnCascader, {
            label: "地址",
            nodes,
            load: loader.value,
            modelValue: model.value,
            "onUpdate:modelValue": (v) => {
              events.push(v);
              model.value = v;
            },
          }),
        ]),
      );
      await tick();
      q(".hx-option").click();
      await tick();
      loader.value = freshLoad;
      await tick();
      q(".hx-option").click();
      await tick();
      gates.fresh.done([{ key: "B1", label: "新子节点" }]);
      await tick(50);
      const afterFresh = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
      };
      gates.old.done([{ key: "Z", label: "旧子节点" }]);
      await tick(50);
      const afterLateOld = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      q(".hx-option").click();
      await tick(50);
      const leaf = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      out.pickLate = { afterFresh, afterLateOld, leaf };
      drop();
      await tick();
    }

    // 真实空子树：懒加载返回 []，父项仍应可选并只上报一次 [E]。
    {
      const model = ref([]);
      const events = [];
      const nodes = [{ key: "E", label: "空分支", lazy: true }];
      const drop = mount(() =>
        h("section", [
          h(U.HnCascader, {
            label: "地址",
            nodes,
            load: async () => [],
            modelValue: model.value,
            "onUpdate:modelValue": (v) => {
              events.push(v);
              model.value = v;
            },
          }),
        ]),
      );
      await tick();
      q(".hx-option").click();
      await tick(50);
      out.empty = {
        events: events.slice(),
        model: model.value.slice(),
        options: options(),
        text: q("section").innerText,
      };
      drop();
      await tick();
    }

    // 外部模型 ["A","B1"] 经懒加载解析；等待期间换 load，旧响应作废，新加载器重试后对齐层级。
    {
      const gates = { old: defer(), fresh: defer() };
      const oldLoad = () => gates.old.promise;
      const freshLoad = () => gates.fresh.promise;
      const loader = shallowRef(oldLoad);
      const model = ref(["A", "B1"]);
      const events = [];
      const nodes = [{ key: "A", label: "一级", lazy: true }];
      const drop = mount(() =>
        h("section", [
          h(U.HnCascader, {
            label: "地址",
            nodes,
            load: loader.value,
            modelValue: model.value,
            "onUpdate:modelValue": (v) => {
              events.push(v);
              model.value = v;
            },
          }),
        ]),
      );
      await tick(30); // sync 等待旧加载器
      loader.value = freshLoad;
      await tick(30); // 新同步等待新加载器
      gates.old.done([{ key: "Z", label: "旧子节点" }]);
      await tick(50);
      const stale = {
        events: events.slice(),
        model: model.value.slice(),
        text: q("section").innerText,
        options: options(),
      };
      gates.fresh.done([{ key: "B1", label: "新子节点" }]);
      await tick(50);
      const fresh = {
        events: events.slice(),
        model: model.value.slice(),
        text: q("section").innerText,
        options: options(),
      };
      out.sync = { stale, fresh };
      drop();
      await tick();
    }

    // 换 load 后按新加载器重解析：新数据无此路径时清空模型且只 emit 一次 []，不沿用旧响应。
    {
      const loader = shallowRef(async () => [{ key: "B1", label: "新子节点" }]);
      const model = ref(["A", "B1"]);
      const events = [];
      const nodes = [{ key: "A", label: "一级", lazy: true }];
      const drop = mount(() =>
        h("section", [
          h(U.HnCascader, {
            label: "地址",
            nodes,
            load: loader.value,
            modelValue: model.value,
            "onUpdate:modelValue": (v) => {
              events.push(v);
              model.value = v;
            },
          }),
        ]),
      );
      await tick(50);
      const before = {
        events: events.slice(),
        model: model.value.slice(),
        text: q("section").innerText,
      };
      loader.value = async () => [];
      await tick(80);
      const after = {
        events: events.slice(),
        model: model.value.slice(),
        text: q("section").innerText,
      };
      out.invalidate = { before, after };
      drop();
      await tick();
    }
    return out;
  });

  assert.deepEqual(
    cascader.pick.during,
    ["一级 · 加载中", "独立"],
    "Cascader: second click should start the new loader and show loading",
  );
  assert.deepEqual(cascader.pick.stale.events, [], "Cascader: stale response must not emit");
  assert.deepEqual(cascader.pick.stale.model, [], "Cascader: stale response must not change model");
  assert.deepEqual(
    cascader.pick.stale.options,
    ["一级 · 加载中", "独立"],
    "Cascader: stale children must not be loaded or reported as retry/leaf",
  );
  assert.ok(!cascader.pick.stale.text.includes("旧子节点"), "Cascader: stale child rendered");
  assert.deepEqual(cascader.pick.fresh.events, [], "Cascader: expanding a branch must not emit path");
  assert.deepEqual(cascader.pick.fresh.options, ["新子节点"], "Cascader: new loader children not rendered");
  assert.deepEqual(
    cascader.pick.leaf.events,
    [["A", "B1"]],
    "Cascader: selecting the new leaf must report the full path exactly once",
  );
  assert.deepEqual(cascader.pick.leaf.model, ["A", "B1"]);
  assert.ok(cascader.pick.leaf.text.includes("一级 / 新子节点"), "Cascader: labels not aligned");
  assert.deepEqual(cascader.pick.leaf.options, ["新子节点"]);
  assert.deepEqual(
    cascader.pickSingle.afterOld.events,
    [],
    "Cascader: old response after load swap must not emit parent as leaf",
  );
  assert.deepEqual(cascader.pickSingle.afterOld.model, [], "Cascader: old response changed model");
  assert.deepEqual(
    cascader.pickSingle.afterOld.options,
    ["一级", "独立"],
    "Cascader: old response must leave root options intact (no retry/leaf state)",
  );
  assert.ok(
    !cascader.pickSingle.afterOld.text.includes("旧子节点"),
    "Cascader: stale single-pick child rendered",
  );
  assert.deepEqual(cascader.pickSingle.afterRetry.events, [], "Cascader: retry expand must not emit");
  assert.deepEqual(cascader.pickSingle.afterRetry.options, ["新子节点"]);
  assert.deepEqual(
    cascader.pickSingle.afterLeaf.events,
    [["A", "B1"]],
    "Cascader: selecting new leaf after old response reports full path exactly once",
  );
  assert.ok(cascader.pickSingle.afterLeaf.text.includes("一级 / 新子节点"));
  assert.deepEqual(cascader.pickLate.afterFresh.events, [], "Cascader: new loader response must not emit");
  assert.deepEqual(cascader.pickLate.afterFresh.options, ["新子节点"], "Cascader: new loader children");
  assert.deepEqual(
    cascader.pickLate.afterLateOld.events,
    [],
    "Cascader: old response arriving after new must not emit",
  );
  assert.deepEqual(cascader.pickLate.afterLateOld.model, [], "Cascader: late old response changed model");
  assert.deepEqual(
    cascader.pickLate.afterLateOld.options,
    ["新子节点"],
    "Cascader: late old response must not overwrite new children",
  );
  assert.ok(
    !cascader.pickLate.afterLateOld.text.includes("旧子节点"),
    "Cascader: late old child rendered",
  );
  assert.deepEqual(
    cascader.pickLate.leaf.events,
    [["A", "B1"]],
    "Cascader: selecting new leaf after late old response reports full path once",
  );
  assert.ok(cascader.pickLate.leaf.text.includes("一级 / 新子节点"));
  assert.deepEqual(cascader.empty.events, [["E"]], "Cascader: real empty subtree must stay selectable once");
  assert.deepEqual(cascader.empty.model, ["E"]);
  assert.deepEqual(cascader.empty.options, ["空分支"]);
  assert.ok(cascader.empty.text.includes("地址 · 空分支"), "Cascader: empty subtree label missing");
  assert.deepEqual(cascader.sync.stale.events, [], "Cascader: sync stale response must not emit");
  assert.deepEqual(cascader.sync.stale.model, ["A", "B1"], "Cascader: sync stale response changed model");
  assert.deepEqual(cascader.sync.fresh.events, [], "Cascader: retried sync must not emit");
  assert.deepEqual(cascader.sync.fresh.model, ["A", "B1"]);
  assert.deepEqual(cascader.sync.fresh.options, ["新子节点"], "Cascader: retried sync path not aligned");
  assert.ok(
    cascader.sync.fresh.text.includes("一级 / 新子节点"),
    "Cascader: retried sync labels not aligned",
  );
  assert.deepEqual(cascader.invalidate.before.events, [], "Cascader: initial sync must not emit");
  assert.ok(
    cascader.invalidate.before.text.includes("一级 / 新子节点"),
    "Cascader: initial lazy sync labels",
  );
  assert.deepEqual(
    cascader.invalidate.after.events,
    [[]],
    "Cascader: invalid path after load change must clear once",
  );
  assert.deepEqual(cascader.invalidate.after.model, [], "Cascader: invalid path not cleared");
  assert.ok(
    !cascader.invalidate.after.text.includes("一级 / 新子节点"),
    "Cascader: stale label kept after load change",
  );
  console.log("VUNO-COMP-002 HnCascader passed");

  // ---------------------------------------------------------------------------
  // VUNO-COMP-004 · HnOtpInput
  // ---------------------------------------------------------------------------
  async function mountOtp(initial) {
    await page.evaluate(async (init) => {
      const V = await import("/vue");
      const U = await import("/ui");
      window.__otp = { state: V.reactive({ ...init }), completes: [], updates: [] };
      const { state, completes, updates } = window.__otp;
      const app = V.createApp({
        render: () =>
          V.h("div", [
            V.h(U.HnOtpInput, {
              label: "验证码",
              length: 4,
              modelValue: state.modelValue,
              numeric: state.numeric,
              "onUpdate:modelValue": (v) => {
                updates.push(v);
                state.modelValue = v;
              },
              onComplete: (v) => completes.push(v),
            }),
          ]),
      });
      app.mount("#app");
      window.__otp.drop = () => app.unmount();
    }, initial);
    await page.waitForSelector(".hx-otp-slot");
  }
  async function otpSnap() {
    return page.evaluate(() => {
      const slots = [...document.querySelectorAll(".hx-otp-slot")];
      return {
        model: window.__otp.state.modelValue,
        numeric: window.__otp.state.numeric,
        slots: slots.map((el) => el.value),
        completes: window.__otp.completes.slice(),
        updates: window.__otp.updates.slice(),
        active: slots.indexOf(document.activeElement),
      };
    });
  }
  async function dropOtp() {
    await page.evaluate(() => {
      if (window.__otp?.drop) window.__otp.drop();
      window.__otp = null;
      document.querySelector("#app").innerHTML = "";
    });
    await page.waitForTimeout(30);
  }
  const slots = page.locator(".hx-otp-slot");

  // 四位 1234：第二格退格保留后两格；再输入 5 得到 1534 / 1,5,3,4，complete 仅一次。
  await mountOtp({ modelValue: "1234", numeric: true });
  let otp = await otpSnap();
  assert.deepEqual(otp.slots, ["1", "2", "3", "4"], "OTP: initial slots");
  assert.equal(otp.model, "1234");
  assert.deepEqual(otp.completes, [], "OTP: initial external value must not emit complete");
  await slots.nth(1).focus();
  await page.keyboard.press("Backspace");
  await page.waitForTimeout(40);
  otp = await otpSnap();
  assert.equal(otp.model, "134", "OTP: middle backspace keeps compact external string");
  assert.deepEqual(otp.slots, ["1", "", "3", "4"], "OTP: middle backspace must preserve slot positions");
  assert.equal(otp.active, 1, "OTP: focus stays on the corrected slot after backspace");
  assert.deepEqual(otp.completes, [], "OTP: partial code must not complete");
  assert.deepEqual(otp.updates, ["134"]);
  await page.keyboard.press("5");
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "1534", "OTP: typing into the vacated slot gives 1534");
  assert.deepEqual(otp.slots, ["1", "5", "3", "4"], "OTP: slots must be 1/5/3/4");
  assert.deepEqual(otp.completes, ["1534"], "OTP: complete must fire exactly once");
  assert.deepEqual(otp.updates, ["134", "1534"]);
  assert.equal(otp.active, 2, "OTP: focus advances to the next slot after typing");
  await page.locator("#outside").focus();
  await page.waitForTimeout(70);
  otp = await otpSnap();
  assert.deepEqual(otp.completes, ["1534"], "OTP: complete must not repeat on blur");
  // 外部切到字母模型（numeric=false）保留 A12B；再切回 numeric=true 只清掉非法字符。
  await page.evaluate(() => {
    const st = window.__otp.state;
    st.numeric = false;
    st.modelValue = "A12B";
  });
  await page.waitForTimeout(40);
  otp = await otpSnap();
  assert.equal(otp.model, "A12B", "OTP: external alpha model kept");
  assert.deepEqual(otp.slots, ["A", "1", "2", "B"], "OTP: external alpha slots");
  assert.deepEqual(otp.updates, ["134", "1534"], "OTP: external sync must not emit");
  await page.evaluate(() => {
    window.__otp.state.numeric = true;
  });
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "12", "OTP: numeric switch flushes invalid chars as a string");
  assert.deepEqual(otp.slots, ["", "1", "2", ""], "OTP: numeric switch keeps valid slot positions");
  assert.deepEqual(otp.updates, ["134", "1534", "12"], "OTP: numeric switch emits once");
  assert.deepEqual(otp.completes, ["1534"], "OTP: sanitizing must not fire complete");
  await dropOtp();

  // 整段粘贴/多字符输入：填满四格并只完成一次。
  await mountOtp({ modelValue: "", numeric: true });
  await slots.nth(0).fill("987654");
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "9876", "OTP: multi-char paste keeps first four allowed chars");
  assert.deepEqual(otp.slots, ["9", "8", "7", "6"], "OTP: paste fills all slots");
  assert.deepEqual(otp.completes, ["9876"], "OTP: paste completes exactly once");
  assert.deepEqual(otp.updates, ["9876"]);
  await dropOtp();

  // 中间删除、跨格退格、补回空位后再次完成。
  await mountOtp({ modelValue: "1234", numeric: true });
  await slots.nth(2).focus();
  await page.keyboard.press("Backspace");
  await page.waitForTimeout(40);
  otp = await otpSnap();
  assert.equal(otp.model, "124", "OTP: deleting middle char keeps compact string");
  assert.deepEqual(otp.slots, ["1", "2", "", "4"], "OTP: deleting middle char preserves trailing slots");
  assert.equal(otp.active, 2, "OTP: focus stays on deleted slot");
  assert.deepEqual(otp.completes, []);
  await page.keyboard.press("Backspace");
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "14", "OTP: cross-cell backspace removes previous char");
  assert.deepEqual(otp.slots, ["1", "", "", "4"], "OTP: cross-cell backspace preserves positions");
  assert.equal(otp.active, 1, "OTP: cross-cell backspace moves focus left");
  assert.deepEqual(otp.updates, ["124", "14"]);
  await page.keyboard.press("9");
  await page.waitForTimeout(40);
  await page.keyboard.press("8");
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "1984", "OTP: refilling holes gives 1984");
  assert.deepEqual(otp.slots, ["1", "9", "8", "4"], "OTP: refilled slots");
  assert.deepEqual(otp.completes, ["1984"], "OTP: complete once after refill");
  assert.deepEqual(otp.updates, ["124", "14", "194", "1984"]);
  // 外部清空/外部赋值：重建槽位但不重复 complete、不回写宿主。
  await page.evaluate(() => {
    window.__otp.state.modelValue = "";
  });
  await page.waitForTimeout(40);
  otp = await otpSnap();
  assert.equal(otp.model, "", "OTP: external clear applied");
  assert.deepEqual(otp.slots, ["", "", "", ""], "OTP: external clear clears all slots");
  assert.deepEqual(otp.completes, ["1984"], "OTP: external clear must not fire complete");
  assert.deepEqual(otp.updates, ["124", "14", "194", "1984"], "OTP: external clear must not emit");
  await page.evaluate(() => {
    window.__otp.state.modelValue = "5678";
  });
  await page.waitForTimeout(40);
  otp = await otpSnap();
  assert.equal(otp.model, "5678");
  assert.deepEqual(otp.slots, ["5", "6", "7", "8"], "OTP: external value rebuilds slot layout");
  assert.deepEqual(otp.completes, ["1984"]);
  assert.deepEqual(otp.updates, ["124", "14", "194", "1984"]);
  await dropOtp();

  // numeric 切换：字母位清空但不移动其余槽位；补回空位后完成一次。
  await mountOtp({ modelValue: "", numeric: false });
  await slots.nth(0).fill("A1B2");
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "A1B2", "OTP: alphanumeric mode accepts letters");
  assert.deepEqual(otp.slots, ["A", "1", "B", "2"], "OTP: alphanumeric slots");
  assert.deepEqual(otp.completes, ["A1B2"], "OTP: alphanumeric paste completes once");
  await page.evaluate(() => {
    window.__otp.state.numeric = true;
  });
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "12", "OTP: numeric switch flushes letters");
  assert.deepEqual(otp.slots, ["", "1", "", "2"], "OTP: numeric switch keeps digits in place");
  assert.deepEqual(otp.updates, ["A1B2", "12"]);
  assert.deepEqual(otp.completes, ["A1B2"], "OTP: numeric switch must not complete");
  await slots.nth(0).focus();
  await page.keyboard.press("9");
  await page.waitForTimeout(40);
  await page.keyboard.press("8");
  await page.waitForTimeout(40);
  otp = await otpSnap();
  assert.equal(otp.model, "982", "OTP: typing into holes keeps compact order");
  assert.deepEqual(otp.slots, ["9", "8", "", "2"], "OTP: typed into first two holes");
  await page.keyboard.press("7");
  await page.waitForTimeout(50);
  otp = await otpSnap();
  assert.equal(otp.model, "9872", "OTP: corrected code after numeric switch");
  assert.deepEqual(otp.slots, ["9", "8", "7", "2"], "OTP: corrected slots");
  assert.deepEqual(otp.completes, ["A1B2", "9872"], "OTP: complete once for corrected code");
  assert.deepEqual(otp.updates, ["A1B2", "12", "912", "982", "9872"]);
  await dropOtp();
  console.log("VUNO-COMP-004 HnOtpInput passed");

  // ---------------------------------------------------------------------------
  // VUNO-COMP-005 · HnVirtualList
  // ---------------------------------------------------------------------------
  const virtual = await page.evaluate(async () => {
    const V = await import("/vue");
    const U = await import("/ui");
    const { h, reactive, createApp } = V;
    const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));
    const makeItems = (n, prefix = "项目") =>
      Array.from({ length: n }, (_, i) => ({ key: prefix + i, label: prefix + " " + (i + 1) }));
    const out = {};
    async function scenario(initial) {
      const state = reactive({
        items: initial.items,
        more: initial.more,
        height: initial.height ?? 240,
      });
      const calls = [];
      const app = createApp({
        render: () =>
          h("div", [
            h(U.HnVirtualList, {
              items: state.items,
              more: state.more,
              height: state.height,
              onMore: () => calls.push(state.items.length),
            }),
          ]),
      });
      app.mount("#app");
      await tick(80);
      return {
        state,
        calls,
        snap: () => ({ calls: calls.slice(), items: state.items.length, more: state.more }),
        drop: () => app.unmount(),
      };
    }

    // 空列表：挂载即可补拉一次；空响应/同条数替换不自循环；数据未变时重开 more 不重复；
    // 条数增长（即使 more 关闭期间）后仍会继续补拉。
    {
      const s = await scenario({ items: [], more: true });
      out.emptyMount = s.snap();
      s.state.items = [];
      await tick(100);
      out.emptySame0 = s.snap();
      s.state.items = [];
      await tick(100);
      out.emptySame0b = s.snap();
      s.state.items = makeItems(1);
      await tick(100);
      out.emptyGrow1 = s.snap();
      s.state.items = makeItems(2);
      await tick(100);
      out.emptyGrow2 = s.snap();
      s.state.items = makeItems(2, "替换");
      await tick(130);
      out.emptySameCount = s.snap();
      s.state.more = false;
      await tick(40);
      s.state.more = true;
      await tick(100);
      out.emptyReopen = s.snap();
      s.state.more = false;
      await tick(40);
      s.state.items = makeItems(3);
      await tick(100);
      out.emptyGrowWhileOff = s.snap();
      s.state.more = true;
      await tick(100);
      out.emptyGrowThenOn = s.snap();
      s.drop();
      await tick(40);
    }

    // 短列表初始 more=false：挂载不拉；more 上升沿补拉一次；同条数替换不重拉；
    // 数据未变时 more 关闭再打开不重复；原地 push 增长后仍短则再补拉。
    {
      const s = await scenario({ items: makeItems(1), more: false });
      out.shortMount = s.snap();
      s.state.more = true;
      await tick(100);
      out.shortOpen = s.snap();
      await tick(180);
      out.shortIdle = s.snap();
      s.state.items = makeItems(1, "替换");
      await tick(130);
      out.shortSameCount = s.snap();
      s.state.more = false;
      await tick(40);
      s.state.more = true;
      await tick(100);
      out.shortReopen = s.snap();
      s.state.items.push({ key: "pushed", label: "追加" }); // 原地 push 也按数据修订去重并继续补拉
      await tick(100);
      out.shortPush = s.snap();
      s.drop();
      await tick(40);
    }

    // 完整列表：不拉；more 上升沿仍不拉；容器变高到不足一屏时补拉一次；同数据再变高不重复。
    {
      const s = await scenario({ items: makeItems(8), more: false, height: 240 });
      out.fullMount = s.snap();
      s.state.more = true;
      await tick(100);
      out.fullOpen = s.snap();
      s.state.height = 400;
      await tick(140);
      out.fullTaller = s.snap();
      s.state.more = false;
      await tick(40);
      s.state.more = true;
      await tick(100);
      out.fullReopen = s.snap();
      s.state.height = 240;
      await tick(140);
      out.fullShorter = s.snap();
      s.state.height = 400;
      await tick(140);
      out.fullTallerAgain = s.snap();
      s.state.items = makeItems(9);
      await tick(140);
      out.fullGrowShort = s.snap();
      s.drop();
      await tick(40);
    }

    // 容器实际高度变化（非 height 属性）经 ResizeObserver 触发补拉一次。
    {
      const s = await scenario({ items: makeItems(6), more: true, height: 240 });
      out.resizeMount = s.snap();
      const el = document.querySelector(".hx-window");
      el.style.height = "400px";
      await tick(180);
      out.resizeTaller = s.snap();
      el.style.height = "240px";
      await tick(160);
      out.resizeBack = s.snap();
      s.drop();
      await tick(40);
    }

    // 完整列表触底加载：同条数结果后可离开底部再触底重试。
    {
      const s = await scenario({ items: makeItems(10), more: true, height: 240 });
      const el = document.querySelector(".hx-window");
      const toBottom = async () => {
        el.scrollTop = el.scrollHeight;
        el.dispatchEvent(new Event("scroll"));
        await tick(80);
      };
      const toTop = async () => {
        el.scrollTop = 0;
        el.dispatchEvent(new Event("scroll"));
        await tick(80);
      };
      out.scrollMount = s.snap();
      await toBottom();
      out.scrollFirst = s.snap();
      s.state.items = makeItems(10, "替换");
      await tick(120);
      out.scrollSameCount = s.snap();
      await toBottom();
      await tick(100);
      out.scrollSameBottom = s.snap();
      await toTop();
      await toBottom();
      out.scrollRetry = s.snap();
      s.drop();
      await tick(40);
    }

    // 宿主加载中关闭 more、响应后重开：同条数响应不得递归补拉（防止请求期间反复开启造成递归）。
    {
      const state = reactive({ items: makeItems(1), more: true });
      let calls = 0;
      const app = createApp({
        render: () =>
          h("div", [
            h(U.HnVirtualList, {
              items: state.items,
              more: state.more,
              height: 240,
              onMore: async () => {
                calls++;
                state.more = false;
                await tick(30);
                state.items = makeItems(1, "同条数" + calls);
                state.more = true;
              },
            }),
          ]),
      });
      app.mount("#app");
      await tick(320);
      out.reopenSameCount = { calls };
      app.unmount();
      await tick(40);
    }

    // 同一宿主模式但每页都增长且仍不足一屏：逐页补拉到填满即停。
    {
      const state = reactive({ items: makeItems(1), more: true });
      let calls = 0;
      const app = createApp({
        render: () =>
          h("div", [
            h(U.HnVirtualList, {
              items: state.items,
              more: state.more,
              height: 240,
              onMore: async () => {
                calls++;
                state.more = false;
                await tick(30);
                state.items = makeItems(Math.min(6, state.items.length + 1), "增长" + calls);
                state.more = true;
              },
            }),
          ]),
      });
      app.mount("#app");
      await tick(520);
      out.reopenGrow = { calls, items: state.items.length };
      app.unmount();
      await tick(40);
    }
    return out;
  });

  const vlCounts = (name, count) =>
    assert.equal(virtual[name].calls.length, count, "VirtualList: " + name + " emits");
  vlCounts("emptyMount", 1);
  vlCounts("emptySame0", 1);
  vlCounts("emptySame0b", 1);
  vlCounts("emptyGrow1", 2);
  vlCounts("emptyGrow2", 3);
  vlCounts("emptySameCount", 3);
  // 数据修订未变时重开 more 不重复补拉（无数据变化不自旋）；条数增长后重开才再次补拉。
  vlCounts("emptyReopen", 3);
  vlCounts("emptyGrowWhileOff", 3);
  vlCounts("emptyGrowThenOn", 4);
  assert.equal(virtual.emptyGrowThenOn.items, 3);
  assert.deepEqual(virtual.emptyGrow2.calls, [0, 1, 2], "VirtualList: empty list growth sequence");
  vlCounts("shortMount", 0);
  vlCounts("shortOpen", 1);
  vlCounts("shortIdle", 1);
  vlCounts("shortSameCount", 1);
  vlCounts("shortReopen", 1);
  vlCounts("shortPush", 2);
  vlCounts("fullMount", 0);
  vlCounts("fullOpen", 0);
  vlCounts("fullTaller", 1);
  vlCounts("fullReopen", 1);
  vlCounts("fullShorter", 1);
  vlCounts("fullTallerAgain", 1);
  vlCounts("fullGrowShort", 2);
  vlCounts("resizeMount", 0);
  vlCounts("resizeTaller", 1);
  vlCounts("resizeBack", 1);
  vlCounts("scrollMount", 0);
  vlCounts("scrollFirst", 1);
  vlCounts("scrollSameCount", 1);
  // 同条数替换本身不触发滚动/补拉；数据更新后再次触底可重试，离开底部再触底同样可重试。
  vlCounts("scrollSameBottom", 2);
  vlCounts("scrollRetry", 3);
  assert.equal(
    virtual.reopenSameCount.calls,
    1,
    "VirtualList: same-count response with more reopened must not recurse",
  );
  assert.equal(
    virtual.reopenGrow.calls,
    5,
    "VirtualList: growth chain pulls page by page until the list fills the viewport",
  );
  assert.equal(virtual.reopenGrow.items, 6, "VirtualList: growth chain stopped at 6 items");
  console.log("VUNO-COMP-005 HnVirtualList passed");

  // ---------------------------------------------------------------------------
  // VUNO-COMP-006 · HnTree
  // ---------------------------------------------------------------------------
  async function mountTree(nodes, model = [], lazyMode = false) {
    await page.evaluate(
      async ({ nodes, model, lazyMode }) => {
        const V = await import("/vue");
        const U = await import("/ui");
        window.__tree = { model: V.ref(model), updates: [], loads: 0 };
        const { model: modelRef, updates } = window.__tree;
        const load = lazyMode
          ? async () => {
              window.__tree.loads++;
              if (window.__tree.loads === 1) throw new Error("模拟加载失败");
              return [{ key: "c1", label: "子一" }];
            }
          : undefined;
        const treeProps = () => {
          const value = {
            nodes,
            modelValue: modelRef.value,
            "onUpdate:modelValue": (v) => {
              updates.push(v);
              modelRef.value = v;
            },
          };
          if (load) value.load = load;
          return value;
        };
        const app = V.createApp({
          render: () => V.h("div", [V.h(U.HnTree, treeProps())]),
        });
        app.mount("#app");
        window.__tree.drop = () => app.unmount();
      },
      { nodes, model, lazyMode },
    );
    await page.waitForSelector('[role="treeitem"]');
  }
  async function treeSnap() {
    return page.evaluate(() => {
      const rows = [...document.querySelectorAll(".hx-tree-row")];
      const itemText = (el) => el.innerText.replace(/\s+/g, " ").trim();
      return {
        items: [...document.querySelectorAll('[role="treeitem"]')].map((el) => ({
          text: itemText(el),
          expanded: el.hasAttribute("aria-expanded") ? el.getAttribute("aria-expanded") : null,
          checked: el.getAttribute("aria-checked"),
          active: el === document.activeElement,
          tabIndex: el.tabIndex,
        })),
        buttons: rows.map((row) => {
          const el = row.querySelector('button[aria-hidden="true"]');
          return el
            ? {
                text: itemText(el),
                hidden: el.getAttribute("aria-hidden"),
                tabindex: el.getAttribute("tabindex"),
                expanded: el.getAttribute("aria-expanded"),
                active: el === document.activeElement,
              }
            : null;
        }),
        activeRole: document.activeElement?.getAttribute("role") ?? null,
        activeText:
          document.activeElement?.getAttribute("role") === "treeitem"
            ? itemText(document.activeElement)
            : "",
        model: window.__tree.model.value.slice(),
        updates: window.__tree.updates.slice(),
        loads: window.__tree.loads,
      };
    });
  }
  async function dropTree() {
    await page.evaluate(() => {
      if (window.__tree?.drop) window.__tree.drop();
      window.__tree = null;
      document.querySelector("#app").innerHTML = "";
    });
    await page.waitForTimeout(30);
  }
  const treeitem = page.locator('[role="treeitem"]');
  const expandButton = page.locator('.hx-tree-row button[aria-hidden="true"]');

  // 展开/折叠：分支 treeitem 报告 aria-expanded，叶子省略；隐藏展开按钮保持 aria-hidden/tabindex=-1。
  await mountTree([
    {
      key: "design",
      label: "设计",
      children: [
        { key: "visual", label: "视觉" },
        { key: "interaction", label: "交互" },
      ],
    },
    { key: "docs", label: "文档" },
  ]);
  let tree = await treeSnap();
  assert.deepEqual(tree.items.map((i) => i.text), ["设计", "文档"], "Tree: initial rows");
  assert.equal(tree.items[0].expanded, "false", "Tree: collapsed branch aria-expanded=false");
  assert.equal(tree.items[1].expanded, null, "Tree: leaf must omit aria-expanded");
  assert.equal(tree.buttons[0].hidden, "true", "Tree: expand button aria-hidden");
  assert.equal(tree.buttons[0].tabindex, "-1", "Tree: expand button tabindex=-1");
  assert.equal(tree.buttons[0].expanded, "false", "Tree: hidden button expanded state");
  assert.equal(tree.buttons[1], null, "Tree: leaf must not have an expand button");
  assert.deepEqual(tree.items.map((i) => i.tabIndex), [0, 0], "Tree: treeitems stay tabbable");
  await treeitem.filter({ hasText: "设计" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(70);
  tree = await treeSnap();
  assert.deepEqual(
    tree.items.map((i) => i.text),
    ["设计", "视觉", "交互", "文档"],
    "Tree: ArrowRight expands children",
  );
  assert.equal(tree.items[0].expanded, "true", "Tree: expanded branch aria-expanded=true");
  assert.equal(tree.items[0].active, true, "Tree: ArrowRight keeps focus on branch treeitem");
  assert.equal(tree.items[1].expanded, null, "Tree: child leaf omits aria-expanded");
  assert.equal(tree.items[2].expanded, null, "Tree: child leaf omits aria-expanded");
  assert.equal(tree.buttons[0].hidden, "true", "Tree: expand button stays aria-hidden after expand");
  assert.equal(tree.buttons[0].tabindex, "-1", "Tree: expand button stays tabindex=-1 after expand");
  assert.equal(tree.buttons[0].expanded, "true");
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(70);
  tree = await treeSnap();
  assert.deepEqual(tree.items.map((i) => i.text), ["设计", "文档"], "Tree: ArrowLeft collapses");
  assert.equal(tree.items[0].expanded, "false", "Tree: collapsed again aria-expanded=false");
  assert.equal(tree.items[0].active, true, "Tree: ArrowLeft keeps focus on branch treeitem");
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(40);
  tree = await treeSnap();
  assert.equal(tree.items[1].active, true, "Tree: ArrowDown moves focus to leaf");
  assert.equal(tree.items[1].expanded, null, "Tree: focused leaf still omits aria-expanded");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(70);
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(40);
  tree = await treeSnap();
  assert.equal(tree.activeText, "视觉", "Tree: focus moves to expanded child");
  assert.equal(tree.items.find((i) => i.text === "视觉").expanded, null);
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(60);
  tree = await treeSnap();
  assert.equal(tree.activeText, "视觉", "Tree: ArrowLeft on leaf keeps focus");
  assert.equal(tree.items.length, 4, "Tree: ArrowLeft on leaf does not collapse parent");

  // 鼠标点击隐藏展开按钮：状态更新且焦点回到同行 treeitem。
  await expandButton.first().click();
  await page.waitForTimeout(80);
  tree = await treeSnap();
  assert.deepEqual(tree.items.map((i) => i.text), ["设计", "文档"], "Tree: mouse collapse");
  assert.equal(tree.items[0].expanded, "false", "Tree: mouse collapse aria-expanded=false");
  assert.equal(tree.items[0].active, true, "Tree: mouse expand-button click returns focus to treeitem");
  assert.equal(tree.buttons[0].active, false, "Tree: focus must not stay on aria-hidden button");
  assert.equal(tree.buttons[0].hidden, "true");
  assert.equal(tree.buttons[0].tabindex, "-1");
  await expandButton.first().click();
  await page.waitForTimeout(80);
  tree = await treeSnap();
  assert.deepEqual(
    tree.items.map((i) => i.text),
    ["设计", "视觉", "交互", "文档"],
    "Tree: mouse expand",
  );
  assert.equal(tree.items[0].expanded, "true", "Tree: mouse expand aria-expanded=true");
  assert.equal(tree.items[0].active, true, "Tree: focus on branch treeitem after mouse expand");

  // 鼠标点击 treeitem：选择与焦点正常，展开状态不被标签点击改变；叶子仍无 aria-expanded。
  await treeitem.filter({ hasText: "视觉" }).click();
  await page.waitForTimeout(50);
  tree = await treeSnap();
  let visual = tree.items.find((i) => i.text.includes("视觉"));
  let design = tree.items.find((i) => i.text.includes("设计"));
  assert.equal(visual.active, true, "Tree: mouse selection keeps focus on leaf treeitem");
  assert.equal(visual.checked, "true", "Tree: leaf selected");
  assert.equal(visual.expanded, null, "Tree: selected leaf still omits aria-expanded");
  assert.equal(design.checked, "mixed", "Tree: branch reports mixed selection");
  assert.equal(design.expanded, "true", "Tree: branch expansion unaffected by leaf click");
  await treeitem.filter({ hasText: "设计" }).click();
  await page.waitForTimeout(50);
  tree = await treeSnap();
  design = tree.items.find((i) => i.text.includes("设计"));
  assert.equal(design.checked, "true", "Tree: branch click selects all leaves");
  assert.equal(design.expanded, "true", "Tree: branch label click does not collapse branch");
  assert.equal(design.active, true, "Tree: branch click keeps focus on treeitem");
  assert.equal(tree.items.length, 4);
  await dropTree();

  // 懒加载失败：treeitem 报告折叠、按钮变为重试、焦点留在 treeitem；再次 ArrowRight 重试成功后展开。
  await mountTree([{ key: "L", label: "懒分支", lazy: true }], [], true);
  tree = await treeSnap();
  assert.equal(tree.items[0].expanded, "false", "Tree: lazy branch starts collapsed");
  assert.equal(tree.buttons[0].text, "展开");
  await treeitem.first().focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(100);
  tree = await treeSnap();
  assert.equal(tree.loads, 1, "Tree: lazy loader called once");
  assert.equal(tree.items.length, 1, "Tree: failed lazy load adds no children");
  assert.equal(tree.items[0].expanded, "false", "Tree: failed lazy load keeps aria-expanded=false");
  assert.equal(tree.items[0].active, true, "Tree: focus stays on treeitem after lazy failure");
  assert.equal(tree.buttons[0].text, "重试", "Tree: failed lazy load shows retry");
  assert.equal(tree.buttons[0].hidden, "true");
  assert.equal(tree.buttons[0].tabindex, "-1");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(100);
  tree = await treeSnap();
  assert.equal(tree.loads, 2, "Tree: ArrowRight retries lazy loader");
  assert.equal(tree.items.length, 2, "Tree: retry renders child");
  assert.equal(tree.items[0].expanded, "true", "Tree: retry expands branch");
  assert.equal(tree.items[0].active, true, "Tree: focus stays on treeitem after retry expand");
  assert.equal(tree.items[1].expanded, null, "Tree: lazy child leaf omits aria-expanded");
  assert.equal(tree.buttons[0].text, "收起");
  assert.equal(tree.buttons[0].expanded, "true");
  assert.equal(tree.buttons[0].hidden, "true");
  assert.equal(tree.buttons[0].tabindex, "-1");
  await expandButton.first().click();
  await page.waitForTimeout(80);
  tree = await treeSnap();
  assert.equal(tree.items.length, 1, "Tree: mouse collapse after lazy load");
  assert.equal(tree.items[0].expanded, "false", "Tree: collapsed lazy branch aria-expanded=false");
  assert.equal(tree.items[0].active, true, "Tree: mouse collapse returns focus to treeitem");
  assert.equal(tree.buttons[0].text, "展开");
  assert.equal(tree.buttons[0].hidden, "true");
  assert.equal(tree.buttons[0].tabindex, "-1");
  await dropTree();
  console.log("VUNO-COMP-006 HnTree passed");

  assert.deepEqual(errors, [], "page errors: " + errors.join(" | "));
  console.log("Audit component regression passed: Cascader, OtpInput, VirtualList, Tree");
  await page.close();
} finally {
  await b.close();
}
