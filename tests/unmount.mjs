import assert from "node:assert/strict";

// 隔离页面只加载实际安装的 Vue 与组件包，不依赖业务页面的私有状态。
export async function verifyUnmount(browser) {
  const page = await browser.newPage();
  try {
    const files = {
      "/vue.js": "vue/dist/vue.esm-browser.prod.js",
      "/ui.js": "@vunojs-ui/vue/index.js",
      "/ui.css": "@vunojs-ui/vue/style.css",
    };
    await page.route("https://fixture.invalid/**", (route) => {
      const path = new URL(route.request().url()).pathname;
      if (files[path]) return route.fulfill({ path: "apps/vue/node_modules/" + files[path] });
      return route.fulfill({
        contentType: "text/html",
        body: `
        <link rel="stylesheet" href="/ui.css">
        <script type="importmap">{"imports":{"vue":"/vue.js"}}</script>
        <body style="overflow:scroll"><button id="trigger">打开</button><div id="app" class="hx-root"></div></body>`,
      });
    });
    await page.goto("https://fixture.invalid/");
    const result = await page.evaluate(async () => {
      const { createApp, h, ref, nextTick } = await import("/vue.js");
      const { HnPopup, HnLoading, HnToast, useTask } = await import("/ui.js");
      const trigger = document.getElementById("trigger");
      trigger.focus();
      const loading = ref(false);
      let cancelled = 0,
        callbacks = 0;
      const app = createApp({
        setup() {
          const task = useTask();
          task.run(
            (register) =>
              new Promise((resolve) => {
                const timer = setTimeout(() => {
                  callbacks++;
                  resolve();
                }, 160);
                register(() => {
                  cancelled++;
                  clearTimeout(timer);
                });
              }),
          );
          return () =>
            h(HnPopup, { modelValue: true, title: "卸载测试", onCancel: () => callbacks++ }, () => [
              h(HnLoading, { active: loading.value, mask: true }),
              h(HnToast, {
                modelValue: "卸载前",
                duration: 120,
                "onUpdate:modelValue": () => callbacks++,
              }),
            ]);
        },
      });
      app.mount("#app");
      await nextTick();
      loading.value = true;
      await nextTick();
      const layers = document.querySelectorAll(".hx-popup,.hx-loading-mask,.hx-toast").length;
      const locked = document.body.style.overflow;
      app.unmount();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      await new Promise((resolve) => setTimeout(resolve, 200));
      return {
        layers,
        locked,
        remaining: document.querySelectorAll(".hx-popup,.hx-loading-mask,.hx-toast").length,
        overflow: document.body.style.overflow,
        focused: document.activeElement === trigger,
        cancelled,
        callbacks,
      };
    });
    assert.deepEqual(result, {
      layers: 3,
      locked: "hidden",
      remaining: 0,
      overflow: "scroll",
      focused: true,
      cancelled: 1,
      callbacks: 0,
    });
    console.log(
      "Browser: nested overlay disposal, timer cancellation and focus restoration passed",
    );
  } finally {
    await page.close();
  }
}
