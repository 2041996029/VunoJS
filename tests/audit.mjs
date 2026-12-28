import { createRequire } from "node:module";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const lab = resolve(process.argv[2] || "."),
  req = createRequire(lab + "/package.json");
const { chromium } = req("playwright-core");
// 与独立验收清单同步，新增组件重新入账后无需手改本测试的导出数。
const expectedCount = Object.keys(JSON.parse(readFileSync("tests/expected.json", "utf8"))).length;
function checkReport(r) {
  const tag = r.version + ": ";
  assert.equal(r.unmount.validations, 1, tag + "unmount validate duplicated");
  assert.deepEqual(r.unmount.saves, [], tag + "unmount old save");
  assert.equal(r.timeout.validations, 1, tag + "timeout validate duplicated");
  assert.deepEqual(r.timeout.saves, [], tag + "timeout old save");
  assert.deepEqual(r.outOfOrderWrites, ["second"], tag + "out-of-order writes");
  assert.equal(r.keepAlive.visible, false, tag + "keep-alive visible");
  assert.equal(r.keepAlive.blockedTab, false, tag + "keep-alive Tab blocked");
  assert.equal(r.keepAlive.body, r.restored, tag + "keep-alive scroll lock");
  assert.equal(r.lockedFocus, "inside", tag + "locked focus must be inside dialog");
  assert.ok(
    r.table.calls.some((c) => c[0] === "B" && c[2] === 1),
    tag + "ProTable did not request B/1",
  );
  assert.equal(r.table.rows, 1, tag + "ProTable stale rows");
  assert.ok(!r.table.batch.flat().includes("A0"), tag + "ProTable stale batch");
  assert.deepEqual(r.cascader, [["b"]], tag + "cascader stale lazy pick");
  assert.ok(r.tree.updates.flat().includes("c"), tag + "tree model not normalized");
  assert.deepEqual(r.picker.picked, [["north"]], tag + "picker stale columns");
  assert.equal(r.time.values.length, 1, tag + "time picker must emit once");
  assert.match(r.time.values[0], /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/, tag + "time picker must emit hh:mm:ss");
  assert.equal(r.emptyField, "", tag + "schema constructor key");
  assert.equal(r.syncConfirm, 1, tag + "dialog sync confirm");
  assert.equal(r.lateCancel[1].length, 1, tag + "late cancel cleanup");
  assert.equal(r.exports, expectedCount, tag + "public exports vs expected.json");
}
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const version of ["node_modules", "apps/vue/node_modules"]) {
    const page = await b.newPage();
    page.on("pageerror", (e) => console.error(e.message));
    const files = {
      "/vue": lab + "/" + version + "/vue/dist/vue.esm-browser.prod.js",
      "/ui": lab + "/apps/vue/node_modules/@vunojs-ui/vue/index.js",
      "/css": lab + "/apps/vue/node_modules/@vunojs-ui/vue/style.css",
    };
    await page.route("https://fixture.invalid/**", (r) => {
      let k = new URL(r.request().url()).pathname;
      return files[k]
        ? r.fulfill({ path: files[k] })
        : r.fulfill({
            contentType: "text/html",
            body: '<link rel="stylesheet" href="/css"><script type="importmap">{"imports":{"vue":"/vue"}}</script><button id="outside">outside</button><div class="hx-root" id="app"></div>',
          });
    });
    await page.goto("https://fixture.invalid/");
    const result = await page.evaluate(async () => {
      const V = await import("/vue"),
        U = await import("/ui"),
        { h, ref, createApp, nextTick, KeepAlive } = V;
      const report = { version: V.version },
        tick = () => new Promise((r) => setTimeout(r, 5)),
        q = (s) => document.querySelector(s),
        mount = (render) => {
          const a = createApp({ render });
          a.mount("#app");
          return () => a.unmount();
        };
      const defer = () => {
        let done;
        const promise = new Promise((r) => (done = r));
        return { promise, done };
      };
      const click = (s) => q(s).click();
      for (const mode of ["unmount", "timeout"]) {
        const gate = defer(),
          saves = [];
        let validations = 0;
        const drop = mount(() =>
          h(U.HnProForm, {
            fields: [{ key: "x", label: "X" }],
            read: async () => ({ x: "old" }),
            validate: () => {
              validations++;
              return gate.promise;
            },
            save: async (d) => saves.push(d.x),
          }),
        );
        await tick();
        click(".hx-confirm,.hx-primary");
        await tick();
        if (mode === "unmount") drop();
        else await new Promise((r) => setTimeout(r, 10100));
        const before = q("#app").innerText;
        gate.done("");
        await tick();
        report[mode] = { validations, before, saves };
        if (mode !== "unmount") drop();
      }
      let show = ref(true);
      const A = {
          render: () => h(U.HnDialog, { modelValue: true, title: "Modal" }),
        },
        B = { render: () => h("input", { id: "routeB" }) };
      let drop = mount(() =>
        h(KeepAlive, null, { default: () => h(show.value ? A : B) }),
      );
      await tick();
      show.value = false;
      await tick();
      q("#routeB").focus();
      const ev = new KeyboardEvent("keydown", {
        key: "Tab",
        bubbles: true,
        cancelable: true,
      });
      q("#routeB").dispatchEvent(ev);
      report.keepAlive = {
        visible: !!q("[role=dialog]"),
        body: getComputedStyle(document.body).overflowY,
        blockedTab: ev.defaultPrevented,
      };
      drop();
      await tick();
      report.restored = getComputedStyle(document.body).overflowY;
      q("#outside").focus();
      drop = mount(() =>
        h(U.HnDialog, { modelValue: true, title: "locked", locked: true }),
      );
      await tick();
      report.lockedFocus = document.activeElement.closest("[role=dialog]") ? "inside" : document.activeElement.id;
      drop();
      let pageSize = ref(2),
        calls = [],
        batch = [],
        source = ref("A");
      const req = (name) => async (params) => {
        calls.push([name, params.page, params.size]);
        return {
          total: 4,
          rows: Array.from({ length: params.size }, (_, i) => ({
            id: name + i,
          })),
        };
      };
      const apis = { A: req("A"), B: req("B") };
      drop = mount(() =>
        h(U.HnProTable, {
          label: "x",
          columns: [{ key: "id", label: "ID" }],
          pageSize: pageSize.value,
          request: apis[source.value],
          onBatch: (x) => batch.push(x),
        }),
      );
      await tick();
      click(".hx-pick");
      await tick();
      pageSize.value = 1;
      source.value = "B";
      await tick();
      q(".hx-space button:nth-child(2)").click();
      report.table = {
        calls,
        rows: document.querySelectorAll(".hx-pick").length,
        pages: q(".hx-page-count").innerText,
        batch,
      };
      drop();
      const slow = defer(),
        changes = [],
        nodes = [
          { key: "a", label: "A", lazy: true },
          { key: "b", label: "B" },
        ],
        load = () => slow.promise;
      drop = mount(() =>
        h(U.HnCascader, {
          modelValue: [],
          nodes,
          label: "test",
          load,
          "onUpdate:modelValue": (x) => changes.push(x),
        }),
      );
      click(".hx-option");
      await tick();
      q(".hx-option:nth-last-child(1)").click();
      await tick();
      slow.done([]);
      await tick();
      report.cascader = changes;
      drop();
      const tree = ref([{ key: "p", label: "P" }]),
        updates = [],
        model = ref(["p"]);
      drop = mount(() =>
        h(U.HnTree, {
          nodes: tree.value,
          modelValue: model.value,
          "onUpdate:modelValue": (x) => updates.push(x),
        }),
      );
      await tick();
      tree.value[0].children = [{ key: "c", label: "C" }];
      await tick();
      report.tree = {
        model: model.value,
        updates,
        checked: q("[role=treeitem]").getAttribute("aria-checked"),
      };
      drop();
      const pending = defer(),
        t = U.useTask(),
        log = [];
      const run = t.run(async (onCancel) => {
        await pending.promise;
        onCancel(() => log.push("abort"));
        return 1;
      });
      t.cancel();
      pending.done();
      await tick();
      report.lateCancel = [await run, log];
      const columns = ref([[{ label: "north" }], [{ label: "old" }]]),
        picked = [];
      drop = mount(() =>
        h(U.HnPicker, {
          columns: columns.value,
          modelValue: ["north", "old"],
          label: "region",
          "onUpdate:modelValue": (x) => picked.push(x),
        }),
      );
      click("#app button");
      await tick();
      columns.value = columns.value.slice(0, 1);
      await tick();
      q(".hx-popup-body > button.hx-primary").click();
      await tick();
      report.picker = { columns: columns.value.length, picked };
      drop();
      const seconds = ref(false),
        times = [];
      drop = mount(() =>
        h(U.HnTimePicker, {
          label: "time",
          seconds: seconds.value,
          modelValue: "11:20",
          "onUpdate:modelValue": (x) => times.push(x),
        }),
      );
      click("#app button");
      await tick();
      seconds.value = true;
      await tick();
      report.time = {
        columns: document.querySelectorAll(".hx-time-col").length,
      };
      click(".hx-time .hx-space .hx-primary");
      report.time.values = times;
      drop();
      const selection = ref([]),
        first = defer(),
        another = defer(),
        sent = [];
      let n = 0;
      drop = mount(() =>
        h(U.HnProForm, {
          fields: [{ key: "x", label: "X" }],
          read: async () => ({ x: "first" }),
          validate: () => (++n === 1 ? first.promise : another.promise),
          save: async (v) => sent.push(v.x),
        }),
      );
      await tick();
      click(".hx-primary");
      await new Promise((r) => setTimeout(r, 10100));
      q("#app input").value = "second";
      q("#app input").dispatchEvent(new Event("input"));
      await tick();
      click(".hx-primary");
      another.done("");
      await tick();
      first.done("");
      await tick();
      report.outOfOrderWrites = sent;
      drop();
      const amount = ref(520);
      drop = mount(() =>
        h(U.HnInputNumber, {
          label: "test",
          modelValue: amount.value,
          "onUpdate:modelValue": (n) => (amount.value = n),
        }),
      );
      const num = q("input.hx-num");
      num.focus();
      num.value = "abc";
      num.dispatchEvent(new Event("input"));
      num.blur();
      await tick();
      report.invalidNumber = {
        text: num.value,
        model: amount.value,
        error: q(".hx-error")?.textContent,
      };
      drop();
      let clicks = 0;
      drop = mount(() =>
        h(U.HnDialog, {
          title: "test",
          modelValue: true,
          onConfirm: () => clicks++,
        }),
      );
      click(".hx-confirm");
      click(".hx-confirm");
      report.syncConfirm = clicks;
      drop();
      const badKey = {
        key: "constructor",
        label: "Constructor",
        required: true,
      };
      let err = "";
      const host = createApp({
        render: () =>
          h(U.HnDynamicForm, {
            fields: [badKey],
            modelValue: {},
            showErrors: true,
          }),
      });
      host.config.errorHandler = (e) => (err = e.message);
      host.mount("#app");
      await tick();
      report.emptyField = err;
      host.unmount();

      const names = Object.keys(U).filter((k) => k.startsWith("Hn"));
      report.exports = names.length;
      return report;
    });
    console.log(JSON.stringify(result));
    checkReport(result);
    const cdp = await page.context().newCDPSession(page);
    await page.evaluate(async () => {
      const ui = await import("/ui");
      window.stopBridge = ui.installH5A11y();
      window.Probe = class extends HTMLElement {};
      customElements.define("uni-button", window.Probe);
    });
    async function count() {
      await cdp.send("HeapProfiler.collectGarbage");
      const proto = await page.evaluateHandle(() => Probe.prototype),
        nodes = await page.queryObjects?.(proto);
      if (nodes) return nodes.evaluate((a) => a.length);
      const { result } = await cdp.send("Runtime.evaluate", {
        expression: "Probe.prototype",
        objectGroup: "probe",
      });
      const { objects } = await cdp.send("Runtime.queryObjects", {
        prototypeObjectId: result.objectId,
        objectGroup: "probe",
      });
      const n = await cdp.send("Runtime.callFunctionOn", {
        objectId: objects.objectId,
        functionDeclaration:
          "function(){return this.filter(x=>!x.isConnected).length}",
        returnByValue: true,
      });
      await cdp.send("Runtime.releaseObjectGroup", { objectGroup: "probe" });
      await proto.dispose();
      return n.result.value;
    }
    const counts = [await count()];
    for (let i = 0; i < 2; i++) {
      await page.evaluate(async () => {
        let box = document.createElement("div");
        box.innerHTML = "<uni-button>test</uni-button>".repeat(500);
        document.body.append(box);
        await new Promise((r) => setTimeout(r, 10));
        box.remove();
      });
      await page.waitForTimeout(30);
      counts.push(await count());
    }
    await page.evaluate(() => stopBridge());
    counts.push(await count());
    console.log("detached after GC", counts);
    assert.ok(counts.every((n) => n === 0), "a11y bridge retained detached nodes: " + counts);
    await page.close();
  }
} finally {
  await b.close();
}
