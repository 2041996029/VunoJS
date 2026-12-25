import{d as m,o as t,a as i,p,f as d,u as n,l as q,b as y,t as b,r as v,R as j,z as K,H as N,a5 as M,ab as O,O as Z,T as R,g as h,ae as X,n as P,C as Q,a6 as ee,x as u,D as ae,af as te,N as re,A as se,k as c,Q as A,aa as le,q as x,ag as F,ah as E,a1 as C,ai as oe,aj as ne,a2 as de,a0 as ie,h as ue,j as pe,ak as ce,B as me,Z as ke,al as ye,am as ve,s as fe,an as ge,ao as be,ap as xe,aq as _e,S as he,ar as qe,I as He,as as $e,Y as Ve,L as De,P as Pe,at as we,M as Be,au as Ie,av as Y,aw as Se,ax as Te,W as Ce,ay as je,V as Ue,az as Re,aA as Le,aB as ze,aC as Ne,i as Me,aD as Ae,J as Fe,X as Ee,aE as Ye,K as Ge,aF as Ke,_ as Oe,$ as We,aG as Je,aH as Ze,aI as Xe,aJ as Qe,aK as ea,aL as aa,aM as ta,aN as ra,aO as sa,U as la,aP as oa,aQ as na,aR as da,aS as ia,aT as ua,aU as pa,aV as ca,aW as ma,aX as ka,aY as ya,a3 as va,a4 as fa,F as S,m as T,c as G}from"./index-BiyKvjI5.js";const U=[{name:"HnButton",title:"按钮",group:"基础",platform:"Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click。",error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton primary label="新建项目" @click="count++" />
    <HnButton disabled label="暂不可用" />
    <span>已点击 {{ count }} 次</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const count = ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTag",title:"状态标签",group:"基础",platform:"微信与浏览器共用主题色，状态需要同时提供文字。",error:"只用颜色区分状态会丢失语义，应传入明确的 label。",props:[{key:"label",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTag label="草稿" />
    <HnTag kind="success" label="已发布" />
    <HnTag kind="error" label="发布失败" />
  </div>
</template>
<script setup lang="ts">
import { HnTag } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInput",title:"输入框",group:"表单",platform:"浏览器和微信输入事件结构不同，v-model 统一返回字符串；提交边界（失焦 / 确认）会先同步 H5 当前文本。",error:"空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"limit",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInput v-model="name" label="项目名称" placeholder="输入项目名称" :limit="20" required />
    <span>已输入 {{ name.length }} 个字符</span>
    <button class="hx-inline" @click="snapshot = name">读取当前值</button><span>提交值：{{ snapshot || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInput } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
const snapshot = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSelect",title:"下拉选择",group:"表单",platform:"宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。",error:"公开类型按 multiple 判别 modelValue 与 update 负载：单选用字符串，多选用字符串数组，点选立即回写。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"searchable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSelect v-model="category" label="分类" :options="options" searchable />
    <HnSelect v-model="many" multiple label="多个分类" :options="options" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const many=ref<string[]>([])
const category = ref("随笔")
const options = ["随笔", "摄像", "旅行", "摄影"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDatePicker",title:"日期选择器",group:"表单",platform:"各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。",error:"min 晚于 max 会禁用选择。公开类型按 range 判别：单日用字符串，范围用字符串数组。",props:[{key:"modelValue",required:!0,type:"string | string[]"},{key:"label",required:!0,type:"string"},{key:"range",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDatePicker v-model="date" label="发布日期" />
    <HnDatePicker v-model="period" label="统计周期" range min="2028-02-01" max="2028-03-31" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDatePicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const date = ref("2028-02-29")
const period = ref<string[]>(["2028-02-16", "2028-02-29"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 358px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRadio",title:"单选",group:"表单",platform:"浏览器支持键盘聚焦后激活，微信通过点击切换。",error:"重复选项无法区分，options 中每个字符串应唯一。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRadio v-model="priority" label="优先级" :options="levels" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRadio } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const priority = ref("中")
const levels = ["低", "中", "高"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCheckbox",title:"多选",group:"表单",platform:"浏览器和微信都以字符串数组保存选择，不依赖原生表单序列化。",error:"用逗号拼接的字符串不能代替数组。无选择时传空数组。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string[]"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCheckbox v-model="tags" label="项目标签" :options="choices" :disabled-options="blocked" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCheckbox } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const tags = ref(["设计"])
const choices = ["设计", "开发", "归档"]
const blocked = ["归档"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwitch",title:"开关",group:"表单",platform:"浏览器可通过键盘操作，微信点击切换，两端都返回布尔值。",error:'字符串 "false" 仍是真值。请用布尔值 false。',props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="active" label="更新提醒" />
    <span>{{ active ? "已开启" : "已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const active = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnForm",title:"表单",group:"表单",platform:"浏览器与微信均通过 submit 事件提交，字段放在默认插槽。",error:"reset 只通知父级，未监听时草稿不会自动还原。",props:[{key:"label",required:!0,type:"string"},{key:"busy",required:!1,type:"boolean"},{key:"invalid",required:!1,type:"boolean"},{key:"cancelable",required:!1,type:"boolean"},{key:"submitLabel",required:!1,type:"string"}],events:[{key:"reset",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"},{key:"submit",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnForm label="新建项目" :invalid="!name.trim()" @reset="reset" @submit="save">
      <HnInput v-model="name" required label="项目名称" />
    </HnForm>
    <span>{{ result }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnForm, HnInput } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
const result = ref("")
function save() { result.value = "已提交 " + name.value.trim() }
function reset() { name.value = ""; result.value = "" }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDialog",title:"确认对话框",group:"反馈",platform:"浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩；locked 且无交互子项时焦点落在面板，确认/取消同轮互斥。",error:"仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked；异步提交由业务配合。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"customActions",required:!1,type:"boolean"},{key:"locked",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"confirm",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="发布项目" primary @click="open = true" />
    <HnDialog v-model="open" title="确认发布" @confirm="result = '已发布'" @cancel="result = '已取消'">发布后其他成员可见。</HnDialog>
    <span>{{ result }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnDialog } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const result = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopup",title:"弹出面板",group:"反馈",platform:"底部面板预留安全区，浏览器支持 Esc，微信使用遮罩或按钮关闭。",error:"插槽内按钮不会自动关闭面板，完成后要更新绑定值。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"position",required:!1,type:'"center" | "bottom"'},{key:"cancelLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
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
import { HnButton, HnPopup } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const action = ref('')
function choose(i:number){action.value=['已选择项目详情','已选择成员管理'][i];open.value=false}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnToast",title:"轻提示",group:"反馈",platform:"浏览器和微信均在页面内显示，不依赖系统提示框。",error:"duration 为 0 时不会自动关闭，需要主动清空消息。",props:[{key:"modelValue",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'},{key:"duration",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示提示" @click="message = '已保存草稿'" />
    <HnToast v-model="message" kind="success" :duration="2000" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnToast } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const message = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoading",title:"加载提示",group:"反馈",platform:"开启 mask 后浏览器会锁定滚动并管理焦点，微信需另外验证触摸行为。",error:"遮罩不能替代请求互斥。请求失败或取消后也要恢复 active。",props:[{key:"active",required:!0,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"mask",required:!1,type:"boolean"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="显示加载提示" />
    <HnLoading :active="busy" label="正在获取项目" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch, HnLoading } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTable",title:"数据表格",group:"列表",platform:"760px 起使用表格，小屏使用卡片。选择与查看详情是独立操作。",error:"以页内下标当作 id 会造成跨页误选。每条记录需要稳定的唯一字符串。",props:[{key:"selectable",required:!1,type:"boolean"},{key:"checkedIds",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"rows",required:!0,type:"({ id: string } & Record<string, string>)[]"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"update:checkedIds",required:!0,type:"[ids: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTable label="项目列表" :columns="columns" :rows="rows" selectable v-model:checked-ids="ids" @select="current = $event" />
    <span>已选 {{ ids.length }} 项，查看编号 {{ current }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTable } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const ids = ref<string[]>([])
const current = ref("未选择")
const columns = [{key:"name", label:"项目名称"}]
const rows = [{id:"A1", name:"春日手账"}, {id:"B2", name:"拾光日历"}]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPagination",title:"分页",group:"列表",platform:"各端从第 1 页开始，窄屏分页控件会折行。",error:"total 要传总记录数，传当前页条数会导致下一页不可用。",props:[{key:"modelValue",required:!0,type:"number"},{key:"total",required:!0,type:"number"},{key:"pageSize",required:!0,type:"number"},{key:"sizes",required:!1,type:"number[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[page: number]"},{key:"update:pageSize",required:!0,type:"[size: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPagination v-model="page" v-model:page-size="size" :total="38" :sizes="sizes" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPagination } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const page = ref(1)
const size = ref(5)
const sizes = [5, 10, 20]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnEmpty",title:"空态与重试",group:"列表",platform:"浏览器和微信都由父级监听 action 处理重试，此处模拟成功后的空列表。",error:"只设置 action 文案不会发起请求。加载失败和暂无数据应分别展示。",props:[{key:"label",required:!0,type:"string"},{key:"action",required:!1,type:"string"},{key:"error",required:!1,type:"boolean"}],events:[{key:"action",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnEmpty v-if="failed" error label="加载失败" action="重新加载" @action="failed = false" />
    <HnEmpty v-else label="暂无项目" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnEmpty } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const failed = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSkeleton",title:"骨架屏",group:"列表",platform:"浏览器和微信都使用静态占位，默认 3 行，最多 20 行。",error:"加载结束后要切换为真实内容、空态或错误提示，避免一直占位。",props:[{key:"rows",required:!1,type:"number"},{key:"label",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="模拟加载" />
    <HnSkeleton v-if="busy" :rows="3" label="加载项目" />
    <span v-else>春日手账</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch, HnSkeleton } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnIcon",title:"图标",group:"基础",platform:"图标来自 Lucide 1.96.0 精选集：210 个图标、8 个分组、21 个旧名称别名；24×24 视框、2px 圆角描边经 mask 用 currentColor 着色。默认 20px，size 支持 12 至 96px，stroke-width 支持 1 至 3；完整清单见官网 /icons/。",error:"独立传意时提供 label，装饰性图标自动 aria-hidden；未知名称不渲染。图标清单与分组可导入 iconCatalog、iconGroups、iconNames。微信端仅静态编译，mask 运行时着色待真机复核。",props:[{key:"name",required:!0,type:"IconName"},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"},{key:"strokeWidth",required:!1,type:"number"}],events:[],slots:[],code:`<template>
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
    <span>Lucide 1.96.0 精选线性图标：24×24 视框、2px 圆角描边；210 个图标分 8 组，并保留 21 个旧名称别名。</span>
  </div>
</template>
<script setup lang="ts">
import { HnIcon } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTypography",title:"文字",group:"基础",platform:"默认正文，设 lines 启用截断。",error:"展开按钮需要同时指定行数和 expandable。",props:[{key:"kind",required:!1,type:'"title" | "body" | "muted"'},{key:"lines",required:!1,type:"number"},{key:"expandable",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTypography kind="title">每周摘要</HnTypography>
    <HnTypography :lines="1" expandable>本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。</HnTypography>
  </div>
</template>
<script setup lang="ts">
import { HnTypography } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLink",title:"链接",group:"基础",platform:"浏览器默认当前页，external 隔离新窗口。微信仅发 click，由宿主处理跳转。",error:"仅支持 HTTP(S)、站内绝对路径和锚点。",props:[{key:"href",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"block",required:!1,type:"boolean"},{key:"external",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[href: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLink href="https://vunojs.com" label="访问网站" external />
    <HnLink href="javascript:void(0)" label="无效地址" />
  </div>
</template>
<script setup lang="ts">
import { HnLink } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDivider",title:"分割线",group:"基础",platform:"默认水平，间距 12px。vertical 适合横排容器。",error:"无文字时仅用于装饰。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"gap",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDivider label="今天" />
    <HnDivider :gap="8" />
  </div>
</template>
<script setup lang="ts">
import { HnDivider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSpace",title:"间距",group:"基础",platform:"默认横排，可换行，间距 8px。",error:"nowrap 可能导致长内容溢出。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"gap",required:!1,type:"number"},{key:"nowrap",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSpace :gap="12"><span>设计</span><span>开发</span><span>交付</span></HnSpace>
  </div>
</template>
<script setup lang="ts">
import { HnSpace } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnGrid",title:"栅格",group:"布局",platform:"默认三列，窄屏一列。cells 的 span 和 offset 受列数约束。",error:"每个 cell 需要稳定唯一的 key。",props:[{key:"columns",required:!1,type:"number"},{key:"mobile",required:!1,type:"number"},{key:"gap",required:!1,type:"number"},{key:"cells",required:!1,type:"{ key: string; label: string; span?: number; offset?: number }[]"}],events:[],slots:["cell","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnGrid :columns="3" :cells="[{key:'a',label:'项目',span:2},{key:'b',label:'状态'}]" />
  </div>
</template>
<script setup lang="ts">
import { HnGrid } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnContainer",title:"容器",group:"布局",platform:"默认最大宽度 1120px，两侧 16px。",error:"容器不接管页面滚动。",props:[{key:"width",required:!1,type:"number"},{key:"padding",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnContainer :width="460">居中的阅读区</HnContainer>
  </div>
</template>
<script setup lang="ts">
import { HnContainer } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCard",title:"卡片",group:"布局",platform:"标题、说明均可省略，操作放入 actions。",error:"不要在嵌套面板重复添加留白。",props:[{key:"title",required:!1,type:"string"},{key:"description",required:!1,type:"string"}],events:[],slots:["actions","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCard title="项目周报" description="更新于周一"><template #actions><span>草稿</span></template><span>本周完成组件中心验收。</span></HnCard>
  </div>
</template>
<script setup lang="ts">
import { HnCard } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSidebar",title:"侧边栏",group:"布局",platform:"默认宽度 240px，窄屏抽屉，浏览器 Esc 关闭抽屉。",error:"需回写 v-model，导航由宿主处理。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!1,type:"string"},{key:"width",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSidebar v-model="open" title="目录"><span>项目概览</span><span>成员管理</span></HnSidebar>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSidebar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResponsive",title:"响应式布局",group:"布局",platform:"760px 以下使用 narrow 插槽，默认回退普通内容。",error:"切换插槽会销毁子树，请外置需要保留的状态。",props:[{key:"only",required:!1,type:'"wide" | "narrow"'}],events:[],slots:["narrow","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResponsive :only="undefined"><template #narrow>紧凑模式</template><span>宽屏模式</span></HnResponsive>
  </div>
</template>
<script setup lang="ts">
import { HnResponsive } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSplitter",title:"面板分隔",group:"布局",platform:"默认范围 15–85%，复位至 50%。浏览器支持拖动、左右键和 Home、End。微信使用折叠与复位。",error:"比例为数字，0 表示折叠。",props:[{key:"modelValue",required:!0,type:"number"},{key:"initial",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:["first","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSplitter v-model="ratio"><template #first>目录 {{ratio}}%</template><span>文档内容</span></HnSplitter>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSplitter } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const ratio=ref(35)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSlider",title:"滑块",group:"表单",platform:"默认范围 0–100，步长 1，松开后才提交。",error:"区间按从小到大传入两个值。",props:[{key:"modelValue",required:!0,type:"number | number[]"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"ticks",required:!1,type:"number[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | number[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSlider label="预算范围" v-model="value" :step="5" :ticks="[0,50,100]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSlider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|number[]>([20,70])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInputNumber",title:"数字输入",group:"表单",platform:"默认步长 1。失焦校验，长按加减连续调整；无效草稿保留上次有效 modelValue，validity 事件与 validate() 暴露草稿状态。",error:"空值请用 null，0 是有效数字；提交前需检查 validity / 调用 validate()，不要把旧 modelValue 当成已提交的草稿。",props:[{key:"modelValue",required:!0,type:"number | null"},{key:"label",required:!0,type:"string"},{key:"step",required:!1,type:"number"},{key:"precision",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | null]"},{key:"validity",required:!0,type:"[valid: boolean]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInputNumber label="人数" v-model="value" :min="0" :max="10" />
    <button class="hx-inline" @click="snapshot = String(value ?? '')">读取当前值</button><span>提交值：{{ snapshot || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInputNumber } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|null>(0)
const snapshot=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTextarea",title:"多行输入",group:"表单",platform:"默认不限长度，计数按 UTF-16 单元。微信使用宿主自适应高度。",error:"输入法合成期间不要在父级重写内容。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"limit",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"autoHeight",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[text: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTextarea label="描述" v-model="value" :limit="120" auto-height />
    <button class="hx-inline" @click="snapshot = value">读取当前值</button><span>提交值：{{ snapshot || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTextarea } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref('')
const snapshot=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRating",title:"评分",group:"表单",platform:"默认整星。半星模式重复点击同一颗星可选整星，浏览器支持左右键。",error:"只读时不能清除。",props:[{key:"modelValue",required:!0,type:"number"},{key:"label",required:!0,type:"string"},{key:"half",required:!1,type:"boolean"},{key:"readonly",required:!1,type:"boolean"},{key:"clearable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[n: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRating label="体验" v-model="value" half clearable />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRating } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref(3.5)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSegmented",title:"分段控制器",group:"表单",platform:"浏览器支持左右键和首尾键，小屏横向滚动。",error:"选项名必须唯一。",props:[{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[item: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSegmented label="视图" v-model="value" :options="['列表','看板','日历']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSegmented } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("列表")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimePicker",title:"时间选择",group:"日期",platform:"默认 HH:mm，seconds 开启秒，步长作用于分钟。",error:"边界与值必须使用相同精度，清空返回空字符串。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"step",required:!1,type:"number"},{key:"seconds",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[time: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimePicker label="开始时间" v-model="value" :step="15" min="09:00" max="18:00" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTimePicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("09:30")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCalendar",title:"日历",group:"日期",platform:"周一为首日，传 YYYY-MM-DD，支持 mark 插槽。",error:"不传时间戳，边界请传合法日期。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"marks",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[date: string]"}],slots:["mark"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCalendar v-model="value" :marks="['2028-02-29']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCalendar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02-29")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnYearMonthPicker",title:"年月选择",group:"日期",platform:"使用本地年月，范围含起止月份。",error:"值必须是 YYYY-MM，月份补零。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[month: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnYearMonthPicker v-model="value" min="2027-08" max="2029-09" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnYearMonthPicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnOtpInput",title:"验证码输入",group:"表单",platform:"逐位输入、整段粘贴、退格回上一格、左右键移动；H5 自动聚焦下一格，微信端可逐格点击。value 始终是完整字符串。",error:"验证码校验与发送频率须由服务端负责；不要记录或回显完整验证码。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"length",required:!1,type:"number"},{key:"numeric",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"},{key:"complete",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnOtpInput v-model="code" :length="4" label="短信验证码" hint="演示：输入任意 4 位数字" @complete="done = true" />
    <span role="status">{{ code ? "已输入 " + code.length + " / 4 位" : "请输入验证码" }}{{ done ? " · 已完成" : "" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnOtpInput } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const code = ref("")
const done = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTree",title:"树形控件",group:"数据展示",platform:"展开使用按钮或左右键，默认多选并向已加载叶子级联；结构变化后分支键归一为叶子，叶索引缓存供勾选态复用。",error:"节点键必须全树唯一，加载失败可重试。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"query",required:!1,type:"string"},{key:"single",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTree v-model="keys" :nodes="[{key:'a',label:'设计',children:[{key:'b',label:'视觉'},{key:'c',label:'交互'}]}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTree } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['b'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBadge",title:"徽标",group:"数据展示",platform:"默认上限 99，支持 dot。",error:"小圆点需配可读 label。",props:[{key:"value",required:!1,type:"number | string"},{key:"max",required:!1,type:"number"},{key:"dot",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBadge :value="126"><span>未读消息</span></HnBadge>
  </div>
</template>
<script setup lang="ts">
import { HnBadge } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAvatar",title:"头像",group:"数据展示",platform:"默认圆形 40px，图片失败显示首字或插槽。",error:"使用可信图片地址。",props:[{key:"src",required:!1,type:"string"},{key:"name",required:!0,type:"string"},{key:"size",required:!1,type:"number"},{key:"square",required:!1,type:"boolean"},{key:"stacked",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAvatar name="林青" :size="48" />
  </div>
</template>
<script setup lang="ts">
import { HnAvatar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnList",title:"列表",group:"数据展示",platform:"支持 loading、empty 与 more 插槽。",error:"请求中应传 loading 防止重复操作。",props:[{key:"items",required:!0,type:"{ key: string; title: string; description?: string }[]"},{key:"loading",required:!1,type:"boolean"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default","loading","empty","more"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnList :items="items" :more="items.length<3" @more="items.push({key:String(items.length),title:'新任务'})" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnList } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=ref([{key:'0',title:'验收项目'}])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDescriptions",title:"描述列表",group:"数据展示",platform:"默认两列，移动端一列。",error:"空值使用占位，0 保留显示。",props:[{key:"items",required:!0,type:"{ label: string; value?: string | number | null; span?: number }[]"},{key:"columns",required:!1,type:"number"},{key:"placeholder",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDescriptions :items="[{label:'负责人',value:'陈明'},{label:'任务数',value:0},{label:'备注',span:2}]" />
  </div>
</template>
<script setup lang="ts">
import { HnDescriptions } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入；非有限数字显示 —，趋势隐藏。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStatistic label="本月访问量" :value="13268" :trend="12.5" />
  </div>
</template>
<script setup lang="ts">
import { HnStatistic } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimeline",title:"时间线",group:"数据展示",platform:"时间文本由宿主格式化。",error:"请按展示顺序传入节点。",props:[{key:"items",required:!0,type:"{ key: string; title: string; time: string; status?: string }[]"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimeline :items="[{key:'1',time:'09:00',title:'提交申请'},{key:'2',time:'10:30',title:'完成审核',status:'通过'}]" />
  </div>
</template>
<script setup lang="ts">
import { HnTimeline } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCollapse",title:"折叠面板",group:"数据展示",platform:"默认多开并保留内容，按钮可用回车切换。",error:"destroy 模式会销毁内部状态。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"items",required:!0,type:"{ key: string; title: string; content?: string; disabled?: boolean }[]"},{key:"accordion",required:!1,type:"boolean"},{key:"destroy",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:["title","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCollapse v-model="keys" :items="[{key:'a',title:'支持平台',content:'Vue 3、H5、微信小程序'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCollapse } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:"支持 circle；不传 value 或非有限数字按忙碌（不确定）显示。",error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProgress label="完成进度" :value="75" :threshold="70" />
  </div>
</template>
<script setup lang="ts">
import { HnProgress } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px；index 变化即定位，重复定位同一值调用 scrollTo(index)。more 触底加载，离开底部或数据更新后可重试，不足一屏时挂载/更新后自动触发。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnVirtualList :items="items" :height="176" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnVirtualList } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=Array.from({length:1000},(_,i)=>({key:String(i),label:"项目 "+(i+1)}))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnImage",title:"图片",group:"数据展示",platform:"无地址或加载失败时显示占位，preview 发出预览事件。",error:"宿主负责鉴权和临时地址回收。",props:[{key:"src",required:!0,type:"string"},{key:"alt",required:!0,type:"string"},{key:"ratio",required:!1,type:"number"},{key:"preview",required:!1,type:"boolean"},{key:"lazy",required:!1,type:"boolean"}],events:[{key:"preview",required:!0,type:"[src: string]"}],slots:["placeholder"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnImage :src="cover" alt="湖畔日出" :ratio="2" />
    <span>图片加载失败时</span>
    <HnImage src="" alt="缺失的封面" :ratio="4" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnImage } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const cover=ref("data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnWatermark",title:"水印",group:"数据展示",platform:"水印层 aria-hidden、pointer-events:none，覆盖默认插槽；SVG 瓦片随内容、配色与间距重算。微信端仅静态编译验证。",error:"水印是辅助标识，不能替代权限、脱敏或防截屏。",props:[{key:"content",required:!0,type:"string | string[]"},{key:"fontSize",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"rotate",required:!1,type:"number"},{key:"gapX",required:!1,type:"number"},{key:"gapY",required:!1,type:"number"},{key:"opacity",required:!1,type:"number"},{key:"zIndex",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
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
import { HnWatermark, HnButton } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const mark = ref("Vuno JS · 内部资料")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNotification",title:"通知",group:"反馈",platform:"默认 4500ms，同键保留最后一条。",error:"宿主收到 close 必须移除对应键。",props:[{key:"items",required:!0,type:'{ key: string; title: string; message: string; kind?: "success" | "error" | "info"; duration?: number; }[]'}],events:[{key:"close",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示通知" @click="showNotice" />
    <span>通知队列 · {{ items.length }}</span>
    <HnNotification :items="items" @close="items=items.filter(x=>x.key!==$event)" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnNotification } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const notice = {key:'done', title:'保存完成', message:'草稿已保留', duration:5000}
const items = ref([notice])
function showNotice(){ items.value = [{ ...notice }] }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDrawer",title:"抽屉",group:"反馈",platform:"默认右侧，可用 left 或 bottom。浏览器 Esc 关闭。",error:"请回写开关状态。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"side",required:!1,type:'"left" | "right" | "bottom"'}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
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
import { HnButton, HnDrawer, HnRadio } from "@vunojs/vue"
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
</style>`},{name:"HnPopconfirm",title:"气泡确认",group:"反馈",platform:"确认函数等待 Promise，失败可重试。",error:"危险操作需在服务端复验。",props:[{key:"label",required:!0,type:"string"},{key:"message",required:!0,type:"string"},{key:"danger",required:!1,type:"boolean"},{key:"confirm",required:!1,type:"() => Promise<void>"}],events:[{key:"confirmed",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopconfirm label="删除草稿" message="确认删除？" danger @confirmed="removed=true" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPopconfirm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const removed=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAlert",title:"提示条",group:"反馈",platform:"默认常驻，closable 可关闭。",error:"错误级别传 error。",props:[{key:"title",required:!0,type:"string"},{key:"message",required:!1,type:"string"},{key:"kind",required:!1,type:'"error" | "success" | "info"'},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAlert title="同步提醒" message="离线时只保留本地草稿。" closable />
  </div>
</template>
<script setup lang="ts">
import { HnAlert } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResult",title:"结果页",group:"反馈",platform:"宿主处理 action 和 secondary。",error:"状态需要匹配真实结果。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"status",required:!0,type:'"success" | "error" | "forbidden"'},{key:"action",required:!0,type:"string"},{key:"secondary",required:!1,type:"string"}],events:[{key:"action",required:!0,type:"[]"},{key:"secondary",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResult title="无法读取" status="error" action="重试" @action="tries++" />
    <span>尝试 {{tries}} 次</span>
    <HnDivider :gap="4" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnResult, HnDivider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const tries=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTooltip",title:"文字提示",group:"反馈",platform:"浏览器悬停或聚焦，触屏点击。",error:"不要将关键提示只放在气泡中。",props:[{key:"label",required:!0,type:"string"},{key:"content",required:!0,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTooltip label="保留时长" content="默认保留最近七天的操作记录。" />
  </div>
</template>
<script setup lang="ts">
import { HnTooltip } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopover",title:"气泡卡片",group:"反馈",platform:"默认点击触发，浏览器可选 hover。",error:"不要把气泡用作模态确认。",props:[{key:"label",required:!0,type:"string"},{key:"hover",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopover label="查看详情">本周计划完成三次交付。</HnPopover>
  </div>
</template>
<script setup lang="ts">
import { HnPopover } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，打开期间随滚动/缩放重算高亮；微信或缺少目标时显示步骤卡。打开时重置进度，不随 steps 引用变化。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="开始引导" @click="open=true" />
    <HnTour v-model="open" :steps="[{title:'创建项目',message:'填写名称'},{title:'完成',message:'保存草稿'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnTour } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠；items[].icon 可选，传入 HnIcon 图标名并以 16px 显示。",error:"选中键由宿主控制；collapsed 时只显示首字，不显示图标。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean; icon?: IconName }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMenu v-model="active" :items="items" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnMenu } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目",icon:"folder" as const},{key:"b",label:"成员",icon:"users" as const}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:"默认仅挂载当前项，keep 保留访问过的内容；modelValue 无匹配项时首项仍可 Tab 聚焦。",error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabs id="sample" v-model="active" :items="items" keep />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTabs } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页；items 或 max 变化时恢复折叠。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBreadcrumb :items="['首页','项目','成员','详情']" :max="3" @select="index=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBreadcrumb } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSteps",title:"步骤条",group:"导航",platform:"从 0 开始，默认只读。",error:"clickable 只允许回到之前步骤或当前步骤。",props:[{key:"items",required:!0,type:"string[]"},{key:"current",required:!0,type:"number"},{key:"error",required:!1,type:"boolean"},{key:"vertical",required:!1,type:"boolean"},{key:"clickable",required:!1,type:"boolean"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSteps :items="['填写','确认','完成']" :current="1" />
  </div>
</template>
<script setup lang="ts">
import { HnSteps } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAnchor",title:"锚点",group:"导航",platform:"浏览器按 ID 定位，微信监听 select 并由页面滚动。",error:"目标缺失触发 missing。",props:[{key:"items",required:!0,type:"{ id: string; label: string }[]"},{key:"current",required:!1,type:"string"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"missing",required:!0,type:"[id: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAnchor :items="[{id:'overview',label:'概览'}]" />
    <div id="overview">项目概览</div>
    <HnDivider :gap="4" />
  </div>
</template>
<script setup lang="ts">
import { HnAnchor, HnDivider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDropdown",title:"下拉菜单",group:"导航",platform:"浏览器方向键切换，Esc 关闭。",error:"传稳定键，禁用操作用 disabled。",props:[{key:"label",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; disabled?: boolean; danger?: boolean }[]"}],events:[{key:"select",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDropdown label="选择页面" :items="items" @select="active=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDropdown } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBackTop",title:"回到顶部",group:"导航",platform:"默认阈值 320，微信传 scrollTop 并处理 back。",error:"target 传容器 ID。",props:[{key:"threshold",required:!1,type:"number"},{key:"target",required:!1,type:"string"},{key:"scrollTop",required:!1,type:"number"},{key:"instant",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <span>滚动后点击右下角按钮</span>
    <HnBackTop :threshold="0" instant />
  </div>
</template>
<script setup lang="ts">
import { HnBackTop } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPageHeader",title:"页头",group:"导航",platform:"actions 插槽可放操作。",error:"返回动作由宿主实现。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPageHeader title="项目管理" description="本周交付" back @back="count++" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPageHeader } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCommandPalette",title:"命令面板",group:"导航",platform:"打开后聚焦搜索框；↑↓ 循环移动，Enter 执行当前项，Esc 或点遮罩关闭。全局快捷键（如 Ctrl/⌘ K）由宿主绑定。",error:"快捷键需宿主自行注册并避让输入框；命令 key 必须唯一，选择后回写 v-model。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; hint?: string; keywords?: string }[]"},{key:"placeholder",required:!1,type:"string"},{key:"emptyText",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"select",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="打开命令面板" @click="open = true" />
    <span>已选择：{{ last || "无" }}</span>
    <HnCommandPalette v-model="open" :items="commands" @select="last = $event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnCommandPalette } from "@vunojs/vue"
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
</style>`},{name:"HnCascader",title:"级联选择",group:"高级表单",data:[{name:"chinaRegions",path:"china-regions"}],platform:"以键数组返回完整路径，支持懒加载；内置 chinaRegions 中国省市数据，默认定位到中国 / 浙江省 / 杭州市。",error:"搜索只包含已加载节点；清空、返回上级或外部替换模型后，旧的慢加载结果会被丢弃。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[path: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCascader v-model="path" :nodes="chinaRegions" label="地址" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCascader, chinaRegions } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const path=ref<string[]>(["CN","CN-33","CN-3301"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTreeSelect",title:"树形选择",group:"高级表单",platform:"默认单选，多选按叶子键级联。",error:"单选同样以数组回写。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"label",required:!0,type:"string"},{key:"load",required:!1,type:"Loader"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTreeSelect v-model="keys" :nodes="nodes" multiple label="范围" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTreeSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]},{key:'south',label:'华南',children:[{key:'gz',label:'广州'},{key:'gx',label:'广西'}]}];const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchSelect",title:"搜索选择",group:"高级表单",platform:"默认防抖 250ms，保留最新响应。",error:"样例使用内存数据，真实请求通过第二参数登记取消。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"search",required:!0,type:"(query: string, cancel: (fn: () => void) => void) => Promise<string[]>"},{key:"delay",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchSelect v-model="value" :search="search" label="城市" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref('');const search=async(q:string)=>['长沙','上海','北京','长春','长治'].filter(x=>x.includes(q))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDynamicForm",title:"动态表单",group:"高级表单",platform:"支持文本字段、条件和分组，editable 可上移、移除、触发添加。",error:"动态增删由宿主回写 fields。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"modelValue",required:!0,type:"RecordValues"},{key:"editable",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"showErrors",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[data: RecordValues]"},{key:"update:fields",required:!0,type:"[fields: FieldSpec[]]"},{key:"add",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDynamicForm v-model="values" :fields="fields" show-errors />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDynamicForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const values=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTransfer",title:"穿梭框",group:"高级表单",platform:"支持筛选，移动当前筛选内已选项。",error:"项目文本必须唯一。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTransfer v-model="keys" :items="['设计','研发','测试','测控']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTransfer } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['设计'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProTable",title:"高级表格",group:"高级业务",platform:"默认每页十条，跨页保留选择，查询重置选择；dataSourceKey 或页容量变化清空选择并回到第 1 页，ref.refresh() 刷新当前页。",error:"未传 dataSourceKey 时按 request 引用识别数据源，内联函数会触发重载；示例使用内存数据，批量操作需宿主授权。",props:[{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"request",required:!0,type:"( params: { page: number; size: number; query: string }, cancel: (fn: () => void) => void, ) => Promise<{ rows: Row[]; total: number }>"},{key:"pageSize",required:!1,type:"number"},{key:"dataSourceKey",required:!1,type:"string | number"}],events:[{key:"batch",required:!0,type:"[keys: string[]]"},{key:"select",required:!0,type:"[key: string]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProTable label="项目" :columns="[{key:'name',label:'项目名称'}]" :request="request" />
    <span>查询：{{ last || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProTable } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const last=ref('')
const all=[{id:'a',name:'周报'},{id:'b',name:'月报'},{id:'c',name:'项目计划'}]
const request=async({query}:{query:string})=>{last.value=query;const rows=all.filter(x=>x.name.includes(query));return {rows,total:rows.length}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProForm",title:"高级表单",group:"高级业务",platform:"读取和保存由宿主提供，保存后回读；显式 recordKey 变化才重载，同键回调替换只作废旧操作并保留草稿（refresh() 主动重读）；未给 recordKey 时回调身份变化仍触发重载。",error:"校验/超时/卸载后旧回调不会再写入；保存/查询前会同步 H5 当前输入文本。已发出的请求仍需宿主幂等与版本校验。模拟数据刷新后丢失。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"read",required:!0,type:"() => Promise<RecordValues>"},{key:"save",required:!0,type:"(data: RecordValues) => Promise<void>"},{key:"validate",required:!1,type:"(data: RecordValues) => Promise<string>"},{key:"recordKey",required:!1,type:"string | number"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProForm :fields="fields" :read="read" :save="save" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];let data:Record<string,string>={name:'周报'};const read=async()=>({...data});const save=async(v:Record<string,string>)=>{data={...v}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnUpload",title:"上传管理",group:"高级业务",platform:"串行队列，默认超时 60 秒，使用本地失败样本演示重试。",error:"未上传真实文件，服务端必须复验权限、类型和大小。",props:[{key:"choose",required:!0,type:"() => Promise<LocalFile[]>"},{key:"request",required:!0,type:"( file: LocalFile, progress: (n: number) => void, cancel: (fn: () => void) => void, ) => Promise<void>"},{key:"accept",required:!1,type:"string[]"},{key:"maxSize",required:!1,type:"number"}],events:[{key:"preview",required:!0,type:"[file: LocalFile]"},{key:"success",required:!0,type:"[file: LocalFile]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnUpload :choose="choose" :request="request" :max-size="1024" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnUpload } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const choose=async()=>[{name:'模拟文件.txt',size:12,type:'text/plain'}];const request=async()=>{throw new Error('演示失败')}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAuth",title:"权限控制",group:"高级业务",platform:"默认要求全部权限，any 表示任一。",error:"仅控制界面，服务端仍需鉴权。",props:[{key:"grants",required:!0,type:"string[]"},{key:"requires",required:!0,type:"string[]"},{key:"any",required:!1,type:"boolean"},{key:"disable",required:!1,type:"boolean"}],events:[],slots:["default","disabled","fallback"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAuth :grants="['read']" :requires="['edit']"><span>编辑</span><template #fallback>仅可查看</template></HnAuth>
  </div>
</template>
<script setup lang="ts">
import { HnAuth } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchForm",title:"搜索表单",group:"高级业务",platform:"默认显示两个字段，支持自定义序列化；查询/保存边界会读取当前输入，避免 uni H5 的 input 节流丢最后一个字符。",error:"查询由宿主执行；重置清空草稿与查询值，不自动重新查询。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"initial",required:!1,type:"RecordValues"},{key:"limit",required:!1,type:"number"},{key:"serialize",required:!1,type:"(data: RecordValues) => RecordValues"}],events:[{key:"search",required:!0,type:"[data: RecordValues]"},{key:"reset",required:!0,type:"[data: RecordValues]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchForm :fields="fields" @search="query=$event" />
    <span>查询：{{ query.name || "—" }} · {{ query.owner || "—" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const query=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabBar",title:"底部导航",group:"移动端",platform:"默认固定到底部并预留安全区，inline 用于文档预览。",error:"避免和微信原生 tabBar 重叠。",props:[{key:"items",required:!0,type:"{ key: string; label: string; badge?: number }[]"},{key:"modelValue",required:!0,type:"string"},{key:"inline",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabBar v-model="active" inline :items="[{key:'a',label:'首页'},{key:'b',label:'消息',badge:3},{key:'c',label:'我的'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTabBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const active=ref('a')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnActionSheet",title:"操作面板",group:"移动端",platform:"底部弹出，选项按 label 返回。",error:"危险操作应二次确认。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"items",required:!0,type:"{ label: string; danger?: boolean; disabled?: boolean }[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"select",required:!0,type:"[label: string]"},{key:"cancel",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="展开操作" @click="open=true" />
    <HnActionSheet v-model="open" title="项目操作" :items="[{label:'分享'},{label:'删除',danger:true}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnActionSheet } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换；interval 毫秒开启播放（最低 1000ms），非循环到末页自动暂停，数据或索引变化后恢复。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwiper v-model="index" :items="['春季计划','夏季计划','秋季计划']" loop />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwiper } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPullRefresh",title:"下拉刷新",group:"移动端",platform:"默认下拉 64px，可点击刷新。",error:"绑定实际容器 scrollTop 避免滚动冲突。",props:[{key:"refresh",required:!0,type:"(cancel: (f: () => void) => void) => Promise<void>"},{key:"scrollTop",required:!1,type:"number"},{key:"threshold",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPullRefresh :refresh="refresh" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPullRefresh } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const refresh=async()=>{await new Promise(resolve=>setTimeout(resolve,300))}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwipeCell",title:"滑动操作",group:"移动端",platform:"横滑或点击操作，危险右按钮需再次确认。",error:"同组共用一个活动键。",props:[{key:"modelValue",required:!0,type:"string"},{key:"itemKey",required:!0,type:"string"},{key:"left",required:!1,type:"string"},{key:"right",required:!1,type:"string"},{key:"danger",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"action",required:!0,type:"[side: string]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwipeCell v-model="active" item-key="a" left="归档" right="删除" danger>收件箱</HnSwipeCell>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwipeCell } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const active=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNavBar",title:"导航栏",group:"移动端",platform:"默认随内容滚动，fixed 预留顶部占位。",error:"宿主导航栏开启时请勿重复使用。",props:[{key:"title",required:!0,type:"string"},{key:"fixed",required:!1,type:"boolean"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNavBar title="项目" back @back="count++" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnNavBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停；关闭后收到新 message 会重新显示。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNoticeBar message="周五下午进行版本演示，请提前准备。" scroll closable />
  </div>
</template>
<script setup lang="ts">
import { HnNoticeBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoadMore",title:"加载更多",group:"移动端",platform:"支持加载、结束、重试状态。",error:"请求中切换到 loading。",props:[{key:"status",required:!0,type:'"ready" | "loading" | "end" | "error"'}],events:[{key:"load",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLoadMore :status="end?'end':'ready'" @load="end=true" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnLoadMore } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const end=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPicker",title:"滚轮选择",group:"移动端",platform:"滚动选择列，点选或按步进调整，确认才写回；打开期间列结构变化会重建草稿并重新校验列数/选项。",error:"每列标签唯一，禁用项不可提交。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ label: string; disabled?: boolean }[][]"},{key:"step",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[values: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPicker v-model="values" label="时段" :columns="[[{label:'上午'},{label:'下午'}],[{label:'整点'},{label:'半点'}]]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const values=ref(['上午','整点'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`}],ga=m({__name:"DemoButton",props:{dark:{type:Boolean}},setup(s){const a=v(0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{primary:"",label:"新建项目",onClick:o[0]||(o[0]=e=>a.value++)}),d(n(q),{disabled:"",label:"暂不可用"}),y("span",null,"已点击 "+b(a.value)+" 次",1)],2))}}),k=(s,a)=>{const r=s.__vccOpts||s;for(const[o,e]of a)r[o]=e;return r},ba=k(ga,[["__scopeId","data-v-8ab6a3ce"]]),xa=m({__name:"DemoTag",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(j),{label:"草稿"}),d(n(j),{kind:"success",label:"已发布"}),d(n(j),{kind:"error",label:"发布失败"})],2))}}),_a=k(xa,[["__scopeId","data-v-5133944c"]]),ha=m({__name:"DemoInput",props:{dark:{type:Boolean}},setup(s){const a=v(""),r=v("");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(K),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),label:"项目名称",placeholder:"输入项目名称",limit:20,required:""},null,8,["modelValue"]),y("span",null,"已输入 "+b(a.value.length)+" 个字符",1),y("button",{class:"hx-inline",onClick:e[1]||(e[1]=l=>r.value=a.value)},"读取当前值"),y("span",null,"提交值："+b(r.value||"—"),1)],2))}}),qa=k(ha,[["__scopeId","data-v-02813647"]]),Ha=m({__name:"DemoSelect",props:{dark:{type:Boolean}},setup(s){const a=v([]),r=v("随笔"),o=["随笔","摄像","旅行","摄影"];return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(N),{modelValue:r.value,"onUpdate:modelValue":l[0]||(l[0]=f=>r.value=f),label:"分类",options:o,searchable:""},null,8,["modelValue"]),d(n(N),{modelValue:a.value,"onUpdate:modelValue":l[1]||(l[1]=f=>a.value=f),multiple:"",label:"多个分类",options:o},null,8,["modelValue"])],2))}}),$a=k(Ha,[["__scopeId","data-v-97328b62"]]),Va=m({__name:"DemoDatePicker",props:{dark:{type:Boolean}},setup(s){const a=v("2028-02-29"),r=v(["2028-02-16","2028-02-29"]);return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(M),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),label:"发布日期"},null,8,["modelValue"]),d(n(M),{modelValue:r.value,"onUpdate:modelValue":e[1]||(e[1]=l=>r.value=l),label:"统计周期",range:"",min:"2028-02-01",max:"2028-03-31"},null,8,["modelValue"])],2))}}),Da=k(Va,[["__scopeId","data-v-be800e11"]]),Pa=m({__name:"DemoRadio",props:{dark:{type:Boolean}},setup(s){const a=v("中"),r=["低","中","高"];return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(O),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),label:"优先级",options:r},null,8,["modelValue"])],2))}}),wa=k(Pa,[["__scopeId","data-v-d7cdb983"]]),Ba=m({__name:"DemoCheckbox",props:{dark:{type:Boolean}},setup(s){const a=v(["设计"]),r=["设计","开发","归档"],o=["归档"];return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Z),{modelValue:a.value,"onUpdate:modelValue":l[0]||(l[0]=f=>a.value=f),label:"项目标签",options:r,"disabled-options":o},null,8,["modelValue"])],2))}}),Ia=k(Ba,[["__scopeId","data-v-1b1f2df6"]]),Sa=m({__name:"DemoSwitch",props:{dark:{type:Boolean}},setup(s){const a=v(!0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(R),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),label:"更新提醒"},null,8,["modelValue"]),y("span",null,b(a.value?"已开启":"已关闭"),1)],2))}}),Ta=k(Sa,[["__scopeId","data-v-f04e20f3"]]),Ca=m({__name:"DemoForm",props:{dark:{type:Boolean}},setup(s){const a=v(""),r=v("");function o(){r.value="已提交 "+a.value.trim()}function e(){a.value="",r.value=""}return(l,f)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(X),{label:"新建项目",invalid:!a.value.trim(),onReset:e,onSubmit:o},{default:h(()=>[d(n(K),{modelValue:a.value,"onUpdate:modelValue":f[0]||(f[0]=H=>a.value=H),required:"",label:"项目名称"},null,8,["modelValue"])]),_:1},8,["invalid"]),y("span",null,b(r.value),1)],2))}}),ja=k(Ca,[["__scopeId","data-v-dc221e6d"]]),Ua=m({__name:"DemoDialog",props:{dark:{type:Boolean}},setup(s){const a=v(!1),r=v("");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"发布项目",primary:"",onClick:e[0]||(e[0]=l=>a.value=!0)}),d(n(Q),{modelValue:a.value,"onUpdate:modelValue":e[1]||(e[1]=l=>a.value=l),title:"确认发布",onConfirm:e[2]||(e[2]=l=>r.value="已发布"),onCancel:e[3]||(e[3]=l=>r.value="已取消")},{default:h(()=>[...e[4]||(e[4]=[P("发布后其他成员可见。",-1)])]),_:1},8,["modelValue"]),y("span",null,b(r.value),1)],2))}}),Ra=k(Ua,[["__scopeId","data-v-9d4c17be"]]),La={key:0},za=m({__name:"DemoPopup",props:{dark:{type:Boolean}},setup(s){const a=v(!1),r=v("");function o(e){r.value=["已选择项目详情","已选择成员管理"][e],a.value=!1}return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"更多操作",onClick:l[0]||(l[0]=f=>a.value=!0)}),d(n(ee),{modelValue:a.value,"onUpdate:modelValue":l[3]||(l[3]=f=>a.value=f),position:"bottom",title:"项目操作"},{default:h(()=>[d(n(q),{label:"查看项目详情",onClick:l[1]||(l[1]=f=>o(0))}),d(n(q),{label:"管理成员",onClick:l[2]||(l[2]=f=>o(1))})]),_:1},8,["modelValue"]),r.value?(t(),i("span",La,b(r.value),1)):u("v-if",!0)],2))}}),Na=k(za,[["__scopeId","data-v-cbd13821"]]),Ma=m({__name:"DemoToast",props:{dark:{type:Boolean}},setup(s){const a=v("");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"显示提示",onClick:o[0]||(o[0]=e=>a.value="已保存草稿")}),d(n(ae),{modelValue:a.value,"onUpdate:modelValue":o[1]||(o[1]=e=>a.value=e),kind:"success",duration:2e3},null,8,["modelValue"])],2))}}),Aa=k(Ma,[["__scopeId","data-v-8bbf1076"]]),Fa=m({__name:"DemoLoading",props:{dark:{type:Boolean}},setup(s){const a=v(!0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(R),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),label:"显示加载提示"},null,8,["modelValue"]),d(n(te),{active:a.value,label:"正在获取项目"},null,8,["active"])],2))}}),Ea=k(Fa,[["__scopeId","data-v-b34210bd"]]),Ya=m({__name:"DemoTable",props:{dark:{type:Boolean}},setup(s){const a=v([]),r=v("未选择"),o=[{key:"name",label:"项目名称"}],e=[{id:"A1",name:"春日手账"},{id:"B2",name:"拾光日历"}];return(l,f)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(re),{label:"项目列表",columns:o,rows:e,selectable:"","checked-ids":a.value,"onUpdate:checkedIds":f[0]||(f[0]=H=>a.value=H),onSelect:f[1]||(f[1]=H=>r.value=H)},null,8,["checked-ids"]),y("span",null,"已选 "+b(a.value.length)+" 项，查看编号 "+b(r.value),1)],2))}}),Ga=k(Ya,[["__scopeId","data-v-fc989a46"]]),Ka=m({__name:"DemoPagination",props:{dark:{type:Boolean}},setup(s){const a=v(1),r=v(5),o=[5,10,20];return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(se),{modelValue:a.value,"onUpdate:modelValue":l[0]||(l[0]=f=>a.value=f),"page-size":r.value,"onUpdate:pageSize":l[1]||(l[1]=f=>r.value=f),total:38,sizes:o},null,8,["modelValue","page-size"])],2))}}),Oa=k(Ka,[["__scopeId","data-v-2f237765"]]),Wa=m({__name:"DemoEmpty",props:{dark:{type:Boolean}},setup(s){const a=v(!0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[a.value?(t(),c(n(A),{key:0,error:"",label:"加载失败",action:"重新加载",onAction:o[0]||(o[0]=e=>a.value=!1)})):(t(),c(n(A),{key:1,label:"暂无项目"}))],2))}}),Ja=k(Wa,[["__scopeId","data-v-befac937"]]),Za={key:1},Xa=m({__name:"DemoSkeleton",props:{dark:{type:Boolean}},setup(s){const a=v(!0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(R),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),label:"模拟加载"},null,8,["modelValue"]),a.value?(t(),c(n(le),{key:0,rows:3,label:"加载项目"})):(t(),i("span",Za,"春日手账"))],2))}}),Qa=k(Xa,[["__scopeId","data-v-e59e9745"]]),et={class:"hx-space",style:{gap:"14px","align-items":"center"}},at=m({__name:"DemoIcon",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[y("div",et,[d(n(x),{name:"search",label:"搜索",size:28,"stroke-width":2}),d(n(x),{name:"home"}),d(n(x),{name:"user"}),d(n(x),{name:"users"}),d(n(x),{name:"settings"}),d(n(x),{name:"menu"}),d(n(x),{name:"layout-grid"}),d(n(x),{name:"list"}),d(n(x),{name:"plus"}),d(n(x),{name:"minus"}),d(n(x),{name:"pencil"}),d(n(x),{name:"trash-2"}),d(n(x),{name:"download"}),d(n(x),{name:"upload"}),d(n(x),{name:"calendar"}),d(n(x),{name:"clock"}),d(n(x),{name:"bell"}),d(n(x),{name:"mail"}),d(n(x),{name:"lock"}),d(n(x),{name:"eye"}),d(n(x),{name:"image"}),d(n(x),{name:"play"}),d(n(x),{name:"pause"}),d(n(x),{name:"heart"}),d(n(x),{name:"star"}),d(n(x),{name:"circle-check"}),d(n(x),{name:"triangle-alert"}),d(n(x),{name:"info"}),d(n(x),{name:"external-link"}),d(n(x),{name:"link"})]),r[0]||(r[0]=y("span",null,"Lucide 1.96.0 精选线性图标：24×24 视框、2px 圆角描边；210 个图标分 8 组，并保留 21 个旧名称别名。",-1))],2))}}),tt=k(at,[["__scopeId","data-v-ec22fb2c"]]),rt=m({__name:"DemoTypography",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(F),{kind:"title"},{default:h(()=>[...r[0]||(r[0]=[P("每周摘要",-1)])]),_:1}),d(n(F),{lines:1,expandable:""},{default:h(()=>[...r[1]||(r[1]=[P("本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。",-1)])]),_:1})],2))}}),st=k(rt,[["__scopeId","data-v-9e0b475a"]]),lt=m({__name:"DemoLink",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(E),{href:"https://vunojs.com",label:"访问网站",external:""}),d(n(E),{href:"javascript:void(0)",label:"无效地址"})],2))}}),ot=k(lt,[["__scopeId","data-v-be83c88e"]]),nt=m({__name:"DemoDivider",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(C),{label:"今天"}),d(n(C),{gap:8})],2))}}),dt=k(nt,[["__scopeId","data-v-924e99b7"]]),it=m({__name:"DemoSpace",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(oe),{gap:12},{default:h(()=>[...r[0]||(r[0]=[y("span",null,"设计",-1),y("span",null,"开发",-1),y("span",null,"交付",-1)])]),_:1})],2))}}),ut=k(it,[["__scopeId","data-v-823df35c"]]),pt=m({__name:"DemoGrid",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ne),{columns:3,cells:[{key:"a",label:"项目",span:2},{key:"b",label:"状态"}]})],2))}}),ct=k(pt,[["__scopeId","data-v-7a8bace0"]]),mt=m({__name:"DemoContainer",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(de),{width:460},{default:h(()=>[...r[0]||(r[0]=[P("居中的阅读区",-1)])]),_:1})],2))}}),kt=k(mt,[["__scopeId","data-v-2f8613b2"]]),yt=m({__name:"DemoCard",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ie),{title:"项目周报",description:"更新于周一"},{actions:h(()=>[...r[0]||(r[0]=[y("span",null,"草稿",-1)])]),default:h(()=>[r[1]||(r[1]=y("span",null,"本周完成组件中心验收。",-1))]),_:1})],2))}}),vt=k(yt,[["__scopeId","data-v-6ce9ca06"]]),ft=m({__name:"DemoSidebar",props:{dark:{type:Boolean}},setup(s){const a=v(!1);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ue),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),title:"目录"},{default:h(()=>[...o[1]||(o[1]=[y("span",null,"项目概览",-1),y("span",null,"成员管理",-1)])]),_:1},8,["modelValue"])],2))}}),gt=k(ft,[["__scopeId","data-v-3071a023"]]),bt=m({__name:"DemoResponsive",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(pe),{only:void 0},{narrow:h(()=>[...r[0]||(r[0]=[P("紧凑模式",-1)])]),default:h(()=>[r[1]||(r[1]=y("span",null,"宽屏模式",-1))]),_:1})],2))}}),xt=k(bt,[["__scopeId","data-v-4f036130"]]),_t=m({__name:"DemoSplitter",props:{dark:{type:Boolean}},setup(s){const a=v(35);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ce),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e)},{first:h(()=>[P("目录 "+b(a.value)+"%",1)]),default:h(()=>[o[1]||(o[1]=y("span",null,"文档内容",-1))]),_:1},8,["modelValue"])],2))}}),ht=k(_t,[["__scopeId","data-v-7cd064f3"]]),qt=m({__name:"DemoSlider",props:{dark:{type:Boolean}},setup(s){const a=v([20,70]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(me),{label:"预算范围",modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),step:5,ticks:[0,50,100]},null,8,["modelValue"])],2))}}),Ht=k(qt,[["__scopeId","data-v-e17c22f6"]]),$t=m({__name:"DemoInputNumber",props:{dark:{type:Boolean}},setup(s){const a=v(0),r=v("");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ke),{label:"人数",modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),min:0,max:10},null,8,["modelValue"]),y("button",{class:"hx-inline",onClick:e[1]||(e[1]=l=>r.value=String(a.value??""))},"读取当前值"),y("span",null,"提交值："+b(r.value||"—"),1)],2))}}),Vt=k($t,[["__scopeId","data-v-1ba6333b"]]),Dt=m({__name:"DemoTextarea",props:{dark:{type:Boolean}},setup(s){const a=v(""),r=v("");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ye),{label:"描述",modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),limit:120,"auto-height":""},null,8,["modelValue"]),y("button",{class:"hx-inline",onClick:e[1]||(e[1]=l=>r.value=a.value)},"读取当前值"),y("span",null,"提交值："+b(r.value||"—"),1)],2))}}),Pt=k(Dt,[["__scopeId","data-v-dca7c9d1"]]),wt=m({__name:"DemoRating",props:{dark:{type:Boolean}},setup(s){const a=v(3.5);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ve),{label:"体验",modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),half:"",clearable:""},null,8,["modelValue"])],2))}}),Bt=k(wt,[["__scopeId","data-v-ba70b492"]]),It=m({__name:"DemoSegmented",props:{dark:{type:Boolean}},setup(s){const a=v("列表");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(fe),{label:"视图",modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),options:["列表","看板","日历"]},null,8,["modelValue"])],2))}}),St=k(It,[["__scopeId","data-v-f15a8827"]]),Tt=m({__name:"DemoTimePicker",props:{dark:{type:Boolean}},setup(s){const a=v("09:30");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ge),{label:"开始时间",modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),step:15,min:"09:00",max:"18:00"},null,8,["modelValue"])],2))}}),Ct=k(Tt,[["__scopeId","data-v-fdeab4ca"]]),jt=m({__name:"DemoCalendar",props:{dark:{type:Boolean}},setup(s){const a=v("2028-02-29");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(be),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),marks:["2028-02-29"]},null,8,["modelValue"])],2))}}),Ut=k(jt,[["__scopeId","data-v-2fa4528b"]]),Rt=m({__name:"DemoYearMonthPicker",props:{dark:{type:Boolean}},setup(s){const a=v("2028-02");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(xe),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),min:"2027-08",max:"2029-09"},null,8,["modelValue"])],2))}}),Lt=k(Rt,[["__scopeId","data-v-83d3ed31"]]),zt={role:"status"},Nt=m({__name:"DemoOtpInput",props:{dark:{type:Boolean}},setup(s){const a=v(""),r=v(!1);return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(_e),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),length:4,label:"短信验证码",hint:"演示：输入任意 4 位数字",onComplete:e[1]||(e[1]=l=>r.value=!0)},null,8,["modelValue"]),y("span",zt,b(a.value?"已输入 "+a.value.length+" / 4 位":"请输入验证码")+b(r.value?" · 已完成":""),1)],2))}}),Mt=k(Nt,[["__scopeId","data-v-bb6b7eb1"]]),At=m({__name:"DemoTree",props:{dark:{type:Boolean}},setup(s){const a=v(["b"]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(he),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),nodes:[{key:"a",label:"设计",children:[{key:"b",label:"视觉"},{key:"c",label:"交互"}]}]},null,8,["modelValue"])],2))}}),Ft=k(At,[["__scopeId","data-v-926351af"]]),Et=m({__name:"DemoBadge",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(qe),{value:126},{default:h(()=>[...r[0]||(r[0]=[y("span",null,"未读消息",-1)])]),_:1})],2))}}),Yt=k(Et,[["__scopeId","data-v-6806e333"]]),Gt=m({__name:"DemoAvatar",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(He),{name:"林青",size:48})],2))}}),Kt=k(Gt,[["__scopeId","data-v-b6ea9bdf"]]),Ot=m({__name:"DemoList",props:{dark:{type:Boolean}},setup(s){const a=v([{key:"0",title:"验收项目"}]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n($e),{items:a.value,more:a.value.length<3,onMore:o[0]||(o[0]=e=>a.value.push({key:String(a.value.length),title:"新任务"}))},null,8,["items","more"])],2))}}),Wt=k(Ot,[["__scopeId","data-v-4efcd9f5"]]),Jt=m({__name:"DemoDescriptions",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ve),{items:[{label:"负责人",value:"陈明"},{label:"任务数",value:0},{label:"备注",span:2}]})],2))}}),Zt=k(Jt,[["__scopeId","data-v-ffd122f2"]]),Xt=m({__name:"DemoStatistic",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(De),{label:"本月访问量",value:13268,trend:12.5})],2))}}),Qt=k(Xt,[["__scopeId","data-v-24618dec"]]),er=m({__name:"DemoTimeline",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Pe),{items:[{key:"1",time:"09:00",title:"提交申请"},{key:"2",time:"10:30",title:"完成审核",status:"通过"}]})],2))}}),ar=k(er,[["__scopeId","data-v-a7b23614"]]),tr=m({__name:"DemoCollapse",props:{dark:{type:Boolean}},setup(s){const a=v([]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(we),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),items:[{key:"a",title:"支持平台",content:"Vue 3、H5、微信小程序"}]},null,8,["modelValue"])],2))}}),rr=k(tr,[["__scopeId","data-v-dab5a9e2"]]),sr=m({__name:"DemoProgress",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Be),{label:"完成进度",value:75,threshold:70})],2))}}),lr=k(sr,[["__scopeId","data-v-d3dcb295"]]),or=m({__name:"DemoVirtualList",props:{dark:{type:Boolean}},setup(s){const a=Array.from({length:1e3},(r,o)=>({key:String(o),label:"项目 "+(o+1)}));return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ie),{items:n(a),height:176},null,8,["items"])],2))}}),nr=k(or,[["__scopeId","data-v-5a6bb266"]]),dr=m({__name:"DemoImage",props:{dark:{type:Boolean}},setup(s){const a=v("data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'));return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Y),{src:a.value,alt:"湖畔日出",ratio:2},null,8,["src"]),o[0]||(o[0]=y("span",null,"图片加载失败时",-1)),d(n(Y),{src:"",alt:"缺失的封面",ratio:4})],2))}}),ir=k(dr,[["__scopeId","data-v-2c852e96"]]),ur=m({__name:"DemoWatermark",props:{dark:{type:Boolean}},setup(s){const a=v("Vuno JS · 内部资料");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Se),{content:a.value},{default:h(()=>[...o[1]||(o[1]=[y("div",{class:"hx-card",style:{padding:"24px","min-height":"120px"}},[y("span",null,"交付资料 · 内部预览")],-1)])]),_:1},8,["content"]),d(n(q),{label:"更换水印",onClick:o[0]||(o[0]=e=>a.value="仅限项目组 · 2026-12")}),y("span",null,"当前："+b(a.value),1)],2))}}),pr=k(ur,[["__scopeId","data-v-928a2b26"]]),cr=m({__name:"DemoNotification",props:{dark:{type:Boolean}},setup(s){const a={key:"done",title:"保存完成",message:"草稿已保留",duration:5e3},r=v([a]);function o(){r.value=[{...a}]}return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"显示通知",onClick:o}),y("span",null,"通知队列 · "+b(r.value.length),1),d(n(Te),{items:r.value,onClose:l[0]||(l[0]=f=>r.value=r.value.filter(H=>H.key!==f))},null,8,["items"])],2))}}),mr=k(cr,[["__scopeId","data-v-ee4c8bd4"]]),kr=m({__name:"DemoDrawer",props:{dark:{type:Boolean}},setup(s){const a=v(!1),r=["全部成员","林晓","陈雨"],o=v(r[0]),e=v(o.value);function l(){e.value=o.value,a.value=!0}function f(){o.value=e.value,a.value=!1}return(H,$)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"打开抽屉",onClick:l}),y("span",null,"负责人 · "+b(o.value),1),d(n(Ce),{title:"筛选项目",modelValue:a.value,"onUpdate:modelValue":$[1]||($[1]=w=>a.value=w)},{default:h(()=>[d(n(O),{label:"负责人",options:r,modelValue:e.value,"onUpdate:modelValue":$[0]||($[0]=w=>e.value=w)},null,8,["modelValue"]),d(n(q),{primary:"",label:"应用筛选",onClick:f})]),_:1},8,["modelValue"])],2))}}),yr=k(kr,[["__scopeId","data-v-e551c158"]]),vr=m({__name:"DemoPopconfirm",props:{dark:{type:Boolean}},setup(s){const a=v(!1);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(je),{label:"删除草稿",message:"确认删除？",danger:"",onConfirmed:o[0]||(o[0]=e=>a.value=!0)})],2))}}),fr=k(vr,[["__scopeId","data-v-85a17e08"]]),gr=m({__name:"DemoAlert",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ue),{title:"同步提醒",message:"离线时只保留本地草稿。",closable:""})],2))}}),br=k(gr,[["__scopeId","data-v-b1e0bc73"]]),xr=m({__name:"DemoResult",props:{dark:{type:Boolean}},setup(s){const a=v(0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Re),{title:"无法读取",status:"error",action:"重试",onAction:o[0]||(o[0]=e=>a.value++)}),y("span",null,"尝试 "+b(a.value)+" 次",1),d(n(C),{gap:4})],2))}}),_r=k(xr,[["__scopeId","data-v-168ba457"]]),hr=m({__name:"DemoTooltip",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Le),{label:"保留时长",content:"默认保留最近七天的操作记录。"})],2))}}),qr=k(hr,[["__scopeId","data-v-dc2215ba"]]),Hr=m({__name:"DemoPopover",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ze),{label:"查看详情"},{default:h(()=>[...r[0]||(r[0]=[P("本周计划完成三次交付。",-1)])]),_:1})],2))}}),$r=k(Hr,[["__scopeId","data-v-2f399e02"]]),Vr=m({__name:"DemoTour",props:{dark:{type:Boolean}},setup(s){const a=v(!1);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"开始引导",onClick:o[0]||(o[0]=e=>a.value=!0)}),d(n(Ne),{modelValue:a.value,"onUpdate:modelValue":o[1]||(o[1]=e=>a.value=e),steps:[{title:"创建项目",message:"填写名称"},{title:"完成",message:"保存草稿"}]},null,8,["modelValue"])],2))}}),Dr=k(Vr,[["__scopeId","data-v-fab8f288"]]),Pr=m({__name:"DemoMenu",props:{dark:{type:Boolean}},setup(s){const a=[{key:"a",label:"项目",icon:"folder"},{key:"b",label:"成员",icon:"users"}],r=v("a");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Me),{modelValue:r.value,"onUpdate:modelValue":e[0]||(e[0]=l=>r.value=l),items:a},null,8,["modelValue"])],2))}}),wr=k(Pr,[["__scopeId","data-v-1fa25b47"]]),Br=m({__name:"DemoTabs",props:{dark:{type:Boolean}},setup(s){const a=[{key:"a",label:"项目"},{key:"b",label:"成员"}],r=v("a");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ae),{id:"sample",modelValue:r.value,"onUpdate:modelValue":e[0]||(e[0]=l=>r.value=l),items:a,keep:""},null,8,["modelValue"])],2))}}),Ir=k(Br,[["__scopeId","data-v-b17d67c3"]]),Sr=m({__name:"DemoBreadcrumb",props:{dark:{type:Boolean}},setup(s){const a=v(0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Fe),{items:["首页","项目","成员","详情"],max:3,onSelect:o[0]||(o[0]=e=>a.value=e)})],2))}}),Tr=k(Sr,[["__scopeId","data-v-fb0e7ff4"]]),Cr=m({__name:"DemoSteps",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ee),{items:["填写","确认","完成"],current:1})],2))}}),jr=k(Cr,[["__scopeId","data-v-90be22ff"]]),Ur=m({__name:"DemoAnchor",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ye),{items:[{id:"overview",label:"概览"}]}),r[0]||(r[0]=y("div",{id:"overview"},"项目概览",-1)),d(n(C),{gap:4})],2))}}),Rr=k(Ur,[["__scopeId","data-v-d156fef1"]]),Lr=m({__name:"DemoDropdown",props:{dark:{type:Boolean}},setup(s){const a=[{key:"a",label:"项目"},{key:"b",label:"成员"}],r=v("");return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ge),{label:"选择页面",items:a,onSelect:e[0]||(e[0]=l=>r.value=l)})],2))}}),zr=k(Lr,[["__scopeId","data-v-4c188f6d"]]),Nr=m({__name:"DemoBackTop",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[r[0]||(r[0]=y("span",null,"滚动后点击右下角按钮",-1)),d(n(Ke),{threshold:0,instant:""})],2))}}),Mr=k(Nr,[["__scopeId","data-v-8feff32f"]]),Ar=m({__name:"DemoPageHeader",props:{dark:{type:Boolean}},setup(s){const a=v(0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Oe),{title:"项目管理",description:"本周交付",back:"",onBack:o[0]||(o[0]=e=>a.value++)})],2))}}),Fr=k(Ar,[["__scopeId","data-v-efb7e716"]]),Er=m({__name:"DemoCommandPalette",props:{dark:{type:Boolean}},setup(s){const a=v(!1),r=v(""),o=[{key:"new-order",label:"新建订单",group:"操作",hint:"N"},{key:"export",label:"导出当前报表",group:"操作",hint:"E",keywords:"baobiao export"},{key:"orders",label:"打开订单中心",group:"导航",hint:"G O",keywords:"dingdan"},{key:"customers",label:"打开客户列表",group:"导航",hint:"G C",keywords:"kehu customer"},{key:"settings",label:"打开系统设置",group:"设置",hint:"G S",keywords:"shezhi"}];return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"打开命令面板",onClick:l[0]||(l[0]=f=>a.value=!0)}),y("span",null,"已选择："+b(r.value||"无"),1),d(n(We),{modelValue:a.value,"onUpdate:modelValue":l[1]||(l[1]=f=>a.value=f),items:o,onSelect:l[2]||(l[2]=f=>r.value=f)},null,8,["modelValue"])],2))}}),Yr=k(Er,[["__scopeId","data-v-a1bed8f1"]]),Gr=m({__name:"DemoCascader",props:{dark:{type:Boolean}},setup(s){const a=v(["CN","CN-33","CN-3301"]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Ze),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),nodes:n(Je),label:"地址"},null,8,["modelValue","nodes"])],2))}}),Kr=k(Gr,[["__scopeId","data-v-5e785b09"]]),Or=m({__name:"DemoTreeSelect",props:{dark:{type:Boolean}},setup(s){const a=[{key:"east",label:"华东",children:[{key:"sh",label:"上海"}]},{key:"south",label:"华南",children:[{key:"gz",label:"广州"},{key:"gx",label:"广西"}]}],r=v([]);return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Xe),{modelValue:r.value,"onUpdate:modelValue":e[0]||(e[0]=l=>r.value=l),nodes:a,multiple:"",label:"范围"},null,8,["modelValue"])],2))}}),Wr=k(Or,[["__scopeId","data-v-51e97792"]]),Jr=m({__name:"DemoSearchSelect",props:{dark:{type:Boolean}},setup(s){const a=v(""),r=async o=>["长沙","上海","北京","长春","长治"].filter(e=>e.includes(o));return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(Qe),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=l=>a.value=l),search:r,label:"城市"},null,8,["modelValue"])],2))}}),Zr=k(Jr,[["__scopeId","data-v-13d808d2"]]),Xr=m({__name:"DemoDynamicForm",props:{dark:{type:Boolean}},setup(s){const a=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],r=v({});return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ea),{modelValue:r.value,"onUpdate:modelValue":e[0]||(e[0]=l=>r.value=l),fields:a,"show-errors":""},null,8,["modelValue"])],2))}}),Qr=k(Xr,[["__scopeId","data-v-d0105666"]]),es=m({__name:"DemoTransfer",props:{dark:{type:Boolean}},setup(s){const a=v(["设计"]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(aa),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),items:["设计","研发","测试","测控"]},null,8,["modelValue"])],2))}}),as=k(es,[["__scopeId","data-v-cdd49571"]]),ts=m({__name:"DemoProTable",props:{dark:{type:Boolean}},setup(s){const a=v(""),r=[{id:"a",name:"周报"},{id:"b",name:"月报"},{id:"c",name:"项目计划"}],o=async({query:e})=>{a.value=e;const l=r.filter(f=>f.name.includes(e));return{rows:l,total:l.length}};return(e,l)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ta),{label:"项目",columns:[{key:"name",label:"项目名称"}],request:o}),y("span",null,"查询："+b(a.value||"—"),1)],2))}}),rs=k(ts,[["__scopeId","data-v-dc311713"]]),ss=m({__name:"DemoProForm",props:{dark:{type:Boolean}},setup(s){const a=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}];let r={name:"周报"};const o=async()=>({...r}),e=async l=>{r={...l}};return(l,f)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ra),{fields:a,read:o,save:e})],2))}}),ls=k(ss,[["__scopeId","data-v-ce0c743b"]]),os=m({__name:"DemoUpload",props:{dark:{type:Boolean}},setup(s){const a=async()=>[{name:"模拟文件.txt",size:12,type:"text/plain"}],r=async()=>{throw new Error("演示失败")};return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(sa),{choose:a,request:r,"max-size":1024})],2))}}),ns=k(os,[["__scopeId","data-v-39741c2e"]]),ds=m({__name:"DemoAuth",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(la),{grants:["read"],requires:["edit"]},{fallback:h(()=>[...r[0]||(r[0]=[P("仅可查看",-1)])]),default:h(()=>[r[1]||(r[1]=y("span",null,"编辑",-1))]),_:1})],2))}}),is=k(ds,[["__scopeId","data-v-29364d42"]]),us=m({__name:"DemoSearchForm",props:{dark:{type:Boolean}},setup(s){const a=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],r=v({});return(o,e)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(oa),{fields:a,onSearch:e[0]||(e[0]=l=>r.value=l)}),y("span",null,"查询："+b(r.value.name||"—")+" · "+b(r.value.owner||"—"),1)],2))}}),ps=k(us,[["__scopeId","data-v-e6b0e1e2"]]),cs=m({__name:"DemoTabBar",props:{dark:{type:Boolean}},setup(s){const a=v("a");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(na),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),inline:"",items:[{key:"a",label:"首页"},{key:"b",label:"消息",badge:3},{key:"c",label:"我的"}]},null,8,["modelValue"])],2))}}),ms=k(cs,[["__scopeId","data-v-14fca961"]]),ks=m({__name:"DemoActionSheet",props:{dark:{type:Boolean}},setup(s){const a=v(!1);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(q),{label:"展开操作",onClick:o[0]||(o[0]=e=>a.value=!0)}),d(n(da),{modelValue:a.value,"onUpdate:modelValue":o[1]||(o[1]=e=>a.value=e),title:"项目操作",items:[{label:"分享"},{label:"删除",danger:!0}]},null,8,["modelValue"])],2))}}),ys=k(ks,[["__scopeId","data-v-72dfa8c0"]]),vs=m({__name:"DemoSwiper",props:{dark:{type:Boolean}},setup(s){const a=v(0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ia),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),items:["春季计划","夏季计划","秋季计划"],loop:""},null,8,["modelValue"])],2))}}),fs=k(vs,[["__scopeId","data-v-a6e5752d"]]),gs=m({__name:"DemoPullRefresh",props:{dark:{type:Boolean}},setup(s){const a=async()=>{await new Promise(r=>setTimeout(r,300))};return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ua),{refresh:a})],2))}}),bs=k(gs,[["__scopeId","data-v-0db0cf2e"]]),xs=m({__name:"DemoSwipeCell",props:{dark:{type:Boolean}},setup(s){const a=v("");return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(pa),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),"item-key":"a",left:"归档",right:"删除",danger:""},{default:h(()=>[...o[1]||(o[1]=[P("收件箱",-1)])]),_:1},8,["modelValue"])],2))}}),_s=k(xs,[["__scopeId","data-v-8b1878fc"]]),hs=m({__name:"DemoNavBar",props:{dark:{type:Boolean}},setup(s){const a=v(0);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ca),{title:"项目",back:"",onBack:o[0]||(o[0]=e=>a.value++)})],2))}}),qs=k(hs,[["__scopeId","data-v-d3d17384"]]),Hs=m({__name:"DemoNoticeBar",props:{dark:{type:Boolean}},setup(s){return(a,r)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ma),{message:"周五下午进行版本演示，请提前准备。",scroll:"",closable:""})],2))}}),$s=k(Hs,[["__scopeId","data-v-31cd3ad1"]]),Vs=m({__name:"DemoLoadMore",props:{dark:{type:Boolean}},setup(s){const a=v(!1);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ka),{status:a.value?"end":"ready",onLoad:o[0]||(o[0]=e=>a.value=!0)},null,8,["status"])],2))}}),Ds=k(Vs,[["__scopeId","data-v-20d58a62"]]),Ps=m({__name:"DemoPicker",props:{dark:{type:Boolean}},setup(s){const a=v(["上午","整点"]);return(r,o)=>(t(),i("div",{class:p(["hx-root demo-stack",{"hx-dark":s.dark}])},[d(n(ya),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=e=>a.value=e),label:"时段",columns:[[{label:"上午"},{label:"下午"}],[{label:"整点"},{label:"半点"}]]},null,8,["modelValue"])],2))}}),ws=k(Ps,[["__scopeId","data-v-26c07a16"]]),Bs={class:"cat-shell"},Is={class:"cat-header",role:"banner"},Ss={class:"cat-layout"},Ts={class:"cat-nav hx-card",role:"navigation","aria-label":"组件目录"},Cs={class:"hx-line"},js={class:"hx-muted"},Us=["aria-expanded"],Rs={key:0,class:"cat-missing"},Ls={class:"cat-section"},zs=["aria-pressed","onClick"],Ns={class:"cat-en"},Ms={class:"cat-main",role:"main"},As={class:"cat-title",role:"heading","aria-level":"1"},Fs={class:"cat-name"},Es={class:"hx-card cat-live"},Ys={class:"hx-card cat-reference"},Gs={class:"cat-tabs"},Ks=["aria-pressed"],Os=["aria-pressed"],Ws=["disabled"],Js={key:0},Zs={key:0,class:"cat-message",role:"status"},Xs={class:"cat-code","user-select":"",selectable:""},Qs={key:1,class:"cat-contract"},el={class:"cat-key"},al={class:"cat-type"},tl={class:"hx-muted"},rl={key:0,class:"hx-muted"},sl={class:"cat-key"},ll={class:"cat-type"},ol={class:"hx-card cat-tips"},il=m({__name:"Catalog",setup(s){function a(){location.hash="/"}function r(){window.scrollTo(0,0)}async function o(D){await navigator.clipboard.writeText(D)}const e=v(0),l=v(!1),f=v(!1),H=v(""),$=v(!1),w=v(!1),I=v(""),V=G(()=>U[e.value]),L=U.map(({title:D,name:g,group:_},B)=>({title:D,name:g,group:_,index:B})),z=G(()=>{const D=H.value.trim().toLowerCase();return[...new Set(L.map(g=>g.group))].map(g=>({title:g,items:L.filter(_=>_.group===g&&(_.name+_.title+_.group).toLowerCase().includes(D))})).filter(g=>g.items.length)});function W(D){r(),e.value=D,$.value=!1,I.value=""}async function J(){if(w.value)return;const D=e.value;w.value=!0;try{await o(V.value.code),D===e.value&&(I.value="示例代码已复制")}catch{D===e.value&&(I.value="复制失败，请长按或选中下方代码手动复制")}finally{w.value=!1}}return(D,g)=>(t(),i("div",{class:p(["hx-root catalog",{"hn-dark":l.value,"hx-dark":l.value}])},[y("div",Bs,[y("div",Is,[y("button",{class:"hx-btn cat-back",onClick:a},"返回项目"),g[6]||(g[6]=y("span",{class:"cat-brand"},"Vuno JS",-1)),y("button",{class:"hx-btn cat-theme",onClick:g[0]||(g[0]=_=>l.value=!l.value)},b(l.value?"浅色模式":"深色模式"),1)]),y("div",Ss,[y("div",Ts,[y("div",Cs,[g[7]||(g[7]=y("span",{class:"hx-heading"},"组件中心",-1)),y("span",js,b(n(U).length)+" 个组件",1)]),y("button",{class:"hx-btn cat-menu","aria-expanded":$.value,onClick:g[1]||(g[1]=_=>$.value=!$.value)},[P(b($.value?"收起目录":"切换组件"),1),g[8]||(g[8]=y("span",{class:"hx-chevron","aria-hidden":"true"},null,-1))],8,Us),y("div",{class:p(["cat-directory",{"cat-show":$.value}])},[va(y("input",{class:"cat-search hx-control","onUpdate:modelValue":g[2]||(g[2]=_=>H.value=_),placeholder:"搜索组件名称","aria-label":"搜索组件名称"},null,512),[[fa,H.value]]),z.value.length?u("v-if",!0):(t(),i("div",Rs,[g[9]||(g[9]=P("没有匹配的组件",-1)),y("button",{class:"hx-btn cat-reset",onClick:g[3]||(g[3]=_=>H.value="")}," 清空搜索 ")])),(t(!0),i(S,null,T(z.value,_=>(t(),i("div",{key:_.title},[y("div",Ls,b(_.title),1),(t(!0),i(S,null,T(_.items,B=>(t(),i("button",{key:B.name,class:p(["hx-btn cat-item",{"cat-current":B.index===e.value}]),"aria-pressed":B.index===e.value,onClick:nl=>W(B.index)},[y("span",null,b(B.title),1),y("span",Ns,b(B.name.slice(2)),1)],10,zs))),128))]))),128))],2)]),y("div",Ms,[y("div",As,[y("span",null,b(V.value.title),1),y("span",Fs,b(V.value.name),1)]),y("div",Es,[g[10]||(g[10]=y("div",{class:"cat-kicker"},"交互演示",-1)),e.value===0?(t(),c(ba,{key:0,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===1?(t(),c(_a,{key:1,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===2?(t(),c(qa,{key:2,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===3?(t(),c($a,{key:3,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===4?(t(),c(Da,{key:4,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===5?(t(),c(wa,{key:5,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===6?(t(),c(Ia,{key:6,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===7?(t(),c(Ta,{key:7,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===8?(t(),c(ja,{key:8,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===9?(t(),c(Ra,{key:9,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===10?(t(),c(Na,{key:10,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===11?(t(),c(Aa,{key:11,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===12?(t(),c(Ea,{key:12,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===13?(t(),c(Ga,{key:13,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===14?(t(),c(Oa,{key:14,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===15?(t(),c(Ja,{key:15,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===16?(t(),c(Qa,{key:16,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===17?(t(),c(tt,{key:17,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===18?(t(),c(st,{key:18,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===19?(t(),c(ot,{key:19,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===20?(t(),c(dt,{key:20,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===21?(t(),c(ut,{key:21,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===22?(t(),c(ct,{key:22,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===23?(t(),c(kt,{key:23,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===24?(t(),c(vt,{key:24,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===25?(t(),c(gt,{key:25,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===26?(t(),c(xt,{key:26,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===27?(t(),c(ht,{key:27,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===28?(t(),c(Ht,{key:28,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===29?(t(),c(Vt,{key:29,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===30?(t(),c(Pt,{key:30,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===31?(t(),c(Bt,{key:31,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===32?(t(),c(St,{key:32,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===33?(t(),c(Ct,{key:33,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===34?(t(),c(Ut,{key:34,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===35?(t(),c(Lt,{key:35,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===36?(t(),c(Mt,{key:36,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===37?(t(),c(Ft,{key:37,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===38?(t(),c(Yt,{key:38,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===39?(t(),c(Kt,{key:39,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===40?(t(),c(Wt,{key:40,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===41?(t(),c(Zt,{key:41,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===42?(t(),c(Qt,{key:42,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===43?(t(),c(ar,{key:43,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===44?(t(),c(rr,{key:44,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===45?(t(),c(lr,{key:45,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===46?(t(),c(nr,{key:46,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===47?(t(),c(ir,{key:47,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===48?(t(),c(pr,{key:48,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===49?(t(),c(mr,{key:49,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===50?(t(),c(yr,{key:50,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===51?(t(),c(fr,{key:51,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===52?(t(),c(br,{key:52,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===53?(t(),c(_r,{key:53,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===54?(t(),c(qr,{key:54,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===55?(t(),c($r,{key:55,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===56?(t(),c(Dr,{key:56,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===57?(t(),c(wr,{key:57,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===58?(t(),c(Ir,{key:58,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===59?(t(),c(Tr,{key:59,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===60?(t(),c(jr,{key:60,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===61?(t(),c(Rr,{key:61,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===62?(t(),c(zr,{key:62,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===63?(t(),c(Mr,{key:63,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===64?(t(),c(Fr,{key:64,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===65?(t(),c(Yr,{key:65,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===66?(t(),c(Kr,{key:66,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===67?(t(),c(Wr,{key:67,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===68?(t(),c(Zr,{key:68,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===69?(t(),c(Qr,{key:69,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===70?(t(),c(as,{key:70,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===71?(t(),c(rs,{key:71,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===72?(t(),c(ls,{key:72,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===73?(t(),c(ns,{key:73,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===74?(t(),c(is,{key:74,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===75?(t(),c(ps,{key:75,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===76?(t(),c(ms,{key:76,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===77?(t(),c(ys,{key:77,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===78?(t(),c(fs,{key:78,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===79?(t(),c(bs,{key:79,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===80?(t(),c(_s,{key:80,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===81?(t(),c(qs,{key:81,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===82?(t(),c($s,{key:82,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===83?(t(),c(Ds,{key:83,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0),e.value===84?(t(),c(ws,{key:84,dark:l.value,class:"catalog-sample"},null,8,["dark"])):u("v-if",!0)]),y("div",Ys,[y("div",Gs,[y("button",{class:p(["hx-btn cat-source",{"cat-current":!f.value}]),"aria-pressed":!f.value,onClick:g[4]||(g[4]=_=>f.value=!1)}," 示例代码 ",10,Ks),y("button",{class:p(["hx-btn cat-api",{"cat-current":f.value}]),"aria-pressed":f.value,onClick:g[5]||(g[5]=_=>f.value=!0)}," 接口说明 ",10,Os),f.value?u("v-if",!0):(t(),i("button",{key:0,class:"hx-btn hx-primary cat-copy",disabled:w.value,onClick:J}," 复制代码 ",8,Ws))]),f.value?(t(),i("div",Qs,[g[12]||(g[12]=y("div",{class:"cat-subhead"},"属性",-1)),(t(!0),i(S,null,T(V.value.props,_=>(t(),i("div",{class:"cat-row",key:_.key},[y("span",el,b(_.key),1),y("span",al,b(_.type),1),y("span",tl,b(_.required?"必填":"可选"),1)]))),128)),g[13]||(g[13]=y("div",{class:"cat-subhead"},"事件",-1)),V.value.events.length?u("v-if",!0):(t(),i("span",rl,"无自定义事件")),(t(!0),i(S,null,T(V.value.events,_=>(t(),i("div",{class:"cat-row",key:_.key},[y("span",sl,b(_.key),1),y("span",ll,b(_.type==="[]"?"无参数":_.type),1)]))),128)),g[14]||(g[14]=y("div",{class:"cat-subhead"},"插槽",-1)),y("span",null,b(V.value.slots.length?V.value.slots.join("、"):"无插槽"),1)])):(t(),i("div",Js,[g[11]||(g[11]=y("div",{class:"cat-note"},"先在应用入口引入 @vunojs/vue/style.css",-1)),I.value?(t(),i("div",Zs,b(I.value),1)):u("v-if",!0),y("span",Xs,b(V.value.code),1)]))]),y("div",ol,[g[15]||(g[15]=y("div",{class:"cat-subhead"},"平台说明",-1)),y("div",null,b(V.value.platform),1),g[16]||(g[16]=y("div",{class:"cat-subhead"},"常见错误",-1)),y("div",null,b(V.value.error),1)])])])])],2))}});export{il as default};
