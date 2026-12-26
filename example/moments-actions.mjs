// UI-54 · 互动控件「按钮动作」演示：HnLikeButton / HnSendButton / HnDownloadButton。
// 三个示例都只演示自己的组件；发送与下载的异步结果由示例里的「宿主」状态驱动，
// 组件本身不模拟成功、不下载文件、不持久化点赞。
export const examples = [
  {
    name: "HnLikeButton",
    title: "点赞爆发",
    group: "互动",
    body: `<HnLikeButton v-model="liked" :count="128" />
<text>当前：{{ liked ? "已赞" : "未赞" }} · 显示 {{ 128 + (liked ? 1 : 0) }} 人（基础 128 + 自己 1）</text>`,
    state: "const liked = ref(false)",
    platform:
      "Vue / uni H5 原生 button + aria-pressed：点击切换，emit update:modelValue 由宿主回写 v-model。选中时标签变为「已赞」、心形由弱化色变为强调色并先压扁再回弹，同时播放爆发环、八颗火花与小点；计数显示 count + 已赞 1，并配 role=status 播报。键盘 Space / Enter 可用；disabled 不响应；prefers-reduced-motion 下只保留静态选中态与文字。",
    error:
      "组件不持久化点赞，也不改宿主传入的 count：显示值 = count + 已赞 1，真实点赞状态与总数请由宿主保存并在成功后回写。必须接住 update:modelValue；count 为非有限值或负数时按 0 显示。不要只看颜色判断状态——文字「已赞 / 点赞」与 aria-pressed 会同步变化。",
  },
  {
    name: "HnSendButton",
    title: "纸飞机发送",
    group: "互动",
    body: `<HnSendButton :sent="sent" :loading="loading" @send="onSend" />
<view style="display: flex; flex-wrap: wrap; gap: 8px">
  <HnButton label="重置" :disabled="!sent && !loading" @click="reset" />
</view>
<text>宿主状态：{{ sent ? "已发送（模拟回执）" : loading ? "发送中，等待模拟回执…" : "待发送" }}</text>`,
    state: `const sent = ref(false)
const loading = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
const onSend = () => {
  if (loading.value || sent.value) return
  loading.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    timer = undefined
    if (!loading.value) return
    loading.value = false
    sent.value = true
  }, 900)
}
const reset = () => {
  if (timer) clearTimeout(timer)
  timer = undefined
  loading.value = false
  sent.value = false
}`,
    platform:
      "Vue / uni H5 原生 button。点击且未 sent、未 loading、未 disabled 时，先播放纸飞机后撤蓄力再飞出的本地动效并 emit send；loading 显示「处理中…」与轨迹小点且不再触发；sent 显示对勾与「已发送」；sent 重置后纸飞机从左侧回场，可再次触发。键盘 Space / Enter 可用；prefers-reduced-motion 下只保留状态文字与静态图形。",
    error:
      "组件不会自行假定发送成功，也不会在点击后改写 sent / loading：示例用 900ms 定时器模拟宿主回执，真实项目请在接口成功后再置 sent，失败时把 loading 置回 false 以便重试。sent 与 loading 同时为 true 时以 sent 为准；loading 或 sent 期间按钮用 aria-disabled / aria-busy 提示且不发事件。",
  },
  {
    name: "HnDownloadButton",
    title: "下载进度环",
    group: "互动",
    body: `<HnDownloadButton :state="dl" :value="progress" @click="start" />
<view style="display: flex; flex-wrap: wrap; gap: 8px">
  <HnButton label="模拟失败" :disabled="dl !== 'running'" @click="fail" />
  <HnButton label="重置" :disabled="dl === 'idle'" @click="reset" />
</view>
<text>宿主状态：{{ dl === "idle" ? "待下载" : dl === "running" ? "下载中" : dl === "done" ? "已完成" : "下载失败" }} · {{ progress }}%</text>`,
    state: `const dl = ref<"idle" | "running" | "done" | "error">("idle")
const progress = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
const start = () => {
  if (dl.value === "running") return
  if (timer) clearInterval(timer)
  timer = undefined
  progress.value = 0
  dl.value = "running"
  timer = setInterval(() => {
    progress.value = Math.min(100, progress.value + 10)
    if (progress.value >= 100) {
      if (timer) clearInterval(timer)
      timer = undefined
      dl.value = "done"
    }
  }, 140)
}
const fail = () => {
  if (dl.value !== "running") return
  if (timer) clearInterval(timer)
  timer = undefined
  dl.value = "error"
}
const reset = () => {
  if (timer) clearInterval(timer)
  timer = undefined
  progress.value = 0
  dl.value = "idle"
}`,
    platform:
      "Vue / uni H5 原生 button。环形进度用 conic-gradient 绘制：running 时按 value（0–100，越界夹取并四舍五入）填充强调色，环心显示百分比并配 aria-busy；done 显示对勾与「已完成」，error 显示「!」与失败文案；idle、done、error 状态点击都会 emit click，running 时 aria-disabled 且不触发。配 role=status 播报状态切换；键盘 Space / Enter 可用；prefers-reduced-motion 下去掉环呼吸、对勾弹出与错误摇晃。",
    error:
      "组件不做真实下载，也不会自行推进进度或变成完成：示例以 140ms 定时器模拟进度，真实项目请把下载任务的进度写入 value，按结果设置 state。running 期间点击不会 emit click，需要取消请在宿主侧另设操作入口；done / error 再点击会 emit click，由宿主决定重下或重试；value 非有限值时按 0% 显示。",
  },
];
