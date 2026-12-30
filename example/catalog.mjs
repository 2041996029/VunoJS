// 每条定义同时生成可运行的 SFC 与复制文本。只使用已安装包的公共接口。
import { foundation } from "./foundation.mjs";
import { controls } from "./controls.mjs";
import { display } from "./display.mjs";
import { navigation } from "./navigation.mjs";
import { business } from "./business.mjs";
import { mobile } from "./mobile.mjs";
import { examples as moments_forms_a } from "./moments-forms-a.mjs";
import { examples as moments_forms_b } from "./moments-forms-b.mjs";
import { examples as moments_forms_c } from "./moments-forms-c.mjs";
import { examples as moments_switches } from "./moments-switches.mjs";
import { examples as moments_actions } from "./moments-actions.mjs";
import { examples as moments_gestures_a } from "./moments-gestures-a.mjs";
import { examples as moments_gestures_b } from "./moments-gestures-b.mjs";
import { examples as moments_visual } from "./moments-visual.mjs";
import { examples as gap_viz } from "./gap-viz.mjs";
import { examples as gap_extras } from "./gap-extras.mjs";
import { examples as gap_forms } from "./gap-forms.mjs";
export const examples = [
  {
    name: "HnButton",
    title: "按钮",
    group: "基础",
    body: '<HnButton primary label="新建项目" @click="count++" />\n<HnButton disabled label="暂不可用" />\n<text>已点击 {{ count }} 次</text>\n<HnButton variant="copy" label="复制链接" :copied="copied" @click="copied = !copied" />\n<text>{{ copied ? "已复制状态已显示" : "点击查看复制反馈" }}</text>',
    state: "const count = ref(0)\nconst copied = ref(false)",
    platform: 'Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click；variant="copy" 只负责复制反馈动效，copied 由宿主在剪贴板成功后设置。',
    error: "保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁；复制失败时不要提前传入 copied。",
  },
  {
    name: "HnTag",
    title: "状态标签",
    group: "基础",
    body: '<HnTag label="草稿" />\n<HnTag kind="success" label="已发布" />\n<HnTag kind="error" label="发布失败" />',
    platform: "微信与浏览器共用主题色，状态需要同时提供文字。",
    error: "只用颜色区分状态会丢失语义，应传入明确的 label。",
  },
  {
    name: "HnInput",
    title: "输入框",
    group: "表单",
    body: '<HnInput v-model="name" label="项目名称" placeholder="输入项目名称" :limit="20" required />\n<text>已输入 {{ name.length }} 个字符</text>\n<button class="hx-inline" @click="snapshot = name">读取当前值</button><text>提交值：{{ snapshot || "—" }}</text>',
    state: 'const name = ref("")\nconst snapshot = ref("")',
    platform:
      "浏览器和微信输入事件结构不同，v-model 统一返回字符串；提交边界（失焦 / 确认）会先同步 H5 当前文本。",
    error: "空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",
  },
  {
    name: "HnSelect",
    title: "下拉选择",
    group: "表单",
    body: '<HnSelect v-model="category" label="分类" :options="options" searchable />\n<HnSelect v-model="many" multiple label="多个分类" :options="options" />',
    state: 'const many=ref<string[]>([])\nconst category = ref("随笔")\nconst options = ["随笔", "摄像", "旅行", "摄影"]',
    platform: "宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。",
    error: "公开类型按 multiple 判别 modelValue 与 update 负载：单选用字符串，多选用字符串数组，点选立即回写。",
  },
  {
    name: "HnDatePicker",
    title: "日期选择器",
    group: "表单",
    body: '<HnDatePicker v-model="date" label="发布日期" />\n<HnDatePicker v-model="period" label="统计周期" range min="2028-02-01" max="2028-03-31" />',
    state:
      'const date = ref("2028-02-29")\nconst period = ref<string[]>(["2028-02-16", "2028-02-29"])',
    platform: "各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。",
    error: "min 晚于 max 会禁用选择。公开类型按 range 判别：单日用字符串，范围用字符串数组。",
  },
  {
    name: "HnRadio",
    title: "单选",
    group: "表单",
    body: '<HnRadio v-model="priority" label="优先级" :options="levels" />',
    state: 'const priority = ref("中")\nconst levels = ["低", "中", "高"]',
    platform: "浏览器支持键盘聚焦后激活，微信通过点击切换。",
    error: "重复选项无法区分，options 中每个字符串应唯一。",
  },
  {
    name: "HnCheckbox",
    title: "多选",
    group: "表单",
    body: '<HnCheckbox v-model="tags" label="项目标签" :options="choices" :disabled-options="blocked" />',
    state:
      'const tags = ref(["设计"])\nconst choices = ["设计", "开发", "归档"]\nconst blocked = ["归档"]',
    platform: "浏览器和微信都以字符串数组保存选择，不依赖原生表单序列化。",
    error: "用逗号拼接的字符串不能代替数组。无选择时传空数组。",
  },
  {
    name: "HnSwitch",
    title: "开关",
    group: "表单",
    body: '<HnSwitch v-model="active" label="更新提醒" />\n<text>{{ active ? "已开启" : "已关闭" }}</text>\n<text class="hx-muted">墨滴变体</text>\n<HnSwitch variant="ink" v-model="inkActive" label="墨滴提醒" />\n<text>{{ inkActive ? "墨滴已开启" : "墨滴已关闭" }}</text>',
    state: "const active = ref(true)\nconst inkActive = ref(true)",
    platform: "浏览器可通过键盘操作，微信点击切换，两端都返回布尔值；variant=\"ink\" 只改变墨色铺开的视觉，不改变布尔值语义。",
    error: '字符串 "false" 仍是真值。请用布尔值 false。',
  },
  {
    name: "HnForm",
    title: "表单",
    group: "表单",
    body: '<HnForm label="新建项目" :invalid="!name.trim()" @reset="reset" @submit="save">\n  <HnInput v-model="name" required label="项目名称" />\n</HnForm>\n<text>{{ result }}</text>',
    state:
      'const name = ref("")\nconst result = ref("")\nfunction save() { result.value = "已提交 " + name.value.trim() }\nfunction reset() { name.value = ""; result.value = "" }',
    platform: "浏览器与微信均通过 submit 事件提交，字段放在默认插槽。",
    error: "reset 只通知父级，未监听时草稿不会自动还原。",
  },
  {
    name: "HnDialog",
    title: "确认对话框",
    group: "反馈",
    body: '<HnButton label="发布项目" primary @click="open = true" />\n<HnDialog v-model="open" title="确认发布" @confirm="result = \'已发布\'" @cancel="result = \'已取消\'">发布后其他成员可见。</HnDialog>\n<text>{{ result }}</text>',
    state: 'const open = ref(false)\nconst result = ref("")',
    platform:
      "浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩；locked 且无交互子项时焦点落在面板，确认/取消同轮互斥。",
    error: "仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked；异步提交由业务配合。",
  },
  {
    name: "HnPopup",
    title: "弹出面板",
    group: "反馈",
    body: '<HnButton label="更多操作" @click="open = true" />\n<HnPopup v-model="open" position="bottom" title="项目操作">\n  <HnButton label="查看项目详情" @click="choose(0)" />\n  <HnButton label="管理成员" @click="choose(1)" />\n</HnPopup>\n<text v-if="action">{{ action }}</text>',
    state: "const open = ref(false)\nconst action = ref('')\nfunction choose(i:number){action.value=['已选择项目详情','已选择成员管理'][i];open.value=false}",
    platform: "底部面板预留安全区，浏览器支持 Esc，微信使用遮罩或按钮关闭。",
    error: "插槽内按钮不会自动关闭面板，完成后要更新绑定值。",
  },
  {
    name: "HnToast",
    title: "轻提示",
    group: "反馈",
    body: '<HnButton label="显示提示" @click="message = \'已保存草稿\'" />\n<HnToast v-model="message" kind="success" :duration="2000" />',
    state: 'const message = ref("")',
    platform: "浏览器和微信均在页面内显示，不依赖系统提示框。",
    error: "duration 为 0 时不会自动关闭，需要主动清空消息。",
  },
  {
    name: "HnLoading",
    title: "加载提示",
    group: "反馈",
    body: '<HnSwitch v-model="busy" label="显示加载提示" />\n<HnLoading :active="busy" label="正在获取项目" />',
    state: "const busy = ref(true)",
    platform: "开启 mask 后浏览器会锁定滚动并管理焦点，微信需另外验证触摸行为。",
    error: "遮罩不能替代请求互斥。请求失败或取消后也要恢复 active。",
  },
  {
    name: "HnTable",
    title: "数据表格",
    group: "列表",
    body: `<HnTable label="订单列表" :columns="columns" :rows="rows" selectable v-model:checked-ids="ids" @select="current = $event">
  <template #cell="{ row, column, value }">
    <text v-if="column.key === 'amount'">{{ formatAmount(value) }}</text>
    <text v-else>{{ value }}</text>
  </template>
  <template #actions="{ row, select }">
    <button class="hx-link" :aria-label="'查看详情：' + row.name + '（' + row.id + '）'" @click="select(row)">查看详情</button>
    <button class="hx-link" :aria-label="'复制编号：' + row.name + '（' + row.id + '）'" @click="copied = String(row.id ?? '')">复制编号</button>
  </template>
</HnTable>
<text>已选 {{ ids.length }} 项，查看编号 {{ current }}</text>
<text>已复制编号 {{ copied || "—" }}；0 元显示为 {{ formatAmount(0) }}</text>`,
    state:
      'const ids = ref<string[]>([])\nconst current = ref("未选择")\nconst copied = ref("")\nconst columns = [{key:"name", label:"项目名称"}, {key:"amount", label:"金额（元）"}]\nconst rows = [{id:"A1", name:"春日手账", amount:"128.5"}, {id:"B2", name:"拾光日历", amount:"0"}]\nfunction formatAmount(value: unknown) { return "¥" + Number(value).toFixed(2) }',
    platform:
      "760px 起使用表格，小屏使用卡片。cell 插槽可格式化单元格（金额以字符串传入，0 值也由宿主显式格式化），actions 插槽可自行处理行操作或调用 select(row) 触发 select 事件；未传插槽时保留默认文本与「查看详情」按钮。选择与行操作相互独立。",
    error:
      "以页内下标当作 id 会造成跨页误选，每条记录需要稳定的唯一字符串；自定义 actions 时如需复用 select 事件，请调用 select(row)，并保留含可见文字的可访问名。",
  },
  {
    name: "HnPagination",
    title: "分页",
    group: "列表",
    body: '<HnPagination v-model="page" v-model:page-size="size" :total="38" :sizes="sizes" />',
    state: "const page = ref(1)\nconst size = ref(5)\nconst sizes = [5, 10, 20]",
    platform: "各端从第 1 页开始，窄屏分页控件会折行。",
    error: "total 要传总记录数，传当前页条数会导致下一页不可用。",
  },
  {
    name: "HnEmpty",
    title: "空态与重试",
    group: "列表",
    body: '<HnEmpty v-if="failed" error label="加载失败" action="重新加载" @action="failed = false" />\n<HnEmpty v-else label="暂无项目" />',
    state: "const failed = ref(true)",
    platform: "浏览器和微信都由父级监听 action 处理重试，此处模拟成功后的空列表。",
    error: "只设置 action 文案不会发起请求。加载失败和暂无数据应分别展示。",
  },
  {
    name: "HnSkeleton",
    title: "骨架屏",
    group: "列表",
    body: '<HnSwitch v-model="busy" label="模拟加载" />\n<HnSkeleton v-if="busy" :rows="3" label="加载项目" />\n<text v-else>春日手账</text>',
    state: "const busy = ref(true)",
    platform: "浏览器和微信都使用静态占位，默认 3 行，最多 20 行。",
    error: "加载结束后要切换为真实内容、空态或错误提示，避免一直占位。",
  },
  ...foundation,
  ...controls,
  ...display,
  ...navigation,
  ...business,
  ...mobile,
  ...moments_forms_a,
  ...moments_forms_b,
  ...moments_forms_c,
  ...moments_switches,
  ...moments_actions,
  ...moments_gestures_a,
  ...moments_gestures_b,
  ...moments_visual,
  ...gap_viz,
  ...gap_extras,
  ...gap_forms,
];
