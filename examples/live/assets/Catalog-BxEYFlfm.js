import{d as v,o as s,a as u,x as c,e as d,u as n,k as V,b as i,t as y,r as m,R as M,A as Q,H as N,a1 as A,a8 as ee,P as se,T as j,f as $,ab as le,g as P,D as oe,a2 as ne,s as p,E as de,ac as ie,O as ue,B as pe,q as k,a5 as F,a7 as ce,h,ad as B,ae as O,af as G,ag as R,ah as me,ai as ke,aj as ve,ak as fe,_ as ye,l as ge,al as be,C as xe,Y as he,am as _e,an as Y,y as qe,ao as He,ap as $e,aq as Ve,ar as De,S as we,as as Pe,j as Se,at as Ie,X as Be,M as Ce,Q as Te,au as je,N as K,av as Re,aw as W,ax as Me,ay as Ue,V as Le,az as ze,L as Ee,aA as Ne,aB as Ae,aC as Fe,aD as Oe,i as Ge,aE as J,p as Ye,W as Ke,aF as We,K as Je,aG as Xe,m as Ze,Z as Qe,aH as ea,aI as aa,aJ as ta,aK as ra,aL as sa,aM as la,aN as oa,aO as na,aP as da,U as ia,aQ as ua,aR as pa,aS as ca,aT as ma,aU as ka,aV as va,aW as fa,aX as ya,aY as ga,aZ as ba,a_ as xa,a$ as X,b0 as ha,b1 as _a,b2 as qa,b3 as Ha,b4 as $a,b5 as Va,b6 as Da,b7 as wa,b8 as Pa,b9 as Sa,ba as Ia,bb as Ba,bc as Ca,bd as Ta,be as ja,bf as Ra,bg as Ma,bh as Ua,bi as La,bj as za,bk as Ea,bl as Na,bm as Aa,bn as Fa,bo as Oa,bp as Ga,bq as Ya,br as Ka,bs as Wa,$ as Ja,a0 as Xa,F as C,v as T,c as Z}from"./index-CorP3-P6.js";const U=[{name:"HnButton",title:"按钮",group:"基础",platform:'Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click；variant="copy" 只负责复制反馈动效，copied 由宿主在剪贴板成功后设置。',error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁；复制失败时不要提前传入 copied。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"},{key:"variant",required:!1,type:'"copy"'},{key:"copied",required:!1,type:"boolean"},{key:"copiedLabel",required:!1,type:"string"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton primary label="新建项目" @click="count++" />
    <HnButton disabled label="暂不可用" />
    <span>已点击 {{ count }} 次</span>
    <HnButton variant="copy" label="复制链接" :copied="copied" @click="copied = !copied" />
    <span>{{ copied ? "已复制状态已显示" : "点击查看复制反馈" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const count = ref(0)
const copied = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTag",title:"状态标签",group:"基础",platform:"微信与浏览器共用主题色，状态需要同时提供文字。",error:"只用颜色区分状态会丢失语义，应传入明确的 label。",props:[{key:"label",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTag label="草稿" />
    <HnTag kind="success" label="已发布" />
    <HnTag kind="error" label="发布失败" />
  </div>
</template>
<script setup lang="ts">
import { HnTag } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInput",title:"输入框",group:"表单",platform:"浏览器和微信输入事件结构不同，v-model 统一返回字符串；提交边界（失焦 / 确认）会先同步 H5 当前文本。",error:"空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"limit",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInput v-model="name" label="项目名称" placeholder="输入项目名称" :limit="20" required />
    <span>已输入 {{ name.length }} 个字符</span>
    <button class="hx-inline" @click="snapshot = name">读取当前值</button><span>提交值：{{ snapshot || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInput } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
const snapshot = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSelect",title:"下拉选择",group:"表单",platform:"宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。类型契约：经包根入口（Vue 工程从 @vunojs-ui/vue 导入；uni 工程整包导入 @vunojs-ui/uni 时同样经 index.ts/contracts.ts 收窄）时，multiple 与 modelValue 按判别联合收窄（multiple: true 要求 string[]，单选要求 string），错配值会被严格类型检查拒绝；uni 端直接引用单组件 @vunojs-ui/uni/HnSelect.vue 时 props 声明为 string | string[]，不按 multiple 判别，错配不会在编译期报错，需要在调用方或封装层自行约束。",error:"公开类型按 multiple 判别 modelValue 与 update 负载：单选用字符串，多选用字符串数组，点选立即回写。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"searchable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSelect v-model="category" label="分类" :options="options" searchable />
    <HnSelect v-model="many" multiple label="多个分类" :options="options" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSelect } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const many=ref<string[]>([])
const category = ref("随笔")
const options = ["随笔", "摄像", "旅行", "摄影"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDatePicker",title:"日期选择器",group:"表单",platform:"各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。类型契约：经包根入口（Vue 工程从 @vunojs-ui/vue 导入；uni 工程整包导入 @vunojs-ui/uni 时同样经 index.ts/contracts.ts 收窄）时，range 与 modelValue 按判别联合收窄（range: true 要求 string[]，单日要求 string），错配值会被严格类型检查拒绝；uni 端直接引用单组件 @vunojs-ui/uni/HnDatePicker.vue 时 props 声明为 string | string[]，不按 range 判别，错配不会在编译期报错，需要在调用方或封装层自行约束。",error:"min 晚于 max 会禁用选择。公开类型按 range 判别：单日用字符串，范围用字符串数组。",props:[{key:"modelValue",required:!0,type:"string | string[]"},{key:"label",required:!0,type:"string"},{key:"range",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDatePicker v-model="date" label="发布日期" />
    <HnDatePicker v-model="period" label="统计周期" range min="2028-02-01" max="2028-03-31" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDatePicker } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const date = ref("2028-02-29")
const period = ref<string[]>(["2028-02-16", "2028-02-29"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 358px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRadio",title:"单选",group:"表单",platform:"浏览器支持键盘聚焦后激活，微信通过点击切换。",error:"重复选项无法区分，options 中每个字符串应唯一。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRadio v-model="priority" label="优先级" :options="levels" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRadio } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const priority = ref("中")
const levels = ["低", "中", "高"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCheckbox",title:"多选",group:"表单",platform:"浏览器和微信都以字符串数组保存选择，不依赖原生表单序列化。",error:"用逗号拼接的字符串不能代替数组。无选择时传空数组。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string[]"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCheckbox v-model="tags" label="项目标签" :options="choices" :disabled-options="blocked" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCheckbox } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const tags = ref(["设计"])
const choices = ["设计", "开发", "归档"]
const blocked = ["归档"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwitch",title:"开关",group:"表单",platform:'浏览器可通过键盘操作，微信点击切换，两端都返回布尔值；variant="ink" 只改变墨色铺开的视觉，不改变布尔值语义。',error:'字符串 "false" 仍是真值。请用布尔值 false。',props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"variant",required:!1,type:'"ink"'}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="active" label="更新提醒" />
    <span>{{ active ? "已开启" : "已关闭" }}</span>
    <span class="hx-muted">墨滴变体</span>
    <HnSwitch variant="ink" v-model="inkActive" label="墨滴提醒" />
    <span>{{ inkActive ? "墨滴已开启" : "墨滴已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const active = ref(true)
const inkActive = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnForm",title:"表单",group:"表单",platform:"浏览器与微信均通过 submit 事件提交，字段放在默认插槽。",error:"reset 只通知父级，未监听时草稿不会自动还原。",props:[{key:"label",required:!0,type:"string"},{key:"busy",required:!1,type:"boolean"},{key:"invalid",required:!1,type:"boolean"},{key:"cancelable",required:!1,type:"boolean"},{key:"submitLabel",required:!1,type:"string"}],events:[{key:"reset",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"},{key:"submit",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnForm label="新建项目" :invalid="!name.trim()" @reset="reset" @submit="save">
      <HnInput v-model="name" required label="项目名称" />
    </HnForm>
    <span>{{ result }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnForm, HnInput } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
const result = ref("")
function save() { result.value = "已提交 " + name.value.trim() }
function reset() { name.value = ""; result.value = "" }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDialog",title:"确认对话框",group:"反馈",platform:"浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩；locked 且无交互子项时焦点落在面板，确认/取消同轮互斥。",error:"仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked；异步提交由业务配合。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"customActions",required:!1,type:"boolean"},{key:"locked",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"confirm",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="发布项目" primary @click="open = true" />
    <HnDialog v-model="open" title="确认发布" @confirm="result = '已发布'" @cancel="result = '已取消'">发布后其他成员可见。</HnDialog>
    <span>{{ result }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnDialog } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const result = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopup",title:"弹出面板",group:"反馈",platform:"底部面板预留安全区，浏览器支持 Esc，微信使用遮罩或按钮关闭。",error:"插槽内按钮不会自动关闭面板，完成后要更新绑定值。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"position",required:!1,type:'"center" | "bottom"'},{key:"cancelLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="更多操作" @click="open = true" />
    <HnPopup v-model="open" position="bottom" title="项目操作">
      <HnButton label="查看项目详情" @click="choose(0)" />
      <HnButton label="管理成员" @click="choose(1)" />
    </HnPopup>
    <span v-if="action">{{ action }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnPopup } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const action = ref('')
function choose(i:number){action.value=['已选择项目详情','已选择成员管理'][i];open.value=false}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnToast",title:"轻提示",group:"反馈",platform:"浏览器和微信均在页面内显示，不依赖系统提示框。",error:"duration 为 0 时不会自动关闭，需要主动清空消息。",props:[{key:"modelValue",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'},{key:"duration",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示提示" @click="message = '已保存草稿'" />
    <HnToast v-model="message" kind="success" :duration="2000" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnToast } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const message = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoading",title:"加载提示",group:"反馈",platform:"开启 mask 后浏览器会锁定滚动并管理焦点，微信需另外验证触摸行为。",error:"遮罩不能替代请求互斥。请求失败或取消后也要恢复 active。",props:[{key:"active",required:!0,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"mask",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="显示加载提示" />
    <HnLoading :active="busy" label="正在获取项目" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch, HnLoading } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTable",title:"数据表格",group:"列表",platform:"760px 起使用表格，小屏使用卡片。cell 插槽可格式化单元格（金额以字符串传入，0 值也由宿主显式格式化），actions 插槽可自行处理行操作或调用 select(row) 触发 select 事件；未传插槽时保留默认文本与「查看详情」按钮。选择与行操作相互独立。",error:"以页内下标当作 id 会造成跨页误选，每条记录需要稳定的唯一字符串；自定义 actions 时如需复用 select 事件，请调用 select(row)，并保留含可见文字的可访问名。",props:[{key:"selectable",required:!1,type:"boolean"},{key:"checkedIds",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"rows",required:!0,type:"({ id: string } & Record<string, string>)[]"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"update:checkedIds",required:!0,type:"[ids: string[]]"}],slots:["cell","actions"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTable label="订单列表" :columns="columns" :rows="rows" selectable v-model:checked-ids="ids" @select="current = $event">
      <template #cell="{ row, column, value }">
        <span v-if="column.key === 'amount'">{{ formatAmount(value) }}</span>
        <span v-else>{{ value }}</span>
      </template>
      <template #actions="{ row, select }">
        <button class="hx-link" :aria-label="'查看详情：' + row.name + '（' + row.id + '）'" @click="select(row)">查看详情</button>
        <button class="hx-link" :aria-label="'复制编号：' + row.name + '（' + row.id + '）'" @click="copied = row.id">复制编号</button>
      </template>
    </HnTable>
    <span>已选 {{ ids.length }} 项，查看编号 {{ current }}</span>
    <span>已复制编号 {{ copied || "—" }}；0 元显示为 {{ formatAmount(0) }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTable } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const ids = ref<string[]>([])
const current = ref("未选择")
const copied = ref("")
const columns = [{key:"name", label:"项目名称"}, {key:"amount", label:"金额（元）"}]
const rows = [{id:"A1", name:"春日手账", amount:"128.5"}, {id:"B2", name:"拾光日历", amount:"0"}]
function formatAmount(value: string | number) { return "¥" + Number(value).toFixed(2) }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPagination",title:"分页",group:"列表",platform:"各端从第 1 页开始，窄屏分页控件会折行。",error:"total 要传总记录数，传当前页条数会导致下一页不可用。",props:[{key:"modelValue",required:!0,type:"number"},{key:"total",required:!0,type:"number"},{key:"pageSize",required:!0,type:"number"},{key:"sizes",required:!1,type:"number[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[page: number]"},{key:"update:pageSize",required:!0,type:"[size: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPagination v-model="page" v-model:page-size="size" :total="38" :sizes="sizes" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPagination } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const page = ref(1)
const size = ref(5)
const sizes = [5, 10, 20]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnEmpty",title:"空态与重试",group:"列表",platform:"浏览器和微信都由父级监听 action 处理重试，此处模拟成功后的空列表。",error:"只设置 action 文案不会发起请求。加载失败和暂无数据应分别展示。",props:[{key:"label",required:!0,type:"string"},{key:"action",required:!1,type:"string"},{key:"error",required:!1,type:"boolean"}],events:[{key:"action",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnEmpty v-if="failed" error label="加载失败" action="重新加载" @action="failed = false" />
    <HnEmpty v-else label="暂无项目" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnEmpty } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const failed = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSkeleton",title:"骨架屏",group:"列表",platform:"浏览器和微信都使用静态占位，默认 3 行，最多 20 行。",error:"加载结束后要切换为真实内容、空态或错误提示，避免一直占位。",props:[{key:"rows",required:!1,type:"number"},{key:"label",required:!1,type:"string"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="模拟加载" />
    <HnSkeleton v-if="busy" :rows="3" label="加载项目" />
    <span v-else>春日手账</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch, HnSkeleton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnIcon",title:"图标",group:"基础",platform:"图标为 Vuno 自研原创：210 个图标、8 个分组、21 个旧名称别名（共 231 个可用名称）；24×24 视框、2px 圆角描边经 mask 用 currentColor 着色，全部从零绘制，不依赖任何第三方图标库。默认 20px，size 支持 12 至 96px，stroke-width 支持 1 至 3；完整清单见官网 /icons/。",error:"独立传意时提供 label，装饰性图标自动 aria-hidden；未知名称不渲染。图标清单与分组可导入 iconCatalog、iconGroups、iconNames。微信端仅静态编译，mask 运行时着色待真机复核。",props:[{key:"name",required:!0,type:"IconName"},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"},{key:"strokeWidth",required:!1,type:"number"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <div class="hx-space" style="gap: 14px; align-items: center">
      <HnIcon name="search" label="搜索" :size="28" :stroke-width="2" />
      <HnIcon name="home" />
      <HnIcon name="user" />
      <HnIcon name="users" />
      <HnIcon name="settings" />
      <HnIcon name="menu" />
      <HnIcon name="layout-grid" />
      <HnIcon name="list" />
      <HnIcon name="plus" />
      <HnIcon name="minus" />
      <HnIcon name="pencil" />
      <HnIcon name="trash-2" />
      <HnIcon name="download" />
      <HnIcon name="upload" />
      <HnIcon name="calendar" />
      <HnIcon name="clock" />
      <HnIcon name="bell" />
      <HnIcon name="mail" />
      <HnIcon name="lock" />
      <HnIcon name="eye" />
      <HnIcon name="image" />
      <HnIcon name="play" />
      <HnIcon name="pause" />
      <HnIcon name="heart" />
      <HnIcon name="star" />
      <HnIcon name="circle-check" />
      <HnIcon name="triangle-alert" />
      <HnIcon name="info" />
      <HnIcon name="external-link" />
      <HnIcon name="link" />
    </div>
    <span>Vuno 自研原创线性图标：24×24 视框、2px 圆角描边；210 个图标分 8 组，并保留 21 个旧名称别名。</span>
  </div>
</template>
<script setup lang="ts">
import { HnIcon } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMotionIcon",title:"动效图标",group:"基础",platform:"UI-53：把 UI Moments 的 18 个原创加载动效独立重实现为循环图标，与静态 HnIcon 分开（静态表意用 HnIcon，加载/处理中用 HnMotionIcon）。默认 64px，size 支持 24–160px；color 默认继承 currentColor；paused 可暂停；prefers-reduced-motion 下显示静态定格；H5 离屏自动暂停。全部是 view/text 与 CSS 关键帧，无图片、无运行时依赖。",error:"动效图标不能作为唯一的状态提示，请同时保留文字；循环图标不要替代静态表意图标或按钮文字。label 用于独立传意，装饰性自动 aria-hidden。完整 18 个形态见官网 /motion-icons/；微信端仅做静态编译，动画运行时待真机复核。",props:[{key:"name",required:!0,type:"MotionIconName"},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"},{key:"paused",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 18px 22px">
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px"><HnMotionIcon name="paper-fold" :size="52" color="var(--hn-accent)" /><span>纸张折叠</span></div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px"><HnMotionIcon name="tide-ring" :size="52" color="var(--hn-accent)" /><span>潮环</span></div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px"><HnMotionIcon name="pixel-snake" :size="52" color="var(--hn-accent)" /><span>方阵蛇</span></div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px"><HnMotionIcon name="orbit-pair" :size="52" color="var(--hn-accent)" /><span>双星绕行</span></div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px"><HnMotionIcon name="sand-turn" :size="52" color="var(--hn-accent)" /><span>翻转沙漏</span></div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px"><HnMotionIcon name="draft-card" :size="52" color="var(--hn-accent)" /><span>文稿骨架</span></div>
    </div>
    <span>18 个原创动效图标，与 210 个静态 HnIcon 分开；这里展示 6 个，完整画廊见官网「动效图标」。</span>
  </div>
</template>
<script setup lang="ts">
import { HnMotionIcon } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTypography",title:"文字",group:"基础",platform:"默认正文，设 lines 启用截断。",error:"展开按钮需要同时指定行数和 expandable。",props:[{key:"kind",required:!1,type:'"title" | "body" | "muted"'},{key:"lines",required:!1,type:"number"},{key:"expandable",required:!1,type:"boolean"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTypography kind="title">每周摘要</HnTypography>
    <HnTypography :lines="1" expandable>本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。</HnTypography>
  </div>
</template>
<script setup lang="ts">
import { HnTypography } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLink",title:"链接",group:"基础",platform:"浏览器默认当前页，external 隔离新窗口。微信仅发 click，由宿主处理跳转。",error:"仅支持 HTTP(S)、站内绝对路径和锚点。",props:[{key:"href",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"block",required:!1,type:"boolean"},{key:"external",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[href: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLink href="https://vunojs.com" label="访问网站" external />
    <HnLink href="javascript:void(0)" label="无效地址" />
  </div>
</template>
<script setup lang="ts">
import { HnLink } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDivider",title:"分割线",group:"基础",platform:"默认水平，间距 12px。vertical 适合横排容器。",error:"无文字时仅用于装饰。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"gap",required:!1,type:"number"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDivider label="今天" />
    <HnDivider :gap="8" />
  </div>
</template>
<script setup lang="ts">
import { HnDivider } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSpace",title:"间距",group:"基础",platform:"默认横排，可换行，间距 8px。",error:"nowrap 可能导致长内容溢出。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"gap",required:!1,type:"number"},{key:"nowrap",required:!1,type:"boolean"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSpace :gap="12"><span>设计</span><span>开发</span><span>交付</span></HnSpace>
  </div>
</template>
<script setup lang="ts">
import { HnSpace } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnGrid",title:"栅格",group:"布局",platform:"默认三列，窄屏一列。cells 的 span 和 offset 受列数约束。",error:"每个 cell 需要稳定唯一的 key。",props:[{key:"columns",required:!1,type:"number"},{key:"mobile",required:!1,type:"number"},{key:"gap",required:!1,type:"number"},{key:"cells",required:!1,type:"{ key: string; label: string; span?: number; offset?: number }[]"}],events:[],slots:["cell","default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnGrid :columns="3" :cells="[{key:'a',label:'项目',span:2},{key:'b',label:'状态'}]" />
  </div>
</template>
<script setup lang="ts">
import { HnGrid } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnContainer",title:"容器",group:"布局",platform:"默认最大宽度 1120px，两侧 16px。",error:"容器不接管页面滚动。",props:[{key:"width",required:!1,type:"number"},{key:"padding",required:!1,type:"number"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnContainer :width="460">居中的阅读区</HnContainer>
  </div>
</template>
<script setup lang="ts">
import { HnContainer } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCard",title:"卡片",group:"布局",platform:"标题、说明均可省略，操作放入 actions。",error:"不要在嵌套面板重复添加留白。",props:[{key:"title",required:!1,type:"string"},{key:"description",required:!1,type:"string"}],events:[],slots:["actions","default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCard title="项目周报" description="更新于周一"><template #actions><span>草稿</span></template><span>本周完成组件中心验收。</span></HnCard>
  </div>
</template>
<script setup lang="ts">
import { HnCard } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSidebar",title:"侧边栏",group:"布局",platform:"默认宽度 240px，窄屏抽屉，浏览器 Esc 关闭抽屉。",error:"需回写 v-model，导航由宿主处理。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!1,type:"string"},{key:"width",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSidebar v-model="open" title="目录"><span>项目概览</span><span>成员管理</span></HnSidebar>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSidebar } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResponsive",title:"响应式布局",group:"布局",platform:"760px 以下使用 narrow 插槽，默认回退普通内容。",error:"切换插槽会销毁子树，请外置需要保留的状态。",props:[{key:"only",required:!1,type:'"wide" | "narrow"'}],events:[],slots:["narrow","default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResponsive :only="undefined"><template #narrow>紧凑模式</template><span>宽屏模式</span></HnResponsive>
  </div>
</template>
<script setup lang="ts">
import { HnResponsive } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSplitter",title:"面板分隔",group:"布局",platform:"默认范围 15–85%，复位至 50%。浏览器支持拖动、左右键和 Home、End。微信使用折叠与复位。",error:"比例为数字，0 表示折叠。",props:[{key:"modelValue",required:!0,type:"number"},{key:"initial",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:["first","default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSplitter v-model="ratio"><template #first>目录 {{ratio}}%</template><span>文档内容</span></HnSplitter>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSplitter } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const ratio=ref(35)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSlider",title:"滑块",group:"表单",platform:"默认范围 0–100，步长 1，松开后才提交。",error:"区间按从小到大传入两个值。",props:[{key:"modelValue",required:!0,type:"number | number[]"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"ticks",required:!1,type:"number[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | number[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSlider label="预算范围" v-model="value" :step="5" :ticks="[0,50,100]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSlider } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|number[]>([20,70])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInputNumber",title:"数字输入",group:"表单",platform:"默认步长 1。失焦校验，长按加减连续调整；无效草稿保留上次有效 modelValue，validity 事件与 validate() 暴露草稿状态。",error:"空值请用 null，0 是有效数字；提交前需检查 validity / 调用 validate()，不要把旧 modelValue 当成已提交的草稿。",props:[{key:"modelValue",required:!0,type:"number | null"},{key:"label",required:!0,type:"string"},{key:"step",required:!1,type:"number"},{key:"precision",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | null]"},{key:"validity",required:!0,type:"[valid: boolean]"}],slots:[],methods:[{name:"validate",signature:"validate(): boolean",params:[],returns:"boolean",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"提交前校验草稿并返回是否合法；不改变已提交的 modelValue，但会显示错误并更新 validity。",call:`const number = ref<InstanceType<typeof HnInputNumber>>();
const valid = number.value?.validate();`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInputNumber label="人数" v-model="value" :min="0" :max="10" />
    <button class="hx-inline" @click="snapshot = String(value ?? '')">读取当前值</button><span>提交值：{{ snapshot || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInputNumber } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|null>(0)
const snapshot=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTextarea",title:"多行输入",group:"表单",platform:"默认不限长度，计数按 UTF-16 单元。微信使用宿主自适应高度。",error:"输入法合成期间不要在父级重写内容。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"limit",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"autoHeight",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[text: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTextarea label="描述" v-model="value" :limit="120" auto-height />
    <button class="hx-inline" @click="snapshot = value">读取当前值</button><span>提交值：{{ snapshot || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTextarea } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref('')
const snapshot=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRating",title:"评分",group:"表单",platform:'默认整星。半星模式重复点击同一颗星可选整星，浏览器支持左右键；variant="pebble" 使用石子外观，选中时回弹，仍保持相同评分与清除语义。',error:"只读时不能清除。",props:[{key:"modelValue",required:!0,type:"number"},{key:"label",required:!0,type:"string"},{key:"half",required:!1,type:"boolean"},{key:"readonly",required:!1,type:"boolean"},{key:"clearable",required:!1,type:"boolean"},{key:"variant",required:!1,type:'"pebble"'}],events:[{key:"update:modelValue",required:!0,type:"[n: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRating label="体验" v-model="value" half clearable />
    <span class="hx-muted">石子变体</span>
    <HnRating variant="pebble" label="石子评分" v-model="value2" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRating } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref(3.5)
const value2=ref(2)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSegmented",title:"分段控制器",group:"表单",platform:"浏览器支持左右键和首尾键，小屏横向滚动。",error:"选项名必须唯一。",props:[{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[item: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSegmented label="视图" v-model="value" :options="['列表','看板','日历']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSegmented } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref("列表")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimePicker",title:"时间选择",group:"日期",platform:"默认 HH:mm，seconds 开启秒，步长作用于分钟。",error:"边界与值必须使用相同精度，清空返回空字符串。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"step",required:!1,type:"number"},{key:"seconds",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[time: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimePicker label="开始时间" v-model="value" :step="15" min="09:00" max="18:00" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTimePicker } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref("09:30")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCalendar",title:"日历",group:"日期",platform:"周一为首日，传 YYYY-MM-DD，支持 mark 插槽。",error:"不传时间戳，边界请传合法日期。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"marks",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[date: string]"}],slots:["mark"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCalendar v-model="value" :marks="['2028-02-29']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCalendar } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02-29")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnYearMonthPicker",title:"年月选择",group:"日期",platform:"使用本地年月，范围含起止月份。",error:"值必须是 YYYY-MM，月份补零。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[month: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnYearMonthPicker v-model="value" min="2027-08" max="2029-09" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnYearMonthPicker } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnOtpInput",title:"验证码输入",group:"表单",platform:"逐位输入、整段粘贴、退格回上一格、左右键移动；H5 自动聚焦下一格，微信端可逐格点击。value 始终是完整字符串。",error:"验证码校验与发送频率须由服务端负责；不要记录或回显完整验证码。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"length",required:!1,type:"number"},{key:"numeric",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"},{key:"complete",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnOtpInput v-model="code" :length="4" label="短信验证码" hint="演示：输入任意 4 位数字" @complete="done = true" />
    <span role="status">{{ code ? "已输入 " + code.length + " / 4 位" : "请输入验证码" }}{{ done ? " · 已完成" : "" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnOtpInput } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const code = ref("")
const done = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTree",title:"树形控件",group:"数据展示",platform:"展开使用按钮或左右键，默认多选并向已加载叶子级联；结构变化后分支键归一为叶子，叶索引缓存供勾选态复用。",error:"节点键必须全树唯一，加载失败可重试。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"query",required:!1,type:"string"},{key:"single",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTree v-model="keys" :nodes="[{key:'a',label:'设计',children:[{key:'b',label:'视觉'},{key:'c',label:'交互'}]}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTree } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['b'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBadge",title:"徽标",group:"数据展示",platform:"默认上限 99，支持 dot。",error:"小圆点需配可读 label。",props:[{key:"value",required:!1,type:"number | string"},{key:"max",required:!1,type:"number"},{key:"dot",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBadge :value="126"><span>未读消息</span></HnBadge>
  </div>
</template>
<script setup lang="ts">
import { HnBadge } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAvatar",title:"头像",group:"数据展示",platform:"默认圆形 40px，图片失败显示首字或插槽。",error:"使用可信图片地址。",props:[{key:"src",required:!1,type:"string"},{key:"name",required:!0,type:"string"},{key:"size",required:!1,type:"number"},{key:"square",required:!1,type:"boolean"},{key:"stacked",required:!1,type:"boolean"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAvatar name="林青" :size="48" />
  </div>
</template>
<script setup lang="ts">
import { HnAvatar } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnList",title:"列表",group:"数据展示",platform:"支持 loading、empty 与 more 插槽。",error:"请求中应传 loading 防止重复操作。",props:[{key:"items",required:!0,type:"{ key: string; title: string; description?: string }[]"},{key:"loading",required:!1,type:"boolean"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default","loading","empty","more"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnList :items="items" :more="items.length<3" @more="items.push({key:String(items.length),title:'新任务'})" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnList } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const items=ref([{key:'0',title:'验收项目'}])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDescriptions",title:"描述列表",group:"数据展示",platform:"默认两列，移动端一列。",error:"空值使用占位，0 保留显示。",props:[{key:"items",required:!0,type:"{ label: string; value?: string | number | null; span?: number }[]"},{key:"columns",required:!1,type:"number"},{key:"placeholder",required:!1,type:"string"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDescriptions :items="[{label:'负责人',value:'陈明'},{label:'任务数',value:0},{label:'备注',span:2}]" />
  </div>
</template>
<script setup lang="ts">
import { HnDescriptions } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入；非有限数字显示 —，趋势隐藏。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStatistic label="本月访问量" :value="13268" :trend="12.5" />
  </div>
</template>
<script setup lang="ts">
import { HnStatistic } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimeline",title:"时间线",group:"数据展示",platform:"时间文本由宿主格式化。",error:"请按展示顺序传入节点。",props:[{key:"items",required:!0,type:"{ key: string; title: string; time: string; status?: string }[]"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimeline :items="[{key:'1',time:'09:00',title:'提交申请'},{key:'2',time:'10:30',title:'完成审核',status:'通过'}]" />
  </div>
</template>
<script setup lang="ts">
import { HnTimeline } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCollapse",title:"折叠面板",group:"数据展示",platform:"默认多开并保留内容，按钮可用回车切换。",error:"destroy 模式会销毁内部状态。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"items",required:!0,type:"{ key: string; title: string; content?: string; disabled?: boolean }[]"},{key:"accordion",required:!1,type:"boolean"},{key:"destroy",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:["title","default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCollapse v-model="keys" :items="[{key:'a',title:'支持平台',content:'Vue 3、H5、微信小程序'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCollapse } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:'支持 circle；不传 value 或非有限数字按忙碌（不确定）显示。variant="tide" 以水位与缓动波纹呈现同一进度值，仍遵守 aria-valuenow 与 threshold。',error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"},{key:"variant",required:!1,type:'"tide"'}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProgress label="完成进度" :value="75" :threshold="70" />
    <span class="hx-muted">潮汐变体</span>
    <HnProgress variant="tide" label="潮汐进度" :value="tide" :threshold="80" />
    <HnButton label="设为 100%" @click="tide = 100" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProgress, HnButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const tide=ref(64)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px；index 变化即定位，重复定位同一值调用 scrollTo(index)。more 触底加载，离开底部或数据更新后可重试，不足一屏时挂载/更新后自动触发。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],methods:[{name:"scrollTo",signature:"scrollTo(index: number): void",params:[{name:"index",type:"number",optional:!1}],returns:"void",paramsText:"index: number",platform:"Vue / uni H5 / 微信均可用；微信经 scroll-top 邻近值触发同值重定位",hint:"定位到第 index 行（从 0 开始，越界夹到首尾）；重复调用同一 index 也会重新定位。",call:`const list = ref<InstanceType<typeof HnVirtualList>>();
list.value?.scrollTo(4);`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnVirtualList :items="items" :height="176" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnVirtualList } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const items=Array.from({length:1000},(_,i)=>({key:String(i),label:"项目 "+(i+1)}))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnImage",title:"图片",group:"数据展示",platform:"无地址或加载失败时显示占位，preview 发出预览事件。",error:"宿主负责鉴权和临时地址回收。",props:[{key:"src",required:!0,type:"string"},{key:"alt",required:!0,type:"string"},{key:"ratio",required:!1,type:"number"},{key:"preview",required:!1,type:"boolean"},{key:"lazy",required:!1,type:"boolean"}],events:[{key:"preview",required:!0,type:"[src: string]"}],slots:["placeholder"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnImage :src="cover" alt="湖畔日出" :ratio="2" />
    <span>图片加载失败时</span>
    <HnImage src="" alt="缺失的封面" :ratio="4" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnImage } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const cover=ref("data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnWatermark",title:"水印",group:"数据展示",platform:"水印层 aria-hidden、pointer-events:none，覆盖默认插槽；SVG 瓦片随内容、配色与间距重算。微信端仅静态编译验证。",error:"水印是辅助标识，不能替代权限、脱敏或防截屏。",props:[{key:"content",required:!0,type:"string | string[]"},{key:"fontSize",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"rotate",required:!1,type:"number"},{key:"gapX",required:!1,type:"number"},{key:"gapY",required:!1,type:"number"},{key:"opacity",required:!1,type:"number"},{key:"zIndex",required:!1,type:"number"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnWatermark :content="mark">
      <div class="hx-card" style="padding: 24px; min-height: 120px"><span>交付资料 · 内部预览</span></div>
    </HnWatermark>
    <HnButton label="更换水印" @click="mark = '仅限项目组 · 2026-12'" />
    <span>当前：{{ mark }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnWatermark, HnButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const mark = ref("Vuno JS · 内部资料")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNotification",title:"通知",group:"反馈",platform:"默认 4500ms，同键保留最后一条。",error:"宿主收到 close 必须移除对应键。",props:[{key:"items",required:!0,type:"NoticeItem[]"}],events:[{key:"close",required:!0,type:"[key: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示通知" @click="showNotice" />
    <span>通知队列 · {{ items.length }}</span>
    <HnNotification :items="items" @close="items=items.filter(x=>x.key!==$event)" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnNotification } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const notice = {key:'done', title:'保存完成', message:'草稿已保留', duration:5000}
const items = ref([notice])
function showNotice(){ items.value = [{ ...notice }] }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDrawer",title:"抽屉",group:"反馈",platform:"默认右侧，可用 left 或 bottom。浏览器 Esc 关闭。",error:"请回写开关状态。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"side",required:!1,type:'"left" | "right" | "bottom"'}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="打开抽屉" @click="start" />
    <span>负责人 · {{ owner }}</span>
    <HnDrawer title="筛选项目" v-model="open">
      <HnRadio label="负责人" :options="people" v-model="draft" />
      <HnButton primary label="应用筛选" @click="apply" />
    </HnDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnDrawer, HnRadio } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const people = ['全部成员', '林晓', '陈雨']
const owner = ref(people[0])
const draft = ref(owner.value)
function start(){ draft.value=owner.value; open.value=true }
function apply(){ owner.value=draft.value; open.value=false }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopconfirm",title:"气泡确认",group:"反馈",platform:"确认函数等待 Promise，失败可重试。",error:"危险操作需在服务端复验。",props:[{key:"label",required:!0,type:"string"},{key:"message",required:!0,type:"string"},{key:"danger",required:!1,type:"boolean"},{key:"confirm",required:!1,type:"() => Promise<void>"}],events:[{key:"confirmed",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopconfirm label="删除草稿" message="确认删除？" danger @confirmed="removed=true" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPopconfirm } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const removed=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAlert",title:"提示条",group:"反馈",platform:"默认常驻，closable 可关闭。",error:"错误级别传 error。",props:[{key:"title",required:!0,type:"string"},{key:"message",required:!1,type:"string"},{key:"kind",required:!1,type:'"error" | "success" | "info"'},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAlert title="同步提醒" message="离线时只保留本地草稿。" closable />
  </div>
</template>
<script setup lang="ts">
import { HnAlert } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResult",title:"结果页",group:"反馈",platform:"宿主处理 action 和 secondary。",error:"状态需要匹配真实结果。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"status",required:!0,type:'"success" | "error" | "forbidden"'},{key:"action",required:!0,type:"string"},{key:"secondary",required:!1,type:"string"}],events:[{key:"action",required:!0,type:"[]"},{key:"secondary",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResult title="无法读取" status="error" action="重试" @action="tries++" />
    <span>尝试 {{tries}} 次</span>
    <HnDivider :gap="4" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnResult, HnDivider } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const tries=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTooltip",title:"文字提示",group:"反馈",platform:"浏览器悬停或聚焦，触屏点击。",error:"不要将关键提示只放在气泡中。",props:[{key:"label",required:!0,type:"string"},{key:"content",required:!0,type:"string"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTooltip label="保留时长" content="默认保留最近七天的操作记录。" />
  </div>
</template>
<script setup lang="ts">
import { HnTooltip } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopover",title:"气泡卡片",group:"反馈",platform:"默认点击触发，浏览器可选 hover。",error:"不要把气泡用作模态确认。",props:[{key:"label",required:!0,type:"string"},{key:"hover",required:!1,type:"boolean"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopover label="查看详情">本周计划完成三次交付。</HnPopover>
  </div>
</template>
<script setup lang="ts">
import { HnPopover } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，打开期间随滚动/缩放重算高亮；微信或缺少目标时显示步骤卡。打开时重置进度，不随 steps 引用变化。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="开始引导" @click="open=true" />
    <HnTour v-model="open" :steps="[{title:'创建项目',message:'填写名称'},{title:'完成',message:'保存草稿'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnTour } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠；items[].icon 可选，传入 HnIcon 图标名并以 16px 显示。",error:"选中键由宿主控制；collapsed 时只显示首字，不显示图标。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean; icon?: IconName }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMenu v-model="active" :items="items" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnMenu } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目",icon:"folder" as const},{key:"b",label:"成员",icon:"users" as const}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:'默认仅挂载当前项，keep 保留访问过的内容；modelValue 无匹配项时首项仍可 Tab 聚焦。variant="leaf" 为激活标签提供折页指示，不影响 tab 语义与键盘操作。',error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"},{key:"variant",required:!1,type:'"leaf"'}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabs id="leaf-sample" variant="leaf" v-model="leaf" :items="leafItems" />
    <HnTabs id="sample" v-model="active" :items="items" keep />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTabs } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a");const leafItems=[{key:"a",label:"全部"},{key:"b",label:"进行中"},{key:"c",label:"已完成"}];const leaf=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页；items 或 max 变化时恢复折叠。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBreadcrumb :items="['首页','项目','成员','详情']" :max="3" @select="index=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBreadcrumb } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSteps",title:"步骤条",group:"导航",platform:"从 0 开始，默认只读。",error:"clickable 只允许回到之前步骤或当前步骤。",props:[{key:"items",required:!0,type:"string[]"},{key:"current",required:!0,type:"number"},{key:"error",required:!1,type:"boolean"},{key:"vertical",required:!1,type:"boolean"},{key:"clickable",required:!1,type:"boolean"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSteps :items="['填写','确认','完成']" :current="1" />
  </div>
</template>
<script setup lang="ts">
import { HnSteps } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAnchor",title:"锚点",group:"导航",platform:"浏览器按 ID 定位，微信监听 select 并由页面滚动。",error:"目标缺失触发 missing。",props:[{key:"items",required:!0,type:"{ id: string; label: string }[]"},{key:"current",required:!1,type:"string"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"missing",required:!0,type:"[id: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAnchor :items="[{id:'overview',label:'概览'}]" />
    <div id="overview">项目概览</div>
    <HnDivider :gap="4" />
  </div>
</template>
<script setup lang="ts">
import { HnAnchor, HnDivider } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDropdown",title:"下拉菜单",group:"导航",platform:"浏览器方向键切换，Esc 关闭。",error:"传稳定键，禁用操作用 disabled。",props:[{key:"label",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; disabled?: boolean; danger?: boolean }[]"}],events:[{key:"select",required:!0,type:"[key: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDropdown label="选择页面" :items="items" @select="active=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDropdown } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBackTop",title:"回到顶部",group:"导航",platform:"默认阈值 320，微信传 scrollTop 并处理 back。",error:"target 传容器 ID。",props:[{key:"threshold",required:!1,type:"number"},{key:"target",required:!1,type:"string"},{key:"scrollTop",required:!1,type:"number"},{key:"instant",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <span>滚动后点击右下角按钮</span>
    <HnBackTop :threshold="0" instant />
  </div>
</template>
<script setup lang="ts">
import { HnBackTop } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPageHeader",title:"页头",group:"导航",platform:"actions 插槽可放操作。",error:"返回动作由宿主实现。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPageHeader title="项目管理" description="本周交付" back @back="count++" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPageHeader } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCommandPalette",title:"命令面板",group:"导航",platform:"打开后聚焦搜索框；↑↓ 循环移动，Enter 执行当前项，Esc 或点遮罩关闭。全局快捷键（如 Ctrl/⌘ K）由宿主绑定。",error:"快捷键需宿主自行注册并避让输入框；命令 key 必须唯一，选择后回写 v-model。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; hint?: string; keywords?: string }[]"},{key:"placeholder",required:!1,type:"string"},{key:"emptyText",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"select",required:!0,type:"[key: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="打开命令面板" @click="open = true" />
    <span>已选择：{{ last || "无" }}</span>
    <HnCommandPalette v-model="open" :items="commands" @select="last = $event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnCommandPalette } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const last = ref("")
const commands = [
  { key: "new-order", label: "新建订单", group: "操作", hint: "N" },
  { key: "export", label: "导出当前报表", group: "操作", hint: "E", keywords: "baobiao export" },
  { key: "orders", label: "打开订单中心", group: "导航", hint: "G O", keywords: "dingdan" },
  { key: "customers", label: "打开客户列表", group: "导航", hint: "G C", keywords: "kehu customer" },
  { key: "settings", label: "打开系统设置", group: "设置", hint: "G S", keywords: "shezhi" },
]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCascader",title:"级联选择",group:"高级表单",data:[{name:"chinaRegions",path:"china-regions"}],platform:"以键数组返回完整路径，支持懒加载；内置 chinaRegions 中国省市数据，默认定位到中国 / 浙江省 / 杭州市。",error:"搜索只包含已加载节点；清空、返回上级或外部替换模型后，旧的慢加载结果会被丢弃。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[path: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCascader v-model="path" :nodes="chinaRegions" label="地址" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCascader, chinaRegions } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const path=ref<string[]>(["CN","CN-33","CN-3301"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTreeSelect",title:"树形选择",group:"高级表单",platform:"默认单选，多选按叶子键级联。",error:"单选同样以数组回写。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"label",required:!0,type:"string"},{key:"load",required:!1,type:"Loader"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTreeSelect v-model="keys" :nodes="nodes" multiple label="范围" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTreeSelect } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]},{key:'south',label:'华南',children:[{key:'gz',label:'广州'},{key:'gx',label:'广西'}]}];const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchSelect",title:"搜索选择",group:"高级表单",platform:"默认防抖 250ms，保留最新响应。",error:"样例使用内存数据，真实请求通过第二参数登记取消。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"search",required:!0,type:"(query: string, cancel: (fn: () => void) => void) => Promise<string[]>"},{key:"delay",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchSelect v-model="value" :search="search" label="城市" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchSelect } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value=ref('');const search=async(q:string)=>['长沙','上海','北京','长春','长治'].filter(x=>x.includes(q))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDynamicForm",title:"动态表单",group:"高级表单",platform:"支持文本字段、条件和分组，editable 可上移、移除、触发添加。",error:"动态增删由宿主回写 fields。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"modelValue",required:!0,type:"RecordValues"},{key:"editable",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"showErrors",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[data: RecordValues]"},{key:"update:fields",required:!0,type:"[fields: FieldSpec[]]"},{key:"add",required:!0,type:"[]"}],slots:[],methods:[{name:"flush",signature:"flush(): void",params:[],returns:"void",paramsText:"无",platform:"Vue / uni H5 生效；微信小程序无 DOM，为空操作",hint:"H5 提交或查询前调用，读取输入框当前文本并同步进模型；组合输入中的字段跳过。",call:`const form = ref<InstanceType<typeof HnDynamicForm>>();
form.value?.flush();`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDynamicForm v-model="values" :fields="fields" show-errors />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDynamicForm } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const values=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTransfer",title:"穿梭框",group:"高级表单",platform:"支持筛选，移动当前筛选内已选项。",error:"项目文本必须唯一。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTransfer v-model="keys" :items="['设计','研发','测试','测控']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTransfer } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['设计'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProTable",title:"高级表格",group:"高级业务",platform:"默认每页十条，跨页保留选择，查询重置选择；dataSourceKey 或页容量变化清空选择并回到第 1 页，ref.refresh() 刷新当前页。",error:"未传 dataSourceKey 时按 request 引用识别数据源，内联函数会触发重载；示例使用内存数据，批量操作需宿主授权。",props:[{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"request",required:!0,type:"( params: { page: number; size: number; query: string }, cancel: (fn: () => void) => void, ) => Promise<{ rows: Row[]; total: number }>"},{key:"pageSize",required:!1,type:"number"},{key:"dataSourceKey",required:!1,type:"string | number"},{key:"batchDisabled",required:!1,type:"boolean"},{key:"verifyBatch",required:!1,type:"(keys: string[]) => boolean | Promise<boolean>"}],events:[{key:"batch",required:!0,type:"[keys: string[]]"},{key:"select",required:!0,type:"[key: string]"}],slots:["actions"],methods:[{name:"refresh",signature:"refresh(): Promise<void>",params:[],returns:"Promise<void>",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"重新请求当前页，不清空页码、筛选和已选；不想重建 dataSourceKey 时使用。返回 Promise，本次加载结束后 resolve。",call:`const table = ref<InstanceType<typeof HnProTable>>();
await table.value?.refresh();`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProTable label="项目" :columns="[{key:'name',label:'项目名称'}]" :request="request" />
    <span>查询：{{ last || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProTable } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const last=ref('')
const all=[{id:'a',name:'周报'},{id:'b',name:'月报'},{id:'c',name:'项目计划'}]
const request=async({query}:{query:string})=>{last.value=query;const rows=all.filter(x=>x.name.includes(query));return {rows,total:rows.length}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProForm",title:"高级表单",group:"高级业务",platform:"读取和保存由宿主提供，保存后回读；显式 recordKey 变化才重载，同键回调替换只作废旧操作并保留草稿（refresh() 主动重读）；未给 recordKey 时回调身份变化仍触发重载。",error:"校验/超时/卸载后旧回调不会再写入；保存/查询前会同步 H5 当前输入文本。已发出的请求仍需宿主幂等与版本校验。模拟数据刷新后丢失。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"read",required:!0,type:"() => Promise<RecordValues>"},{key:"save",required:!0,type:"(data: RecordValues) => Promise<void>"},{key:"validate",required:!1,type:"(data: RecordValues) => Promise<string>"},{key:"recordKey",required:!1,type:"string | number"}],events:[],slots:["default"],methods:[{name:"refresh",signature:"refresh: () => Promise<void>",params:[],returns:"Promise<void>",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"主动重读当前记录；显式 recordKey 下只替换回调不会重读，需要重读时调用。返回 Promise，读取结束后 resolve。",call:`const form = ref<InstanceType<typeof HnProForm>>();
await form.value?.refresh();`},{name:"reload",signature:"reload: () => Promise<void>",params:[],returns:"Promise<void>",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"与 refresh() 等价，重读当前记录并重新应用 read 结果；返回 Promise，读取结束后 resolve。",call:`const form = ref<InstanceType<typeof HnProForm>>();
await form.value?.reload();`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProForm :fields="fields" :read="read" :save="save" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProForm } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];let data:Record<string,string>={name:'周报'};const read=async()=>({...data});const save=async(v:Record<string,string>)=>{data={...v}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnUpload",title:"上传管理",group:"高级业务",platform:"串行队列，默认超时 60 秒，使用本地失败样本演示重试。",error:"未上传真实文件，服务端必须复验权限、类型和大小。",props:[{key:"choose",required:!0,type:"() => Promise<LocalFile[]>"},{key:"request",required:!0,type:"( file: LocalFile, progress: (n: number) => void, cancel: (fn: () => void) => void, ) => Promise<void>"},{key:"accept",required:!1,type:"string[]"},{key:"maxSize",required:!1,type:"number"}],events:[{key:"preview",required:!0,type:"[file: LocalFile]"},{key:"success",required:!0,type:"[file: LocalFile]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnUpload :choose="choose" :request="request" :max-size="1024" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnUpload } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const choose=async()=>[{name:'模拟文件.txt',size:12,type:'text/plain'}];const request=async()=>{throw new Error('演示失败')}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAuth",title:"权限控制",group:"高级业务",platform:"默认要求全部权限，any 表示任一。",error:"仅控制界面，服务端仍需鉴权。",props:[{key:"grants",required:!0,type:"string[]"},{key:"requires",required:!0,type:"string[]"},{key:"any",required:!1,type:"boolean"},{key:"disable",required:!1,type:"boolean"}],events:[],slots:["default","disabled","fallback"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAuth :grants="['read']" :requires="['edit']"><span>编辑</span><template #fallback>仅可查看</template></HnAuth>
  </div>
</template>
<script setup lang="ts">
import { HnAuth } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchForm",title:"搜索表单",group:"高级业务",platform:"默认显示两个字段，支持自定义序列化；查询/保存边界会读取当前输入，避免 uni H5 的 input 节流丢最后一个字符。",error:"查询由宿主执行；重置清空草稿与查询值，不自动重新查询。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"initial",required:!1,type:"RecordValues"},{key:"limit",required:!1,type:"number"},{key:"serialize",required:!1,type:"(data: RecordValues) => RecordValues"}],events:[{key:"search",required:!0,type:"[data: RecordValues]"},{key:"reset",required:!0,type:"[data: RecordValues]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchForm :fields="fields" @search="query=$event" />
    <span>查询：{{ query.name || "—" }} · {{ query.owner || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchForm } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const query=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabBar",title:"底部导航",group:"移动端",platform:"默认固定到底部并预留安全区，inline 用于文档预览。",error:"避免和微信原生 tabBar 重叠。",props:[{key:"items",required:!0,type:"{ key: string; label: string; badge?: number }[]"},{key:"modelValue",required:!0,type:"string"},{key:"inline",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabBar v-model="active" inline :items="[{key:'a',label:'首页'},{key:'b',label:'消息',badge:3},{key:'c',label:'我的'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTabBar } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const active=ref('a')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnActionSheet",title:"操作面板",group:"移动端",platform:"底部弹出，选项按 label 返回。",error:"危险操作应二次确认。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"items",required:!0,type:"{ label: string; danger?: boolean; disabled?: boolean }[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"select",required:!0,type:"[label: string]"},{key:"cancel",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="展开操作" @click="open=true" />
    <HnActionSheet v-model="open" title="项目操作" :items="[{label:'分享'},{label:'删除',danger:true}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnActionSheet } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换；interval 毫秒开启播放（最低 1000ms），非循环到末页自动暂停，数据或索引变化后恢复。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwiper v-model="index" :items="['春季计划','夏季计划','秋季计划']" loop />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwiper } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPullRefresh",title:"下拉刷新",group:"移动端",platform:"默认下拉 64px，可点击刷新。",error:"绑定实际容器 scrollTop 避免滚动冲突。",props:[{key:"refresh",required:!0,type:"(cancel: (f: () => void) => void) => Promise<void>"},{key:"scrollTop",required:!1,type:"number"},{key:"threshold",required:!1,type:"number"}],events:[],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPullRefresh :refresh="refresh" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPullRefresh } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const refresh=async()=>{await new Promise(resolve=>setTimeout(resolve,300))}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwipeCell",title:"滑动操作",group:"移动端",platform:"横滑或点击操作，危险右按钮需再次确认。",error:"同组共用一个活动键。",props:[{key:"modelValue",required:!0,type:"string"},{key:"itemKey",required:!0,type:"string"},{key:"left",required:!1,type:"string"},{key:"right",required:!1,type:"string"},{key:"danger",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"action",required:!0,type:"[side: string]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwipeCell v-model="active" item-key="a" left="归档" right="删除" danger>收件箱</HnSwipeCell>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwipeCell } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const active=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNavBar",title:"导航栏",group:"移动端",platform:"默认随内容滚动，fixed 预留顶部占位。",error:"宿主导航栏开启时请勿重复使用。",props:[{key:"title",required:!0,type:"string"},{key:"fixed",required:!1,type:"boolean"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNavBar title="项目" back @back="count++" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnNavBar } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停；关闭后收到新 message 会重新显示。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNoticeBar message="周五下午进行版本演示，请提前准备。" scroll closable />
  </div>
</template>
<script setup lang="ts">
import { HnNoticeBar } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoadMore",title:"加载更多",group:"移动端",platform:"支持加载、结束、重试状态。",error:"请求中切换到 loading。",props:[{key:"status",required:!0,type:'"ready" | "loading" | "end" | "error"'}],events:[{key:"load",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLoadMore :status="end?'end':'ready'" @load="end=true" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnLoadMore } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const end=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPicker",title:"滚轮选择",group:"移动端",platform:"滚动选择列，点选或按步进调整，确认才写回；打开期间列结构变化会重建草稿并重新校验列数/选项。",error:"每列标签唯一，禁用项不可提交。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ label: string; disabled?: boolean }[][]"},{key:"step",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[values: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPicker v-model="values" label="时段" :columns="[[{label:'上午'},{label:'下午'}],[{label:'整点'},{label:'半点'}]]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPicker } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const values=ref(['上午','整点'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDetentDial",title:"刻度旋钮",group:"互动",platform:"默认 min=0、max=100、step=10，共 11 档，刻度沿 270° 圆弧排布并在底部留缺口。沿圆盘拖动时指针按相对圆心的角度吸附到最近刻度（中心读数区与底部缺口不触发跳档）；方向键逐档，PageUp/PageDown 跳两档，Home/End 到两端，底部 ± 按钮也可逐档并在端点自动禁用。role=slider 同步 aria-valuemin/max/now/valuetext/label 与 aria-disabled；数值增加/减少时中心读数分别从下/向上翻转进入。H5 使用 Pointer Events 与指针捕获；prefers-reduced-motion 下翻转与指针过渡关闭。微信端仅静态编译，可点击 ± 按钮降级，拖动与键盘为 H5 行为，未真机验证。",error:"v-model 必须是数字；外部值落在两档之间时只吸附显示最近档，挂载时不回写，首次操作才 emit。min 大于 max 时收为单档；step 非正时按区间十等分；step 大于区间时只保留两端；不能整除时补上 max 作为末档；档位超过 1000 个时自动放大步长。禁用时不响应拖动、按键与按钮点击。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDetentDial label="输出档位" v-model="level" :min="0" :max="100" :step="10" />
    <span role="status">v-model：{{ level }} · {{ level >= 80 ? "高输出" : level >= 40 ? "标准输出" : "低输出" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDetentDial } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const level = ref(40)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnHoldButton",title:"长按确认",group:"互动",platform:"按住鼠标、触摸或键盘 Space/Enter 达 holdMs（默认 900ms，示例为 1000ms 与 900ms）后触发一次 confirm；按住期间进度填充与底部进度条同步推进，完成时文字微颤并显示「已确认」，约 1.4 秒后自动复位。提前松开、移出按钮范围、失焦、窗口失焦或页面隐藏都会复位进度并提示已取消；轻点（或读屏/脚本触发的点击）只提示「请长按确认」。状态文本通过 aria-describedby 关联按钮并带 role=status/aria-live；danger 使用危险配色。组件只发 confirm，不删除或修改任何数据。",error:"confirm 只代表长按手势完成，不代表后台成功；宿主应在 confirm 中自行处理异步结果、失败提示与重复提交。holdMs 小于 150ms 按 150ms、大于 60000ms 按 60000ms 处理，非正或非数字回退 900ms。禁用时按钮不可聚焦、不响应指针与键盘；完成态保留期间不会再次触发 confirm，复位后需重新按住。",props:[{key:"label",required:!0,type:"string"},{key:"holdLabel",required:!1,type:"string"},{key:"holdMs",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"danger",required:!1,type:"boolean"}],events:[{key:"confirm",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnHoldButton label="清空草稿" hold-label="继续按住以清空" danger :hold-ms="1000" @confirm="done = done + 1" />
    <HnHoldButton label="发布变更" hold-label="继续按住以发布" :hold-ms="900" @confirm="done = done + 1" />
    <span role="status">确认信号：{{ done }} 次 · 组件只发 confirm，由宿主决定后续操作</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnHoldButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const done = ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnOdometerStepper",title:"滚轮步进",group:"互动",platform:"整数计数器，按 max 与 min 的位数展示（至少两位）。数值增减时各位数字沿变化方向滚动，跨 9→0 或 0→9 继续同向进位/退位。role=spinbutton 支持 ArrowUp/Down（及左右）一步、PageUp/PageDown 跳约 10% 档位、Home/End 到两端；+/- 按钮轻点一步，鼠标或触屏按住约 0.36 秒后连续步进并逐步加速（150ms 起，最短约 55ms）。到边界时数值不变，数字窗口轻回弹且按钮变淡；按钮仍可点击以得到边界反馈。H5 使用 Pointer Events 与 CSS Transition；prefers-reduced-motion 下关闭滚动与回弹，数值即时更新。微信端保留点击按钮与可编译的 spinbutton 结构，长按加速为 H5 行为，未真机验证。",error:"min、max、step 与传入值都会吸附到最近的整数档位：step 四舍五入后小于 1 时按 1，非数字回退 1；min 大于 max 自动交换；不能整除时补上 max 作为末档；步长大于区间时只保留两端。长按、边界回弹与数字滚动的定时器会在松开、移出、窗口失焦、页面隐藏、disabled 变化与卸载时清理。禁用时按钮与 spinbutton 均退出 Tab 顺序且不响应操作。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnOdometerStepper label="并发上限" v-model="slots" :min="0" :max="99" :step="1" />
    <span role="status">v-model：{{ slots }} 个并发槽位 · {{ slots === 0 ? "已暂停" : slots >= 80 ? "高负载" : slots >= 10 ? "运行中" : "低负载" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnOdometerStepper } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const slots = ref(8)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNotchSlider",title:"档位滑块",group:"互动",platform:"默认 min=0、max=100、step=20；示例改为 0–4 五档（XS–XL）。轨道上有真实刻度与数值标签，拖动、点击轨道或标签即吸附到最近档位；方向键逐档，PageUp/PageDown 跳两档，Home/End 到首尾档。role=slider 同步 aria-valuenow / aria-valuetext。H5 用指针拖动；微信端仅静态编译，无指针坐标时点击逐档推进，未做真机验证。",error:"modelValue 落在档位之间时只吸附显示最近档，挂载时不回写，首次操作才 emit。min 不小于 max 时只保留一档；step 非正时按 5 等分；档位超过 200 个会退化为 21 个等距档位；超过 8 个档位时数值标签等距抽稀（约 7 个），避免重叠。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNotchSlider label="桌面显示尺寸档位（按屏幕宽度选择合适的一档）" v-model="size" :min="0" :max="4" :step="1" />
    <span>当前档位：{{ sizes[size] ?? "—" }} · 第 {{ size + 1 }} / {{ sizes.length }} 档</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnNotchSlider } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const size = ref(2)
const sizes = ["XS", "S", "M", "L", "XL"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStrokeChecklist",title:"划线清单",group:"互动",platform:"每项是独立可聚焦的 role=checkbox，点击、Enter 或 Space 切换；勾选时对勾弹出、手绘感划线自左向右划过，未勾选项保持原文可读。v-model 每次回传新数组，按 item.key 记录；顶部显示完成数与进度条。",error:"disabled 时各项退出 Tab 顺序、不响应点击与按键。请用稳定的 key（不要用项文案）；modelValue 中不属于 items 的旧键会原样保留，但不计入完成数。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string[]"},{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStrokeChecklist label="上线前自查" v-model="done" :items="tasks" />
    <span>已勾选 {{ done.length }} / {{ tasks.length }} 项：{{ done.length ? done.map(nameOf).join("、") : "尚未开始" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnStrokeChecklist } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const tasks = [
  { key: "copy", label: "核对公告文案与错别字" },
  { key: "a11y", label: "键盘走查与读屏标签" },
  { key: "narrow", label: "320px 窄屏复查" },
  { key: "theme", label: "深色主题对比度" },
]
const done = ref(["a11y"])
const nameOf = (key: string) => tasks.find((task) => task.key === key)?.label ?? key
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPlanPicker",title:"方案卡片",group:"互动",platform:"radiogroup 内的卡片是 role=radio，卡片显示名称、描述、价格与徽标。roving tabindex 只保留一个 Tab 停靠点；左右/上下方向键循环切换并选中，Home/End 跳首尾，Enter/Space 选中当前卡片。选中卡片以描边、底色和勾选圆点三重提示，到达时轻微回弹。H5 窄于 480px 时改为单列。",error:"受控单选：点击已选项不重复发事件；options 为空时显示「暂无可选方案」。禁用时卡片退出 Tab 顺序并忽略点击与按键。option.value 必须唯一；options 由宿主传入，组件不修改。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"{ value: string; label: string; description?: string; price?: string; badge?: string }[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPlanPicker label="选择订阅方案" v-model="plan" :options="plans" />
    <span>已选方案：{{ labelOf(plan) }} · 当前值 {{ plan }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPlanPicker } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const plans = [
  { value: "starter", label: "轻享版", description: "1 位成员 · 3 个项目 · 社区支持", price: "¥0", badge: "免费" },
  { value: "team", label: "协作版", description: "10 位成员 · 不限项目", price: "¥36 / 月", badge: "推荐" },
  { value: "studio", label: "工作室版", description: "30 位成员 · 审批流 · 专属顾问", price: "¥98 / 月" },
]
const plan = ref("team")
const labelOf = (value: string) => plans.find((p) => p.value === value)?.label ?? value
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnChipInput",title:"标签输入",group:"互动",platform:"Vue / uni H5 使用真实 input：Enter 或逗号（半角/全角）添加，trim 后非空、去重、不超 max；空输入按退格删除最后一个；点 × 删除后焦点回到输入框；中文输入法合成期间 Enter 不会误提交。计数与上限提示随列表更新，重复/超限时抖动并显示文字。标签列表与动画由 v-model 驱动，不做业务合法性校验。",error:"重复或已满时不会加入，也不会清空已输入的文字（方便改完再提交）；超限部分留在草稿里。max 非法或小于 1 时回退到 5。小程序端用 confirm 提交、目前没有键盘退格（用 × 删除），H5 键盘行为已按普通 Vue 与 uni H5 设计。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string[]"},{key:"placeholder",required:!1,type:"string"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string[]]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnChipInput label="技能标签" v-model="tags" :max="5" placeholder="输入后按 Enter 或逗号" />
    <span role="status">已添加 {{ tags.length }} / 5 个标签：{{ tags.length ? tags.join("、") : "暂无" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnChipInput } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const tags = ref<string[]>(["设计", "动效"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStrengthMeter",title:"密码强度",group:"互动",platform:'真实 password/text 输入，输入事件驱动；autocomplete="new-password"。四段强度条随等级填充并变色，同时显示「弱 / 一般 / 良好 / 强」文字与 role=meter 的 aria-valuenow/aria-valuetext；右侧眼睛按钮切换明文（aria-pressed、aria-label 同步，切换时眼睛眨一下），点击时输入框保持焦点。strength 事件回传 0–4 级，挂载后回传初始等级。',error:"强度只是按长度（≥8 / ≥12 位）与字符类别（小写、大写、数字、符号）做的启发式估算，不查泄露库、不评估字典词，不能用于安全审计。示例密码是演示数据，请勿填入真实密码；组件不保存、不提交、不校验密码。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"},{key:"strength",required:!0,type:"[level: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStrengthMeter label="设置登录密码" v-model="password" @strength="onStrength" />
    <span role="status">已输入 {{ password.length }} 位 · 当前强度：{{ names[strength] }}（仅按长度与字符类别估算）</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnStrengthMeter } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const password = ref("Huanian@2026")
const strength = ref(4)
const names = ["未输入", "弱", "一般", "良好", "强"]
function onStrength(level: number) {
  strength.value = level
}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCodeShake",title:"验证码错误摇晃",group:"互动",platform:"一个透明原生 input 覆盖四个显示格：顺序输入自动前进、退格回退、整段粘贴与方向键沿用原生行为；默认 4 位数字（numeric=false 接受字母数字），输满 emit complete。error 为 true 时整组抖动、aria-invalid 生效、显示 message 或默认「验证码不正确，请重试」，并把焦点放回输入框、全选旧值便于直接重输；输入改变后调用方负责清除 error。暴露 focus() 供「重新输入」后聚焦（非 H5 为空实现）。",error:"组件不做校验、不宣称成功：示例只把 2468 当本地演示码，真实校验必须由服务端完成。无需在输入时清空 modelValue；错误态下继续输入由宿主把 error 置回 false。长度按 1–8 位处理（默认 4）；小程序端仅静态编译，焦点/选区与透明覆盖层的运行时表现待真机复核。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"length",required:!1,type:"number"},{key:"numeric",required:!1,type:"boolean"},{key:"error",required:!1,type:"boolean"},{key:"message",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"},{key:"complete",required:!0,type:"[value: string]"}],slots:[],methods:[{name:"focus",signature:"focus(): void",params:[],returns:"void",paramsText:"无",platform:"Vue / uni H5 生效；微信小程序为空实现",hint:"在「重新输入」等操作后调用，把焦点放回验证码输入框。",call:`const codeShake = ref<InstanceType<typeof HnCodeShake>>();
codeShake.value?.focus();`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCodeShake ref="shakeRef" label="四位验证码" :model-value="code" :error="wrong" hint="演示验证码：2468（仅前端演示）" @update:model-value="onEdit" @complete="check" />
    <span role="status">已输入：{{ code || "—" }} · {{ checked === "ok" ? "本地演示：校验通过" : checked === "bad" ? "验证码错误，已抖动提示" : code.length === 4 ? "已输完，待校验" : "请输入 4 位数字" }}</span>
    <button class="hx-inline" @click="retry">重新输入</button>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCodeShake } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const code = ref("")
const wrong = ref(false)
const checked = ref("")
const shakeRef = ref()
function onEdit(value: string) {
  code.value = value
  wrong.value = false
  checked.value = ""
}
function check(value: string) {
  if (value === "2468") {
    wrong.value = false
    checked.value = "ok"
  } else {
    wrong.value = true
    checked.value = "bad"
  }
}
function retry() {
  code.value = ""
  wrong.value = false
  checked.value = ""
  shakeRef.value?.focus?.()
}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBellSwitch",title:"通知铃",group:"互动",platform:"整行是一个原生按钮（role=switch、aria-checked、aria-label），点击或 Space / Enter 切换，触控目标 44px 以上，禁用时不响应。开启时铃铛摆动、声波闪烁并弹出提醒角标；关闭时铃铛上出现斜线、角标收起，状态文案同步显示“已开启 / 已关闭”。",error:"只通过 update:modelValue 请求宿主更新，不自行改写 modelValue；请用 v-model 回写。prefers-reduced-motion 下停止摆动、隐藏声波，保留斜线、角标与文字状态，不依赖颜色传意。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBellSwitch label="消息通知" v-model="value" />
    <span role="status">通知铃：{{ value ? "已开启" : "已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBellSwitch } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRockerSwitch",title:"翘板开关",group:"互动",platform:"墙壁式翘板：开启时翘板绕 Y 轴倾斜、左侧按下并压暗，关闭时反向让右侧压暗；两半分别写着“开 / 关”，配合状态文案，不只靠颜色。原生 button + role=switch，点击与 Space / Enter 均可切换，禁用不响应。",error:"3D 透视、rotateY 与阴影属视觉增强，微信端仅静态编译验证，语义与点击不受影响。减少动效时取消倾斜过渡，仍用按下的深色面与“开 / 关”字样区分状态。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRockerSwitch label="书桌灯电源" v-model="value" />
    <span role="status">书桌灯电源：{{ value ? "已开启" : "已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRockerSwitch } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBloomSwitch",title:"花朵开关",group:"互动",platform:"六片花瓣从花苞按序绽放、花盘旋转并点亮花心，再次按下倒序收拢；开启后花心、花瓣与底部小叶都清晰可见。原生 button + role=switch，点击或 Space / Enter 切换，禁用不响应。",error:"花瓣延时依赖内联 transition-delay 与 CSS 关键帧；prefers-reduced-motion 下跳过动画，直接呈现完全盛开或收拢的静态形态。请保持 label 简短以便窄屏换行阅读。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBloomSwitch label="花开来信" v-model="value" />
    <span role="status">花开来信：{{ value ? "已开启" : "已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBloomSwitch } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPullCordSwitch",title:"拉绳灯",group:"互动",platform:"点按或聚焦后按 Space / Enter 切换；H5 中按住开关向下拉 ≥12px 后松手切换，绳子回弹，拉动时同步跟手。开启时灯泡亮起、灯罩投下暖光；禁用时不响应。",error:"指针下拉仅 H5 生效，微信端保留点击路径；拖动时按钮会阻止页面滚动，不足 12px 的松手按点按处理，松手后的补发 click 已抑制，不会一次拉绳切换两次。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPullCordSwitch label="床头拉绳灯" v-model="value" />
    <span role="status">床头拉绳灯：{{ value ? "已开启" : "已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPullCordSwitch } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnFlipCoin",title:"抛硬币",group:"互动",platform:'点击按钮或聚焦后按 Space / Enter 抛掷：硬币抛起、旋转约 0.9 秒后随机落定为正面或反面，result 事件给出 "heads" | "tails"，同时写入 role=status、aria-live 的结果文本；动画期间重复触发会被忽略。label 默认“抛硬币”，可用 headsLabel / tailsLabel 自定义两面名称（默认“正面 / 反面”）。',error:"仅作随机演示，不代表货币价值、抽奖或真实奖励。prefers-reduced-motion 下跳过动画、点击后立即给出结果；动画未结束前不会 emit，组件卸载会清理计时器，不补发事件。禁用时不响应。",props:[{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"headsLabel",required:!1,type:"string"},{key:"tailsLabel",required:!1,type:"string"}],events:[{key:"result",required:!0,type:'[value: "heads" | "tails"]'}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnFlipCoin @result="result = $event" />
    <span>硬币结果：{{ result === "heads" ? "正面" : result === "tails" ? "反面" : "尚未抛掷" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnFlipCoin } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const result = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLikeButton",title:"点赞爆发",group:"互动",platform:"Vue / uni H5 原生 button + aria-pressed：点击切换，emit update:modelValue 由宿主回写 v-model。选中时标签变为「已赞」、心形由弱化色变为强调色并先压扁再回弹，同时播放爆发环、八颗火花与小点；计数显示 count + 已赞 1，并配 role=status 播报。键盘 Space / Enter 可用；disabled 不响应；prefers-reduced-motion 下只保留静态选中态与文字。",error:"组件不持久化点赞，也不改宿主传入的 count：显示值 = count + 已赞 1，真实点赞状态与总数请由宿主保存并在成功后回写。必须接住 update:modelValue；count 为非有限值或负数时按 0 显示。不要只看颜色判断状态——文字「已赞 / 点赞」与 aria-pressed 会同步变化。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"count",required:!1,type:"number"},{key:"label",required:!1,type:"string"},{key:"activeLabel",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLikeButton v-model="liked" :count="128" />
    <span>当前：{{ liked ? "已赞" : "未赞" }} · 显示 {{ 128 + (liked ? 1 : 0) }} 人（基础 128 + 自己 1）</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnLikeButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const liked = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSendButton",title:"纸飞机发送",group:"互动",platform:"Vue / uni H5 原生 button。点击且未 sent、未 loading、未 disabled 时，先播放纸飞机后撤蓄力再飞出的本地动效并 emit send；loading 显示「处理中…」与轨迹小点且不再触发；sent 显示对勾与「已发送」；sent 重置后纸飞机从左侧回场，可再次触发。键盘 Space / Enter 可用；prefers-reduced-motion 下只保留状态文字与静态图形。",error:"组件不会自行假定发送成功，也不会在点击后改写 sent / loading：示例用 900ms 定时器模拟宿主回执，真实项目请在接口成功后再置 sent，失败时把 loading 置回 false 以便重试。sent 与 loading 同时为 true 时以 sent 为准；loading 或 sent 期间按钮用 aria-disabled / aria-busy 提示且不发事件。",props:[{key:"label",required:!1,type:"string"},{key:"sent",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"},{key:"sentLabel",required:!1,type:"string"},{key:"loadingLabel",required:!1,type:"string"}],events:[{key:"send",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSendButton :sent="sent" :loading="loading" @send="onSend" />
    <div style="display: flex; flex-wrap: wrap; gap: 8px">
      <HnButton label="重置" :disabled="!sent && !loading" @click="reset" />
    </div>
    <span>宿主状态：{{ sent ? "已发送（模拟回执）" : loading ? "发送中，等待模拟回执…" : "待发送" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSendButton, HnButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const sent = ref(false)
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
}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDownloadButton",title:"下载进度环",group:"互动",platform:"Vue / uni H5 原生 button。环形进度用 conic-gradient 绘制：running 时按 value（0–100，越界夹取并四舍五入）填充强调色，环心显示百分比并配 aria-busy；done 显示对勾与「已完成」，error 显示「!」与失败文案；idle、done、error 状态点击都会 emit click，running 时 aria-disabled 且不触发。配 role=status 播报状态切换；键盘 Space / Enter 可用；prefers-reduced-motion 下去掉环呼吸、对勾弹出与错误摇晃。",error:"组件不做真实下载，也不会自行推进进度或变成完成：示例以 140ms 定时器模拟进度，真实项目请把下载任务的进度写入 value，按结果设置 state。running 期间点击不会 emit click，需要取消请在宿主侧另设操作入口；done / error 再点击会 emit click，由宿主决定重下或重试；value 非有限值时按 0% 显示。",props:[{key:"label",required:!1,type:"string"},{key:"value",required:!1,type:"number"},{key:"state",required:!1,type:'"idle" | "running" | "done" | "error"'},{key:"disabled",required:!1,type:"boolean"},{key:"runningLabel",required:!1,type:"string"},{key:"doneLabel",required:!1,type:"string"},{key:"errorLabel",required:!1,type:"string"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDownloadButton :state="dl" :value="progress" @click="start" />
    <div style="display: flex; flex-wrap: wrap; gap: 8px">
      <HnButton label="模拟失败" :disabled="dl !== 'running'" @click="fail" />
      <HnButton label="重置" :disabled="dl === 'idle'" @click="reset" />
    </div>
    <span>宿主状态：{{ dl === "idle" ? "待下载" : dl === "running" ? "下载中" : dl === "done" ? "已完成" : "下载失败" }} · {{ progress }}%</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDownloadButton, HnButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const dl = ref<"idle" | "running" | "done" | "error">("idle")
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
}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwipeConfirm",title:"滑动确认",group:"互动",platform:"按住手柄向右拖到末端（约 97% 行程）松手即触发 confirm 并显示已确认，提前松手会弹回；默认 1600ms 后自动复位，reset-delay=0 时保持已确认，可用 Esc 或组件实例暴露的 reset() 复位。键盘：ArrowRight/Up 步进 10%，ArrowLeft/Down 回退，Home 回起点，End / Enter / 空格直接确认，Esc 复位。H5 在 onMounted 用原生 pointerdown/keydown 监听真实 DOM（绕开 uni-h5-vue 的标准化模板事件，原生 keydown 支持长按重复），window pointermove/pointerup/pointercancel 在松手、取消或卸载时清理；非 H5 保留模板 touch/keydown 兜底。",error:"组件只发出 confirm 事件，不代表删除、支付或发布成功；真实异步操作、防重复提交与结果反馈须由宿主处理，成功后调用 reset。disabled 或确认状态下不响应输入，disabled 会把已确认状态复位。",props:[{key:"label",required:!1,type:"string"},{key:"confirmedLabel",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"resetDelay",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"confirm",required:!0,type:"[]"}],slots:[],methods:[{name:"reset",signature:"reset(): void",params:[],returns:"void",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"立即回到起点并取消「已确认」状态；resetDelay 为 0 或业务完成/取消后由宿主主动调用。",call:`const confirm = ref<InstanceType<typeof HnSwipeConfirm>>();
confirm.value?.reset();`}],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwipeConfirm label="滑动确认" confirmed-label="已确认" :reset-delay="1600" @confirm="count++" />
    <span role="status">确认次数：{{ count }} · 仅触发 confirm 事件，不执行真实提交</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwipeConfirm } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const count = ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnElasticString",title:"弹弦",group:"互动",platform:"拖动弦线任意一点（上下拉动，横向拖动可换拨点），松手后以阻尼余弦振动约 2 秒并自动停下；H5 用 requestAnimationFrame，缺少 rAF 时退回定时器。H5 在 onMounted 用原生 pointerdown/keydown 监听舞台（绕开 uni-h5-vue 的标准化模板事件），window pointermove/pointerup/pointercancel 在松手 / 取消 / 卸载时清理，rAF、定时器与 resize 监听在停止 / 卸载时清理；非 H5 保留模板 touch/keydown 兜底。键盘聚焦后 ← → 选点，Home / End 到两端，空格 / 回车拨弦；另有“复位”按钮。prefers-reduced-motion 下松手立即回弹，不启动振动。",error:"仅 H5 能实测弦的像素宽度；非 H5 触控按估算宽度选点（可编译降级），键盘与复位不受影响。pluck 事件带 (index, amplitude) 供宿主读取，不代表任何真实声音或外部副作用；不要在组件卸载后依赖它。",props:[{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"pluck",required:!0,type:"[index: number, amplitude: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnElasticString label="弹弦" @pluck="count++" />
    <span role="status">已拨动 {{ count }} 次 · 松手后弹簧会逐渐停下</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnElasticString } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const count = ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDominoRow",title:"多米诺",group:"互动",platform:"整组骨牌是一个原生 button，带 aria-pressed 与「已立起 / 已倒下」状态文本，鼠标、触控、键盘 Space / Enter 均可切换。倒下时从左到右依次延迟 70ms，再按一次从右往左立起；纯 CSS transition + transition-delay，无计时器。count 可设 1–12（默认 7），change 事件回传倒下状态。",error:"减少动效时 transition 与延迟都被显式关闭，直接切到终态；disabled 时按钮不可点击且保持当前状态，不触发 change。count 超出 1–12 会被夹取。它只表达倒下 / 立起状态，不代替真实业务流程。",props:[{key:"count",required:!1,type:"number"},{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"change",required:!0,type:"[down: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDominoRow label="七块骨牌" @change="log = $event ? '已倒下' : '已立起'" />
    <span role="status">最新结果：{{ log }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDominoRow } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const log = ref("已立起")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnScrubWave",title:"波形拖动",group:"互动",platform:"受控 v-model，取值为 0–100 整数。播放头前的波形条逐条点亮；点击或拖动波形任意位置即设置进度。H5 在 onMounted 用原生 pointerdown/keydown + window pointermove/up/cancel，以波形区真实宽度换算；非 H5 保留模板 touch/keydown 兜底。键盘：← → 步进 1，PageUp / PageDown 10，Home / End 到 0 / 100。role=slider 提供 aria-valuemin/max/now 与「时间 + 百分比」的 aria-valuetext；duration 默认 30 秒，仅用于读时显示，不播放音频。",error:"组件不播放、不暂停音频，也不会自行走时；进度必须由 v-model 回写，否则松开后回到父级传入值。bars 夹在 8–64（默认 32），窄屏自动收缩；要显示真实时长请把 duration 设为音频时长。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"number"},{key:"bars",required:!1,type:"number"},{key:"duration",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnScrubWave label="波形拖动" v-model="value" :bars="32" :duration="30" />
    <span role="status">当前位置：{{ value }}% · 约 {{ Math.round(value * 0.3) }} 秒 / 30 秒</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnScrubWave } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value = ref(35)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSnapGrid",title:"吸附网格",group:"互动",platform:"modelValue 为从 0 起的格子索引（行优先），默认 3×3。H5 用指针把方块拖出后松手，按最近格吸附并回写；拖动时目标格高亮，越界有软阻尼。键盘聚焦方块后方向键逐格移动（到边不换行），Home 回到左上、End 去右下；role=status 朗读行/列。",error:"cols / rows 限制在 1–6，非法值回退 3；越界的 modelValue 只 clamp 显示、不回写。受控组件：只有宿主回写 v-model，落点才会保留。微信端没有指针拖动，仅静态编译与键盘退化路径，未做真机验证。",props:[{key:"modelValue",required:!1,type:"number"},{key:"cols",required:!1,type:"number"},{key:"rows",required:!1,type:"number"},{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSnapGrid label="拖动方块，松手吸附最近格" v-model="cell" :cols="3" :rows="3" />
    <span role="status">当前落点：第 {{ Math.floor(cell / 3) + 1 }} 行 · 第 {{ (cell % 3) + 1 }} 列 · 索引 {{ cell }}</span>
    <button class="hx-inline" @click="cell = 0">回到左上角</button>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSnapGrid } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const cell = ref(4)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRadialMenu",title:"扇形菜单",group:"互动",platform:"主按钮是 56px 的 +，展开时两道横杠旋成 ×；4 个操作沿 198°–342° 拱形弹出，收回时逐项缩回。aria-expanded / aria-haspopup=menu 与 role=menu / menuitem 对应；展开后焦点进第一项，方向键 / Home / End / Tab 移动，Escape、点外部或选完后收起，Escape 与选择会把焦点送回主按钮。",error:"items 建议 2–4 项短标签；超过 6 项不会横向溢出但圆盘可能重叠。items 为空时主按钮禁用；选择只 emit select(key)，业务动作由宿主处理。微信端不处理指针外部关闭与方向键焦点，依赖原生按钮激活与 aria 属性，未真机验证。",props:[{key:"label",required:!1,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string }[]"}],events:[{key:"select",required:!0,type:"[key: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRadialMenu label="快捷操作" :items="actions" @select="pick" />
    <span role="status">最近选择：{{ picked || "尚未选择" }}（{{ picks }} 次）</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRadialMenu } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const actions = [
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
}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStepTrack",title:"步骤条",group:"互动",platform:"modelValue 为从 0 起的步骤下标。轨道随当前步骤延伸；当前节点带放大描边与 aria-current=step，到达时弹起；已过节点打勾。可点任意节点跳到该步，或用「上一步 / 下一步」；进度条 role=progressbar 带 aria-valuenow / aria-valuetext，计数与当前步骤另有 role=status。",error:"steps 为空时显示「暂无步骤」并禁用导航；越界或非数字的 modelValue 只 clamp 显示、不回写。disabled 时节点与按钮都不可操作。长步骤名在窄屏自动换行，建议每项不超过 8 个字。",props:[{key:"label",required:!1,type:"string"},{key:"steps",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStepTrack label="发布流程" :steps="steps" v-model="step" />
    <span role="status">当前步骤：{{ steps[step] }}（第 {{ step + 1 }} / {{ steps.length }} 步）</span>
    <button class="hx-inline" @click="step = 0">回到第一步</button>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnStepTrack } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const steps = ["选择方案", "填写信息", "确认细节", "完成"]
const step = ref(1)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBreathOrb",title:"呼吸球",group:"互动",platform:"整周期 duration 默认 8 秒：4 秒吸气、4 秒呼气；圆球与光晕随吸气放大、呼气收回，中环与外环用 0.24s / 0.42s 延迟略微滞后。相位文本与 role=status 同步显示「吸气 / 呼气 / 已暂停」。点按圆球或外部按钮切换暂停；JS 定时器按 duration 重排，暂停时保留剩余时长，卸载时清理。phase 事件回传 inhale / exhale / paused。",error:"duration 限制 2–30 秒，非法值回退 8。系统 prefers-reduced-motion 时圆球静态、显示已暂停并停止计时。这只是节律放松练习，不构成医疗建议或疗效承诺；若感到不适请停止。",props:[{key:"paused",required:!1,type:"boolean"},{key:"duration",required:!1,type:"number"},{key:"label",required:!1,type:"string"}],events:[{key:"update:paused",required:!0,type:"[value: boolean]"},{key:"phase",required:!0,type:'[value: "inhale" | "exhale" | "paused"]'}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBreathOrb v-model:paused="paused" @phase="phase = $event" />
    <span role="status">当前相位：{{ phase === "paused" ? "已暂停" : phase === "exhale" ? "呼气" : "吸气" }}</span>
    <button class="hx-inline" @click="paused = !paused">{{ paused ? "继续练习" : "暂停练习" }}</button>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBreathOrb } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const paused = ref(false)
const phase = ref("inhale")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPullRing",title:"下拉刷新进度环",group:"互动",platform:"默认阈值 72px：下拉时列表跟手下移、进度环按比例画满，越过后箭头翻转并提示「松开即可刷新」，松手 emit refresh 并由宿主更新 :loading；loading 时环旋转、按钮禁用并显示刷新中。H5 用 pointer（鼠标 / 笔）与 touch 事件，微信端走 touch 事件与刷新按钮。键盘聚焦「刷新」按钮后 Enter / Space 触发；减少动效时关闭过渡与旋转。",error:"组件不拉取数据、不改列表，是否成功由宿主决定；宿主不传 :loading 时松手后只短暂提示「已请求刷新」。在插槽内的按钮 / 链接上起手不会触发下拉；阈值限制 32–180。H5 触屏向下拖列表会阻止页面滚动，向上或横向滑动不拦截。",props:[{key:"label",required:!1,type:"string"},{key:"threshold",required:!1,type:"number"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"refresh",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPullRing :loading="loading" @refresh="refresh">
      <div class="hx-pullring-row">
        <div class="hx-pullring-dot">01</div>
        <div class="hx-pullring-rowtext">
          <span class="hx-pullring-rowtitle">设计评审 · 周四 14:00</span>
          <span class="hx-pullring-rowmeta">会议室 A · 5 人 · 待确认</span>
        </div>
      </div>
      <div class="hx-pullring-row">
        <div class="hx-pullring-dot">02</div>
        <div class="hx-pullring-rowtext">
          <span class="hx-pullring-rowtitle">发布清单 · 待确认 3 项</span>
          <span class="hx-pullring-rowmeta">负责人：林晓 · 今天 18:00 前</span>
        </div>
      </div>
      <div class="hx-pullring-row">
        <div class="hx-pullring-dot">03</div>
        <div class="hx-pullring-rowtext">
          <span class="hx-pullring-rowtitle">周报草稿 · 已保存 09:20</span>
          <span class="hx-pullring-rowmeta">覆盖 12 月 20 日 – 12 月 26 日</span>
        </div>
      </div>
    </HnPullRing>
    <span role="status">已触发刷新 {{ refreshes }} 次{{ loading ? " · 刷新中…" : "" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPullRing } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const loading = ref(false)
const refreshes = ref(0)
function refresh() {
  if (loading.value) return
  loading.value = true
  refreshes.value += 1
  setTimeout(() => {
    loading.value = false
  }, 900)
}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMagnetGrid",title:"磁吸点阵",group:"互动",platform:"H5 用 Pointer Events 与 requestAnimationFrame 跟随指针；鼠标移出立即回弹，触屏抬指后短暂停留再回弹。点击与辅助技术激活从中心波动，方向键移动虚拟指针（Home 归位）。rows/cols 钳制在 2–10，CSS 网格随宽度收缩，320px 不溢出；减少动效时点阵保持静止。",error:"rows 与 cols 传非数字或越界值时回退或钳制到 2–10；禁用时忽略指针与键盘。虚拟指针只在获得焦点时可用，指针离开、Esc 或失焦后回到静止态；组件不向外发状态事件，示例以内部状态文本反馈。",props:[{key:"rows",required:!1,type:"number"},{key:"cols",required:!1,type:"number"},{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMagnetGrid label="磁吸点阵" :rows="5" :cols="7" />
    <span>移动指针或点击点阵吸引圆点，离开后回弹；聚焦后可用方向键移动虚拟指针，Esc 释放，空格或回车从中心波动。</span>
  </div>
</template>
<script setup lang="ts">
import { HnMagnetGrid } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnJellyCube",title:"果冻方块",group:"互动",platform:"H5 用 Pointer Events 与指针捕获：拖动时沿位移方向拉伸、垂直方向压扁，松手用弹性缓动与挤压关键帧回弹；再次抓住回弹中的方块会从当前位置继续拖。方向键连续推动最多偏移 44px，松手后回位。状态文本实时显示拖动中 / 按键推动中 / 回弹中。",error:"位置只在组件内部，不会提交或保存；减少动效时拖动直接跟随、松手立即归位，方向键改为直接移动并停留，需按 Home 或回车归位。禁用时忽略指针与键盘操作。",props:[{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnJellyCube label="果冻方块" />
    <span>按住方块拖动，或聚焦后按方向键推动；松手带弹性回弹到中央，Home 立即归位，回车或空格向上弹一下。</span>
  </div>
</template>
<script setup lang="ts">
import { HnJellyCube } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnHueOrbit",title:"色轮",group:"互动",platform:"真实色相选择器：饱和度固定 70%、亮度固定 55%，点击或拖动环形色块、或按方向键调色相（方向键 1°，Shift+方向键 10°，PageUp/PageDown 15°，Home/End 到 0°/359°），输出小写 #rrggbb。仅当 hex 实际变化时才触发 update:modelValue；外部传入 #rgb/#rrggbb 会同步旋钮与中心色块，非法或空值回退到 270° 默认色相。",error:"只选色相，不修改饱和度与亮度；若父级没有回写新值，旋钮与色块仍显示本次选择，但不会自动纠正父级数据。灰色外部值没有色相，旋钮停在 270°；外部改成非规范 hex 时只做显示归一化，不会自动 emit。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnHueOrbit label="主题色" v-model="value" />
    <span>当前颜色：{{ value }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnHueOrbit } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const value = ref("#7c5cff")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMergeDrops",title:"融合水滴",group:"互动",platform:"一颗大水滴与两颗小水滴（54px / 44px 触控目标）：H5 用 Pointer Events 拖动任意水滴并钳制在画板内；小水滴进入大水滴的融合距离后即合并（大水滴随融合数量放大），靠近但未接触时两滴之间会显示一条随距离变浓的水桥。键盘可聚焦水滴后用方向键移动、回车吸附；「全部融合」与「还原水滴」按钮在各端都可用。merge 事件在「是否已有融合」翻转时触发。",error:"只做三滴的融合演示，不持久化位置或结果；融合后小水滴不再可聚焦，焦点会移到大水滴，还原后恢复。减少动效时去掉缩放与水桥过渡，融合即时生效。拖拽使用指针捕获，若指针被系统取消则不会触发融合。",props:[{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"merge",required:!0,type:"[merged: boolean]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMergeDrops label="融合水滴" @merge="onMerge" />
    <span>最近一次 merge 事件：{{ merged ? "已融合" : "已分开" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnMergeDrops } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const merged = ref(false)
function onMerge(v: boolean) { merged.value = v }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRipplePad",title:"涟漪画板",group:"互动",platform:"H5 用 Pointer Events：按下出现种子圆点并随按住时长放大，松手按按压时长决定涟漪大小（约 1 秒达到最大），每次荡开三圈并自动淡出；最多同时保留 12 圈，超出丢弃最早的一圈。原生 button 支持空格或回车从中心触发；清空会释放所有定时器并重置状态文本。",error:"涟漪只是视觉反馈，不对应真实数据或销毁操作；禁用时按钮不可聚焦也不响应。减少动效时不扩散，只在落点显示约 260ms 的静态圆环；快速连点可能提前淘汰最早的涟漪环，但状态栏的累计道数仍保留到清空。",props:[{key:"label",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRipplePad label="涟漪画板" />
    <span>在画板上轻点或按住后松手，涟漪会从落点扩散并自动消失；「清空涟漪」可随时重置。聚焦画板后按空格或回车从中心触发。</span>
  </div>
</template>
<script setup lang="ts">
import { HnRipplePad } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`}],Za=v({__name:"DemoButton",props:{dark:{type:Boolean}},setup(o){const e=m(0),t=m(!1);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{primary:"",label:"新建项目",onClick:a[0]||(a[0]=l=>e.value++)}),d(n(V),{disabled:"",label:"暂不可用"}),i("span",null,"已点击 "+y(e.value)+" 次",1),d(n(V),{variant:"copy",label:"复制链接",copied:t.value,onClick:a[1]||(a[1]=l=>t.value=!t.value)},null,8,["copied"]),i("span",null,y(t.value?"已复制状态已显示":"点击查看复制反馈"),1)],2))}}),f=(o,e)=>{const t=o.__vccOpts||o;for(const[r,a]of e)t[r]=a;return t},Qa=f(Za,[["__scopeId","data-v-12570a3c"]]),et=v({__name:"DemoTag",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(M),{label:"草稿"}),d(n(M),{kind:"success",label:"已发布"}),d(n(M),{kind:"error",label:"发布失败"})],2))}}),at=f(et,[["__scopeId","data-v-d0c11324"]]),tt=v({__name:"DemoInput",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=m("");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Q),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"项目名称",placeholder:"输入项目名称",limit:20,required:""},null,8,["modelValue"]),i("span",null,"已输入 "+y(e.value.length)+" 个字符",1),i("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=e.value)},"读取当前值"),i("span",null,"提交值："+y(t.value||"—"),1)],2))}}),rt=f(tt,[["__scopeId","data-v-daff8178"]]),st=v({__name:"DemoSelect",props:{dark:{type:Boolean}},setup(o){const e=m([]),t=m("随笔"),r=["随笔","摄像","旅行","摄影"];return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(N),{modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=g=>t.value=g),label:"分类",options:r,searchable:""},null,8,["modelValue"]),d(n(N),{modelValue:e.value,"onUpdate:modelValue":l[1]||(l[1]=g=>e.value=g),multiple:"",label:"多个分类",options:r},null,8,["modelValue"])],2))}}),lt=f(st,[["__scopeId","data-v-8b0f7da1"]]),ot=v({__name:"DemoDatePicker",props:{dark:{type:Boolean}},setup(o){const e=m("2028-02-29"),t=m(["2028-02-16","2028-02-29"]);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(A),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"发布日期"},null,8,["modelValue"]),d(n(A),{modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=l=>t.value=l),label:"统计周期",range:"",min:"2028-02-01",max:"2028-03-31"},null,8,["modelValue"])],2))}}),nt=f(ot,[["__scopeId","data-v-359a8a09"]]),dt=v({__name:"DemoRadio",props:{dark:{type:Boolean}},setup(o){const e=m("中"),t=["低","中","高"];return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ee),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"优先级",options:t},null,8,["modelValue"])],2))}}),it=f(dt,[["__scopeId","data-v-603ff9d3"]]),ut=v({__name:"DemoCheckbox",props:{dark:{type:Boolean}},setup(o){const e=m(["设计"]),t=["设计","开发","归档"],r=["归档"];return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(se),{modelValue:e.value,"onUpdate:modelValue":l[0]||(l[0]=g=>e.value=g),label:"项目标签",options:t,"disabled-options":r},null,8,["modelValue"])],2))}}),pt=f(ut,[["__scopeId","data-v-c7f6bc07"]]),ct=v({__name:"DemoSwitch",props:{dark:{type:Boolean}},setup(o){const e=m(!0),t=m(!0);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(j),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"更新提醒"},null,8,["modelValue"]),i("span",null,y(e.value?"已开启":"已关闭"),1),a[2]||(a[2]=i("span",{class:"hx-muted"},"墨滴变体",-1)),d(n(j),{variant:"ink",modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=l=>t.value=l),label:"墨滴提醒"},null,8,["modelValue"]),i("span",null,y(t.value?"墨滴已开启":"墨滴已关闭"),1)],2))}}),mt=f(ct,[["__scopeId","data-v-73ee78c4"]]),kt=v({__name:"DemoForm",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=m("");function r(){t.value="已提交 "+e.value.trim()}function a(){e.value="",t.value=""}return(l,g)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(le),{label:"新建项目",invalid:!e.value.trim(),onReset:a,onSubmit:r},{default:$(()=>[d(n(Q),{modelValue:e.value,"onUpdate:modelValue":g[0]||(g[0]=q=>e.value=q),required:"",label:"项目名称"},null,8,["modelValue"])]),_:1},8,["invalid"]),i("span",null,y(t.value),1)],2))}}),vt=f(kt,[["__scopeId","data-v-3879ccea"]]),ft=v({__name:"DemoDialog",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=m("");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"发布项目",primary:"",onClick:a[0]||(a[0]=l=>e.value=!0)}),d(n(oe),{modelValue:e.value,"onUpdate:modelValue":a[1]||(a[1]=l=>e.value=l),title:"确认发布",onConfirm:a[2]||(a[2]=l=>t.value="已发布"),onCancel:a[3]||(a[3]=l=>t.value="已取消")},{default:$(()=>[...a[4]||(a[4]=[P("发布后其他成员可见。",-1)])]),_:1},8,["modelValue"]),i("span",null,y(t.value),1)],2))}}),yt=f(ft,[["__scopeId","data-v-1b8e4ec3"]]),gt={key:0},bt=v({__name:"DemoPopup",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=m("");function r(a){t.value=["已选择项目详情","已选择成员管理"][a],e.value=!1}return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"更多操作",onClick:l[0]||(l[0]=g=>e.value=!0)}),d(n(ne),{modelValue:e.value,"onUpdate:modelValue":l[3]||(l[3]=g=>e.value=g),position:"bottom",title:"项目操作"},{default:$(()=>[d(n(V),{label:"查看项目详情",onClick:l[1]||(l[1]=g=>r(0))}),d(n(V),{label:"管理成员",onClick:l[2]||(l[2]=g=>r(1))})]),_:1},8,["modelValue"]),t.value?(s(),u("span",gt,y(t.value),1)):p("v-if",!0)],2))}}),xt=f(bt,[["__scopeId","data-v-e17cc21d"]]),ht=v({__name:"DemoToast",props:{dark:{type:Boolean}},setup(o){const e=m("");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"显示提示",onClick:r[0]||(r[0]=a=>e.value="已保存草稿")}),d(n(de),{modelValue:e.value,"onUpdate:modelValue":r[1]||(r[1]=a=>e.value=a),kind:"success",duration:2e3},null,8,["modelValue"])],2))}}),_t=f(ht,[["__scopeId","data-v-69cad1e2"]]),qt=v({__name:"DemoLoading",props:{dark:{type:Boolean}},setup(o){const e=m(!0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(j),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),label:"显示加载提示"},null,8,["modelValue"]),d(n(ie),{active:e.value,label:"正在获取项目"},null,8,["active"])],2))}}),Ht=f(qt,[["__scopeId","data-v-56f6ca61"]]),$t={key:0},Vt={key:1},Dt=["aria-label","onClick"],wt=["aria-label","onClick"],Pt=v({__name:"DemoTable",props:{dark:{type:Boolean}},setup(o){const e=m([]),t=m("未选择"),r=m(""),a=[{key:"name",label:"项目名称"},{key:"amount",label:"金额（元）"}],l=[{id:"A1",name:"春日手账",amount:"128.5"},{id:"B2",name:"拾光日历",amount:"0"}];function g(q){return"¥"+Number(q).toFixed(2)}return(q,_)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ue),{label:"订单列表",columns:a,rows:l,selectable:"","checked-ids":e.value,"onUpdate:checkedIds":_[0]||(_[0]=H=>e.value=H),onSelect:_[1]||(_[1]=H=>t.value=H)},{cell:$(({row:H,column:S,value:D})=>[S.key==="amount"?(s(),u("span",$t,y(g(D)),1)):(s(),u("span",Vt,y(D),1))]),actions:$(({row:H,select:S})=>[i("button",{class:"hx-link","aria-label":"查看详情："+H.name+"（"+H.id+"）",onClick:D=>S(H)},"查看详情",8,Dt),i("button",{class:"hx-link","aria-label":"复制编号："+H.name+"（"+H.id+"）",onClick:D=>r.value=H.id},"复制编号",8,wt)]),_:1},8,["checked-ids"]),i("span",null,"已选 "+y(e.value.length)+" 项，查看编号 "+y(t.value),1),i("span",null,"已复制编号 "+y(r.value||"—")+"；0 元显示为 "+y(g(0)),1)],2))}}),St=f(Pt,[["__scopeId","data-v-c81a70d5"]]),It=v({__name:"DemoPagination",props:{dark:{type:Boolean}},setup(o){const e=m(1),t=m(5),r=[5,10,20];return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(pe),{modelValue:e.value,"onUpdate:modelValue":l[0]||(l[0]=g=>e.value=g),"page-size":t.value,"onUpdate:pageSize":l[1]||(l[1]=g=>t.value=g),total:38,sizes:r},null,8,["modelValue","page-size"])],2))}}),Bt=f(It,[["__scopeId","data-v-a9ca78ba"]]),Ct=v({__name:"DemoEmpty",props:{dark:{type:Boolean}},setup(o){const e=m(!0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[e.value?(s(),k(n(F),{key:0,error:"",label:"加载失败",action:"重新加载",onAction:r[0]||(r[0]=a=>e.value=!1)})):(s(),k(n(F),{key:1,label:"暂无项目"}))],2))}}),Tt=f(Ct,[["__scopeId","data-v-dcb80ea4"]]),jt={key:1},Rt=v({__name:"DemoSkeleton",props:{dark:{type:Boolean}},setup(o){const e=m(!0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(j),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),label:"模拟加载"},null,8,["modelValue"]),e.value?(s(),k(n(ce),{key:0,rows:3,label:"加载项目"})):(s(),u("span",jt,"春日手账"))],2))}}),Mt=f(Rt,[["__scopeId","data-v-444909d0"]]),Ut={class:"hx-space",style:{gap:"14px","align-items":"center"}},Lt=v({__name:"DemoIcon",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[i("div",Ut,[d(n(h),{name:"search",label:"搜索",size:28,"stroke-width":2}),d(n(h),{name:"home"}),d(n(h),{name:"user"}),d(n(h),{name:"users"}),d(n(h),{name:"settings"}),d(n(h),{name:"menu"}),d(n(h),{name:"layout-grid"}),d(n(h),{name:"list"}),d(n(h),{name:"plus"}),d(n(h),{name:"minus"}),d(n(h),{name:"pencil"}),d(n(h),{name:"trash-2"}),d(n(h),{name:"download"}),d(n(h),{name:"upload"}),d(n(h),{name:"calendar"}),d(n(h),{name:"clock"}),d(n(h),{name:"bell"}),d(n(h),{name:"mail"}),d(n(h),{name:"lock"}),d(n(h),{name:"eye"}),d(n(h),{name:"image"}),d(n(h),{name:"play"}),d(n(h),{name:"pause"}),d(n(h),{name:"heart"}),d(n(h),{name:"star"}),d(n(h),{name:"circle-check"}),d(n(h),{name:"triangle-alert"}),d(n(h),{name:"info"}),d(n(h),{name:"external-link"}),d(n(h),{name:"link"})]),t[0]||(t[0]=i("span",null,"Vuno 自研原创线性图标：24×24 视框、2px 圆角描边；210 个图标分 8 组，并保留 21 个旧名称别名。",-1))],2))}}),zt=f(Lt,[["__scopeId","data-v-7d56acec"]]),Et={style:{display:"flex","flex-wrap":"wrap","align-items":"flex-end",gap:"18px 22px"}},Nt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},At={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Ft={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Ot={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Gt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Yt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Kt=v({__name:"DemoMotionIcon",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[i("div",Et,[i("div",Nt,[d(n(B),{name:"paper-fold",size:52,color:"var(--hn-accent)"}),t[0]||(t[0]=i("span",null,"纸张折叠",-1))]),i("div",At,[d(n(B),{name:"tide-ring",size:52,color:"var(--hn-accent)"}),t[1]||(t[1]=i("span",null,"潮环",-1))]),i("div",Ft,[d(n(B),{name:"pixel-snake",size:52,color:"var(--hn-accent)"}),t[2]||(t[2]=i("span",null,"方阵蛇",-1))]),i("div",Ot,[d(n(B),{name:"orbit-pair",size:52,color:"var(--hn-accent)"}),t[3]||(t[3]=i("span",null,"双星绕行",-1))]),i("div",Gt,[d(n(B),{name:"sand-turn",size:52,color:"var(--hn-accent)"}),t[4]||(t[4]=i("span",null,"翻转沙漏",-1))]),i("div",Yt,[d(n(B),{name:"draft-card",size:52,color:"var(--hn-accent)"}),t[5]||(t[5]=i("span",null,"文稿骨架",-1))])]),t[6]||(t[6]=i("span",null,"18 个原创动效图标，与 210 个静态 HnIcon 分开；这里展示 6 个，完整画廊见官网「动效图标」。",-1))],2))}}),Wt=f(Kt,[["__scopeId","data-v-9f8ce074"]]),Jt=v({__name:"DemoTypography",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(O),{kind:"title"},{default:$(()=>[...t[0]||(t[0]=[P("每周摘要",-1)])]),_:1}),d(n(O),{lines:1,expandable:""},{default:$(()=>[...t[1]||(t[1]=[P("本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。",-1)])]),_:1})],2))}}),Xt=f(Jt,[["__scopeId","data-v-89bf1365"]]),Zt=v({__name:"DemoLink",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(G),{href:"https://vunojs.com",label:"访问网站",external:""}),d(n(G),{href:"javascript:void(0)",label:"无效地址"})],2))}}),Qt=f(Zt,[["__scopeId","data-v-f525388d"]]),er=v({__name:"DemoDivider",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(R),{label:"今天"}),d(n(R),{gap:8})],2))}}),ar=f(er,[["__scopeId","data-v-ee34182f"]]),tr=v({__name:"DemoSpace",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(me),{gap:12},{default:$(()=>[...t[0]||(t[0]=[i("span",null,"设计",-1),i("span",null,"开发",-1),i("span",null,"交付",-1)])]),_:1})],2))}}),rr=f(tr,[["__scopeId","data-v-2b678c63"]]),sr=v({__name:"DemoGrid",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ke),{columns:3,cells:[{key:"a",label:"项目",span:2},{key:"b",label:"状态"}]})],2))}}),lr=f(sr,[["__scopeId","data-v-1ce9790e"]]),or=v({__name:"DemoContainer",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ve),{width:460},{default:$(()=>[...t[0]||(t[0]=[P("居中的阅读区",-1)])]),_:1})],2))}}),nr=f(or,[["__scopeId","data-v-e1cfeaea"]]),dr=v({__name:"DemoCard",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(fe),{title:"项目周报",description:"更新于周一"},{actions:$(()=>[...t[0]||(t[0]=[i("span",null,"草稿",-1)])]),default:$(()=>[t[1]||(t[1]=i("span",null,"本周完成组件中心验收。",-1))]),_:1})],2))}}),ir=f(dr,[["__scopeId","data-v-ca62d165"]]),ur=v({__name:"DemoSidebar",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ye),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),title:"目录"},{default:$(()=>[...r[1]||(r[1]=[i("span",null,"项目概览",-1),i("span",null,"成员管理",-1)])]),_:1},8,["modelValue"])],2))}}),pr=f(ur,[["__scopeId","data-v-4e19497d"]]),cr=v({__name:"DemoResponsive",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ge),{only:void 0},{narrow:$(()=>[...t[0]||(t[0]=[P("紧凑模式",-1)])]),default:$(()=>[t[1]||(t[1]=i("span",null,"宽屏模式",-1))]),_:1})],2))}}),mr=f(cr,[["__scopeId","data-v-db060c4b"]]),kr=v({__name:"DemoSplitter",props:{dark:{type:Boolean}},setup(o){const e=m(35);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(be),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},{first:$(()=>[P("目录 "+y(e.value)+"%",1)]),default:$(()=>[r[1]||(r[1]=i("span",null,"文档内容",-1))]),_:1},8,["modelValue"])],2))}}),vr=f(kr,[["__scopeId","data-v-95130bfa"]]),fr=v({__name:"DemoSlider",props:{dark:{type:Boolean}},setup(o){const e=m([20,70]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(xe),{label:"预算范围",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),step:5,ticks:[0,50,100]},null,8,["modelValue"])],2))}}),yr=f(fr,[["__scopeId","data-v-d1ee1bd2"]]),gr=v({__name:"DemoInputNumber",props:{dark:{type:Boolean}},setup(o){const e=m(0),t=m("");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(he),{label:"人数",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),min:0,max:10},null,8,["modelValue"]),i("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=String(e.value??""))},"读取当前值"),i("span",null,"提交值："+y(t.value||"—"),1)],2))}}),br=f(gr,[["__scopeId","data-v-c02fde1b"]]),xr=v({__name:"DemoTextarea",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=m("");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(_e),{label:"描述",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),limit:120,"auto-height":""},null,8,["modelValue"]),i("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=e.value)},"读取当前值"),i("span",null,"提交值："+y(t.value||"—"),1)],2))}}),hr=f(xr,[["__scopeId","data-v-1ab878ae"]]),_r=v({__name:"DemoRating",props:{dark:{type:Boolean}},setup(o){const e=m(3.5),t=m(2);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Y),{label:"体验",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),half:"",clearable:""},null,8,["modelValue"]),a[2]||(a[2]=i("span",{class:"hx-muted"},"石子变体",-1)),d(n(Y),{variant:"pebble",label:"石子评分",modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=l=>t.value=l)},null,8,["modelValue"])],2))}}),qr=f(_r,[["__scopeId","data-v-3f6b1667"]]),Hr=v({__name:"DemoSegmented",props:{dark:{type:Boolean}},setup(o){const e=m("列表");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(qe),{label:"视图",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),options:["列表","看板","日历"]},null,8,["modelValue"])],2))}}),$r=f(Hr,[["__scopeId","data-v-90fbcb3b"]]),Vr=v({__name:"DemoTimePicker",props:{dark:{type:Boolean}},setup(o){const e=m("09:30");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(He),{label:"开始时间",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),step:15,min:"09:00",max:"18:00"},null,8,["modelValue"])],2))}}),Dr=f(Vr,[["__scopeId","data-v-c01eb90f"]]),wr=v({__name:"DemoCalendar",props:{dark:{type:Boolean}},setup(o){const e=m("2028-02-29");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n($e),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),marks:["2028-02-29"]},null,8,["modelValue"])],2))}}),Pr=f(wr,[["__scopeId","data-v-9397022c"]]),Sr=v({__name:"DemoYearMonthPicker",props:{dark:{type:Boolean}},setup(o){const e=m("2028-02");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ve),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),min:"2027-08",max:"2029-09"},null,8,["modelValue"])],2))}}),Ir=f(Sr,[["__scopeId","data-v-1b3a5510"]]),Br={role:"status"},Cr=v({__name:"DemoOtpInput",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=m(!1);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(De),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),length:4,label:"短信验证码",hint:"演示：输入任意 4 位数字",onComplete:a[1]||(a[1]=l=>t.value=!0)},null,8,["modelValue"]),i("span",Br,y(e.value?"已输入 "+e.value.length+" / 4 位":"请输入验证码")+y(t.value?" · 已完成":""),1)],2))}}),Tr=f(Cr,[["__scopeId","data-v-2e7c2fe6"]]),jr=v({__name:"DemoTree",props:{dark:{type:Boolean}},setup(o){const e=m(["b"]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(we),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),nodes:[{key:"a",label:"设计",children:[{key:"b",label:"视觉"},{key:"c",label:"交互"}]}]},null,8,["modelValue"])],2))}}),Rr=f(jr,[["__scopeId","data-v-5eef2fcb"]]),Mr=v({__name:"DemoBadge",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Pe),{value:126},{default:$(()=>[...t[0]||(t[0]=[i("span",null,"未读消息",-1)])]),_:1})],2))}}),Ur=f(Mr,[["__scopeId","data-v-6fc155b1"]]),Lr=v({__name:"DemoAvatar",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Se),{name:"林青",size:48})],2))}}),zr=f(Lr,[["__scopeId","data-v-d6f1c428"]]),Er=v({__name:"DemoList",props:{dark:{type:Boolean}},setup(o){const e=m([{key:"0",title:"验收项目"}]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ie),{items:e.value,more:e.value.length<3,onMore:r[0]||(r[0]=a=>e.value.push({key:String(e.value.length),title:"新任务"}))},null,8,["items","more"])],2))}}),Nr=f(Er,[["__scopeId","data-v-a31e6657"]]),Ar=v({__name:"DemoDescriptions",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Be),{items:[{label:"负责人",value:"陈明"},{label:"任务数",value:0},{label:"备注",span:2}]})],2))}}),Fr=f(Ar,[["__scopeId","data-v-bce296c7"]]),Or=v({__name:"DemoStatistic",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ce),{label:"本月访问量",value:13268,trend:12.5})],2))}}),Gr=f(Or,[["__scopeId","data-v-f6ec5e12"]]),Yr=v({__name:"DemoTimeline",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Te),{items:[{key:"1",time:"09:00",title:"提交申请"},{key:"2",time:"10:30",title:"完成审核",status:"通过"}]})],2))}}),Kr=f(Yr,[["__scopeId","data-v-efd16315"]]),Wr=v({__name:"DemoCollapse",props:{dark:{type:Boolean}},setup(o){const e=m([]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(je),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),items:[{key:"a",title:"支持平台",content:"Vue 3、H5、微信小程序"}]},null,8,["modelValue"])],2))}}),Jr=f(Wr,[["__scopeId","data-v-d64f1c07"]]),Xr=v({__name:"DemoProgress",props:{dark:{type:Boolean}},setup(o){const e=m(64);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(K),{label:"完成进度",value:75,threshold:70}),r[1]||(r[1]=i("span",{class:"hx-muted"},"潮汐变体",-1)),d(n(K),{variant:"tide",label:"潮汐进度",value:e.value,threshold:80},null,8,["value"]),d(n(V),{label:"设为 100%",onClick:r[0]||(r[0]=a=>e.value=100)})],2))}}),Zr=f(Xr,[["__scopeId","data-v-4e991d5b"]]),Qr=v({__name:"DemoVirtualList",props:{dark:{type:Boolean}},setup(o){const e=Array.from({length:1e3},(t,r)=>({key:String(r),label:"项目 "+(r+1)}));return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Re),{items:n(e),height:176},null,8,["items"])],2))}}),es=f(Qr,[["__scopeId","data-v-5b69b4f4"]]),as=v({__name:"DemoImage",props:{dark:{type:Boolean}},setup(o){const e=m("data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'));return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(W),{src:e.value,alt:"湖畔日出",ratio:2},null,8,["src"]),r[0]||(r[0]=i("span",null,"图片加载失败时",-1)),d(n(W),{src:"",alt:"缺失的封面",ratio:4})],2))}}),ts=f(as,[["__scopeId","data-v-3d965c6a"]]),rs=v({__name:"DemoWatermark",props:{dark:{type:Boolean}},setup(o){const e=m("Vuno JS · 内部资料");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Me),{content:e.value},{default:$(()=>[...r[1]||(r[1]=[i("div",{class:"hx-card",style:{padding:"24px","min-height":"120px"}},[i("span",null,"交付资料 · 内部预览")],-1)])]),_:1},8,["content"]),d(n(V),{label:"更换水印",onClick:r[0]||(r[0]=a=>e.value="仅限项目组 · 2026-12")}),i("span",null,"当前："+y(e.value),1)],2))}}),ss=f(rs,[["__scopeId","data-v-673bd67b"]]),ls=v({__name:"DemoNotification",props:{dark:{type:Boolean}},setup(o){const e={key:"done",title:"保存完成",message:"草稿已保留",duration:5e3},t=m([e]);function r(){t.value=[{...e}]}return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"显示通知",onClick:r}),i("span",null,"通知队列 · "+y(t.value.length),1),d(n(Ue),{items:t.value,onClose:l[0]||(l[0]=g=>t.value=t.value.filter(q=>q.key!==g))},null,8,["items"])],2))}}),os=f(ls,[["__scopeId","data-v-6cb2440d"]]),ns=v({__name:"DemoDrawer",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=["全部成员","林晓","陈雨"],r=m(t[0]),a=m(r.value);function l(){a.value=r.value,e.value=!0}function g(){r.value=a.value,e.value=!1}return(q,_)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"打开抽屉",onClick:l}),i("span",null,"负责人 · "+y(r.value),1),d(n(Le),{title:"筛选项目",modelValue:e.value,"onUpdate:modelValue":_[1]||(_[1]=H=>e.value=H)},{default:$(()=>[d(n(ee),{label:"负责人",options:t,modelValue:a.value,"onUpdate:modelValue":_[0]||(_[0]=H=>a.value=H)},null,8,["modelValue"]),d(n(V),{primary:"",label:"应用筛选",onClick:g})]),_:1},8,["modelValue"])],2))}}),ds=f(ns,[["__scopeId","data-v-fd798038"]]),is=v({__name:"DemoPopconfirm",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ze),{label:"删除草稿",message:"确认删除？",danger:"",onConfirmed:r[0]||(r[0]=a=>e.value=!0)})],2))}}),us=f(is,[["__scopeId","data-v-bd49704e"]]),ps=v({__name:"DemoAlert",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ee),{title:"同步提醒",message:"离线时只保留本地草稿。",closable:""})],2))}}),cs=f(ps,[["__scopeId","data-v-e48e702c"]]),ms=v({__name:"DemoResult",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ne),{title:"无法读取",status:"error",action:"重试",onAction:r[0]||(r[0]=a=>e.value++)}),i("span",null,"尝试 "+y(e.value)+" 次",1),d(n(R),{gap:4})],2))}}),ks=f(ms,[["__scopeId","data-v-d231b159"]]),vs=v({__name:"DemoTooltip",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ae),{label:"保留时长",content:"默认保留最近七天的操作记录。"})],2))}}),fs=f(vs,[["__scopeId","data-v-4e6651de"]]),ys=v({__name:"DemoPopover",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Fe),{label:"查看详情"},{default:$(()=>[...t[0]||(t[0]=[P("本周计划完成三次交付。",-1)])]),_:1})],2))}}),gs=f(ys,[["__scopeId","data-v-24f6edd0"]]),bs=v({__name:"DemoTour",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"开始引导",onClick:r[0]||(r[0]=a=>e.value=!0)}),d(n(Oe),{modelValue:e.value,"onUpdate:modelValue":r[1]||(r[1]=a=>e.value=a),steps:[{title:"创建项目",message:"填写名称"},{title:"完成",message:"保存草稿"}]},null,8,["modelValue"])],2))}}),xs=f(bs,[["__scopeId","data-v-7aeffb98"]]),hs=v({__name:"DemoMenu",props:{dark:{type:Boolean}},setup(o){const e=[{key:"a",label:"项目",icon:"folder"},{key:"b",label:"成员",icon:"users"}],t=m("a");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ge),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l),items:e},null,8,["modelValue"])],2))}}),_s=f(hs,[["__scopeId","data-v-469c1a0e"]]),qs=v({__name:"DemoTabs",props:{dark:{type:Boolean}},setup(o){const e=[{key:"a",label:"项目"},{key:"b",label:"成员"}],t=m("a"),r=[{key:"a",label:"全部"},{key:"b",label:"进行中"},{key:"c",label:"已完成"}],a=m("a");return(l,g)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(J),{id:"leaf-sample",variant:"leaf",modelValue:a.value,"onUpdate:modelValue":g[0]||(g[0]=q=>a.value=q),items:r},null,8,["modelValue"]),d(n(J),{id:"sample",modelValue:t.value,"onUpdate:modelValue":g[1]||(g[1]=q=>t.value=q),items:e,keep:""},null,8,["modelValue"])],2))}}),Hs=f(qs,[["__scopeId","data-v-07e54420"]]),$s=v({__name:"DemoBreadcrumb",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ye),{items:["首页","项目","成员","详情"],max:3,onSelect:r[0]||(r[0]=a=>e.value=a)})],2))}}),Vs=f($s,[["__scopeId","data-v-2e92ddd6"]]),Ds=v({__name:"DemoSteps",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ke),{items:["填写","确认","完成"],current:1})],2))}}),ws=f(Ds,[["__scopeId","data-v-be3f6a78"]]),Ps=v({__name:"DemoAnchor",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(We),{items:[{id:"overview",label:"概览"}]}),t[0]||(t[0]=i("div",{id:"overview"},"项目概览",-1)),d(n(R),{gap:4})],2))}}),Ss=f(Ps,[["__scopeId","data-v-bce2ff70"]]),Is=v({__name:"DemoDropdown",props:{dark:{type:Boolean}},setup(o){const e=[{key:"a",label:"项目"},{key:"b",label:"成员"}],t=m("");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Je),{label:"选择页面",items:e,onSelect:a[0]||(a[0]=l=>t.value=l)})],2))}}),Bs=f(Is,[["__scopeId","data-v-56c9bcab"]]),Cs=v({__name:"DemoBackTop",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[t[0]||(t[0]=i("span",null,"滚动后点击右下角按钮",-1)),d(n(Xe),{threshold:0,instant:""})],2))}}),Ts=f(Cs,[["__scopeId","data-v-8fc534a3"]]),js=v({__name:"DemoPageHeader",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ze),{title:"项目管理",description:"本周交付",back:"",onBack:r[0]||(r[0]=a=>e.value++)})],2))}}),Rs=f(js,[["__scopeId","data-v-141e668f"]]),Ms=v({__name:"DemoCommandPalette",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=m(""),r=[{key:"new-order",label:"新建订单",group:"操作",hint:"N"},{key:"export",label:"导出当前报表",group:"操作",hint:"E",keywords:"baobiao export"},{key:"orders",label:"打开订单中心",group:"导航",hint:"G O",keywords:"dingdan"},{key:"customers",label:"打开客户列表",group:"导航",hint:"G C",keywords:"kehu customer"},{key:"settings",label:"打开系统设置",group:"设置",hint:"G S",keywords:"shezhi"}];return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"打开命令面板",onClick:l[0]||(l[0]=g=>e.value=!0)}),i("span",null,"已选择："+y(t.value||"无"),1),d(n(Qe),{modelValue:e.value,"onUpdate:modelValue":l[1]||(l[1]=g=>e.value=g),items:r,onSelect:l[2]||(l[2]=g=>t.value=g)},null,8,["modelValue"])],2))}}),Us=f(Ms,[["__scopeId","data-v-74ec27b5"]]),Ls=v({__name:"DemoCascader",props:{dark:{type:Boolean}},setup(o){const e=m(["CN","CN-33","CN-3301"]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(aa),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),nodes:n(ea),label:"地址"},null,8,["modelValue","nodes"])],2))}}),zs=f(Ls,[["__scopeId","data-v-4c66c7da"]]),Es=v({__name:"DemoTreeSelect",props:{dark:{type:Boolean}},setup(o){const e=[{key:"east",label:"华东",children:[{key:"sh",label:"上海"}]},{key:"south",label:"华南",children:[{key:"gz",label:"广州"},{key:"gx",label:"广西"}]}],t=m([]);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ta),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l),nodes:e,multiple:"",label:"范围"},null,8,["modelValue"])],2))}}),Ns=f(Es,[["__scopeId","data-v-98b695bc"]]),As=v({__name:"DemoSearchSelect",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=async r=>["长沙","上海","北京","长春","长治"].filter(a=>a.includes(r));return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ra),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),search:t,label:"城市"},null,8,["modelValue"])],2))}}),Fs=f(As,[["__scopeId","data-v-78d9d812"]]),Os=v({__name:"DemoDynamicForm",props:{dark:{type:Boolean}},setup(o){const e=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],t=m({});return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(sa),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l),fields:e,"show-errors":""},null,8,["modelValue"])],2))}}),Gs=f(Os,[["__scopeId","data-v-afe40c92"]]),Ys=v({__name:"DemoTransfer",props:{dark:{type:Boolean}},setup(o){const e=m(["设计"]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(la),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),items:["设计","研发","测试","测控"]},null,8,["modelValue"])],2))}}),Ks=f(Ys,[["__scopeId","data-v-2adea917"]]),Ws=v({__name:"DemoProTable",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=[{id:"a",name:"周报"},{id:"b",name:"月报"},{id:"c",name:"项目计划"}],r=async({query:a})=>{e.value=a;const l=t.filter(g=>g.name.includes(a));return{rows:l,total:l.length}};return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(oa),{label:"项目",columns:[{key:"name",label:"项目名称"}],request:r}),i("span",null,"查询："+y(e.value||"—"),1)],2))}}),Js=f(Ws,[["__scopeId","data-v-df0d6d8e"]]),Xs=v({__name:"DemoProForm",props:{dark:{type:Boolean}},setup(o){const e=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}];let t={name:"周报"};const r=async()=>({...t}),a=async l=>{t={...l}};return(l,g)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(na),{fields:e,read:r,save:a})],2))}}),Zs=f(Xs,[["__scopeId","data-v-0f43c224"]]),Qs=v({__name:"DemoUpload",props:{dark:{type:Boolean}},setup(o){const e=async()=>[{name:"模拟文件.txt",size:12,type:"text/plain"}],t=async()=>{throw new Error("演示失败")};return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(da),{choose:e,request:t,"max-size":1024})],2))}}),el=f(Qs,[["__scopeId","data-v-729cb060"]]),al=v({__name:"DemoAuth",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ia),{grants:["read"],requires:["edit"]},{fallback:$(()=>[...t[0]||(t[0]=[P("仅可查看",-1)])]),default:$(()=>[t[1]||(t[1]=i("span",null,"编辑",-1))]),_:1})],2))}}),tl=f(al,[["__scopeId","data-v-199d11ab"]]),rl=v({__name:"DemoSearchForm",props:{dark:{type:Boolean}},setup(o){const e=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],t=m({});return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ua),{fields:e,onSearch:a[0]||(a[0]=l=>t.value=l)}),i("span",null,"查询："+y(t.value.name||"—")+" · "+y(t.value.owner||"—"),1)],2))}}),sl=f(rl,[["__scopeId","data-v-5edde053"]]),ll=v({__name:"DemoTabBar",props:{dark:{type:Boolean}},setup(o){const e=m("a");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(pa),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),inline:"",items:[{key:"a",label:"首页"},{key:"b",label:"消息",badge:3},{key:"c",label:"我的"}]},null,8,["modelValue"])],2))}}),ol=f(ll,[["__scopeId","data-v-4e5d4f5b"]]),nl=v({__name:"DemoActionSheet",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(V),{label:"展开操作",onClick:r[0]||(r[0]=a=>e.value=!0)}),d(n(ca),{modelValue:e.value,"onUpdate:modelValue":r[1]||(r[1]=a=>e.value=a),title:"项目操作",items:[{label:"分享"},{label:"删除",danger:!0}]},null,8,["modelValue"])],2))}}),dl=f(nl,[["__scopeId","data-v-e791df65"]]),il=v({__name:"DemoSwiper",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ma),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),items:["春季计划","夏季计划","秋季计划"],loop:""},null,8,["modelValue"])],2))}}),ul=f(il,[["__scopeId","data-v-224b7c3b"]]),pl=v({__name:"DemoPullRefresh",props:{dark:{type:Boolean}},setup(o){const e=async()=>{await new Promise(t=>setTimeout(t,300))};return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ka),{refresh:e})],2))}}),cl=f(pl,[["__scopeId","data-v-cb5a6b2f"]]),ml=v({__name:"DemoSwipeCell",props:{dark:{type:Boolean}},setup(o){const e=m("");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(va),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),"item-key":"a",left:"归档",right:"删除",danger:""},{default:$(()=>[...r[1]||(r[1]=[P("收件箱",-1)])]),_:1},8,["modelValue"])],2))}}),kl=f(ml,[["__scopeId","data-v-458e36ef"]]),vl=v({__name:"DemoNavBar",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(fa),{title:"项目",back:"",onBack:r[0]||(r[0]=a=>e.value++)})],2))}}),fl=f(vl,[["__scopeId","data-v-0c0c06ac"]]),yl=v({__name:"DemoNoticeBar",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ya),{message:"周五下午进行版本演示，请提前准备。",scroll:"",closable:""})],2))}}),gl=f(yl,[["__scopeId","data-v-dbaffb9b"]]),bl=v({__name:"DemoLoadMore",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ga),{status:e.value?"end":"ready",onLoad:r[0]||(r[0]=a=>e.value=!0)},null,8,["status"])],2))}}),xl=f(bl,[["__scopeId","data-v-200926e5"]]),hl=v({__name:"DemoPicker",props:{dark:{type:Boolean}},setup(o){const e=m(["上午","整点"]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ba),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),label:"时段",columns:[[{label:"上午"},{label:"下午"}],[{label:"整点"},{label:"半点"}]]},null,8,["modelValue"])],2))}}),_l=f(hl,[["__scopeId","data-v-1480d741"]]),ql={role:"status"},Hl=v({__name:"DemoDetentDial",props:{dark:{type:Boolean}},setup(o){const e=m(40);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(xa),{label:"输出档位",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),min:0,max:100,step:10},null,8,["modelValue"]),i("span",ql,"v-model："+y(e.value)+" · "+y(e.value>=80?"高输出":e.value>=40?"标准输出":"低输出"),1)],2))}}),$l=f(Hl,[["__scopeId","data-v-64ddfeee"]]),Vl={role:"status"},Dl=v({__name:"DemoHoldButton",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(X),{label:"清空草稿","hold-label":"继续按住以清空",danger:"","hold-ms":1e3,onConfirm:r[0]||(r[0]=a=>e.value=e.value+1)}),d(n(X),{label:"发布变更","hold-label":"继续按住以发布","hold-ms":900,onConfirm:r[1]||(r[1]=a=>e.value=e.value+1)}),i("span",Vl,"确认信号："+y(e.value)+" 次 · 组件只发 confirm，由宿主决定后续操作",1)],2))}}),wl=f(Dl,[["__scopeId","data-v-7e4eea65"]]),Pl={role:"status"},Sl=v({__name:"DemoOdometerStepper",props:{dark:{type:Boolean}},setup(o){const e=m(8);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ha),{label:"并发上限",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),min:0,max:99,step:1},null,8,["modelValue"]),i("span",Pl,"v-model："+y(e.value)+" 个并发槽位 · "+y(e.value===0?"已暂停":e.value>=80?"高负载":e.value>=10?"运行中":"低负载"),1)],2))}}),Il=f(Sl,[["__scopeId","data-v-30fbb46f"]]),Bl=v({__name:"DemoNotchSlider",props:{dark:{type:Boolean}},setup(o){const e=m(2),t=["XS","S","M","L","XL"];return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(_a),{label:"桌面显示尺寸档位（按屏幕宽度选择合适的一档）",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),min:0,max:4,step:1},null,8,["modelValue"]),i("span",null,"当前档位："+y(t[e.value]??"—")+" · 第 "+y(e.value+1)+" / "+y(t.length)+" 档",1)],2))}}),Cl=f(Bl,[["__scopeId","data-v-5d59e067"]]),Tl=v({__name:"DemoStrokeChecklist",props:{dark:{type:Boolean}},setup(o){const e=[{key:"copy",label:"核对公告文案与错别字"},{key:"a11y",label:"键盘走查与读屏标签"},{key:"narrow",label:"320px 窄屏复查"},{key:"theme",label:"深色主题对比度"}],t=m(["a11y"]),r=a=>{var l;return((l=e.find(g=>g.key===a))==null?void 0:l.label)??a};return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(qa),{label:"上线前自查",modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=g=>t.value=g),items:e},null,8,["modelValue"]),i("span",null,"已勾选 "+y(t.value.length)+" / "+y(e.length)+" 项："+y(t.value.length?t.value.map(r).join("、"):"尚未开始"),1)],2))}}),jl=f(Tl,[["__scopeId","data-v-a7d6a484"]]),Rl=v({__name:"DemoPlanPicker",props:{dark:{type:Boolean}},setup(o){const e=[{value:"starter",label:"轻享版",description:"1 位成员 · 3 个项目 · 社区支持",price:"¥0",badge:"免费"},{value:"team",label:"协作版",description:"10 位成员 · 不限项目",price:"¥36 / 月",badge:"推荐"},{value:"studio",label:"工作室版",description:"30 位成员 · 审批流 · 专属顾问",price:"¥98 / 月"}],t=m("team"),r=a=>{var l;return((l=e.find(g=>g.value===a))==null?void 0:l.label)??a};return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ha),{label:"选择订阅方案",modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=g=>t.value=g),options:e},null,8,["modelValue"]),i("span",null,"已选方案："+y(r(t.value))+" · 当前值 "+y(t.value),1)],2))}}),Ml=f(Rl,[["__scopeId","data-v-e1166724"]]),Ul={role:"status"},Ll=v({__name:"DemoChipInput",props:{dark:{type:Boolean}},setup(o){const e=m(["设计","动效"]);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n($a),{label:"技能标签",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),max:5,placeholder:"输入后按 Enter 或逗号"},null,8,["modelValue"]),i("span",Ul,"已添加 "+y(e.value.length)+" / 5 个标签："+y(e.value.length?e.value.join("、"):"暂无"),1)],2))}}),zl=f(Ll,[["__scopeId","data-v-159be1c9"]]),El={role:"status"},Nl=v({__name:"DemoStrengthMeter",props:{dark:{type:Boolean}},setup(o){const e=m("Huanian@2026"),t=m(4),r=["未输入","弱","一般","良好","强"];function a(l){t.value=l}return(l,g)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Va),{label:"设置登录密码",modelValue:e.value,"onUpdate:modelValue":g[0]||(g[0]=q=>e.value=q),onStrength:a},null,8,["modelValue"]),i("span",El,"已输入 "+y(e.value.length)+" 位 · 当前强度："+y(r[t.value])+"（仅按长度与字符类别估算）",1)],2))}}),Al=f(Nl,[["__scopeId","data-v-8617fffe"]]),Fl={role:"status"},Ol=v({__name:"DemoCodeShake",props:{dark:{type:Boolean}},setup(o){const e=m(""),t=m(!1),r=m(""),a=m();function l(_){e.value=_,t.value=!1,r.value=""}function g(_){_==="2468"?(t.value=!1,r.value="ok"):(t.value=!0,r.value="bad")}function q(){var _,H;e.value="",t.value=!1,r.value="",(H=(_=a.value)==null?void 0:_.focus)==null||H.call(_)}return(_,H)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Da),{ref_key:"shakeRef",ref:a,label:"四位验证码","model-value":e.value,error:t.value,hint:"演示验证码：2468（仅前端演示）","onUpdate:modelValue":l,onComplete:g},null,8,["model-value","error"]),i("span",Fl,"已输入："+y(e.value||"—")+" · "+y(r.value==="ok"?"本地演示：校验通过":r.value==="bad"?"验证码错误，已抖动提示":e.value.length===4?"已输完，待校验":"请输入 4 位数字"),1),i("button",{class:"hx-inline",onClick:q},"重新输入")],2))}}),Gl=f(Ol,[["__scopeId","data-v-3bb9d4f3"]]),Yl={role:"status"},Kl=v({__name:"DemoBellSwitch",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(wa),{label:"消息通知",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),i("span",Yl,"通知铃："+y(e.value?"已开启":"已关闭"),1)],2))}}),Wl=f(Kl,[["__scopeId","data-v-d8e5180c"]]),Jl={role:"status"},Xl=v({__name:"DemoRockerSwitch",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Pa),{label:"书桌灯电源",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),i("span",Jl,"书桌灯电源："+y(e.value?"已开启":"已关闭"),1)],2))}}),Zl=f(Xl,[["__scopeId","data-v-1f5da593"]]),Ql={role:"status"},eo=v({__name:"DemoBloomSwitch",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Sa),{label:"花开来信",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),i("span",Ql,"花开来信："+y(e.value?"已开启":"已关闭"),1)],2))}}),ao=f(eo,[["__scopeId","data-v-bcb907e5"]]),to={role:"status"},ro=v({__name:"DemoPullCordSwitch",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ia),{label:"床头拉绳灯",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),i("span",to,"床头拉绳灯："+y(e.value?"已开启":"已关闭"),1)],2))}}),so=f(ro,[["__scopeId","data-v-2840df9a"]]),lo=v({__name:"DemoFlipCoin",props:{dark:{type:Boolean}},setup(o){const e=m("");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ba),{onResult:r[0]||(r[0]=a=>e.value=a)}),i("span",null,"硬币结果："+y(e.value==="heads"?"正面":e.value==="tails"?"反面":"尚未抛掷"),1)],2))}}),oo=f(lo,[["__scopeId","data-v-0a6bb2e1"]]),no=v({__name:"DemoLikeButton",props:{dark:{type:Boolean}},setup(o){const e=m(!1);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ca),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),count:128},null,8,["modelValue"]),i("span",null,"当前："+y(e.value?"已赞":"未赞")+" · 显示 "+y(128+(e.value?1:0))+" 人（基础 128 + 自己 1）",1)],2))}}),io=f(no,[["__scopeId","data-v-32fc8e57"]]),uo={style:{display:"flex","flex-wrap":"wrap",gap:"8px"}},po=v({__name:"DemoSendButton",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=m(!1);let r;const a=()=>{t.value||e.value||(t.value=!0,r&&clearTimeout(r),r=setTimeout(()=>{r=void 0,t.value&&(t.value=!1,e.value=!0)},900))},l=()=>{r&&clearTimeout(r),r=void 0,t.value=!1,e.value=!1};return(g,q)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ta),{sent:e.value,loading:t.value,onSend:a},null,8,["sent","loading"]),i("div",uo,[d(n(V),{label:"重置",disabled:!e.value&&!t.value,onClick:l},null,8,["disabled"])]),i("span",null,"宿主状态："+y(e.value?"已发送（模拟回执）":t.value?"发送中，等待模拟回执…":"待发送"),1)],2))}}),co=f(po,[["__scopeId","data-v-6217350f"]]),mo={style:{display:"flex","flex-wrap":"wrap",gap:"8px"}},ko=v({__name:"DemoDownloadButton",props:{dark:{type:Boolean}},setup(o){const e=m("idle"),t=m(0);let r;const a=()=>{e.value!=="running"&&(r&&clearInterval(r),r=void 0,t.value=0,e.value="running",r=setInterval(()=>{t.value=Math.min(100,t.value+10),t.value>=100&&(r&&clearInterval(r),r=void 0,e.value="done")},140))},l=()=>{e.value==="running"&&(r&&clearInterval(r),r=void 0,e.value="error")},g=()=>{r&&clearInterval(r),r=void 0,t.value=0,e.value="idle"};return(q,_)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(ja),{state:e.value,value:t.value,onClick:a},null,8,["state","value"]),i("div",mo,[d(n(V),{label:"模拟失败",disabled:e.value!=="running",onClick:l},null,8,["disabled"]),d(n(V),{label:"重置",disabled:e.value==="idle",onClick:g},null,8,["disabled"])]),i("span",null,"宿主状态："+y(e.value==="idle"?"待下载":e.value==="running"?"下载中":e.value==="done"?"已完成":"下载失败")+" · "+y(t.value)+"%",1)],2))}}),vo=f(ko,[["__scopeId","data-v-05d1cf9a"]]),fo={role:"status"},yo=v({__name:"DemoSwipeConfirm",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ra),{label:"滑动确认","confirmed-label":"已确认","reset-delay":1600,onConfirm:r[0]||(r[0]=a=>e.value++)}),i("span",fo,"确认次数："+y(e.value)+" · 仅触发 confirm 事件，不执行真实提交",1)],2))}}),go=f(yo,[["__scopeId","data-v-4187f9de"]]),bo={role:"status"},xo=v({__name:"DemoElasticString",props:{dark:{type:Boolean}},setup(o){const e=m(0);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ma),{label:"弹弦",onPluck:r[0]||(r[0]=a=>e.value++)}),i("span",bo,"已拨动 "+y(e.value)+" 次 · 松手后弹簧会逐渐停下",1)],2))}}),ho=f(xo,[["__scopeId","data-v-045545b4"]]),_o={role:"status"},qo=v({__name:"DemoDominoRow",props:{dark:{type:Boolean}},setup(o){const e=m("已立起");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ua),{label:"七块骨牌",onChange:r[0]||(r[0]=a=>e.value=a?"已倒下":"已立起")}),i("span",_o,"最新结果："+y(e.value),1)],2))}}),Ho=f(qo,[["__scopeId","data-v-daf278b1"]]),$o={role:"status"},Vo=v({__name:"DemoScrubWave",props:{dark:{type:Boolean}},setup(o){const e=m(35);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(La),{label:"波形拖动",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),bars:32,duration:30},null,8,["modelValue"]),i("span",$o,"当前位置："+y(e.value)+"% · 约 "+y(Math.round(e.value*.3))+" 秒 / 30 秒",1)],2))}}),Do=f(Vo,[["__scopeId","data-v-c6f9c9ad"]]),wo={role:"status"},Po=v({__name:"DemoSnapGrid",props:{dark:{type:Boolean}},setup(o){const e=m(4);return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(za),{label:"拖动方块，松手吸附最近格",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),cols:3,rows:3},null,8,["modelValue"]),i("span",wo,"当前落点：第 "+y(Math.floor(e.value/3)+1)+" 行 · 第 "+y(e.value%3+1)+" 列 · 索引 "+y(e.value),1),i("button",{class:"hx-inline",onClick:r[1]||(r[1]=a=>e.value=0)},"回到左上角")],2))}}),So=f(Po,[["__scopeId","data-v-fd06f9a2"]]),Io={role:"status"},Bo=v({__name:"DemoRadialMenu",props:{dark:{type:Boolean}},setup(o){const e=[{key:"like",label:"喜欢"},{key:"save",label:"收藏"},{key:"share",label:"分享"},{key:"delete",label:"删除"}],t=m(""),r=m(0);function a(l){r.value+=1;const g=e.find(q=>q.key===l);t.value=g?g.label:l}return(l,g)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ea),{label:"快捷操作",items:e,onSelect:a}),i("span",Io,"最近选择："+y(t.value||"尚未选择")+"（"+y(r.value)+" 次）",1)],2))}}),Co=f(Bo,[["__scopeId","data-v-ea03d428"]]),To={role:"status"},jo=v({__name:"DemoStepTrack",props:{dark:{type:Boolean}},setup(o){const e=["选择方案","填写信息","确认细节","完成"],t=m(1);return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Na),{label:"发布流程",steps:e,modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l)},null,8,["modelValue"]),i("span",To,"当前步骤："+y(e[t.value])+"（第 "+y(t.value+1)+" / "+y(e.length)+" 步）",1),i("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=0)},"回到第一步")],2))}}),Ro=f(jo,[["__scopeId","data-v-248cac0a"]]),Mo={role:"status"},Uo=v({__name:"DemoBreathOrb",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=m("inhale");return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Aa),{paused:e.value,"onUpdate:paused":a[0]||(a[0]=l=>e.value=l),onPhase:a[1]||(a[1]=l=>t.value=l)},null,8,["paused"]),i("span",Mo,"当前相位："+y(t.value==="paused"?"已暂停":t.value==="exhale"?"呼气":"吸气"),1),i("button",{class:"hx-inline",onClick:a[2]||(a[2]=l=>e.value=!e.value)},y(e.value?"继续练习":"暂停练习"),1)],2))}}),Lo=f(Uo,[["__scopeId","data-v-d54bb460"]]),zo={role:"status"},Eo=v({__name:"DemoPullRing",props:{dark:{type:Boolean}},setup(o){const e=m(!1),t=m(0);function r(){e.value||(e.value=!0,t.value+=1,setTimeout(()=>{e.value=!1},900))}return(a,l)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Fa),{loading:e.value,onRefresh:r},{default:$(()=>[...l[0]||(l[0]=[i("div",{class:"hx-pullring-row"},[i("div",{class:"hx-pullring-dot"},"01"),i("div",{class:"hx-pullring-rowtext"},[i("span",{class:"hx-pullring-rowtitle"},"设计评审 · 周四 14:00"),i("span",{class:"hx-pullring-rowmeta"},"会议室 A · 5 人 · 待确认")])],-1),i("div",{class:"hx-pullring-row"},[i("div",{class:"hx-pullring-dot"},"02"),i("div",{class:"hx-pullring-rowtext"},[i("span",{class:"hx-pullring-rowtitle"},"发布清单 · 待确认 3 项"),i("span",{class:"hx-pullring-rowmeta"},"负责人：林晓 · 今天 18:00 前")])],-1),i("div",{class:"hx-pullring-row"},[i("div",{class:"hx-pullring-dot"},"03"),i("div",{class:"hx-pullring-rowtext"},[i("span",{class:"hx-pullring-rowtitle"},"周报草稿 · 已保存 09:20"),i("span",{class:"hx-pullring-rowmeta"},"覆盖 12 月 20 日 – 12 月 26 日")])],-1)])]),_:1},8,["loading"]),i("span",zo,"已触发刷新 "+y(t.value)+" 次"+y(e.value?" · 刷新中…":""),1)],2))}}),No=f(Eo,[["__scopeId","data-v-55c38bec"]]),Ao=v({__name:"DemoMagnetGrid",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Oa),{label:"磁吸点阵",rows:5,cols:7}),t[0]||(t[0]=i("span",null,"移动指针或点击点阵吸引圆点，离开后回弹；聚焦后可用方向键移动虚拟指针，Esc 释放，空格或回车从中心波动。",-1))],2))}}),Fo=f(Ao,[["__scopeId","data-v-614e18ab"]]),Oo=v({__name:"DemoJellyCube",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ga),{label:"果冻方块"}),t[0]||(t[0]=i("span",null,"按住方块拖动，或聚焦后按方向键推动；松手带弹性回弹到中央，Home 立即归位，回车或空格向上弹一下。",-1))],2))}}),Go=f(Oo,[["__scopeId","data-v-1d07f8b8"]]),Yo=v({__name:"DemoHueOrbit",props:{dark:{type:Boolean}},setup(o){const e=m("#7c5cff");return(t,r)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ya),{label:"主题色",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),i("span",null,"当前颜色："+y(e.value),1)],2))}}),Ko=f(Yo,[["__scopeId","data-v-d2733a2c"]]),Wo=v({__name:"DemoMergeDrops",props:{dark:{type:Boolean}},setup(o){const e=m(!1);function t(r){e.value=r}return(r,a)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Ka),{label:"融合水滴",onMerge:t}),i("span",null,"最近一次 merge 事件："+y(e.value?"已融合":"已分开"),1)],2))}}),Jo=f(Wo,[["__scopeId","data-v-d8024d4e"]]),Xo=v({__name:"DemoRipplePad",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:c(["hx-root demo-stack",{"hx-dark":o.dark}])},[d(n(Wa),{label:"涟漪画板"}),t[0]||(t[0]=i("span",null,"在画板上轻点或按住后松手，涟漪会从落点扩散并自动消失；「清空涟漪」可随时重置。聚焦画板后按空格或回车从中心触发。",-1))],2))}}),Zo=f(Xo,[["__scopeId","data-v-c7a9654e"]]),Qo={class:"cat-shell"},en={class:"cat-header",role:"banner"},an={class:"cat-layout"},tn={class:"cat-nav hx-card",role:"navigation","aria-label":"组件目录"},rn={class:"hx-line"},sn={class:"hx-muted"},ln=["aria-expanded"],on={key:0,class:"cat-missing"},nn={class:"cat-section"},dn=["aria-pressed","onClick"],un={class:"cat-en"},pn={class:"cat-main",role:"main"},cn={class:"cat-title",role:"heading","aria-level":"1"},mn={class:"cat-name"},kn={class:"hx-card cat-live"},vn={class:"hx-card cat-reference"},fn={class:"cat-tabs"},yn=["aria-pressed"],gn=["aria-pressed"],bn=["disabled"],xn={key:0},hn={key:0,class:"cat-message",role:"status"},_n={class:"cat-code","user-select":"",selectable:""},qn={key:1,class:"cat-contract"},Hn={class:"cat-key"},$n={class:"cat-type"},Vn={class:"hx-muted"},Dn={key:0,class:"hx-muted"},wn={class:"cat-key"},Pn={class:"cat-type"},Sn={key:1,class:"hx-muted"},In={class:"cat-method-head"},Bn={class:"cat-key"},Cn={class:"cat-type"},Tn={class:"cat-method-meta"},jn={class:"cat-method-hint"},Rn={class:"cat-method-call","user-select":"",selectable:""},Mn={class:"hx-card cat-tips"},Ln=v({__name:"Catalog",setup(o){function e(){location.hash="/"}function t(){window.scrollTo(0,0)}async function r(w){await navigator.clipboard.writeText(w)}const a=m(0),l=m(!1),g=m(!1),q=m(""),_=m(!1),H=m(!1),S=m(""),D=Z(()=>U[a.value]),L=U.map(({title:w,name:b,group:x,methods:I},E)=>({title:w,name:b,group:x,index:E,methods:I.map(re=>re.name).join(" ")})),z=Z(()=>{const w=q.value.trim().toLowerCase();return[...new Set(L.map(b=>b.group))].map(b=>({title:b,items:L.filter(x=>x.group===b&&(x.name+" "+x.title+" "+x.group+" "+x.methods).toLowerCase().includes(w))})).filter(b=>b.items.length)});function ae(w){t(),a.value=w,_.value=!1,S.value=""}async function te(){if(H.value)return;const w=a.value;H.value=!0;try{await r(D.value.code),w===a.value&&(S.value="示例代码已复制")}catch{w===a.value&&(S.value="复制失败，请长按或选中下方代码手动复制")}finally{H.value=!1}}return(w,b)=>(s(),u("div",{class:c(["hx-root catalog",{"hn-dark":l.value,"hx-dark":l.value}])},[i("div",Qo,[i("div",en,[i("button",{class:"hx-btn cat-back",onClick:e},"返回项目"),b[6]||(b[6]=i("span",{class:"cat-brand"},"Vuno JS",-1)),i("button",{class:"hx-btn cat-theme",onClick:b[0]||(b[0]=x=>l.value=!l.value)},y(l.value?"浅色模式":"深色模式"),1)]),i("div",an,[i("div",tn,[i("div",rn,[b[7]||(b[7]=i("span",{class:"hx-heading"},"组件中心",-1)),i("span",sn,y(n(U).length)+" 个组件",1)]),i("button",{class:"hx-btn cat-menu","aria-expanded":_.value,onClick:b[1]||(b[1]=x=>_.value=!_.value)},[P(y(_.value?"收起目录":"切换组件"),1),b[8]||(b[8]=i("span",{class:"hx-chevron","aria-hidden":"true"},null,-1))],8,ln),i("div",{class:c(["cat-directory",{"cat-show":_.value}])},[Ja(i("input",{class:"cat-search hx-control","onUpdate:modelValue":b[2]||(b[2]=x=>q.value=x),placeholder:"搜索组件或方法名","aria-label":"搜索组件或方法名"},null,512),[[Xa,q.value]]),z.value.length?p("v-if",!0):(s(),u("div",on,[b[9]||(b[9]=P("没有匹配的组件",-1)),i("button",{class:"hx-btn cat-reset",onClick:b[3]||(b[3]=x=>q.value="")}," 清空搜索 ")])),(s(!0),u(C,null,T(z.value,x=>(s(),u("div",{key:x.title},[i("div",nn,y(x.title),1),(s(!0),u(C,null,T(x.items,I=>(s(),u("button",{key:I.name,class:c(["hx-btn cat-item",{"cat-current":I.index===a.value}]),"aria-pressed":I.index===a.value,onClick:E=>ae(I.index)},[i("span",null,y(I.title),1),i("span",un,y(I.name.slice(2)),1)],10,dn))),128))]))),128))],2)]),i("div",pn,[i("div",cn,[i("span",null,y(D.value.title),1),i("span",mn,y(D.value.name),1)]),i("div",kn,[b[10]||(b[10]=i("div",{class:"cat-kicker"},"交互演示",-1)),a.value===0?(s(),k(Qa,{key:0,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===1?(s(),k(at,{key:1,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===2?(s(),k(rt,{key:2,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===3?(s(),k(lt,{key:3,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===4?(s(),k(nt,{key:4,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===5?(s(),k(it,{key:5,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===6?(s(),k(pt,{key:6,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===7?(s(),k(mt,{key:7,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===8?(s(),k(vt,{key:8,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===9?(s(),k(yt,{key:9,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===10?(s(),k(xt,{key:10,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===11?(s(),k(_t,{key:11,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===12?(s(),k(Ht,{key:12,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===13?(s(),k(St,{key:13,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===14?(s(),k(Bt,{key:14,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===15?(s(),k(Tt,{key:15,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===16?(s(),k(Mt,{key:16,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===17?(s(),k(zt,{key:17,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===18?(s(),k(Wt,{key:18,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===19?(s(),k(Xt,{key:19,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===20?(s(),k(Qt,{key:20,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===21?(s(),k(ar,{key:21,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===22?(s(),k(rr,{key:22,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===23?(s(),k(lr,{key:23,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===24?(s(),k(nr,{key:24,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===25?(s(),k(ir,{key:25,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===26?(s(),k(pr,{key:26,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===27?(s(),k(mr,{key:27,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===28?(s(),k(vr,{key:28,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===29?(s(),k(yr,{key:29,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===30?(s(),k(br,{key:30,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===31?(s(),k(hr,{key:31,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===32?(s(),k(qr,{key:32,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===33?(s(),k($r,{key:33,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===34?(s(),k(Dr,{key:34,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===35?(s(),k(Pr,{key:35,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===36?(s(),k(Ir,{key:36,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===37?(s(),k(Tr,{key:37,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===38?(s(),k(Rr,{key:38,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===39?(s(),k(Ur,{key:39,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===40?(s(),k(zr,{key:40,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===41?(s(),k(Nr,{key:41,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===42?(s(),k(Fr,{key:42,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===43?(s(),k(Gr,{key:43,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===44?(s(),k(Kr,{key:44,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===45?(s(),k(Jr,{key:45,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===46?(s(),k(Zr,{key:46,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===47?(s(),k(es,{key:47,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===48?(s(),k(ts,{key:48,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===49?(s(),k(ss,{key:49,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===50?(s(),k(os,{key:50,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===51?(s(),k(ds,{key:51,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===52?(s(),k(us,{key:52,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===53?(s(),k(cs,{key:53,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===54?(s(),k(ks,{key:54,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===55?(s(),k(fs,{key:55,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===56?(s(),k(gs,{key:56,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===57?(s(),k(xs,{key:57,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===58?(s(),k(_s,{key:58,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===59?(s(),k(Hs,{key:59,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===60?(s(),k(Vs,{key:60,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===61?(s(),k(ws,{key:61,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===62?(s(),k(Ss,{key:62,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===63?(s(),k(Bs,{key:63,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===64?(s(),k(Ts,{key:64,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===65?(s(),k(Rs,{key:65,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===66?(s(),k(Us,{key:66,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===67?(s(),k(zs,{key:67,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===68?(s(),k(Ns,{key:68,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===69?(s(),k(Fs,{key:69,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===70?(s(),k(Gs,{key:70,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===71?(s(),k(Ks,{key:71,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===72?(s(),k(Js,{key:72,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===73?(s(),k(Zs,{key:73,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===74?(s(),k(el,{key:74,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===75?(s(),k(tl,{key:75,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===76?(s(),k(sl,{key:76,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===77?(s(),k(ol,{key:77,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===78?(s(),k(dl,{key:78,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===79?(s(),k(ul,{key:79,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===80?(s(),k(cl,{key:80,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===81?(s(),k(kl,{key:81,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===82?(s(),k(fl,{key:82,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===83?(s(),k(gl,{key:83,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===84?(s(),k(xl,{key:84,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===85?(s(),k(_l,{key:85,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===86?(s(),k($l,{key:86,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===87?(s(),k(wl,{key:87,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===88?(s(),k(Il,{key:88,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===89?(s(),k(Cl,{key:89,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===90?(s(),k(jl,{key:90,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===91?(s(),k(Ml,{key:91,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===92?(s(),k(zl,{key:92,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===93?(s(),k(Al,{key:93,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===94?(s(),k(Gl,{key:94,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===95?(s(),k(Wl,{key:95,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===96?(s(),k(Zl,{key:96,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===97?(s(),k(ao,{key:97,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===98?(s(),k(so,{key:98,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===99?(s(),k(oo,{key:99,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===100?(s(),k(io,{key:100,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===101?(s(),k(co,{key:101,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===102?(s(),k(vo,{key:102,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===103?(s(),k(go,{key:103,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===104?(s(),k(ho,{key:104,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===105?(s(),k(Ho,{key:105,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===106?(s(),k(Do,{key:106,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===107?(s(),k(So,{key:107,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===108?(s(),k(Co,{key:108,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===109?(s(),k(Ro,{key:109,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===110?(s(),k(Lo,{key:110,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===111?(s(),k(No,{key:111,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===112?(s(),k(Fo,{key:112,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===113?(s(),k(Go,{key:113,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===114?(s(),k(Ko,{key:114,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===115?(s(),k(Jo,{key:115,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),a.value===116?(s(),k(Zo,{key:116,dark:l.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0)]),i("div",vn,[i("div",fn,[i("button",{class:c(["hx-btn cat-source",{"cat-current":!g.value}]),"aria-pressed":!g.value,onClick:b[4]||(b[4]=x=>g.value=!1)}," 示例代码 ",10,yn),i("button",{class:c(["hx-btn cat-api",{"cat-current":g.value}]),"aria-pressed":g.value,onClick:b[5]||(b[5]=x=>g.value=!0)}," 接口说明 ",10,gn),g.value?p("v-if",!0):(s(),u("button",{key:0,class:"hx-btn hx-primary cat-copy",disabled:H.value,onClick:te}," 复制代码 ",8,bn))]),g.value?(s(),u("div",qn,[b[13]||(b[13]=i("div",{class:"cat-subhead"},"属性",-1)),(s(!0),u(C,null,T(D.value.props,x=>(s(),u("div",{class:"cat-row",key:x.key},[i("span",Hn,y(x.key),1),i("span",$n,y(x.type),1),i("span",Vn,y(x.required?"必填":"可选"),1)]))),128)),b[14]||(b[14]=i("div",{class:"cat-subhead"},"事件",-1)),D.value.events.length?p("v-if",!0):(s(),u("span",Dn,"无自定义事件")),(s(!0),u(C,null,T(D.value.events,x=>(s(),u("div",{class:"cat-row",key:x.key},[i("span",wn,y(x.key),1),i("span",Pn,y(x.type==="[]"?"无参数":x.type),1)]))),128)),b[15]||(b[15]=i("div",{class:"cat-subhead"},"插槽",-1)),i("span",null,y(D.value.slots.length?D.value.slots.join("、"):"无插槽"),1),b[16]||(b[16]=i("div",{class:"cat-subhead"},"实例方法",-1)),D.value.methods.length?p("v-if",!0):(s(),u("span",Sn,"无公开实例方法")),(s(!0),u(C,null,T(D.value.methods,x=>(s(),u("div",{key:x.name,class:"cat-method"},[i("div",In,[i("span",Bn,y(x.name),1),i("span",Cn,y(x.signature),1)]),i("div",Tn,[i("span",null,"平台："+y(x.platform),1),i("span",null,"参数："+y(x.paramsText)+" · 返回："+y(x.returns),1)]),i("span",jn,y(x.hint),1),b[12]||(b[12]=i("span",{class:"cat-method-label"},"ref 调用示例",-1)),i("span",Rn,y(x.call),1)]))),128))])):(s(),u("div",xn,[b[11]||(b[11]=i("div",{class:"cat-note"},"先在应用入口引入 @vunojs-ui/vue/style.css",-1)),S.value?(s(),u("div",hn,y(S.value),1)):p("v-if",!0),i("span",_n,y(D.value.code),1)]))]),i("div",Mn,[b[17]||(b[17]=i("div",{class:"cat-subhead"},"平台说明",-1)),i("div",null,y(D.value.platform),1),b[18]||(b[18]=i("div",{class:"cat-subhead"},"常见错误",-1)),i("div",null,y(D.value.error),1)])])])])],2))}});export{Ln as default};
