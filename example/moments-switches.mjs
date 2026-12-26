export const examples = [
  {
    name: "HnBellSwitch",
    title: "通知铃",
    group: "互动",
    body: '<HnBellSwitch label="消息通知" v-model="value" />\n<text role="status">通知铃：{{ value ? "已开启" : "已关闭" }}</text>',
    state: "const value = ref(false)",
    platform:
      "整行是一个原生按钮（role=switch、aria-checked、aria-label），点击或 Space / Enter 切换，触控目标 44px 以上，禁用时不响应。开启时铃铛摆动、声波闪烁并弹出提醒角标；关闭时铃铛上出现斜线、角标收起，状态文案同步显示“已开启 / 已关闭”。",
    error:
      "只通过 update:modelValue 请求宿主更新，不自行改写 modelValue；请用 v-model 回写。prefers-reduced-motion 下停止摆动、隐藏声波，保留斜线、角标与文字状态，不依赖颜色传意。",
  },
  {
    name: "HnRockerSwitch",
    title: "翘板开关",
    group: "互动",
    body: '<HnRockerSwitch label="书桌灯电源" v-model="value" />\n<text role="status">书桌灯电源：{{ value ? "已开启" : "已关闭" }}</text>',
    state: "const value = ref(false)",
    platform:
      "墙壁式翘板：开启时翘板绕 Y 轴倾斜、左侧按下并压暗，关闭时反向让右侧压暗；两半分别写着“开 / 关”，配合状态文案，不只靠颜色。原生 button + role=switch，点击与 Space / Enter 均可切换，禁用不响应。",
    error:
      "3D 透视、rotateY 与阴影属视觉增强，微信端仅静态编译验证，语义与点击不受影响。减少动效时取消倾斜过渡，仍用按下的深色面与“开 / 关”字样区分状态。",
  },
  {
    name: "HnBloomSwitch",
    title: "花朵开关",
    group: "互动",
    body: '<HnBloomSwitch label="花开来信" v-model="value" />\n<text role="status">花开来信：{{ value ? "已开启" : "已关闭" }}</text>',
    state: "const value = ref(false)",
    platform:
      "六片花瓣从花苞按序绽放、花盘旋转并点亮花心，再次按下倒序收拢；开启后花心、花瓣与底部小叶都清晰可见。原生 button + role=switch，点击或 Space / Enter 切换，禁用不响应。",
    error:
      "花瓣延时依赖内联 transition-delay 与 CSS 关键帧；prefers-reduced-motion 下跳过动画，直接呈现完全盛开或收拢的静态形态。请保持 label 简短以便窄屏换行阅读。",
  },
  {
    name: "HnPullCordSwitch",
    title: "拉绳灯",
    group: "互动",
    body: '<HnPullCordSwitch label="床头拉绳灯" v-model="value" />\n<text role="status">床头拉绳灯：{{ value ? "已开启" : "已关闭" }}</text>',
    state: "const value = ref(false)",
    platform:
      "点按或聚焦后按 Space / Enter 切换；H5 中按住开关向下拉 ≥12px 后松手切换，绳子回弹，拉动时同步跟手。开启时灯泡亮起、灯罩投下暖光；禁用时不响应。",
    error:
      "指针下拉仅 H5 生效，微信端保留点击路径；拖动时按钮会阻止页面滚动，不足 12px 的松手按点按处理，松手后的补发 click 已抑制，不会一次拉绳切换两次。",
  },
  {
    name: "HnFlipCoin",
    title: "抛硬币",
    group: "互动",
    body: '<HnFlipCoin @result="result = $event" />\n<text>硬币结果：{{ result === "heads" ? "正面" : result === "tails" ? "反面" : "尚未抛掷" }}</text>',
    state: 'const result = ref("")',
    platform:
      '点击按钮或聚焦后按 Space / Enter 抛掷：硬币抛起、旋转约 0.9 秒后随机落定为正面或反面，result 事件给出 "heads" | "tails"，同时写入 role=status、aria-live 的结果文本；动画期间重复触发会被忽略。label 默认“抛硬币”，可用 headsLabel / tailsLabel 自定义两面名称（默认“正面 / 反面”）。',
    error:
      "仅作随机演示，不代表货币价值、抽奖或真实奖励。prefers-reduced-motion 下跳过动画、点击后立即给出结果；动画未结束前不会 emit，组件卸载会清理计时器，不补发事件。禁用时不响应。",
  },
];
