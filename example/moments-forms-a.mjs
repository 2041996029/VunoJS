export const examples = [
  {
    name: "HnDetentDial",
    title: "刻度旋钮",
    group: "互动",
    body: '<HnDetentDial label="输出档位" v-model="level" :min="0" :max="100" :step="10" />\n<text role="status">v-model：{{ level }} · {{ level >= 80 ? "高输出" : level >= 40 ? "标准输出" : "低输出" }}</text>',
    state: "const level = ref(40)",
    platform:
      "默认 min=0、max=100、step=10，共 11 档，刻度沿 270° 圆弧排布并在底部留缺口。沿圆盘拖动时指针按相对圆心的角度吸附到最近刻度（中心读数区与底部缺口不触发跳档）；方向键逐档，PageUp/PageDown 跳两档，Home/End 到两端，底部 ± 按钮也可逐档并在端点自动禁用。role=slider 同步 aria-valuemin/max/now/valuetext/label 与 aria-disabled；数值增加/减少时中心读数分别从下/向上翻转进入。H5 使用 Pointer Events 与指针捕获；prefers-reduced-motion 下翻转与指针过渡关闭。微信端仅静态编译，可点击 ± 按钮降级，拖动与键盘为 H5 行为，未真机验证。",
    error:
      "v-model 必须是数字；外部值落在两档之间时只吸附显示最近档，挂载时不回写，首次操作才 emit。min 大于 max 时收为单档；step 非正时按区间十等分；step 大于区间时只保留两端；不能整除时补上 max 作为末档；档位超过 1000 个时自动放大步长。禁用时不响应拖动、按键与按钮点击。",
  },
  {
    name: "HnHoldButton",
    title: "长按确认",
    group: "互动",
    body: '<HnHoldButton label="清空草稿" hold-label="继续按住以清空" danger :hold-ms="1000" @confirm="done = done + 1" />\n<HnHoldButton label="发布变更" hold-label="继续按住以发布" :hold-ms="900" @confirm="done = done + 1" />\n<text role="status">确认信号：{{ done }} 次 · 组件只发 confirm，由宿主决定后续操作</text>',
    state: "const done = ref(0)",
    platform:
      "按住鼠标、触摸或键盘 Space/Enter 达 holdMs（默认 900ms，示例为 1000ms 与 900ms）后触发一次 confirm；按住期间进度填充与底部进度条同步推进，完成时文字微颤并显示「已确认」，约 1.4 秒后自动复位。提前松开、移出按钮范围、失焦、窗口失焦或页面隐藏都会复位进度并提示已取消；轻点（或读屏/脚本触发的点击）只提示「请长按确认」。状态文本通过 aria-describedby 关联按钮并带 role=status/aria-live；danger 使用危险配色。组件只发 confirm，不删除或修改任何数据。",
    error:
      "confirm 只代表长按手势完成，不代表后台成功；宿主应在 confirm 中自行处理异步结果、失败提示与重复提交。holdMs 小于 150ms 按 150ms、大于 60000ms 按 60000ms 处理，非正或非数字回退 900ms。禁用时按钮不可聚焦、不响应指针与键盘；完成态保留期间不会再次触发 confirm，复位后需重新按住。",
  },
  {
    name: "HnOdometerStepper",
    title: "滚轮步进",
    group: "互动",
    body: '<HnOdometerStepper label="并发上限" v-model="slots" :min="0" :max="99" :step="1" />\n<text role="status">v-model：{{ slots }} 个并发槽位 · {{ slots === 0 ? "已暂停" : slots >= 80 ? "高负载" : slots >= 10 ? "运行中" : "低负载" }}</text>',
    state: "const slots = ref(8)",
    platform:
      "整数计数器，按 max 与 min 的位数展示（至少两位）。数值增减时各位数字沿变化方向滚动，跨 9→0 或 0→9 继续同向进位/退位。role=spinbutton 支持 ArrowUp/Down（及左右）一步、PageUp/PageDown 跳约 10% 档位、Home/End 到两端；+/- 按钮轻点一步，鼠标或触屏按住约 0.36 秒后连续步进并逐步加速（150ms 起，最短约 55ms）。到边界时数值不变，数字窗口轻回弹且按钮变淡；按钮仍可点击以得到边界反馈。H5 使用 Pointer Events 与 CSS Transition；prefers-reduced-motion 下关闭滚动与回弹，数值即时更新。微信端保留点击按钮与可编译的 spinbutton 结构，长按加速为 H5 行为，未真机验证。",
    error:
      "min、max、step 与传入值都会吸附到最近的整数档位：step 四舍五入后小于 1 时按 1，非数字回退 1；min 大于 max 自动交换；不能整除时补上 max 作为末档；步长大于区间时只保留两端。长按、边界回弹与数字滚动的定时器会在松开、移出、窗口失焦、页面隐藏、disabled 变化与卸载时清理。禁用时按钮与 spinbutton 均退出 Tab 顺序且不响应操作。",
  },
];
