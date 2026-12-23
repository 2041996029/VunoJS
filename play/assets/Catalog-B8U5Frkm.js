import{d as m,o as t,c as i,K as u,a as d,u as n,k as D,b as y,D as g,m as v,j,C as K,H as A,I as z,S as J,Z as Q,t as U,w as _,Y as X,A as h,z as Z,L as W,$ as ee,a0 as ae,a1 as te,X as re,v as c,O as F,R as se,a2 as N,a3 as M,a4 as E,q as w,i as le,a5 as oe,l as ne,h as de,f as ie,e as ue,a6 as pe,a7 as ce,a8 as me,a9 as ke,aa as ye,J as ve,ab as fe,ac as ge,ad as be,ae as xe,af as _e,ag as he,ah as qe,p as He,ai as $e,s as De,aj as Ve,ak as Pe,al as Be,am as Se,an as Ie,ao as Te,ap as we,x as je,aq as Ce,ar as Ue,as as Re,at as Le,g as Ae,au as ze,av as Fe,aw as Ne,ax as Me,ay as Ee,az as Ye,_ as Ke,aA as Ge,aB as Oe,aC as Je,aD as Qe,aE as Xe,aF as Ze,aG as We,aH as ea,aI as aa,aJ as ta,aK as ra,aL as sa,aM as la,aN as oa,aO as na,aP as da,aQ as ia,aR as ua,aS as pa,E as ca,G as ma,y as p,F as I,r as T,n as Y}from"./index-D3rjg9D6.js";const C=[{name:"HnButton",title:"按钮",group:"基础",platform:"Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click。",error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInput",title:"输入框",group:"表单",platform:"浏览器和微信输入事件结构不同，v-model 统一返回字符串。",error:"空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"limit",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInput v-model="name" label="项目名称" placeholder="输入项目名称" :limit="20" required />
    <span>已输入 {{ name.length }} 个字符</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInput } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSelect",title:"下拉选择",group:"表单",platform:"宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。",error:"传入数组作为单选值会造成选中态错误。multiple 模式使用字符串数组，点选立即回写。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"searchable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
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
const options = ["随笔", "旅行", "摄影"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDatePicker",title:"日期选择器",group:"表单",platform:"各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。",error:"min 晚于 max 会禁用选择。单日用字符串，范围用字符串数组。",props:[{key:"modelValue",required:!0,type:"string | string[]"},{key:"label",required:!0,type:"string"},{key:"range",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDialog",title:"确认对话框",group:"反馈",platform:"浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩。",error:"仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"customActions",required:!1,type:"boolean"},{key:"locked",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"confirm",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopup",title:"弹出面板",group:"反馈",platform:"底部面板预留安全区，浏览器支持 Esc，微信使用遮罩或按钮关闭。",error:"插槽内按钮不会自动关闭面板，完成后要更新绑定值。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"position",required:!1,type:'"center" | "bottom"'},{key:"cancelLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="更多操作" @click="open = true" />
    <HnPopup v-model="open" position="bottom" title="项目操作">
      <HnButton label="完成" @click="open = false" />
    </HnPopup>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnPopup } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnIcon",title:"图标",group:"基础",platform:"纯 CSS 绘制，默认 20px，支持 12 至 96px。",error:"独立传意时需提供 label。",props:[{key:"name",required:!0,type:'"add" | "check" | "close" | "search" | "right" | "left" | "star"'},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnIcon name="search" label="搜索" :size="28" />
    <HnIcon name="check" />
  </div>
</template>
<script setup lang="ts">
import { HnIcon } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInputNumber",title:"数字输入",group:"表单",platform:"默认步长 1。失焦校验，长按加减连续调整。",error:"空值请用 null，0 是有效数字。",props:[{key:"modelValue",required:!0,type:"number | null"},{key:"label",required:!0,type:"string"},{key:"step",required:!1,type:"number"},{key:"precision",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | null]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInputNumber label="人数" v-model="value" :min="0" :max="10" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInputNumber } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|null>(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTextarea",title:"多行输入",group:"表单",platform:"默认不限长度，计数按 UTF-16 单元。微信使用宿主自适应高度。",error:"输入法合成期间不要在父级重写内容。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"limit",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"autoHeight",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[text: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTextarea label="描述" v-model="value" :limit="120" auto-height />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTextarea } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTree",title:"树形控件",group:"数据展示",platform:"展开使用按钮或左右键，默认多选并向已加载叶子级联。",error:"节点键必须全树唯一，加载失败可重试。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"query",required:!1,type:"string"},{key:"single",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStatistic label="本月访问量" :value="13268" :trend="12.5" />
  </div>
</template>
<script setup lang="ts">
import { HnStatistic } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:"支持 circle，不传 value 表示忙碌。",error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProgress label="完成进度" :value="75" :threshold="70" />
  </div>
</template>
<script setup lang="ts">
import { HnProgress } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px，可通过 index 定位。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnImage",title:"图片",group:"数据展示",platform:"无地址或加载失败时显示占位，preview 发出预览事件。",error:"宿主负责鉴权和临时地址回收。",props:[{key:"src",required:!0,type:"string"},{key:"alt",required:!0,type:"string"},{key:"ratio",required:!1,type:"number"},{key:"preview",required:!1,type:"boolean"},{key:"lazy",required:!1,type:"boolean"}],events:[{key:"preview",required:!0,type:"[src: string]"}],slots:["placeholder"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnImage src="" alt="项目封面" :ratio="2" />
  </div>
</template>
<script setup lang="ts">
import { HnImage } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNotification",title:"通知",group:"反馈",platform:"默认 4500ms，同键保留最后一条。",error:"宿主收到 close 必须移除对应键。",props:[{key:"items",required:!0,type:'{ key: string; title: string; message: string; kind?: "success" | "error" | "info"; duration?: number; }[]'}],events:[{key:"close",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <span>通知队列 · {{ items.length }}</span>
    <HnNotification :items="items" @close="items=items.filter(x=>x.key!==$event)" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnNotification } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=ref([{key:'done',title:'保存完成',message:'草稿已保留',duration:5000}])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDrawer",title:"抽屉",group:"反馈",platform:"默认右侧，可用 left 或 bottom。浏览器 Esc 关闭。",error:"请回写开关状态。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"side",required:!1,type:'"left" | "right" | "bottom"'}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="打开抽屉" @click="open=true" />
    <HnDrawer title="筛选项目" v-model="open">请选择负责人</HnDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnDrawer } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，微信或缺少目标时显示步骤卡。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠。",error:"选中键由宿主控制。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMenu v-model="active" :items="items" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnMenu } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:"默认仅挂载当前项，keep 保留访问过的内容。",error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSteps",title:"步骤条",group:"导航",platform:"从 0 开始，默认只读。",error:"clickable 只允许回到之前步骤或当前步骤。",props:[{key:"items",required:!0,type:"string[]"},{key:"current",required:!0,type:"number"},{key:"error",required:!1,type:"boolean"},{key:"vertical",required:!1,type:"boolean"},{key:"clickable",required:!1,type:"boolean"}],events:[{key:"select",required:!0,type:"[index:number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSteps :items="['填写','确认','完成']" :current="1" />
  </div>
</template>
<script setup lang="ts">
import { HnSteps } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCascader",title:"级联选择",group:"高级表单",platform:"以键数组返回完整路径，支持懒加载。",error:"搜索只包含已加载节点。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[path: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCascader v-model="path" :nodes="nodes" label="地区" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCascader } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const path=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTreeSelect",title:"树形选择",group:"高级表单",platform:"默认单选，多选按叶子键级联。",error:"单选同样以数组回写。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"label",required:!0,type:"string"},{key:"load",required:!1,type:"Loader"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTreeSelect v-model="keys" :nodes="nodes" multiple label="范围" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTreeSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchSelect",title:"搜索选择",group:"高级表单",platform:"默认防抖 250ms，保留最新响应。",error:"样例使用内存数据，真实请求通过第二参数登记取消。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"search",required:!0,type:"(query: string, cancel: (fn: () => void) => void) => Promise<string[]>"},{key:"delay",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchSelect v-model="value" :search="search" label="城市" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref('');const search=async(q:string)=>['长沙','上海','北京'].filter(x=>x.includes(q))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTransfer",title:"穿梭框",group:"高级表单",platform:"支持筛选，移动当前筛选内已选项。",error:"项目文本必须唯一。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTransfer v-model="keys" :items="['设计','研发','测试']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTransfer } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['设计'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProTable",title:"高级表格",group:"高级业务",platform:"默认每页十条，跨页保留选择，查询重置选择。",error:"示例使用内存数据，批量操作需宿主授权。",props:[{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"request",required:!0,type:"( params: { page: number; size: number; query: string }, cancel: (fn: () => void) => void, ) => Promise<{ rows: Row[]; total: number }>"},{key:"pageSize",required:!1,type:"number"}],events:[{key:"batch",required:!0,type:"[keys: string[]]"},{key:"select",required:!0,type:"[key: string]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProTable label="项目" :columns="[{key:'name',label:'项目名称'}]" :request="request" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProTable } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const request=async({query}:{query:string})=>{const rows=[{id:'a',name:'周报'}].filter(x=>x.name.includes(query));return {rows,total:rows.length}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProForm",title:"高级表单",group:"高级业务",platform:"读取和保存由宿主提供，保存后回读。",error:"模拟数据刷新后丢失。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"read",required:!0,type:"() => Promise<RecordValues>"},{key:"save",required:!0,type:"(data: RecordValues) => Promise<void>"},{key:"validate",required:!1,type:"(data: RecordValues) => Promise<string>"}],events:[],slots:["default"],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchForm",title:"搜索表单",group:"高级业务",platform:"默认显示两个字段，支持自定义序列化。",error:"查询由宿主执行。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"initial",required:!1,type:"RecordValues"},{key:"limit",required:!1,type:"number"},{key:"serialize",required:!1,type:"(data: RecordValues) => RecordValues"}],events:[{key:"search",required:!0,type:"[data: RecordValues]"},{key:"reset",required:!0,type:"[data: RecordValues]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchForm :fields="fields" @search="query=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const query=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换，interval 毫秒开启播放。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNoticeBar message="周五下午进行版本演示，请提前准备。" scroll closable />
  </div>
</template>
<script setup lang="ts">
import { HnNoticeBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPicker",title:"滚轮选择",group:"移动端",platform:"滚动选择列，点选或按步进调整，确认才写回。",error:"每列标签唯一，禁用项不可提交。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ label: string; disabled?: boolean }[][]"},{key:"step",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[values: string[]]"}],slots:[],code:`<template>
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
.demo-stack { display: flex; flex-direction: column; align-items: stretch; gap: 12px; background: var(--hn-surface); }
</style>`}],ka=m({__name:"DemoButton",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{primary:"",label:"新建项目",onClick:s[0]||(s[0]=e=>a.value++)}),d(n(D),{disabled:"",label:"暂不可用"}),y("span",null,"已点击 "+g(a.value)+" 次",1)],2))}}),k=(r,a)=>{const l=r.__vccOpts||r;for(const[s,e]of a)l[s]=e;return l},ya=k(ka,[["__scopeId","data-v-b0eb7f55"]]),va=m({__name:"DemoTag",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(j),{label:"草稿"}),d(n(j),{kind:"success",label:"已发布"}),d(n(j),{kind:"error",label:"发布失败"})],2))}}),fa=k(va,[["__scopeId","data-v-7dc5381a"]]),ga=m({__name:"DemoInput",props:{dark:{type:Boolean}},setup(r){const a=v("");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(K),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),label:"项目名称",placeholder:"输入项目名称",limit:20,required:""},null,8,["modelValue"]),y("span",null,"已输入 "+g(a.value.length)+" 个字符",1)],2))}}),ba=k(ga,[["__scopeId","data-v-c27cbe46"]]),xa=m({__name:"DemoSelect",props:{dark:{type:Boolean}},setup(r){const a=v([]),l=v("随笔"),s=["随笔","旅行","摄影"];return(e,o)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(A),{modelValue:l.value,"onUpdate:modelValue":o[0]||(o[0]=b=>l.value=b),label:"分类",options:s,searchable:""},null,8,["modelValue"]),d(n(A),{modelValue:a.value,"onUpdate:modelValue":o[1]||(o[1]=b=>a.value=b),multiple:"",label:"多个分类",options:s},null,8,["modelValue"])],2))}}),_a=k(xa,[["__scopeId","data-v-48609201"]]),ha=m({__name:"DemoDatePicker",props:{dark:{type:Boolean}},setup(r){const a=v("2028-02-29"),l=v(["2028-02-16","2028-02-29"]);return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(z),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=o=>a.value=o),label:"发布日期"},null,8,["modelValue"]),d(n(z),{modelValue:l.value,"onUpdate:modelValue":e[1]||(e[1]=o=>l.value=o),label:"统计周期",range:"",min:"2028-02-01",max:"2028-03-31"},null,8,["modelValue"])],2))}}),qa=k(ha,[["__scopeId","data-v-c6f5505b"]]),Ha=m({__name:"DemoRadio",props:{dark:{type:Boolean}},setup(r){const a=v("中"),l=["低","中","高"];return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(J),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=o=>a.value=o),label:"优先级",options:l},null,8,["modelValue"])],2))}}),$a=k(Ha,[["__scopeId","data-v-990dd5e3"]]),Da=m({__name:"DemoCheckbox",props:{dark:{type:Boolean}},setup(r){const a=v(["设计"]),l=["设计","开发","归档"],s=["归档"];return(e,o)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Q),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=b=>a.value=b),label:"项目标签",options:l,"disabled-options":s},null,8,["modelValue"])],2))}}),Va=k(Da,[["__scopeId","data-v-b488a329"]]),Pa=m({__name:"DemoSwitch",props:{dark:{type:Boolean}},setup(r){const a=v(!0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(U),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),label:"更新提醒"},null,8,["modelValue"]),y("span",null,g(a.value?"已开启":"已关闭"),1)],2))}}),Ba=k(Pa,[["__scopeId","data-v-d4dac902"]]),Sa=m({__name:"DemoForm",props:{dark:{type:Boolean}},setup(r){const a=v(""),l=v("");function s(){l.value="已提交 "+a.value.trim()}function e(){a.value="",l.value=""}return(o,b)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(X),{label:"新建项目",invalid:!a.value.trim(),onReset:e,onSubmit:s},{default:_(()=>[d(n(K),{modelValue:a.value,"onUpdate:modelValue":b[0]||(b[0]=$=>a.value=$),required:"",label:"项目名称"},null,8,["modelValue"])]),_:1},8,["invalid"]),y("span",null,g(l.value),1)],2))}}),Ia=k(Sa,[["__scopeId","data-v-f3175a58"]]),Ta=m({__name:"DemoDialog",props:{dark:{type:Boolean}},setup(r){const a=v(!1),l=v("");return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{label:"发布项目",primary:"",onClick:e[0]||(e[0]=o=>a.value=!0)}),d(n(Z),{modelValue:a.value,"onUpdate:modelValue":e[1]||(e[1]=o=>a.value=o),title:"确认发布",onConfirm:e[2]||(e[2]=o=>l.value="已发布"),onCancel:e[3]||(e[3]=o=>l.value="已取消")},{default:_(()=>[...e[4]||(e[4]=[h("发布后其他成员可见。",-1)])]),_:1},8,["modelValue"]),y("span",null,g(l.value),1)],2))}}),wa=k(Ta,[["__scopeId","data-v-af74c094"]]),ja=m({__name:"DemoPopup",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{label:"更多操作",onClick:s[0]||(s[0]=e=>a.value=!0)}),d(n(W),{modelValue:a.value,"onUpdate:modelValue":s[2]||(s[2]=e=>a.value=e),position:"bottom",title:"项目操作"},{default:_(()=>[d(n(D),{label:"完成",onClick:s[1]||(s[1]=e=>a.value=!1)})]),_:1},8,["modelValue"])],2))}}),Ca=k(ja,[["__scopeId","data-v-e3f49830"]]),Ua=m({__name:"DemoToast",props:{dark:{type:Boolean}},setup(r){const a=v("");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{label:"显示提示",onClick:s[0]||(s[0]=e=>a.value="已保存草稿")}),d(n(ee),{modelValue:a.value,"onUpdate:modelValue":s[1]||(s[1]=e=>a.value=e),kind:"success",duration:2e3},null,8,["modelValue"])],2))}}),Ra=k(Ua,[["__scopeId","data-v-eb5cef12"]]),La=m({__name:"DemoLoading",props:{dark:{type:Boolean}},setup(r){const a=v(!0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(U),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),label:"显示加载提示"},null,8,["modelValue"]),d(n(ae),{active:a.value,label:"正在获取项目"},null,8,["active"])],2))}}),Aa=k(La,[["__scopeId","data-v-e58b866f"]]),za=m({__name:"DemoTable",props:{dark:{type:Boolean}},setup(r){const a=v([]),l=v("未选择"),s=[{key:"name",label:"项目名称"}],e=[{id:"A1",name:"春日手账"},{id:"B2",name:"拾光日历"}];return(o,b)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(te),{label:"项目列表",columns:s,rows:e,selectable:"","checked-ids":a.value,"onUpdate:checkedIds":b[0]||(b[0]=$=>a.value=$),onSelect:b[1]||(b[1]=$=>l.value=$)},null,8,["checked-ids"]),y("span",null,"已选 "+g(a.value.length)+" 项，查看编号 "+g(l.value),1)],2))}}),Fa=k(za,[["__scopeId","data-v-0a2944ae"]]),Na=m({__name:"DemoPagination",props:{dark:{type:Boolean}},setup(r){const a=v(1),l=v(5),s=[5,10,20];return(e,o)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(re),{modelValue:a.value,"onUpdate:modelValue":o[0]||(o[0]=b=>a.value=b),"page-size":l.value,"onUpdate:pageSize":o[1]||(o[1]=b=>l.value=b),total:38,sizes:s},null,8,["modelValue","page-size"])],2))}}),Ma=k(Na,[["__scopeId","data-v-57fbc608"]]),Ea=m({__name:"DemoEmpty",props:{dark:{type:Boolean}},setup(r){const a=v(!0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[a.value?(t(),c(n(F),{key:0,error:"",label:"加载失败",action:"重新加载",onAction:s[0]||(s[0]=e=>a.value=!1)})):(t(),c(n(F),{key:1,label:"暂无项目"}))],2))}}),Ya=k(Ea,[["__scopeId","data-v-5e397203"]]),Ka={key:1},Ga=m({__name:"DemoSkeleton",props:{dark:{type:Boolean}},setup(r){const a=v(!0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(U),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),label:"模拟加载"},null,8,["modelValue"]),a.value?(t(),c(n(se),{key:0,rows:3,label:"加载项目"})):(t(),i("span",Ka,"春日手账"))],2))}}),Oa=k(Ga,[["__scopeId","data-v-c38cbf93"]]),Ja=m({__name:"DemoIcon",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(N),{name:"search",label:"搜索",size:28}),d(n(N),{name:"check"})],2))}}),Qa=k(Ja,[["__scopeId","data-v-a56c3a70"]]),Xa=m({__name:"DemoTypography",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(M),{kind:"title"},{default:_(()=>[...l[0]||(l[0]=[h("每周摘要",-1)])]),_:1}),d(n(M),{lines:1,expandable:""},{default:_(()=>[...l[1]||(l[1]=[h("本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。",-1)])]),_:1})],2))}}),Za=k(Xa,[["__scopeId","data-v-8e9558c2"]]),Wa=m({__name:"DemoLink",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(E),{href:"https://vunojs.com",label:"访问网站",external:""}),d(n(E),{href:"javascript:void(0)",label:"无效地址"})],2))}}),et=k(Wa,[["__scopeId","data-v-9f032ffb"]]),at=m({__name:"DemoDivider",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(w),{label:"今天"}),d(n(w),{gap:8})],2))}}),tt=k(at,[["__scopeId","data-v-bd7e404f"]]),rt=m({__name:"DemoSpace",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(le),{gap:12},{default:_(()=>[...l[0]||(l[0]=[y("span",null,"设计",-1),y("span",null,"开发",-1),y("span",null,"交付",-1)])]),_:1})],2))}}),st=k(rt,[["__scopeId","data-v-cd47c268"]]),lt=m({__name:"DemoGrid",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(oe),{columns:3,cells:[{key:"a",label:"项目",span:2},{key:"b",label:"状态"}]})],2))}}),ot=k(lt,[["__scopeId","data-v-e5bbdb20"]]),nt=m({__name:"DemoContainer",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ne),{width:460},{default:_(()=>[...l[0]||(l[0]=[h("居中的阅读区",-1)])]),_:1})],2))}}),dt=k(nt,[["__scopeId","data-v-4ebab532"]]),it=m({__name:"DemoCard",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(de),{title:"项目周报",description:"更新于周一"},{actions:_(()=>[...l[0]||(l[0]=[y("span",null,"草稿",-1)])]),default:_(()=>[l[1]||(l[1]=y("span",null,"本周完成组件中心验收。",-1))]),_:1})],2))}}),ut=k(it,[["__scopeId","data-v-1ee18a2a"]]),pt=m({__name:"DemoSidebar",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ie),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),title:"目录"},{default:_(()=>[...s[1]||(s[1]=[y("span",null,"项目概览",-1),y("span",null,"成员管理",-1)])]),_:1},8,["modelValue"])],2))}}),ct=k(pt,[["__scopeId","data-v-82f6275d"]]),mt=m({__name:"DemoResponsive",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ue),{only:void 0},{narrow:_(()=>[...l[0]||(l[0]=[h("紧凑模式",-1)])]),default:_(()=>[l[1]||(l[1]=y("span",null,"宽屏模式",-1))]),_:1})],2))}}),kt=k(mt,[["__scopeId","data-v-d2b01a57"]]),yt=m({__name:"DemoSplitter",props:{dark:{type:Boolean}},setup(r){const a=v(35);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(pe),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e)},{first:_(()=>[h("目录 "+g(a.value)+"%",1)]),default:_(()=>[s[1]||(s[1]=y("span",null,"文档内容",-1))]),_:1},8,["modelValue"])],2))}}),vt=k(yt,[["__scopeId","data-v-c8eaecb3"]]),ft=m({__name:"DemoSlider",props:{dark:{type:Boolean}},setup(r){const a=v([20,70]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ce),{label:"预算范围",modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),step:5,ticks:[0,50,100]},null,8,["modelValue"])],2))}}),gt=k(ft,[["__scopeId","data-v-52714c3c"]]),bt=m({__name:"DemoInputNumber",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(me),{label:"人数",modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),min:0,max:10},null,8,["modelValue"])],2))}}),xt=k(bt,[["__scopeId","data-v-22c5d451"]]),_t=m({__name:"DemoTextarea",props:{dark:{type:Boolean}},setup(r){const a=v("");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ke),{label:"描述",modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),limit:120,"auto-height":""},null,8,["modelValue"])],2))}}),ht=k(_t,[["__scopeId","data-v-f3b7a087"]]),qt=m({__name:"DemoRating",props:{dark:{type:Boolean}},setup(r){const a=v(3.5);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ye),{label:"体验",modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),half:"",clearable:""},null,8,["modelValue"])],2))}}),Ht=k(qt,[["__scopeId","data-v-0d47f95f"]]),$t=m({__name:"DemoSegmented",props:{dark:{type:Boolean}},setup(r){const a=v("列表");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ve),{label:"视图",modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),options:["列表","看板","日历"]},null,8,["modelValue"])],2))}}),Dt=k($t,[["__scopeId","data-v-bb4c4ab6"]]),Vt=m({__name:"DemoTimePicker",props:{dark:{type:Boolean}},setup(r){const a=v("09:30");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(fe),{label:"开始时间",modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),step:15,min:"09:00",max:"18:00"},null,8,["modelValue"])],2))}}),Pt=k(Vt,[["__scopeId","data-v-8895f934"]]),Bt=m({__name:"DemoCalendar",props:{dark:{type:Boolean}},setup(r){const a=v("2028-02-29");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ge),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),marks:["2028-02-29"]},null,8,["modelValue"])],2))}}),St=k(Bt,[["__scopeId","data-v-f778e826"]]),It=m({__name:"DemoYearMonthPicker",props:{dark:{type:Boolean}},setup(r){const a=v("2028-02");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(be),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),min:"2027-08",max:"2029-09"},null,8,["modelValue"])],2))}}),Tt=k(It,[["__scopeId","data-v-fb0b809d"]]),wt=m({__name:"DemoTree",props:{dark:{type:Boolean}},setup(r){const a=v(["b"]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(xe),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),nodes:[{key:"a",label:"设计",children:[{key:"b",label:"视觉"},{key:"c",label:"交互"}]}]},null,8,["modelValue"])],2))}}),jt=k(wt,[["__scopeId","data-v-6e371b95"]]),Ct=m({__name:"DemoBadge",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(_e),{value:126},{default:_(()=>[...l[0]||(l[0]=[y("span",null,"未读消息",-1)])]),_:1})],2))}}),Ut=k(Ct,[["__scopeId","data-v-2b8d05fc"]]),Rt=m({__name:"DemoAvatar",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(he),{name:"林青",size:48})],2))}}),Lt=k(Rt,[["__scopeId","data-v-b11d0348"]]),At=m({__name:"DemoList",props:{dark:{type:Boolean}},setup(r){const a=v([{key:"0",title:"验收项目"}]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(qe),{items:a.value,more:a.value.length<3,onMore:s[0]||(s[0]=e=>a.value.push({key:String(a.value.length),title:"新任务"}))},null,8,["items","more"])],2))}}),zt=k(At,[["__scopeId","data-v-0b167b69"]]),Ft=m({__name:"DemoDescriptions",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(He),{items:[{label:"负责人",value:"陈明"},{label:"任务数",value:0},{label:"备注",span:2}]})],2))}}),Nt=k(Ft,[["__scopeId","data-v-a224dc06"]]),Mt=m({__name:"DemoStatistic",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n($e),{label:"本月访问量",value:13268,trend:12.5})],2))}}),Et=k(Mt,[["__scopeId","data-v-b324aa52"]]),Yt=m({__name:"DemoTimeline",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(De),{items:[{key:"1",time:"09:00",title:"提交申请"},{key:"2",time:"10:30",title:"完成审核",status:"通过"}]})],2))}}),Kt=k(Yt,[["__scopeId","data-v-f53590f4"]]),Gt=m({__name:"DemoCollapse",props:{dark:{type:Boolean}},setup(r){const a=v([]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ve),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),items:[{key:"a",title:"支持平台",content:"Vue 3、H5、微信小程序"}]},null,8,["modelValue"])],2))}}),Ot=k(Gt,[["__scopeId","data-v-e67f3a22"]]),Jt=m({__name:"DemoProgress",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Pe),{label:"完成进度",value:75,threshold:70})],2))}}),Qt=k(Jt,[["__scopeId","data-v-a3828262"]]),Xt=m({__name:"DemoVirtualList",props:{dark:{type:Boolean}},setup(r){const a=Array.from({length:1e3},(l,s)=>({key:String(s),label:"项目 "+(s+1)}));return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Be),{items:n(a),height:176},null,8,["items"])],2))}}),Zt=k(Xt,[["__scopeId","data-v-f078f187"]]),Wt=m({__name:"DemoImage",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Se),{src:"",alt:"项目封面",ratio:2})],2))}}),er=k(Wt,[["__scopeId","data-v-9ff6bc47"]]),ar=m({__name:"DemoNotification",props:{dark:{type:Boolean}},setup(r){const a=v([{key:"done",title:"保存完成",message:"草稿已保留",duration:5e3}]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[y("span",null,"通知队列 · "+g(a.value.length),1),d(n(Ie),{items:a.value,onClose:s[0]||(s[0]=e=>a.value=a.value.filter(o=>o.key!==e))},null,8,["items"])],2))}}),tr=k(ar,[["__scopeId","data-v-0c935579"]]),rr=m({__name:"DemoDrawer",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{label:"打开抽屉",onClick:s[0]||(s[0]=e=>a.value=!0)}),d(n(Te),{title:"筛选项目",modelValue:a.value,"onUpdate:modelValue":s[1]||(s[1]=e=>a.value=e)},{default:_(()=>[...s[2]||(s[2]=[h("请选择负责人",-1)])]),_:1},8,["modelValue"])],2))}}),sr=k(rr,[["__scopeId","data-v-6b199b19"]]),lr=m({__name:"DemoPopconfirm",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(we),{label:"删除草稿",message:"确认删除？",danger:"",onConfirmed:s[0]||(s[0]=e=>a.value=!0)})],2))}}),or=k(lr,[["__scopeId","data-v-179f9cc7"]]),nr=m({__name:"DemoAlert",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(je),{title:"同步提醒",message:"离线时只保留本地草稿。",closable:""})],2))}}),dr=k(nr,[["__scopeId","data-v-7a77a4a5"]]),ir=m({__name:"DemoResult",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ce),{title:"无法读取",status:"error",action:"重试",onAction:s[0]||(s[0]=e=>a.value++)}),y("span",null,"尝试 "+g(a.value)+" 次",1),d(n(w),{gap:4})],2))}}),ur=k(ir,[["__scopeId","data-v-47621c2e"]]),pr=m({__name:"DemoTooltip",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ue),{label:"保留时长",content:"默认保留最近七天的操作记录。"})],2))}}),cr=k(pr,[["__scopeId","data-v-ae39daa2"]]),mr=m({__name:"DemoPopover",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Re),{label:"查看详情"},{default:_(()=>[...l[0]||(l[0]=[h("本周计划完成三次交付。",-1)])]),_:1})],2))}}),kr=k(mr,[["__scopeId","data-v-a4998a09"]]),yr=m({__name:"DemoTour",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{label:"开始引导",onClick:s[0]||(s[0]=e=>a.value=!0)}),d(n(Le),{modelValue:a.value,"onUpdate:modelValue":s[1]||(s[1]=e=>a.value=e),steps:[{title:"创建项目",message:"填写名称"},{title:"完成",message:"保存草稿"}]},null,8,["modelValue"])],2))}}),vr=k(yr,[["__scopeId","data-v-75534420"]]),fr=m({__name:"DemoMenu",props:{dark:{type:Boolean}},setup(r){const a=[{key:"a",label:"项目"},{key:"b",label:"成员"}],l=v("a");return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ae),{modelValue:l.value,"onUpdate:modelValue":e[0]||(e[0]=o=>l.value=o),items:a},null,8,["modelValue"])],2))}}),gr=k(fr,[["__scopeId","data-v-e194e3a8"]]),br=m({__name:"DemoTabs",props:{dark:{type:Boolean}},setup(r){const a=[{key:"a",label:"项目"},{key:"b",label:"成员"}],l=v("a");return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ze),{id:"sample",modelValue:l.value,"onUpdate:modelValue":e[0]||(e[0]=o=>l.value=o),items:a,keep:""},null,8,["modelValue"])],2))}}),xr=k(br,[["__scopeId","data-v-d3bb2758"]]),_r=m({__name:"DemoBreadcrumb",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Fe),{items:["首页","项目","成员","详情"],max:3,onSelect:s[0]||(s[0]=e=>a.value=e)})],2))}}),hr=k(_r,[["__scopeId","data-v-24e4a9ed"]]),qr=m({__name:"DemoSteps",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ne),{items:["填写","确认","完成"],current:1})],2))}}),Hr=k(qr,[["__scopeId","data-v-c6594a82"]]),$r=m({__name:"DemoAnchor",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Me),{items:[{id:"overview",label:"概览"}]}),l[0]||(l[0]=y("div",{id:"overview"},"项目概览",-1)),d(n(w),{gap:4})],2))}}),Dr=k($r,[["__scopeId","data-v-980baaa4"]]),Vr=m({__name:"DemoDropdown",props:{dark:{type:Boolean}},setup(r){const a=[{key:"a",label:"项目"},{key:"b",label:"成员"}],l=v("");return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ee),{label:"选择页面",items:a,onSelect:e[0]||(e[0]=o=>l.value=o)})],2))}}),Pr=k(Vr,[["__scopeId","data-v-b2ba1764"]]),Br=m({__name:"DemoBackTop",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[l[0]||(l[0]=y("span",null,"滚动后点击右下角按钮",-1)),d(n(Ye),{threshold:0,instant:""})],2))}}),Sr=k(Br,[["__scopeId","data-v-77543047"]]),Ir=m({__name:"DemoPageHeader",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ke),{title:"项目管理",description:"本周交付",back:"",onBack:s[0]||(s[0]=e=>a.value++)})],2))}}),Tr=k(Ir,[["__scopeId","data-v-fd773721"]]),wr=m({__name:"DemoCascader",props:{dark:{type:Boolean}},setup(r){const a=[{key:"east",label:"华东",children:[{key:"sh",label:"上海"}]}],l=v([]);return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ge),{modelValue:l.value,"onUpdate:modelValue":e[0]||(e[0]=o=>l.value=o),nodes:a,label:"地区"},null,8,["modelValue"])],2))}}),jr=k(wr,[["__scopeId","data-v-6775a1f6"]]),Cr=m({__name:"DemoTreeSelect",props:{dark:{type:Boolean}},setup(r){const a=[{key:"east",label:"华东",children:[{key:"sh",label:"上海"}]}],l=v([]);return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Oe),{modelValue:l.value,"onUpdate:modelValue":e[0]||(e[0]=o=>l.value=o),nodes:a,multiple:"",label:"范围"},null,8,["modelValue"])],2))}}),Ur=k(Cr,[["__scopeId","data-v-89d6b4c0"]]),Rr=m({__name:"DemoSearchSelect",props:{dark:{type:Boolean}},setup(r){const a=v(""),l=async s=>["长沙","上海","北京"].filter(e=>e.includes(s));return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Je),{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=o=>a.value=o),search:l,label:"城市"},null,8,["modelValue"])],2))}}),Lr=k(Rr,[["__scopeId","data-v-ef55c994"]]),Ar=m({__name:"DemoDynamicForm",props:{dark:{type:Boolean}},setup(r){const a=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],l=v({});return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Qe),{modelValue:l.value,"onUpdate:modelValue":e[0]||(e[0]=o=>l.value=o),fields:a,"show-errors":""},null,8,["modelValue"])],2))}}),zr=k(Ar,[["__scopeId","data-v-b97e5e3d"]]),Fr=m({__name:"DemoTransfer",props:{dark:{type:Boolean}},setup(r){const a=v(["设计"]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Xe),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),items:["设计","研发","测试"]},null,8,["modelValue"])],2))}}),Nr=k(Fr,[["__scopeId","data-v-83209846"]]),Mr=m({__name:"DemoProTable",props:{dark:{type:Boolean}},setup(r){const a=async({query:l})=>{const s=[{id:"a",name:"周报"}].filter(e=>e.name.includes(l));return{rows:s,total:s.length}};return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(Ze),{label:"项目",columns:[{key:"name",label:"项目名称"}],request:a})],2))}}),Er=k(Mr,[["__scopeId","data-v-71a7c655"]]),Yr=m({__name:"DemoProForm",props:{dark:{type:Boolean}},setup(r){const a=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}];let l={name:"周报"};const s=async()=>({...l}),e=async o=>{l={...o}};return(o,b)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(We),{fields:a,read:s,save:e})],2))}}),Kr=k(Yr,[["__scopeId","data-v-b93ec324"]]),Gr=m({__name:"DemoUpload",props:{dark:{type:Boolean}},setup(r){const a=async()=>[{name:"模拟文件.txt",size:12,type:"text/plain"}],l=async()=>{throw new Error("演示失败")};return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ea),{choose:a,request:l,"max-size":1024})],2))}}),Or=k(Gr,[["__scopeId","data-v-0257707e"]]),Jr=m({__name:"DemoAuth",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(aa),{grants:["read"],requires:["edit"]},{fallback:_(()=>[...l[0]||(l[0]=[h("仅可查看",-1)])]),default:_(()=>[l[1]||(l[1]=y("span",null,"编辑",-1))]),_:1})],2))}}),Qr=k(Jr,[["__scopeId","data-v-de776780"]]),Xr=m({__name:"DemoSearchForm",props:{dark:{type:Boolean}},setup(r){const a=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],l=v({});return(s,e)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ta),{fields:a,onSearch:e[0]||(e[0]=o=>l.value=o)})],2))}}),Zr=k(Xr,[["__scopeId","data-v-aac4d674"]]),Wr=m({__name:"DemoTabBar",props:{dark:{type:Boolean}},setup(r){const a=v("a");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ra),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),inline:"",items:[{key:"a",label:"首页"},{key:"b",label:"消息",badge:3},{key:"c",label:"我的"}]},null,8,["modelValue"])],2))}}),es=k(Wr,[["__scopeId","data-v-1ef26d3f"]]),as=m({__name:"DemoActionSheet",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(D),{label:"展开操作",onClick:s[0]||(s[0]=e=>a.value=!0)}),d(n(sa),{modelValue:a.value,"onUpdate:modelValue":s[1]||(s[1]=e=>a.value=e),title:"项目操作",items:[{label:"分享"},{label:"删除",danger:!0}]},null,8,["modelValue"])],2))}}),ts=k(as,[["__scopeId","data-v-72bb4fbe"]]),rs=m({__name:"DemoSwiper",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(la),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),items:["春季计划","夏季计划","秋季计划"],loop:""},null,8,["modelValue"])],2))}}),ss=k(rs,[["__scopeId","data-v-e65cfa7c"]]),ls=m({__name:"DemoPullRefresh",props:{dark:{type:Boolean}},setup(r){const a=async()=>{await new Promise(l=>setTimeout(l,300))};return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(oa),{refresh:a})],2))}}),os=k(ls,[["__scopeId","data-v-b115fadf"]]),ns=m({__name:"DemoSwipeCell",props:{dark:{type:Boolean}},setup(r){const a=v("");return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(na),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),"item-key":"a",left:"归档",right:"删除",danger:""},{default:_(()=>[...s[1]||(s[1]=[h("收件箱",-1)])]),_:1},8,["modelValue"])],2))}}),ds=k(ns,[["__scopeId","data-v-011ebc42"]]),is=m({__name:"DemoNavBar",props:{dark:{type:Boolean}},setup(r){const a=v(0);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(da),{title:"项目",back:"",onBack:s[0]||(s[0]=e=>a.value++)})],2))}}),us=k(is,[["__scopeId","data-v-b619397f"]]),ps=m({__name:"DemoNoticeBar",props:{dark:{type:Boolean}},setup(r){return(a,l)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ia),{message:"周五下午进行版本演示，请提前准备。",scroll:"",closable:""})],2))}}),cs=k(ps,[["__scopeId","data-v-48977bf3"]]),ms=m({__name:"DemoLoadMore",props:{dark:{type:Boolean}},setup(r){const a=v(!1);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(ua),{status:a.value?"end":"ready",onLoad:s[0]||(s[0]=e=>a.value=!0)},null,8,["status"])],2))}}),ks=k(ms,[["__scopeId","data-v-7845775d"]]),ys=m({__name:"DemoPicker",props:{dark:{type:Boolean}},setup(r){const a=v(["上午","整点"]);return(l,s)=>(t(),i("div",{class:u(["hx-root demo-stack",{"hx-dark":r.dark}])},[d(n(pa),{modelValue:a.value,"onUpdate:modelValue":s[0]||(s[0]=e=>a.value=e),label:"时段",columns:[[{label:"上午"},{label:"下午"}],[{label:"整点"},{label:"半点"}]]},null,8,["modelValue"])],2))}}),vs=k(ys,[["__scopeId","data-v-4d1ce096"]]),fs={class:"cat-shell"},gs={class:"cat-header"},bs={class:"cat-layout"},xs={class:"cat-nav hx-card"},_s={class:"hx-line"},hs={class:"hx-muted"},qs=["aria-expanded"],Hs={key:0,class:"cat-missing"},$s={class:"cat-section"},Ds=["aria-pressed","onClick"],Vs={class:"cat-en"},Ps={class:"cat-main"},Bs={class:"cat-title"},Ss={class:"cat-name"},Is={class:"hx-card cat-live"},Ts={class:"hx-card cat-reference"},ws={class:"cat-tabs"},js=["aria-pressed"],Cs=["aria-pressed"],Us=["disabled"],Rs={key:0},Ls={key:0,class:"cat-message",role:"status"},As={class:"cat-code","user-select":"",selectable:""},zs={key:1,class:"cat-contract"},Fs={class:"cat-key"},Ns={class:"cat-type"},Ms={class:"hx-muted"},Es={key:0,class:"hx-muted"},Ys={class:"cat-key"},Ks={class:"cat-type"},Gs={class:"hx-card cat-tips"},Qs=m({__name:"Catalog",setup(r){function a(){location.hash="/"}function l(){window.scrollTo(0,0)}async function s(H){await navigator.clipboard.writeText(H)}const e=v(0),o=v(!1),b=v(!1),$=v(""),P=v(!1),S=v(!1),B=v(""),q=Y(()=>C[e.value]),R=C.map(({title:H,name:f,group:x},V)=>({title:H,name:f,group:x,index:V})),L=Y(()=>{const H=$.value.trim().toLowerCase();return[...new Set(R.map(f=>f.group))].map(f=>({title:f,items:R.filter(x=>x.group===f&&(x.name+x.title+x.group).toLowerCase().includes(H))})).filter(f=>f.items.length)});function G(H){l(),e.value=H,P.value=!1,B.value=""}async function O(){if(S.value)return;const H=e.value;S.value=!0;try{await s(q.value.code),H===e.value&&(B.value="示例代码已复制")}catch{H===e.value&&(B.value="复制失败，请长按或选中下方代码手动复制")}finally{S.value=!1}}return(H,f)=>(t(),i("div",{class:u(["hx-root catalog",{"hn-dark":o.value,"hx-dark":o.value}])},[y("div",fs,[y("div",gs,[y("button",{class:"hx-btn cat-back",onClick:a},"返回项目"),f[6]||(f[6]=y("span",{class:"cat-brand"},"Vuno JS",-1)),y("button",{class:"hx-btn cat-theme",onClick:f[0]||(f[0]=x=>o.value=!o.value)},g(o.value?"浅色模式":"深色模式"),1)]),y("div",bs,[y("div",xs,[y("div",_s,[f[7]||(f[7]=y("span",{class:"hx-heading"},"组件中心",-1)),y("span",hs,g(n(C).length)+" 个组件",1)]),y("button",{class:"hx-btn cat-menu","aria-expanded":P.value,onClick:f[1]||(f[1]=x=>P.value=!P.value)},[h(g(P.value?"收起目录":"切换组件"),1),f[8]||(f[8]=y("span",{class:"hx-chevron","aria-hidden":"true"},null,-1))],8,qs),y("div",{class:u(["cat-directory",{"cat-show":P.value}])},[ca(y("input",{class:"cat-search hx-control","onUpdate:modelValue":f[2]||(f[2]=x=>$.value=x),placeholder:"搜索组件名称","aria-label":"搜索组件名称"},null,512),[[ma,$.value]]),L.value.length?p("v-if",!0):(t(),i("div",Hs,[f[9]||(f[9]=h("没有匹配的组件",-1)),y("button",{class:"hx-btn cat-reset",onClick:f[3]||(f[3]=x=>$.value="")}," 清空搜索 ")])),(t(!0),i(I,null,T(L.value,x=>(t(),i("div",{key:x.title},[y("div",$s,g(x.title),1),(t(!0),i(I,null,T(x.items,V=>(t(),i("button",{key:V.name,class:u(["hx-btn cat-item",{"cat-current":V.index===e.value}]),"aria-pressed":V.index===e.value,onClick:Os=>G(V.index)},[y("span",null,g(V.title),1),y("span",Vs,g(V.name.slice(2)),1)],10,Ds))),128))]))),128))],2)]),y("div",Ps,[y("div",Bs,[y("span",null,g(q.value.title),1),y("span",Ss,g(q.value.name),1)]),y("div",Is,[f[10]||(f[10]=y("div",{class:"cat-kicker"},"交互演示",-1)),e.value===0?(t(),c(ya,{key:0,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===1?(t(),c(fa,{key:1,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===2?(t(),c(ba,{key:2,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===3?(t(),c(_a,{key:3,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===4?(t(),c(qa,{key:4,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===5?(t(),c($a,{key:5,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===6?(t(),c(Va,{key:6,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===7?(t(),c(Ba,{key:7,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===8?(t(),c(Ia,{key:8,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===9?(t(),c(wa,{key:9,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===10?(t(),c(Ca,{key:10,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===11?(t(),c(Ra,{key:11,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===12?(t(),c(Aa,{key:12,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===13?(t(),c(Fa,{key:13,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===14?(t(),c(Ma,{key:14,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===15?(t(),c(Ya,{key:15,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===16?(t(),c(Oa,{key:16,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===17?(t(),c(Qa,{key:17,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===18?(t(),c(Za,{key:18,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===19?(t(),c(et,{key:19,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===20?(t(),c(tt,{key:20,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===21?(t(),c(st,{key:21,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===22?(t(),c(ot,{key:22,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===23?(t(),c(dt,{key:23,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===24?(t(),c(ut,{key:24,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===25?(t(),c(ct,{key:25,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===26?(t(),c(kt,{key:26,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===27?(t(),c(vt,{key:27,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===28?(t(),c(gt,{key:28,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===29?(t(),c(xt,{key:29,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===30?(t(),c(ht,{key:30,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===31?(t(),c(Ht,{key:31,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===32?(t(),c(Dt,{key:32,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===33?(t(),c(Pt,{key:33,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===34?(t(),c(St,{key:34,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===35?(t(),c(Tt,{key:35,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===36?(t(),c(jt,{key:36,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===37?(t(),c(Ut,{key:37,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===38?(t(),c(Lt,{key:38,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===39?(t(),c(zt,{key:39,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===40?(t(),c(Nt,{key:40,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===41?(t(),c(Et,{key:41,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===42?(t(),c(Kt,{key:42,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===43?(t(),c(Ot,{key:43,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===44?(t(),c(Qt,{key:44,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===45?(t(),c(Zt,{key:45,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===46?(t(),c(er,{key:46,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===47?(t(),c(tr,{key:47,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===48?(t(),c(sr,{key:48,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===49?(t(),c(or,{key:49,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===50?(t(),c(dr,{key:50,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===51?(t(),c(ur,{key:51,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===52?(t(),c(cr,{key:52,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===53?(t(),c(kr,{key:53,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===54?(t(),c(vr,{key:54,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===55?(t(),c(gr,{key:55,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===56?(t(),c(xr,{key:56,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===57?(t(),c(hr,{key:57,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===58?(t(),c(Hr,{key:58,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===59?(t(),c(Dr,{key:59,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===60?(t(),c(Pr,{key:60,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===61?(t(),c(Sr,{key:61,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===62?(t(),c(Tr,{key:62,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===63?(t(),c(jr,{key:63,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===64?(t(),c(Ur,{key:64,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===65?(t(),c(Lr,{key:65,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===66?(t(),c(zr,{key:66,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===67?(t(),c(Nr,{key:67,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===68?(t(),c(Er,{key:68,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===69?(t(),c(Kr,{key:69,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===70?(t(),c(Or,{key:70,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===71?(t(),c(Qr,{key:71,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===72?(t(),c(Zr,{key:72,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===73?(t(),c(es,{key:73,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===74?(t(),c(ts,{key:74,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===75?(t(),c(ss,{key:75,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===76?(t(),c(os,{key:76,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===77?(t(),c(ds,{key:77,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===78?(t(),c(us,{key:78,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===79?(t(),c(cs,{key:79,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===80?(t(),c(ks,{key:80,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0),e.value===81?(t(),c(vs,{key:81,dark:o.value,class:"catalog-sample"},null,8,["dark"])):p("v-if",!0)]),y("div",Ts,[y("div",ws,[y("button",{class:u(["hx-btn cat-source",{"cat-current":!b.value}]),"aria-pressed":!b.value,onClick:f[4]||(f[4]=x=>b.value=!1)}," 示例代码 ",10,js),y("button",{class:u(["hx-btn cat-api",{"cat-current":b.value}]),"aria-pressed":b.value,onClick:f[5]||(f[5]=x=>b.value=!0)}," 接口说明 ",10,Cs),b.value?p("v-if",!0):(t(),i("button",{key:0,class:"hx-btn hx-primary cat-copy",disabled:S.value,onClick:O}," 复制代码 ",8,Us))]),b.value?(t(),i("div",zs,[f[12]||(f[12]=y("div",{class:"cat-subhead"},"属性",-1)),(t(!0),i(I,null,T(q.value.props,x=>(t(),i("div",{class:"cat-row",key:x.key},[y("span",Fs,g(x.key),1),y("span",Ns,g(x.type),1),y("span",Ms,g(x.required?"必填":"可选"),1)]))),128)),f[13]||(f[13]=y("div",{class:"cat-subhead"},"事件",-1)),q.value.events.length?p("v-if",!0):(t(),i("span",Es,"无自定义事件")),(t(!0),i(I,null,T(q.value.events,x=>(t(),i("div",{class:"cat-row",key:x.key},[y("span",Ys,g(x.key),1),y("span",Ks,g(x.type==="[]"?"无参数":x.type),1)]))),128)),f[14]||(f[14]=y("div",{class:"cat-subhead"},"插槽",-1)),y("span",null,g(q.value.slots.length?q.value.slots.join("、"):"无插槽"),1)])):(t(),i("div",Rs,[f[11]||(f[11]=y("div",{class:"cat-note"},"先在应用入口引入 @vunojs/vue/style.css",-1)),B.value?(t(),i("div",Ls,g(B.value),1)):p("v-if",!0),y("span",As,g(q.value.code),1)]))]),y("div",Gs,[f[15]||(f[15]=y("div",{class:"cat-subhead"},"平台说明",-1)),y("div",null,g(q.value.platform),1),f[16]||(f[16]=y("div",{class:"cat-subhead"},"常见错误",-1)),y("div",null,g(q.value.error),1)])])])])],2))}});export{Qs as default};
