export const examples = [
  {
    name: "HnSnapGrid",
    title: "吸附网格",
    group: "互动",
    body: `<HnSnapGrid label="拖动方块，松手吸附最近格" v-model="cell" :cols="3" :rows="3" />
<text role="status">当前落点：第 {{ Math.floor(cell / 3) + 1 }} 行 · 第 {{ (cell % 3) + 1 }} 列 · 索引 {{ cell }}</text>
<button class="hx-inline" @click="cell = 0">回到左上角</button>`,
    state: "const cell = ref(4)",
    platform:
      "modelValue 为从 0 起的格子索引（行优先），默认 3×3。H5 用指针把方块拖出后松手，按最近格吸附并回写；拖动时目标格高亮，越界有软阻尼。键盘聚焦方块后方向键逐格移动（到边不换行），Home 回到左上、End 去右下；role=status 朗读行/列。",
    error:
      "cols / rows 限制在 1–6，非法值回退 3；越界的 modelValue 只 clamp 显示、不回写。受控组件：只有宿主回写 v-model，落点才会保留。微信端没有指针拖动，仅静态编译与键盘退化路径，未做真机验证。",
  },
  {
    name: "HnRadialMenu",
    title: "扇形菜单",
    group: "互动",
    body: `<HnRadialMenu label="快捷操作" :items="actions" @select="pick" />
<text role="status">最近选择：{{ picked || "尚未选择" }}（{{ picks }} 次）</text>`,
    state: `const actions = [
  { key: "like", label: "喜欢" },
  { key: "save", label: "收藏" },
  { key: "share", label: "分享" },
  { key: "delete", label: "删除" },
]
const picked = ref("")
const picks = ref(0)
function pick(key: string) {
  picks.value += 1
  const item = actions.find((action) => action.key === key)
  picked.value = item ? item.label : key
}`,
    platform:
      "主按钮是 56px 的 +，展开时两道横杠旋成 ×；4 个操作沿 198°–342° 拱形弹出，收回时逐项缩回。aria-expanded / aria-haspopup=menu 与 role=menu / menuitem 对应；展开后焦点进第一项，方向键 / Home / End / Tab 移动，Escape、点外部或选完后收起，Escape 与选择会把焦点送回主按钮。",
    error:
      "items 建议 2–4 项短标签；超过 6 项不会横向溢出但圆盘可能重叠。items 为空时主按钮禁用；选择只 emit select(key)，业务动作由宿主处理。微信端不处理指针外部关闭与方向键焦点，依赖原生按钮激活与 aria 属性，未真机验证。",
  },
  {
    name: "HnStepTrack",
    title: "步骤条",
    group: "互动",
    body: `<HnStepTrack label="发布流程" :steps="steps" v-model="step" />
<text role="status">当前步骤：{{ steps[step] }}（第 {{ step + 1 }} / {{ steps.length }} 步）</text>
<button class="hx-inline" @click="step = 0">回到第一步</button>`,
    state: `const steps = ["选择方案", "填写信息", "确认细节", "完成"]
const step = ref(1)`,
    platform:
      "modelValue 为从 0 起的步骤下标。轨道随当前步骤延伸；当前节点带放大描边与 aria-current=step，到达时弹起；已过节点打勾。可点任意节点跳到该步，或用「上一步 / 下一步」；进度条 role=progressbar 带 aria-valuenow / aria-valuetext，计数与当前步骤另有 role=status。",
    error:
      "steps 为空时显示「暂无步骤」并禁用导航；越界或非数字的 modelValue 只 clamp 显示、不回写。disabled 时节点与按钮都不可操作。长步骤名在窄屏自动换行，建议每项不超过 8 个字。",
  },
  {
    name: "HnBreathOrb",
    title: "呼吸球",
    group: "互动",
    body: `<HnBreathOrb v-model:paused="paused" @phase="phase = $event" />
<text role="status">当前相位：{{ phase === "paused" ? "已暂停" : phase === "exhale" ? "呼气" : "吸气" }}</text>
<button class="hx-inline" @click="paused = !paused">{{ paused ? "继续练习" : "暂停练习" }}</button>`,
    state: `const paused = ref(false)
const phase = ref("inhale")`,
    platform:
      "整周期 duration 默认 8 秒：4 秒吸气、4 秒呼气；圆球与光晕随吸气放大、呼气收回，中环与外环用 0.24s / 0.42s 延迟略微滞后。相位文本与 role=status 同步显示「吸气 / 呼气 / 已暂停」。点按圆球或外部按钮切换暂停；JS 定时器按 duration 重排，暂停时保留剩余时长，卸载时清理。phase 事件回传 inhale / exhale / paused。",
    error:
      "duration 限制 2–30 秒，非法值回退 8。系统 prefers-reduced-motion 时圆球静态、显示已暂停并停止计时。这只是节律放松练习，不构成医疗建议或疗效承诺；若感到不适请停止。",
  },
  {
    name: "HnPullRing",
    title: "下拉刷新进度环",
    group: "互动",
    body: `<HnPullRing :loading="loading" @refresh="refresh">
  <view class="hx-pullring-row">
    <view class="hx-pullring-dot">01</view>
    <view class="hx-pullring-rowtext">
      <text class="hx-pullring-rowtitle">设计评审 · 周四 14:00</text>
      <text class="hx-pullring-rowmeta">会议室 A · 5 人 · 待确认</text>
    </view>
  </view>
  <view class="hx-pullring-row">
    <view class="hx-pullring-dot">02</view>
    <view class="hx-pullring-rowtext">
      <text class="hx-pullring-rowtitle">发布清单 · 待确认 3 项</text>
      <text class="hx-pullring-rowmeta">负责人：林晓 · 今天 18:00 前</text>
    </view>
  </view>
  <view class="hx-pullring-row">
    <view class="hx-pullring-dot">03</view>
    <view class="hx-pullring-rowtext">
      <text class="hx-pullring-rowtitle">周报草稿 · 已保存 09:20</text>
      <text class="hx-pullring-rowmeta">覆盖 12 月 20 日 – 12 月 26 日</text>
    </view>
  </view>
</HnPullRing>
<text role="status">已触发刷新 {{ refreshes }} 次{{ loading ? " · 刷新中…" : "" }}</text>`,
    state: `const loading = ref(false)
const refreshes = ref(0)
function refresh() {
  if (loading.value) return
  loading.value = true
  refreshes.value += 1
  setTimeout(() => {
    loading.value = false
  }, 900)
}`,
    platform:
      "默认阈值 72px：下拉时列表跟手下移、进度环按比例画满，越过后箭头翻转并提示「松开即可刷新」，松手 emit refresh 并由宿主更新 :loading；loading 时环旋转、按钮禁用并显示刷新中。H5 用 pointer（鼠标 / 笔）与 touch 事件，微信端走 touch 事件与刷新按钮。键盘聚焦「刷新」按钮后 Enter / Space 触发；减少动效时关闭过渡与旋转。",
    error:
      "组件不拉取数据、不改列表，是否成功由宿主决定；宿主不传 :loading 时松手后只短暂提示「已请求刷新」。在插槽内的按钮 / 链接上起手不会触发下拉；阈值限制 32–180。H5 触屏向下拖列表会阻止页面滚动，向上或横向滑动不拦截。",
  },
];
