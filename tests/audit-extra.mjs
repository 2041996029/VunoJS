import { createRequire } from "node:module";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const lab = resolve(".");
const req = createRequire(lab + "/package.json");
const { chromium } = req("playwright-core");
const b = await chromium.launch({ channel: "chrome" });
try {
  const page = await b.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const files = {
    "/vue": lab + "/node_modules/vue/dist/vue.esm-browser.prod.js",
    "/ui": lab + "/apps/vue/node_modules/@vunojs-ui/vue/index.js",
    "/css": lab + "/apps/vue/node_modules/@vunojs-ui/vue/style.css",
  };
  await page.route("https://fixture.invalid/**", (r) => {
    const k = new URL(r.request().url()).pathname;
    return files[k]
      ? r.fulfill({ path: files[k] })
      : r.fulfill({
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
    const tick = (ms = 5) => new Promise((r) => setTimeout(r, ms));
    const defer = () => {
      let done;
      const promise = new Promise((r) => (done = r));
      return { promise, done };
    };
    const out = {};
    function mount(render) {
      const app = createApp({ render });
      app.mount("#app");
      return () => app.unmount();
    }

    // F01 explicit recordKey with stable callbacks: B reloads, old validate cannot save A/B mix.
    {
      const current = ref("A");
      const gate = defer();
      const reads = [];
      const sent = [];
      let comp;
      const read = async () => (reads.push(current.value), { x: current.value + " data" });
      const validate = () => (current.value === "A" ? gate.promise : Promise.resolve(""));
      const save = async (v) => sent.push([current.value, v.x]);
      const drop = mount(() =>
        h(U.HnProForm, {
          ref: (el) => (comp = el),
          fields: [{ key: "x", label: "X" }],
          recordKey: current.value,
          read,
          validate,
          save,
        }),
      );
      await tick();
      q(".hx-primary").click();
      await tick();
      current.value = "B";
      await tick(30);
      out.f01 = {
        reads,
        text: q("input").value,
        sent,
        message: q('[role="status"]')?.textContent || "",
      };
      gate.done("");
      await tick(30);
      out.f01.sentAfter = sent;
      drop();
    }

    // F05 only source change (dataSourceKey, stable request closure), only size change, late old result.
    {
      const source = ref("A");
      const key = ref("A");
      const size = ref(2);
      const calls = [];
      const batch = [];
      let comp;
      const request = async ({ page, size: n }) => {
        calls.push([source.value, page, n]);
        return {
          total: 4,
          rows: Array.from({ length: n }, (_, i) => ({ id: source.value + i })),
        };
      };
      const drop = mount(() =>
        h(U.HnProTable, {
          ref: (el) => (comp = el),
          label: "x",
          columns: [{ key: "id", label: "ID" }],
          dataSourceKey: key.value,
          pageSize: size.value,
          request,
          onBatch: (x) => batch.push(x),
        }),
      );
      await tick();
      q(".hx-pick").click();
      await tick();
      key.value = "B";
      source.value = "B";
      await tick(30);
      const afterSource = { calls: calls.slice(), rows: [...document.querySelectorAll(".hx-pick")].length, disabled: q(".hx-space button:nth-child(2)").disabled };
      batch.length = 0;
      q(".hx-space button:nth-child(2)").click();
      size.value = 1;
      await tick(30);
      out.f05 = {
        afterSource,
        afterSize: { calls: calls.slice(), rows: [...document.querySelectorAll(".hx-pick")].length },
        batch,
        canRefresh: typeof comp.refresh === "function",
      };
      drop();
    }
    {
      const gates = {};
      const source = ref("A");
      const calls = [];
      const request = async ({ page, size }) => {
        calls.push(source.value);
        if (source.value === "A") return gates.A.promise;
        return { total: 2, rows: [{ id: "B0" }, { id: "B1" }] };
      };
      gates.A = defer();
      const key = ref("A");
      const drop = mount(() =>
        h(U.HnProTable, { label: "x", columns: [{ key: "id", label: "ID" }], dataSourceKey: key.value, request }),
      );
      await tick();
      key.value = "B";
      source.value = "B";
      await tick(30);
      gates.A.done({ total: 2, rows: [{ id: "A0" }, { id: "A1" }] });
      await tick(30);
      out.f05late = { calls, rows: [...document.querySelectorAll(".hx-pick")].length, text: q("#app").innerText.substr(0, 120) };
      drop();
    }

    // F06 clear/unmount/external model switch while lazy load is pending.
    for (const mode of ["clear", "external", "unmount"]) {
      const gate = defer();
      const changes = [];
      const model = ref([]);
      let drop;
      const load = () => gate.promise;
      drop = mount(() =>
        h(U.HnCascader, {
          modelValue: model.value,
          nodes: [
            { key: "a", label: "A", lazy: true },
            { key: "b", label: "B" },
          ],
          label: "test",
          load,
          "onUpdate:modelValue": (x) => {
            changes.push(x);
            model.value = x;
          },
        }),
      );
      await tick();
      q(".hx-option").click();
      await tick();
      if (mode === "clear") q(".hx-space button").click();
      if (mode === "external") model.value = ["b"];
      if (mode === "unmount") drop();
      await tick();
      gate.done([]);
      await tick(20);
      out["f06-" + mode] = { changes, model: model.value, options: document.querySelectorAll(".hx-option").length };
      if (mode !== "unmount") drop();
    }

    // F07 model two-way normalization after leaf becomes a branch; mixed state uses same leaf index.
    {
      const tree = ref([{ key: "p", label: "P" }]);
      const model = ref(["p"]);
      const drop = mount(() =>
        h(U.HnTree, {
          nodes: tree.value,
          modelValue: model.value,
          "onUpdate:modelValue": (v) => (model.value = v),
        }),
      );
      await tick();
      tree.value[0].children = [{ key: "c1", label: "C1" }, { key: "c2", label: "C2" }];
      await nextTick();
      await tick();
      const normalized = { model: model.value.slice(), checked: q("[role=treeitem]").getAttribute("aria-checked") };
      model.value = ["c1"];
      await tick();
      const mixed = q("[role=treeitem]").getAttribute("aria-checked");
      drop();
      out.f07 = { normalized, mixed };
    }

    // F14 validity event + exposed validate() with model still holding the last valid number.
    {
      let comp;
      const model = ref(520);
      const validity = [];
      const drop = mount(() =>
        h(U.HnInputNumber, {
          ref: (el) => (comp = el),
          label: "num",
          modelValue: model.value,
          "onUpdate:modelValue": (v) => (model.value = v),
          onValidity: (ok) => validity.push(ok),
        }),
      );
      await tick();
      const input = q("input.hx-num");
      input.value = "abc";
      input.dispatchEvent(new Event("input"));
      await tick();
      const before = { validity: validity.slice(), model: model.value, hasValidate: typeof comp?.validate };
      const valid = comp.validate();
      const after = { valid, validity: validity.slice(), model: model.value, error: q(".hx-error")?.textContent };
      drop();
      out.f14 = { before, after };
    }

    // F07/F15 correctness after leaf-index cache: disabled excluded, mixed, lazy children selected.
    {
      const gate = defer();
      const nodes = ref([
        {
          key: "p",
          label: "P",
          children: [
            { key: "a", label: "A", disabled: true },
            { key: "b", label: "B" },
            { key: "c", label: "C" },
          ],
        },
        { key: "l", label: "L", lazy: true },
      ]);
      const model = ref(["b"]);
      const drop = mount(() =>
        h(U.HnTree, {
          nodes: nodes.value,
          modelValue: model.value,
          load: () => gate.promise,
          "onUpdate:modelValue": (v) => (model.value = v),
        }),
      );
      await tick();
      const row = (text) =>
        [...document.querySelectorAll(".hx-tree-row")].find((el) => el.textContent.includes(text));
      const mixed = row("P").querySelector("[role=treeitem]").getAttribute("aria-checked");
      row("P").querySelector("[role=treeitem]").click();
      await tick();
      const all = {
        mixed,
        checked: row("P").querySelector("[role=treeitem]").getAttribute("aria-checked"),
        model: model.value.slice(),
      };
      row("L").querySelector("button").click();
      await tick();
      gate.done([
        { key: "d", label: "D" },
        { key: "e", label: "E" },
      ]);
      await tick(20);
      const lazyText = [...document.querySelectorAll(".hx-tree-row")].map((el) => el.textContent.trim());
      row("L").querySelector("[role=treeitem]").click();
      await tick();
      out.f15 = { all, lazyText, model: model.value.slice() };
      drop();
    }

    // V02: explicit recordKey + same-record save callback replacement must preserve the draft
    // and only one read; explicit refresh() is the way to reload intentionally.
    {
      const count = ref(0);
      let reads = 0;
      let comp;
      const read = async () => {
        reads++;
        return { x: "ORIGINAL" };
      };
      const saveA = async () => {};
      const saveB = async () => {};
      const drop = mount(() =>
        h("div", [
          String(count.value),
          h(U.HnProForm, {
            ref: (el) => (comp = el),
            fields: [{ key: "x", label: "X" }],
            recordKey: "A",
            read,
            save: count.value === 0 ? saveA : saveB,
          }),
        ]),
      );
      await tick();
      q("input").value = "DRAFT";
      q("input").dispatchEvent(new Event("input"));
      await tick();
      const before = q("input").value;
      count.value++;
      await tick();
      const after = q("input").value;
      const readsAfterCallbackSwap = reads;
      const refreshType = typeof comp?.refresh;
      comp?.refresh?.();
      await tick(20);
      out.v02 = {
        before,
        after,
        readsAfterCallbackSwap,
        refreshType,
        afterRefresh: q("input").value,
        readsAfterRefresh: reads,
      };
      drop();
    }

    // V03: interleaved groups must navigate in visible (grouped) order.
    {
      const events = [];
      const items = [..."ABA"].map((group, i) => ({ key: String(i), label: String(i), group }));
      const drop = mount(() =>
        h(U.HnCommandPalette, { modelValue: true, items, onSelect: (v) => events.push(v) }),
      );
      await tick();
      const order = [...document.querySelectorAll("[role=option]")].map((e) => e.textContent.trim());
      q("input").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await tick();
      const active = {
        text: q(".hx-palette-active")?.textContent.trim(),
        id: q("input").getAttribute("aria-activedescendant"),
        optionId: q(".hx-palette-active")?.id,
      };
      q("input").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      await tick();
      out.v03 = { order, active, events };
      drop();
    }

    // V04: a run started synchronously from a cancel cleanup wins; the superseded outer run is cancelled.
    {
      const t = U.useTask();
      let release;
      let child;
      let cleanups = 0;
      const old = t.run(async (register) => {
        register(() => {
          cleanups++;
          child = t.run(() => new Promise((r) => (release = r)));
        });
        return new Promise(() => {});
      });
      const newer = t.run(async () => 2);
      release(1);
      const outcomes = await Promise.all([old, newer, child]);
      out.v04 = {
        cleanups,
        results: outcomes.map((r) => (r.status === "success" ? "success:" + r.value : r.status)),
      };
    }
    return out;
  });
  assert.deepEqual(result.f01.reads, ["A", "B"]);
  assert.equal(result.f01.text, "B data");
  assert.deepEqual(result.f01.sent, []);
  assert.deepEqual(result.f01.sentAfter, []);
  assert.ok(result.f05.afterSource.calls.some((c) => c[0] === "B" && c[2] === 2));
  assert.equal(result.f05.afterSource.rows, 2);
  assert.equal(result.f05.afterSource.disabled, true);
  assert.ok(result.f05.afterSize.calls.some((c) => c[0] === "B" && c[2] === 1));
  assert.equal(result.f05.afterSize.rows, 1);
  assert.deepEqual(result.f05.batch, []);
  assert.equal(result.f05.canRefresh, true);
  assert.deepEqual(result.f05late.calls, ["A", "B"]);
  assert.equal(result.f05late.rows, 2);
  assert.ok(result.f05late.text.includes("B0"));
  assert.ok(!result.f05late.text.includes("A0"));
  assert.deepEqual(result["f06-clear"].changes, [[]]);
  assert.deepEqual(result["f06-external"].changes, []);
  assert.deepEqual(result["f06-external"].model, ["b"]);
  assert.deepEqual(result["f06-unmount"].changes, []);
  assert.equal(result["f06-unmount"].options, 0);
  assert.deepEqual(result.f07.normalized.model, ["c1", "c2"]);
  assert.equal(result.f07.normalized.checked, "true");
  assert.equal(result.f07.mixed, "mixed");
  assert.deepEqual(result.f14.before.validity, [false]);
  assert.equal(result.f14.before.model, 520);
  assert.equal(result.f14.before.hasValidate, "function");
  assert.equal(result.f14.after.valid, false);
  assert.deepEqual(result.f14.after.validity, [false]);
  assert.equal(result.f14.after.model, 520);
  assert.equal(result.f15.all.mixed, "mixed");
  assert.equal(result.f15.all.checked, "true");
  assert.deepEqual(result.f15.all.model, ["b", "c"]);
  assert.ok(result.f15.lazyText.some((text) => text.includes("D")));
  assert.ok(result.f15.lazyText.some((text) => text.includes("E")));
  assert.ok(result.f15.model.includes("d") && result.f15.model.includes("e"));
  assert.ok(!result.f15.model.includes("a"));
  assert.equal(result.v02.before, "DRAFT");
  assert.equal(result.v02.after, "DRAFT");
  assert.equal(result.v02.readsAfterCallbackSwap, 1);
  assert.equal(result.v02.refreshType, "function");
  assert.equal(result.v02.afterRefresh, "ORIGINAL");
  assert.equal(result.v02.readsAfterRefresh, 2);
  assert.deepEqual(result.v03.order, ["0", "2", "1"]);
  assert.equal(result.v03.active.text, "2");
  assert.equal(result.v03.active.id, result.v03.active.optionId);
  assert.deepEqual(result.v03.events, ["2"]);
  assert.equal(result.v04.cleanups, 1);
  assert.equal(result.v04.results.filter((x) => x.startsWith("success:")).length, 1);
  assert.deepEqual(result.v04.results, ["cancelled", "cancelled", "success:1"]);
  assert.deepEqual(errors, []);
  console.log(
    "Audit extra contract cases passed: recordKey, dataSourceKey/pageSize/late, cascader intents, tree model, input-number validity",
  );
  await page.close();
} finally {
  await b.close();
}
