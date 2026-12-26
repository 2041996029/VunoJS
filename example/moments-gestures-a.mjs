export const examples = [
  {
    name: "HnSwipeConfirm",
    title: "滑动确认",
    group: "互动",
    body: '<HnSwipeConfirm label="滑动确认" confirmed-label="已确认" :reset-delay="1600" @confirm="count++" />\n<text role="status">确认次数：{{ count }} · 仅触发 confirm 事件，不执行真实提交</text>',
    state: "const count = ref(0)",
    platform:
      "按住手柄向右拖到末端（约 97% 行程）松手即触发 confirm 并显示已确认，提前松手会弹回；默认 1600ms 后自动复位，reset-delay=0 时保持已确认，可用 Esc 或组件实例暴露的 reset() 复位。键盘：ArrowRight/Up 步进 10%，ArrowLeft/Down 回退，Home 回起点，End / Enter / 空格直接确认，Esc 复位。H5 在 onMounted 用原生 pointerdown/keydown 监听真实 DOM（绕开 uni-h5-vue 的标准化模板事件，原生 keydown 支持长按重复），window pointermove/pointerup/pointercancel 在松手、取消或卸载时清理；非 H5 保留模板 touch/keydown 兜底。",
    error:
      "组件只发出 confirm 事件，不代表删除、支付或发布成功；真实异步操作、防重复提交与结果反馈须由宿主处理，成功后调用 reset。disabled 或确认状态下不响应输入，disabled 会把已确认状态复位。",
  },
  {
    name: "HnElasticString",
    title: "弹弦",
    group: "互动",
    body: '<HnElasticString label="弹弦" @pluck="count++" />\n<text role="status">已拨动 {{ count }} 次 · 松手后弹簧会逐渐停下</text>',
    state: "const count = ref(0)",
    platform:
      "拖动弦线任意一点（上下拉动，横向拖动可换拨点），松手后以阻尼余弦振动约 2 秒并自动停下；H5 用 requestAnimationFrame，缺少 rAF 时退回定时器。H5 在 onMounted 用原生 pointerdown/keydown 监听舞台（绕开 uni-h5-vue 的标准化模板事件），window pointermove/pointerup/pointercancel 在松手 / 取消 / 卸载时清理，rAF、定时器与 resize 监听在停止 / 卸载时清理；非 H5 保留模板 touch/keydown 兜底。键盘聚焦后 ← → 选点，Home / End 到两端，空格 / 回车拨弦；另有“复位”按钮。prefers-reduced-motion 下松手立即回弹，不启动振动。",
    error:
      "仅 H5 能实测弦的像素宽度；非 H5 触控按估算宽度选点（可编译降级），键盘与复位不受影响。pluck 事件带 (index, amplitude) 供宿主读取，不代表任何真实声音或外部副作用；不要在组件卸载后依赖它。",
  },
  {
    name: "HnDominoRow",
    title: "多米诺",
    group: "互动",
    body: '<HnDominoRow label="七块骨牌" @change="log = $event ? \'已倒下\' : \'已立起\'" />\n<text role="status">最新结果：{{ log }}</text>',
    state: 'const log = ref("已立起")',
    platform:
      "整组骨牌是一个原生 button，带 aria-pressed 与「已立起 / 已倒下」状态文本，鼠标、触控、键盘 Space / Enter 均可切换。倒下时从左到右依次延迟 70ms，再按一次从右往左立起；纯 CSS transition + transition-delay，无计时器。count 可设 1–12（默认 7），change 事件回传倒下状态。",
    error:
      "减少动效时 transition 与延迟都被显式关闭，直接切到终态；disabled 时按钮不可点击且保持当前状态，不触发 change。count 超出 1–12 会被夹取。它只表达倒下 / 立起状态，不代替真实业务流程。",
  },
  {
    name: "HnScrubWave",
    title: "波形拖动",
    group: "互动",
    body: '<HnScrubWave label="波形拖动" v-model="value" :bars="32" :duration="30" />\n<text role="status">当前位置：{{ value }}% · 约 {{ Math.round(value * 0.3) }} 秒 / 30 秒</text>',
    state: "const value = ref(35)",
    platform:
      "受控 v-model，取值为 0–100 整数。播放头前的波形条逐条点亮；点击或拖动波形任意位置即设置进度。H5 在 onMounted 用原生 pointerdown/keydown + window pointermove/up/cancel，以波形区真实宽度换算；非 H5 保留模板 touch/keydown 兜底。键盘：← → 步进 1，PageUp / PageDown 10，Home / End 到 0 / 100。role=slider 提供 aria-valuemin/max/now 与「时间 + 百分比」的 aria-valuetext；duration 默认 30 秒，仅用于读时显示，不播放音频。",
    error:
      "组件不播放、不暂停音频，也不会自行走时；进度必须由 v-model 回写，否则松开后回到父级传入值。bars 夹在 8–64（默认 32），窄屏自动收缩；要显示真实时长请把 duration 设为音频时长。",
  },
];
