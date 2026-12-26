import assert from "node:assert/strict";

// UI-54：31 个「互动」组件的核心行为回归。以真实点击 / 键盘为主，不依赖指针坐标，
// 因而能在 Vue 与 uni H5 两端、五个宽度下运行；各组件的指针细节由报告与专项脚本另行记录。
export async function checkMomentsExtra(p, name, width) {
  const live = p.locator(".cat-live");
  const el = (s) => live.locator(s);
  const see = (text) => live.filter({ hasText: text }).first().waitFor();
  const seeRe = (re) => live.filter({ hasText: re }).first().waitFor();
  const wait = (ms) => p.waitForTimeout(ms);
  switch (name) {
    case "HnDetentDial":
      await el(".hx-dial-plate").focus();
      await el(".hx-dial-plate").press("ArrowRight");
      await see("v-model：50");
      await el(".hx-dial-inc").click();
      await see("v-model：60");
      break;
    case "HnHoldButton": {
      const hold = el(".hx-hold").first();
      await hold.scrollIntoViewIfNeeded();
      const box = await hold.boundingBox();
      assert(box, "长按按钮应有尺寸");
      await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await p.mouse.down();
      await wait(1150);
      await p.mouse.up();
      await see("确认信号：1 次");
      break;
    }
    case "HnOdometerStepper":
      await el(".hx-odo-inc").click();
      await see("v-model：9 个并发槽位");
      await el(".hx-odo-reel").focus();
      await el(".hx-odo-reel").press("ArrowDown");
      await see("v-model：8 个并发槽位");
      break;
    case "HnNotchSlider":
      await el(".hx-notch-rail").focus();
      await el(".hx-notch-rail").press("End");
      await see("当前档位：XL");
      await el(".hx-notch-rail").press("Home");
      await see("当前档位：XS");
      break;
    case "HnStrokeChecklist":
      await el(".hx-stroke-row").first().click();
      await see("已勾选 2 / 4 项");
      break;
    case "HnPlanPicker":
      await el(".hx-plan-card").first().click();
      await see("已选方案：轻享版");
      break;
    case "HnChipInput": {
      const input = el(".hx-chips-input input, input.hx-chips-input").first();
      await input.fill("测试");
      await input.press("Enter");
      await see("已添加 3 / 5 个标签");
      break;
    }
    case "HnStrengthMeter": {
      const input = el(".hx-strength-input input, input.hx-strength-input").first();
      await input.fill("abc");
      await see("当前强度：弱");
      break;
    }
    case "HnCodeShake": {
      const input = el(".hx-codeshake-input input, input.hx-codeshake-input").first();
      await input.fill("1111");
      await see("验证码错误，已抖动提示");
      await see("验证码不正确，请重试");
      break;
    }
    case "HnBellSwitch":
      await el(".hx-bell").click();
      await see("通知铃：已开启");
      break;
    case "HnRockerSwitch":
      await el(".hx-rocker").click();
      await see("书桌灯电源：已开启");
      break;
    case "HnBloomSwitch":
      await el(".hx-bloom").click();
      await see("花开来信：已开启");
      break;
    case "HnPullCordSwitch":
      await el(".hx-cord").click();
      await see("床头拉绳灯：已开启");
      break;
    case "HnFlipCoin": {
      await el(".hx-coin-btn").click();
      await el(".hx-coin-result").filter({ hasText: /正面|反面/ }).waitFor();
      const result = await el(".hx-coin-result").innerText();
      assert.match(result, /正面|反面/, "硬币应有结果");
      await see(result.includes("正面") ? "硬币结果：正面" : "硬币结果：反面");
      break;
    }
    case "HnLikeButton":
      await el(".hx-like").click();
      await see("当前：已赞 · 显示 129 人");
      break;
    case "HnSendButton":
      await el(".hx-send-btn").click();
      await see("已发送（模拟回执）");
      break;
    case "HnDownloadButton":
      await el(".hx-dl-btn").click();
      await see("宿主状态：已完成");
      break;
    case "HnSwipeConfirm":
      await el(".hx-swipe-confirm-handle").focus();
      await el(".hx-swipe-confirm-handle").press("End");
      await see("确认次数：1");
      break;
    case "HnElasticString":
      await el(".hx-elastic-string-stage").focus();
      await el(".hx-elastic-string-stage").press("Space");
      await see("已拨动 1 次");
      break;
    case "HnDominoRow":
      await el(".hx-domino-row-toggle").click();
      await see("最新结果：已倒下");
      await el(".hx-domino-row-toggle").click();
      await see("最新结果：已立起");
      break;
    case "HnScrubWave":
      await el(".hx-scrub-wave-stage").focus();
      await el(".hx-scrub-wave-stage").press("End");
      await see("当前位置：100%");
      await el(".hx-scrub-wave-stage").press("Home");
      await see("当前位置：0%");
      break;
    case "HnSnapGrid":
      await el(".hx-snap-tile").focus();
      await el(".hx-snap-tile").press("ArrowRight");
      await see("索引 5");
      break;
    case "HnRadialMenu":
      await el(".hx-radial-main").click();
      await el(".hx-radial-item").filter({ hasText: "收藏" }).click();
      await see("最近选择：收藏（1 次）");
      break;
    case "HnStepTrack":
      await el(".hx-steptrack-next").click();
      await see("当前步骤：确认细节（第 3 / 4 步）");
      break;
    case "HnBreathOrb":
      await el(".hx-breath-orb").click();
      await see("当前相位：已暂停");
      break;
    case "HnPullRing":
      await el(".hx-pullring-btn").click();
      await see("已触发刷新 1 次");
      break;
    case "HnMagnetGrid":
      assert.equal(await el(".hx-magnet-dot").count(), 35, "磁吸点阵 5×7");
      await el(".hx-magnet-pad").focus();
      await el(".hx-magnet-pad").press("Enter");
      break;
    case "HnJellyCube":
      assert.equal(await el(".hx-jelly-cube").count(), 1, "果冻方块");
      await el(".hx-jelly-pad").focus();
      await el(".hx-jelly-pad").press("ArrowRight");
      await wait(60);
      break;
    case "HnHueOrbit":
      await el(".hx-hue-wheel").focus();
      await el(".hx-hue-wheel").press("Home");
      await see("当前颜色：#dd3c3c");
      await el(".hx-hue-wheel").press("End");
      await see("当前颜色：#dd3c3f");
      break;
    case "HnMergeDrops":
      await el(".hx-merge-btn").filter({ hasText: "全部融合" }).click();
      await see("最近一次 merge 事件：已融合");
      await el(".hx-merge-btn").filter({ hasText: "还原水滴" }).click();
      await see("最近一次 merge 事件：已分开");
      break;
    case "HnRipplePad":
      await el(".hx-ripple-pad").focus();
      await el(".hx-ripple-pad").press("Space");
      await seeRe(/已落下 \d+ 道涟漪/);
      break;
    default:
      break;
  }
}
