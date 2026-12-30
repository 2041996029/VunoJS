// VUNO-06 通用数据可视化演示：Sparkline / AreaChart / Donut / BarRank。
// 全部离线绘制（无 CDN、无瓦片、无第三方图表库）；GeoIP 世界地图不在此范围，
// 由接入层负责（见报告与 VUNO-06 决策）。
export const examples = [
  {
    name: "HnSparkline",
    title: "迷你趋势图",
    group: "数据展示",
    body: `<HnSparkline label="请求量趋势" :values="traffic" tone="default" :height="44" unit="次/秒" :precision="1" show-last />
<HnSparkline label="拦截趋势" :values="blocked" tone="danger" :height="44" unit="次" :precision="0" show-last />
<HnSparkline label="单点数据" :values="[42]" tone="success" :height="44" unit="次" :precision="0" show-last />
<HnSparkline label="含非有限值" :values="dirty" tone="warning" :height="44" unit="次" :precision="0" show-last />
<HnSparkline label="空数据" :values="[]" :height="44" />
<text class="hx-muted">show-last 在图表上方显示最新值；label 同时用于可见说明与 aria-label 摘要；空数据与全无效值显示空态，单点显示圆点。</text>`,
    state: `const traffic = ref([18.2, 21.4, 19.8, 24.1, 22.6, 27.3, 25.8, 29.4])
const blocked = ref([6, 9, 4, 12, 8, 5, 11, 7])
const dirty = ref([3, NaN, Infinity, 5, 2])`,
    platform:
      "纯 computed 几何 + CSS mask（data URI）上色，无 canvas、无原始 svg 标签、无外部请求。tone 映射主题变量：default=accent、success、warning、danger、info=violet；height 20–200，width 40–1200（超宽时收缩到容器内），默认铺满容器。role=img + aria-label 文本摘要（有效点数、最新、最低、最高）。",
    error:
      "非有限值（NaN/Infinity）按断点跳过且不参与极值；全部无效或空数组显示“暂无数据”而非 0 线。单点只在对应位置画圆点。未知 tone 回退 default。不画坐标轴/悬停提示，需要刻度与图例时用 HnAreaChart。",
  },
  {
    name: "HnAreaChart",
    title: "面积趋势图",
    group: "数据展示",
    body: `<HnSegmented label="时间范围" v-model="range" :options="['1h', '24h']" />
<HnAreaChart label="流量与拦截趋势" :series="range === '1h' ? series1h : series24h" :labels="range === '1h' ? labels1h : labels24h" :height="220" unit="次" :precision="0" />
<HnAreaChart label="全零数据" :series="zeroSeries" :labels="zeroLabels" :height="160" unit="次" :precision="0" />
<HnAreaChart label="空数据" :series="[]" :height="160" />
<text class="hx-muted">时间范围由宿主切换（HnSegmented 改变传入的 series/labels）；组件本身无状态、不发起请求。</text>`,
    state: `const range = ref("1h")
const labels1h = ref(["20:00", "20:15", "20:30", "20:45", "21:00"])
const series1h = ref([
  { name: "流量", values: [820, 930, 1010, 960, 1120] },
  { name: "拦截", values: [42, 51, 38, 60, 47] },
])
const labels24h = ref(["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"])
const series24h = ref([
  { name: "流量", values: [420, 360, 760, 1240, 1380, 980, 520] },
  { name: "拦截", values: [18, 14, 32, 64, 72, 45, 22] },
])
const zeroLabels = ref(["00:00", "06:00", "12:00", "18:00"])
const zeroSeries = ref([{ name: "流量", values: [0, 0, 0, 0] }])`,
    platform:
      "每个系列一层 CSS mask（面积 + 折线同层，面积 alpha 0.16），颜色按色板取 --hn-accent/violet/success/warning/danger 或宿主传入的 hex/rgb()/hsl()/var(--hn-*)。网格线、y 轴刻度、x 轴标签与图例由 view/text 布局，纯 computed 随容器宽度重绘；y 轴含 0 基线并取 1/2/2.5/5/10 整齐刻度。全零数据绘制 0–1 刻度与贴底折线；单点/孤立点渲染圆点标记；role=img + aria-label 摘要（点数、各系列最新与最高）。",
    error:
      "非有限值按断点断开折线、不参与极值；无任何有效点的系列不进入图例；全部无有效值或空数组显示“暂无数据”。ranges 不内建，由宿主切换 series/labels（示例即 1h/24h）。颜色仅接受 hex、rgb()/rgba()/hsl()/hsla() 与 var(--hn-*)，其它（如 url(...)）回退色板。x 轴最多抽稀到 5 个标签，窄屏隐藏奇数位并用省略号截断；不提供 tooltip、缩放或导出。",
  },
  {
    name: "HnDonut",
    title: "环形占比图",
    group: "数据展示",
    body: `<HnDonut label="处置结果分布" :segments="segments" unit="次" :size="148" />
<HnDonut label="零值分段" :segments="zeros" unit="次" :precision="0" :size="128" />
<HnDonut label="空数据" :segments="[]" />
<text class="hx-muted">图例同时给出计数与占比；零值分段不进环形但在图例中弱化保留（0 / 0%）；全部为零时显示中性轨道环。</text>`,
    state: `const segments = ref<{ label: string; value: number; tone: "success" | "danger" | "warning" | "info" }[]>([
  { label: "放行", value: 8240, tone: "success" },
  { label: "拦截", value: 1860, tone: "danger" },
  { label: "观察", value: 420, tone: "warning" },
  { label: "限流", value: 0, tone: "info" },
])
const zeros = ref<{ label: string; value: number; tone: "success" | "danger" }[]>([
  { label: "放行", value: 0, tone: "success" },
  { label: "拦截", value: 0, tone: "danger" },
])`,
    platform:
      "conic-gradient 环形（无 SVG/canvas），中心显示总计与单位；颜色由 tone（同一套 --hn-* 映射）、安全自定义色或色板给出。图例为 色块 + 名称 + 计数 + 占比 四列文本，不只靠颜色；窄容器下图例自动换到环下方，390 不溢出。零值分段不进环形、图例弱化；全零显示轨道环；空数组显示空态。role=img + aria-label 汇总总计与每段数值/占比。",
    error:
      "负数与非有限 value 按 0 处理；占比最多 1 位小数，极小非零值显示 <0.1%，各段四舍五入后之和可能不是 100%。size 限制在 96–280；总计过长时中心数字省略号截断，完整值仍在摘要。自定义颜色只接受 hex/rgb()/hsl()/var(--hn-*)，其它回退主题色板。",
  },
  {
    name: "HnBarRank",
    title: "横条排行",
    group: "数据展示",
    body: `<HnBarRank label="命中规则排行 Top 5" :items="rules" unit="次" :precision="0" :limit="5" />
<HnBarRank label="完整排行（含零值）" :items="rules" unit="次" :precision="0" />
<HnBarRank label="空数据" :items="[]" />
<text class="hx-muted">默认按数值降序；limit 取前 N 条；show-rank 控制序号；零值保留行并弱化；max 可固定比例上限。</text>`,
    state: `const rules = ref([
  { label: "SQL 注入特征", value: 1280, tag: "自定义" },
  { label: "路径穿越", value: 960, tag: "内置" },
  { label: "CC 频率限制", value: 720, tag: "CC" },
  { label: "恶意 Bot 特征", value: 410, tag: "内置" },
  { label: "敏感文件探测", value: 160, tag: "自定义" },
  { label: "扫描器探测", value: 90, tag: "内置" },
  { label: "待观察规则", value: 0, tag: "自定义" },
])`,
    platform:
      "横向排行条：排名、名称、标签、数值全部是真实文本，横条仅为视觉辅助（aria-hidden），容器 role=list、行 role=listitem，读屏可逐行获取完整信息。默认按 value 降序（sort=false 保持传入顺序），limit 取前 N 条，show-rank=false 隐藏序号，max 固定比例上限（缺省取当前最大值，全零时按 1 计）。零值保留行、横条为 0 宽并弱化数值；空数组显示空态；长名称折行，390 不溢出。",
    error:
      "负数与非有限 value 按 0 处理；max 小于实际最大值时横条封顶 100%。同名条目按原始顺序稳定排列，行键按位置生成，动态增删请传稳定列表或在宿主侧补充 key 约束。横条不支持点击或 tooltip，跳转/筛选由宿主在列表外实现。",
  },
];
