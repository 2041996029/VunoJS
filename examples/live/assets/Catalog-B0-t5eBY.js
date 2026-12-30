import{d as y,o as s,a as u,x as m,e as i,u as n,k as V,b as d,t as f,r as p,R as M,A as se,H as G,a1 as K,a8 as le,P as ue,T as R,f as $,ab as pe,g as P,D as ce,a2 as me,s as c,E as ke,ac as ye,O as ve,B as fe,q as k,a5 as Y,a7 as be,h,ad as I,ae as W,af as J,ag as L,ah as ge,ai as xe,aj as he,ak as _e,_ as qe,l as He,al as $e,C as Ve,Y as we,am as De,an as X,y as oe,ao as Se,ap as Pe,aq as Be,ar as Ie,S as Ce,as as Te,j as je,at as Re,X as Le,M as Me,Q as ze,au as Ue,N as Z,av as Ee,aw as Q,ax as Ae,ay as Ne,V as Fe,az as Oe,L as Ge,aA as Ke,aB as Ye,aC as We,aD as Je,i as Xe,aE as ee,p as Ze,W as Qe,aF as ea,K as aa,aG as ta,m as ra,Z as sa,aH as la,aI as oa,aJ as na,aK as ia,aL as da,aM as ua,aN as pa,aO as ca,aP as ma,U as ka,aQ as ya,aR as va,aS as fa,aT as ba,aU as ga,aV as xa,aW as ha,aX as _a,aY as qa,aZ as Ha,a_ as $a,a$ as ae,b0 as Va,b1 as wa,b2 as Da,b3 as Sa,b4 as Pa,b5 as Ba,b6 as Ia,b7 as Ca,b8 as Ta,b9 as ja,ba as Ra,bb as La,bc as Ma,bd as za,be as Ua,bf as Ea,bg as Aa,bh as Na,bi as Fa,bj as Oa,bk as Ga,bl as Ka,bm as Ya,bn as Wa,bo as Ja,bp as Xa,bq as Za,br as Qa,bs as et,bt as C,bu as z,bv as U,bw as E,bx as te,by as at,bz as tt,$ as rt,a0 as st,F as T,v as j,c as re}from"./index-NFKmQh-t.js";const A=[{name:"HnButton",title:"按钮",group:"基础",platform:'Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click；variant="copy" 只负责复制反馈动效，copied 由宿主在剪贴板成功后设置。',error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁；复制失败时不要提前传入 copied。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"},{key:"variant",required:!1,type:'"copy"'},{key:"copied",required:!1,type:"boolean"},{key:"copiedLabel",required:!1,type:"string"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnTag",title:"状态标签",group:"基础",platform:"微信与浏览器共用主题色，状态需要同时提供文字。",error:"只用颜色区分状态会丢失语义，应传入明确的 label。",props:[{key:"label",required:!1,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'},{key:"tone",required:!1,type:"TagTone"},{key:"dot",required:!1,type:"boolean"},{key:"size",required:!1,type:'"sm" | "md"'},{key:"icon",required:!1,type:"IconName"}],events:[],slots:["default"],methods:[],code:`<template>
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
</style>`},{name:"HnInput",title:"输入框",group:"表单",platform:"浏览器和微信输入事件结构不同，v-model 统一返回字符串；提交边界（失焦 / 确认）会先同步 H5 当前文本。",error:"空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"limit",required:!1,type:"number"},{key:"type",required:!1,type:"InputType"},{key:"name",required:!1,type:"string"},{key:"id",required:!1,type:"string"},{key:"autocomplete",required:!1,type:"string"},{key:"inputmode",required:!1,type:"InputMode"},{key:"autofocus",required:!1,type:"boolean"},{key:"readonly",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnSelect",title:"下拉选择",group:"表单",platform:"宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。类型契约：经包根入口（Vue 工程从 @vunojs-ui/vue 导入；uni 工程整包导入 @vunojs-ui/uni 时同样经 index.ts/contracts.ts 收窄）时，multiple 与 modelValue 按判别联合收窄（multiple: true 要求 string[]，单选要求 string），错配值会被严格类型检查拒绝；uni 端直接引用单组件 @vunojs-ui/uni/HnSelect.vue 时 props 声明为 string | string[]，不按 multiple 判别，错配不会在编译期报错，需要在调用方或封装层自行约束。",error:"公开类型按 multiple 判别 modelValue 与 update 负载：单选用字符串，多选用字符串数组，点选立即回写。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | string[] | number | boolean | SelectValue[]"},{key:"multiple",required:!1,type:"boolean"},{key:"options",required:!0,type:"(string | SelectOption)[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"searchable",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"},{key:"clearable",required:!1,type:"boolean"},{key:"clearLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[] | number | boolean | SelectValue[]]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnDatePicker",title:"日期选择器",group:"表单",platform:"各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。类型契约：经包根入口（Vue 工程从 @vunojs-ui/vue 导入；uni 工程整包导入 @vunojs-ui/uni 时同样经 index.ts/contracts.ts 收窄）时，range 与 modelValue 按判别联合收窄（range: true 要求 string[]，单日要求 string），错配值会被严格类型检查拒绝；uni 端直接引用单组件 @vunojs-ui/uni/HnDatePicker.vue 时 props 声明为 string | string[]，不按 range 判别，错配不会在编译期报错，需要在调用方或封装层自行约束。",error:"min 晚于 max 会禁用选择。公开类型按 range 判别：单日用字符串，范围用字符串数组。",props:[{key:"modelValue",required:!0,type:"string | string[]"},{key:"label",required:!0,type:"string"},{key:"range",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"presets",required:!1,type:"DatePreset[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"},{key:"preset",required:!0,type:"[preset: DatePreset]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnRadio",title:"单选",group:"表单",platform:"浏览器支持键盘聚焦后激活，微信通过点击切换。",error:"重复选项无法区分，options 中每个字符串应唯一。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | number | boolean"},{key:"options",required:!0,type:"(string | RadioOption)[]"},{key:"disabledOptions",required:!1,type:"RadioValue[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | number | boolean]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnCheckbox",title:"多选",group:"表单",platform:"浏览器和微信都以字符串数组保存选择，不依赖原生表单序列化。",error:"用逗号拼接的字符串不能代替数组。无选择时传空数组。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean | string[] | ChoiceValue[]"},{key:"options",required:!1,type:"(string | CheckOption)[]"},{key:"disabledOptions",required:!1,type:"ChoiceValue[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"mode",required:!1,type:'"group" | "single"'},{key:"indeterminate",required:!1,type:"boolean"},{key:"checkAll",required:!1,type:"boolean"},{key:"checkAllLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean | ChoiceValue[]]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnDialog",title:"确认对话框",group:"反馈",platform:"浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩；locked 且无交互子项时焦点落在面板，确认/取消同轮互斥。",error:"仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked；异步提交由业务配合。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"customActions",required:!1,type:"boolean"},{key:"locked",required:!1,type:"boolean"},{key:"size",required:!1,type:"DialogSize"},{key:"showClose",required:!1,type:"boolean"},{key:"closeOnBackdrop",required:!1,type:"boolean"},{key:"closeOnEsc",required:!1,type:"boolean"},{key:"beforeClose",required:!1,type:"(action: CloseAction) => boolean | Promise<boolean>"},{key:"confirming",required:!1,type:"boolean"},{key:"confirmLabel",required:!1,type:"string"},{key:"cancelLabel",required:!1,type:"string"},{key:"busyLabel",required:!1,type:"string"},{key:"closeLabel",required:!1,type:"string"},{key:"error",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"confirm",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"}],slots:["default","footer"],methods:[],code:`<template>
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
</style>`},{name:"HnToast",title:"轻提示",group:"反馈",platform:"浏览器和微信均在页面内显示，不依赖系统提示框。",error:"duration 为 0 时不会自动关闭，需要主动清空消息。",props:[{key:"modelValue",required:!0,type:"string"},{key:"kind",required:!1,type:"ToastKind"},{key:"duration",required:!1,type:"number"},{key:"position",required:!1,type:"ToastPosition"},{key:"actionLabel",required:!1,type:"string"},{key:"offset",required:!1,type:"number"},{key:"queue",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"},{key:"action",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnTable",title:"数据表格",group:"列表",platform:"760px 起使用表格，小屏使用卡片。cell 插槽可格式化单元格（金额以字符串传入，0 值也由宿主显式格式化），actions 插槽可自行处理行操作或调用 select(row) 触发 select 事件；未传插槽时保留默认文本与「查看详情」按钮。选择与行操作相互独立。",error:"以页内下标当作 id 会造成跨页误选，每条记录需要稳定的唯一字符串；自定义 actions 时如需复用 select 事件，请调用 select(row)，并保留含可见文字的可访问名。",props:[{key:"selectable",required:!1,type:"boolean"},{key:"checkedIds",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"TableColumn[]"},{key:"rows",required:!0,type:"TableRow[]"},{key:"rowKey",required:!1,type:"string"},{key:"showActions",required:!1,type:"boolean"},{key:"actionsLabel",required:!1,type:"string"},{key:"clickableRows",required:!1,type:"boolean"},{key:"activeKey",required:!1,type:"string | null"},{key:"selectedKey",required:!1,type:"string | null"},{key:"loading",required:!1,type:"boolean"},{key:"error",required:!1,type:"boolean | string"},{key:"loadingText",required:!1,type:"string"},{key:"emptyText",required:!1,type:"string"},{key:"errorText",required:!1,type:"string"},{key:"retryLabel",required:!1,type:"string"},{key:"dense",required:!1,type:"boolean"},{key:"height",required:!1,type:"number | string"},{key:"maxHeight",required:!1,type:"number | string"},{key:"stickyHeader",required:!1,type:"boolean"},{key:"responsive",required:!1,type:'"stack" | "scroll"'}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"update:checkedIds",required:!0,type:"[ids: string[]]"},{key:"rowClick",required:!0,type:"[row: TableRow, key: string]"},{key:"update:activeKey",required:!0,type:"[key: string]"},{key:"update:selectedKey",required:!0,type:"[key: string]"},{key:"sort",required:!0,type:"[sort: TableSort]"},{key:"retry",required:!0,type:"[]"}],slots:["cell","actions"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTable label="订单列表" :columns="columns" :rows="rows" selectable v-model:checked-ids="ids" @select="current = $event">
      <template #cell="{ row, column, value }">
        <span v-if="column.key === 'amount'">{{ formatAmount(value) }}</span>
        <span v-else>{{ value }}</span>
      </template>
      <template #actions="{ row, select }">
        <button class="hx-link" :aria-label="'查看详情：' + row.name + '（' + row.id + '）'" @click="select(row)">查看详情</button>
        <button class="hx-link" :aria-label="'复制编号：' + row.name + '（' + row.id + '）'" @click="copied = String(row.id ?? '')">复制编号</button>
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
function formatAmount(value: unknown) { return "¥" + Number(value).toFixed(2) }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPagination",title:"分页",group:"列表",platform:"各端从第 1 页开始，窄屏分页控件会折行。",error:"total 要传总记录数，传当前页条数会导致下一页不可用。",props:[{key:"modelValue",required:!1,type:"number"},{key:"total",required:!1,type:"number"},{key:"pageSize",required:!1,type:"number"},{key:"sizes",required:!1,type:"number[]"},{key:"disabled",required:!1,type:"boolean"},{key:"mode",required:!1,type:'"paged" | "cursor"'},{key:"hasMore",required:!1,type:"boolean"},{key:"hasPrevious",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"},{key:"previousLabel",required:!1,type:"string"},{key:"nextLabel",required:!1,type:"string"},{key:"loadingLabel",required:!1,type:"string"},{key:"statusText",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[page: number]"},{key:"update:pageSize",required:!0,type:"[size: number]"},{key:"prev",required:!0,type:"[]"},{key:"next",required:!0,type:"[]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnEmpty",title:"空态与重试",group:"列表",platform:"浏览器和微信都由父级监听 action 处理重试，此处模拟成功后的空列表。",error:"只设置 action 文案不会发起请求。加载失败和暂无数据应分别展示。",props:[{key:"label",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"action",required:!1,type:"string"},{key:"secondaryAction",required:!1,type:"string"},{key:"error",required:!1,type:"boolean"},{key:"icon",required:!1,type:"IconName"},{key:"compact",required:!1,type:"boolean"}],events:[{key:"action",required:!0,type:"[]"},{key:"secondary",required:!0,type:"[]"}],slots:["icon","description","error","default","action","secondary"],methods:[],code:`<template>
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
</style>`},{name:"HnSkeleton",title:"骨架屏",group:"列表",platform:"浏览器和微信都使用静态占位，默认 3 行，最多 20 行。",error:"加载结束后要切换为真实内容、空态或错误提示，避免一直占位。",props:[{key:"rows",required:!1,type:"number"},{key:"label",required:!1,type:"string"},{key:"title",required:!1,type:"string"},{key:"description",required:!1,type:"string"},{key:"compact",required:!1,type:"boolean"}],events:[],slots:["title","description","default"],methods:[],code:`<template>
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
</style>`},{name:"HnIcon",title:"图标",group:"基础",platform:"图标为 Vuno 自研原创：210 个图标、8 个分组、21 个旧名称别名（共 231 个可用名称）；24×24 视框、2px 圆角描边经 mask 用 currentColor 着色，全部从零绘制，不依赖任何第三方图标库。默认 20px，size 支持 12 至 96px，stroke-width 支持 1 至 3；完整清单见官网 /icons/。",error:"独立传意时提供 label，装饰性图标自动 aria-hidden；未知名称不渲染。图标清单与分组可导入 iconCatalog、iconGroups、iconNames。微信端仅静态编译，mask 运行时着色待真机复核。",props:[{key:"name",required:!0,type:"IconNameInput"},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"},{key:"strokeWidth",required:!1,type:"number"}],events:[],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnSidebar",title:"侧边栏",group:"布局",platform:"默认宽度 240px，窄屏抽屉，浏览器 Esc 关闭抽屉。",error:"需回写 v-model，导航由宿主处理。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!1,type:"string"},{key:"width",required:!1,type:"number"},{key:"showToggle",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"}],slots:["header","default","footer"],methods:[],code:`<template>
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
</style>`},{name:"HnInputNumber",title:"数字输入",group:"表单",platform:"默认步长 1。失焦校验，长按加减连续调整；无效草稿保留上次有效 modelValue，validity 事件与 validate() 暴露草稿状态。",error:"空值请用 null，0 是有效数字；提交前需检查 validity / 调用 validate()，不要把旧 modelValue 当成已提交的草稿。",props:[{key:"modelValue",required:!0,type:"number | null"},{key:"label",required:!0,type:"string"},{key:"step",required:!1,type:"number"},{key:"precision",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | null]"},{key:"validity",required:!0,type:"[valid: boolean]"}],slots:[],methods:[{name:"validate",signature:"validate(): boolean",params:[],returns:"boolean",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"提交前校验草稿并返回是否合法；不改变已提交的 modelValue，但会显示错误并更新 validity。",call:`const number = ref<InstanceType<typeof HnInputNumber>>();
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
</style>`},{name:"HnTextarea",title:"多行输入",group:"表单",platform:"默认不限长度，计数按 UTF-16 单元。微信使用宿主自适应高度。",error:"输入法合成期间不要在父级重写内容。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"limit",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"autoHeight",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[text: string]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnSegmented",title:"分段控制器",group:"表单",platform:"浏览器支持左右键和首尾键，小屏横向滚动。",error:"选项名必须唯一。",props:[{key:"modelValue",required:!0,type:"string | number | boolean"},{key:"options",required:!0,type:"(string | SegOption)[]"},{key:"disabled",required:!1,type:"SegValue[]"},{key:"label",required:!0,type:"string"},{key:"size",required:!1,type:'"sm" | "md"'}],events:[{key:"update:modelValue",required:!0,type:"[item: string | number | boolean]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnDescriptions",title:"描述列表",group:"数据展示",platform:"默认两列，移动端一列。",error:"空值使用占位，0 保留显示。",props:[{key:"items",required:!0,type:"(DescriptionItem | string)[]"},{key:"columns",required:!1,type:"number"},{key:"placeholder",required:!1,type:"string"},{key:"emptyText",required:!1,type:"string"}],events:[],slots:["empty","value"],methods:[],code:`<template>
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
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入；非有限数字显示 —，趋势隐藏。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"},{key:"unit",required:!1,type:"string"},{key:"suffix",required:!1,type:"string"},{key:"prefix",required:!1,type:"string"},{key:"icon",required:!1,type:"IconName"}],events:[],slots:["icon","value","extra","default"],methods:[],code:`<template>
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
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:'支持 circle；不传 value 或非有限数字按忙碌（不确定）显示。variant="tide" 以水位与缓动波纹呈现同一进度值，仍遵守 aria-valuenow 与 threshold。',error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"},{key:"variant",required:!1,type:'"tide"'},{key:"size",required:!1,type:'"sm" | "md"'},{key:"tone",required:!1,type:'"auto" | "accent" | "success" | "warning" | "danger"'}],events:[],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnDrawer",title:"抽屉",group:"反馈",platform:"默认右侧，可用 left 或 bottom。浏览器 Esc 关闭。",error:"请回写开关状态。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"side",required:!1,type:'"left" | "right" | "bottom"'},{key:"size",required:!1,type:"DrawerSize | number"},{key:"width",required:!1,type:"number | string"},{key:"closeLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default","footer"],methods:[],code:`<template>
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
</style>`},{name:"HnPopconfirm",title:"气泡确认",group:"反馈",platform:"确认函数等待 Promise，失败可重试。",error:"危险操作需在服务端复验。",props:[{key:"label",required:!0,type:"string"},{key:"message",required:!1,type:"string"},{key:"danger",required:!1,type:"boolean"},{key:"confirm",required:!1,type:"() => Promise<void> | void"},{key:"title",required:!1,type:"string"},{key:"description",required:!1,type:"string"},{key:"nodes",required:!1,type:"PopconfirmNode[]"},{key:"impact",required:!1,type:"string"},{key:"confirmLabel",required:!1,type:"string"},{key:"cancelLabel",required:!1,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"beforeConfirm",required:!1,type:"() => boolean | Promise<boolean>"},{key:"errorMessage",required:!1,type:"string"}],events:[{key:"confirmed",required:!0,type:"[]"}],slots:["default"],methods:[],code:`<template>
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
</style>`},{name:"HnAlert",title:"提示条",group:"反馈",platform:"默认常驻，closable 可关闭。",error:"错误级别传 error。",props:[{key:"title",required:!1,type:"string"},{key:"message",required:!1,type:"string"},{key:"kind",required:!1,type:'"error" | "success" | "info" | "warning" | "neutral"'},{key:"tone",required:!1,type:"AlertTone"},{key:"hidePrefix",required:!1,type:"boolean"},{key:"prefix",required:!1,type:"string"},{key:"closable",required:!1,type:"boolean"},{key:"compact",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:["title","default","actions"],methods:[],code:`<template>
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
</style>`},{name:"HnResult",title:"结果页",group:"反馈",platform:"宿主处理 action 和 secondary。",error:"状态需要匹配真实结果。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"status",required:!1,type:"ResultStatus"},{key:"action",required:!1,type:"string"},{key:"secondary",required:!1,type:"string"},{key:"details",required:!1,type:"string"},{key:"icon",required:!1,type:"IconName"},{key:"compact",required:!1,type:"boolean"}],events:[{key:"action",required:!0,type:"[]"},{key:"secondary",required:!0,type:"[]"}],slots:["icon","description","details","default","actions"],methods:[],code:`<template>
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
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠；items[].icon 可选，传入 HnIcon 图标名并以 16px 显示。",error:"选中键由宿主控制；collapsed 时只显示首字，不显示图标。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"MenuItem[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"navigate",required:!0,type:"[item: MenuItem]"}],slots:["label"],methods:[],code:`<template>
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
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:'默认仅挂载当前项，keep 保留访问过的内容；modelValue 无匹配项时首项仍可 Tab 聚焦。variant="leaf" 为激活标签提供折页指示，不影响 tab 语义与键盘操作。',error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"TabItem[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"},{key:"variant",required:!1,type:'"leaf"'},{key:"label",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["label","default"],methods:[],code:`<template>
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
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页；items 或 max 变化时恢复折叠。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"Crumb[]"},{key:"max",required:!1,type:"number"},{key:"label",required:!1,type:"string"}],events:[{key:"select",required:!0,type:"[index: number, item: Crumb]"},{key:"navigate",required:!0,type:"[item: CrumbObject, index: number]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnDynamicForm",title:"动态表单",group:"高级表单",platform:"支持文本字段、条件和分组，editable 可上移、移除、触发添加。",error:"动态增删由宿主回写 fields。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"modelValue",required:!0,type:"RecordValues"},{key:"editable",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"readonly",required:!1,type:"boolean"},{key:"showErrors",required:!1,type:"boolean"},{key:"groups",required:!1,type:"FormGroupSpec[]"},{key:"columns",required:!1,type:"number"},{key:"errors",required:!1,type:"Record<string, string>"},{key:"resetKey",required:!1,type:"string | number"}],events:[{key:"update:modelValue",required:!0,type:"[data: RecordValues]"},{key:"update:fields",required:!0,type:"[fields: FieldSpec[]]"},{key:"add",required:!0,type:"[]"}],slots:["field"],methods:[{name:"flush",signature:"flush(): void",params:[],returns:"void",paramsText:"无",platform:"Vue / uni H5 生效；微信小程序无 DOM，为空操作",hint:"H5 提交或查询前调用，读取输入框当前文本并同步进模型；组合输入中的字段跳过。",call:`const form = ref<InstanceType<typeof HnDynamicForm>>();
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
</style>`},{name:"HnProTable",title:"高级表格",group:"高级业务",platform:"默认每页十条，跨页保留选择，查询重置选择；dataSourceKey 或页容量变化清空选择并回到第 1 页，ref.refresh() 刷新当前页。",error:"未传 dataSourceKey 时按 request 引用识别数据源，内联函数会触发重载；示例使用内存数据，批量操作需宿主授权。",props:[{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"ProColumn[]"},{key:"request",required:!0,type:"(params: ProTableParams, cancel: (fn: () => void) => void) => Promise<ProTableResponse>"},{key:"pageSize",required:!1,type:"number"},{key:"dataSourceKey",required:!1,type:"string | number"},{key:"batchDisabled",required:!1,type:"boolean"},{key:"verifyBatch",required:!1,type:"(keys: string[]) => boolean | Promise<boolean>"},{key:"rowKey",required:!1,type:"string"},{key:"mode",required:!1,type:'"paged" | "cursor"'},{key:"cursored",required:!1,type:"boolean"},{key:"searchable",required:!1,type:"boolean"},{key:"hideSearch",required:!1,type:"boolean"},{key:"hideBatch",required:!1,type:"boolean"},{key:"showBatch",required:!1,type:"boolean"},{key:"showActions",required:!1,type:"boolean"},{key:"showPager",required:!1,type:"boolean"},{key:"emptyText",required:!1,type:"string"},{key:"errorText",required:!1,type:"string"},{key:"loadingText",required:!1,type:"string"},{key:"queryLabel",required:!1,type:"string"},{key:"batchLabel",required:!1,type:"string"},{key:"retryLabel",required:!1,type:"string"},{key:"previousLabel",required:!1,type:"string"},{key:"nextLabel",required:!1,type:"string"},{key:"clickableRows",required:!1,type:"boolean"},{key:"activeKey",required:!1,type:"string | null"},{key:"selectedKey",required:!1,type:"string | null"}],events:[{key:"batch",required:!0,type:"[keys: string[]]"},{key:"select",required:!0,type:"[key: string]"},{key:"rowClick",required:!0,type:"[row: ProTableRow, key: string]"},{key:"sort",required:!0,type:"[sort: ProTableSort]"},{key:"update:activeKey",required:!0,type:"[key: string]"},{key:"update:selectedKey",required:!0,type:"[key: string]"}],slots:["filters","actions","toolbar","loading","error","empty","cell","row-actions","pager"],methods:[{name:"refresh",signature:"refresh(): Promise<void>",params:[],returns:"Promise<void>",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"重新请求当前页，不清空页码、筛选和已选；不想重建 dataSourceKey 时使用。返回 Promise，本次加载结束后 resolve。",call:`const table = ref<InstanceType<typeof HnProTable>>();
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
</style>`},{name:"HnProForm",title:"高级表单",group:"高级业务",platform:"读取和保存由宿主提供，保存后回读；显式 recordKey 变化才重载，同键回调替换只作废旧操作并保留草稿（refresh() 主动重读）；未给 recordKey 时回调身份变化仍触发重载。",error:"校验/超时/卸载后旧回调不会再写入；保存/查询前会同步 H5 当前输入文本。已发出的请求仍需宿主幂等与版本校验。模拟数据刷新后丢失。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"read",required:!0,type:"() => Promise<RecordValues>"},{key:"save",required:!0,type:"ProFormSave"},{key:"validate",required:!1,type:"(data: RecordValues) => Promise<ValidationResult> | ValidationResult"},{key:"recordKey",required:!1,type:"string | number"},{key:"groups",required:!1,type:"FormGroupSpec[]"},{key:"columns",required:!1,type:"number"},{key:"serverErrors",required:!1,type:"Record<string, string>"},{key:"submitLabel",required:!1,type:"string"},{key:"savingLabel",required:!1,type:"string"},{key:"resetLabel",required:!1,type:"string"},{key:"loadingLabel",required:!1,type:"string"},{key:"readLabel",required:!1,type:"string"},{key:"cancelLabel",required:!1,type:"string"},{key:"hideReset",required:!1,type:"boolean"},{key:"cancelable",required:!1,type:"boolean"},{key:"showCancel",required:!1,type:"boolean"}],events:[{key:"cancel",required:!0,type:"[]"}],slots:["field","default","summary","actions"],methods:[{name:"refresh",signature:"refresh: () => Promise<void>",params:[],returns:"Promise<void>",paramsText:"无",platform:"Vue / uni H5 / 微信均可用",hint:"主动重读当前记录；显式 recordKey 下只替换回调不会重读，需要重读时调用。返回 Promise，读取结束后 resolve。",call:`const form = ref<InstanceType<typeof HnProForm>>();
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
</style>`},{name:"HnUpload",title:"上传管理",group:"高级业务",platform:"串行队列，默认超时 60 秒，使用本地失败样本演示重试。",error:"未上传真实文件，服务端必须复验权限、类型和大小。",props:[{key:"choose",required:!1,type:"() => Promise<LocalFile[]>"},{key:"request",required:!0,type:"( file: LocalFile, progress: (n: number) => void, cancel: (fn: () => void) => void, ) => Promise<void>"},{key:"accept",required:!1,type:"string[]"},{key:"maxSize",required:!1,type:"number"},{key:"multiple",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"autoSubmit",required:!1,type:"boolean"},{key:"submitLabel",required:!1,type:"string"}],events:[{key:"preview",required:!0,type:"[file: LocalFile]"},{key:"success",required:!0,type:"[file: LocalFile]"},{key:"select",required:!0,type:"[files: LocalFile[]]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnSearchForm",title:"搜索表单",group:"高级业务",platform:"默认显示两个字段，支持自定义序列化；查询/保存边界会读取当前输入，避免 uni H5 的 input 节流丢最后一个字符。",error:"查询由宿主执行；重置清空草稿与查询值，不自动重新查询。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"initial",required:!1,type:"RecordValues"},{key:"limit",required:!1,type:"number"},{key:"serialize",required:!1,type:"FormSerialize"},{key:"groups",required:!1,type:"FormGroupSpec[]"},{key:"columns",required:!1,type:"number"}],events:[{key:"search",required:!0,type:"[data: Record<string, any>]"},{key:"reset",required:!0,type:"[data: Record<string, any>]"}],slots:[],methods:[],code:`<template>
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
</style>`},{name:"HnSparkline",title:"迷你趋势图",group:"数据展示",platform:"纯 computed 几何 + CSS mask（data URI）上色，无 canvas、无原始 svg 标签、无外部请求。tone 映射主题变量：default=accent、success、warning、danger、info=violet；height 20–200，width 40–1200（超宽时收缩到容器内），默认铺满容器。role=img + aria-label 文本摘要（有效点数、最新、最低、最高）。",error:"非有限值（NaN/Infinity）按断点跳过且不参与极值；全部无效或空数组显示“暂无数据”而非 0 线。单点只在对应位置画圆点。未知 tone 回退 default。不画坐标轴/悬停提示，需要刻度与图例时用 HnAreaChart。",props:[{key:"values",required:!0,type:"number[]"},{key:"label",required:!1,type:"string"},{key:"unit",required:!1,type:"string"},{key:"precision",required:!1,type:"number"},{key:"tone",required:!1,type:"SparkTone"},{key:"height",required:!1,type:"number"},{key:"width",required:!1,type:"number"},{key:"showLast",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSparkline label="请求量趋势" :values="traffic" tone="default" :height="44" unit="次/秒" :precision="1" show-last />
    <HnSparkline label="拦截趋势" :values="blocked" tone="danger" :height="44" unit="次" :precision="0" show-last />
    <HnSparkline label="单点数据" :values="[42]" tone="success" :height="44" unit="次" :precision="0" show-last />
    <HnSparkline label="含非有限值" :values="dirty" tone="warning" :height="44" unit="次" :precision="0" show-last />
    <HnSparkline label="空数据" :values="[]" :height="44" />
    <span class="hx-muted">show-last 在图表上方显示最新值；label 同时用于可见说明与 aria-label 摘要；空数据与全无效值显示空态，单点显示圆点。</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSparkline } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const traffic = ref([18.2, 21.4, 19.8, 24.1, 22.6, 27.3, 25.8, 29.4])
const blocked = ref([6, 9, 4, 12, 8, 5, 11, 7])
const dirty = ref([3, NaN, Infinity, 5, 2])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAreaChart",title:"面积趋势图",group:"数据展示",platform:"每个系列一层 CSS mask（面积 + 折线同层，面积 alpha 0.16），颜色按色板取 --hn-accent/violet/success/warning/danger 或宿主传入的 hex/rgb()/hsl()/var(--hn-*)。网格线、y 轴刻度、x 轴标签与图例由 view/text 布局，纯 computed 随容器宽度重绘；y 轴含 0 基线并取 1/2/2.5/5/10 整齐刻度。全零数据绘制 0–1 刻度与贴底折线；单点/孤立点渲染圆点标记；role=img + aria-label 摘要（点数、各系列最新与最高）。",error:"非有限值按断点断开折线、不参与极值；无任何有效点的系列不进入图例；全部无有效值或空数组显示“暂无数据”。ranges 不内建，由宿主切换 series/labels（示例即 1h/24h）。颜色仅接受 hex、rgb()/rgba()/hsl()/hsla() 与 var(--hn-*)，其它（如 url(...)）回退色板。x 轴最多抽稀到 5 个标签，窄屏隐藏奇数位并用省略号截断；不提供 tooltip、缩放或导出。",props:[{key:"series",required:!0,type:"AreaSeries[]"},{key:"labels",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"height",required:!1,type:"number"},{key:"unit",required:!1,type:"string"},{key:"precision",required:!1,type:"number"},{key:"showLegend",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSegmented label="时间范围" v-model="range" :options="['1h', '24h']" />
    <HnAreaChart label="流量与拦截趋势" :series="range === '1h' ? series1h : series24h" :labels="range === '1h' ? labels1h : labels24h" :height="220" unit="次" :precision="0" />
    <HnAreaChart label="全零数据" :series="zeroSeries" :labels="zeroLabels" :height="160" unit="次" :precision="0" />
    <HnAreaChart label="空数据" :series="[]" :height="160" />
    <span class="hx-muted">时间范围由宿主切换（HnSegmented 改变传入的 series/labels）；组件本身无状态、不发起请求。</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSegmented, HnAreaChart } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const range = ref("1h")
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
const zeroSeries = ref([{ name: "流量", values: [0, 0, 0, 0] }])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDonut",title:"环形占比图",group:"数据展示",platform:"conic-gradient 环形（无 SVG/canvas），中心显示总计与单位；颜色由 tone（同一套 --hn-* 映射）、安全自定义色或色板给出。图例为 色块 + 名称 + 计数 + 占比 四列文本，不只靠颜色；窄容器下图例自动换到环下方，390 不溢出。零值分段不进环形、图例弱化；全零显示轨道环；空数组显示空态。role=img + aria-label 汇总总计与每段数值/占比。",error:"负数与非有限 value 按 0 处理；占比最多 1 位小数，极小非零值显示 <0.1%，各段四舍五入后之和可能不是 100%。size 限制在 96–280；总计过长时中心数字省略号截断，完整值仍在摘要。自定义颜色只接受 hex/rgb()/hsl()/var(--hn-*)，其它回退主题色板。",props:[{key:"segments",required:!0,type:"DonutSegment[]"},{key:"label",required:!0,type:"string"},{key:"size",required:!1,type:"number"},{key:"unit",required:!1,type:"string"},{key:"precision",required:!1,type:"number"},{key:"showLegend",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDonut label="处置结果分布" :segments="segments" unit="次" :size="148" />
    <HnDonut label="零值分段" :segments="zeros" unit="次" :precision="0" :size="128" />
    <HnDonut label="空数据" :segments="[]" />
    <span class="hx-muted">图例同时给出计数与占比；零值分段不进环形但在图例中弱化保留（0 / 0%）；全部为零时显示中性轨道环。</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDonut } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const segments = ref<{ label: string; value: number; tone: "success" | "danger" | "warning" | "info" }[]>([
  { label: "放行", value: 8240, tone: "success" },
  { label: "拦截", value: 1860, tone: "danger" },
  { label: "观察", value: 420, tone: "warning" },
  { label: "限流", value: 0, tone: "info" },
])
const zeros = ref<{ label: string; value: number; tone: "success" | "danger" }[]>([
  { label: "放行", value: 0, tone: "success" },
  { label: "拦截", value: 0, tone: "danger" },
])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBarRank",title:"横条排行",group:"数据展示",platform:"横向排行条：排名、名称、标签、数值全部是真实文本，横条仅为视觉辅助（aria-hidden），容器 role=list、行 role=listitem，读屏可逐行获取完整信息。默认按 value 降序（sort=false 保持传入顺序），limit 取前 N 条，show-rank=false 隐藏序号，max 固定比例上限（缺省取当前最大值，全零时按 1 计）。零值保留行、横条为 0 宽并弱化数值；空数组显示空态；长名称折行，390 不溢出。",error:"负数与非有限 value 按 0 处理；max 小于实际最大值时横条封顶 100%。同名条目按原始顺序稳定排列，行键按位置生成，动态增删请传稳定列表或在宿主侧补充 key 约束。横条不支持点击或 tooltip，跳转/筛选由宿主在列表外实现。",props:[{key:"items",required:!0,type:"RankItem[]"},{key:"label",required:!0,type:"string"},{key:"max",required:!1,type:"number"},{key:"unit",required:!1,type:"string"},{key:"precision",required:!1,type:"number"},{key:"showRank",required:!1,type:"boolean"},{key:"limit",required:!1,type:"number"},{key:"sort",required:!1,type:"boolean"}],events:[],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBarRank label="命中规则排行 Top 5" :items="rules" unit="次" :precision="0" :limit="5" />
    <HnBarRank label="完整排行（含零值）" :items="rules" unit="次" :precision="0" />
    <HnBarRank label="空数据" :items="[]" />
    <span class="hx-muted">默认按数值降序；limit 取前 N 条；show-rank 控制序号；零值保留行并弱化；max 可固定比例上限。</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBarRank } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const rules = ref([
  { label: "SQL 注入特征", value: 1280, tag: "自定义" },
  { label: "路径穿越", value: 960, tag: "内置" },
  { label: "CC 频率限制", value: 720, tag: "CC" },
  { label: "恶意 Bot 特征", value: 410, tag: "内置" },
  { label: "敏感文件探测", value: 160, tag: "自定义" },
  { label: "扫描器探测", value: 90, tag: "内置" },
  { label: "待观察规则", value: 0, tag: "自定义" },
])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCodeBlock",title:"代码块",group:"数据展示",platform:"纯文本转义渲染（不使用 v-html），HTML/脚本/模板语法按原文显示；差异模式逐行识别 +（新增）/ -（删除）/ 空格（上下文）前缀，同时显示符号、底色与左侧色条，并给读屏补充「新增：/删除：」文字；可横向与纵向滚动，缺省最大高度 360px，maxHeight 可传数字（px）或长度字符串；复制按钮只在剪贴板成功后显示「已复制」，失败提示手动选择代码复制。",error:"不要把代码内容拼进 v-html 或 innerHTML；复制失败不会伪造成功，也不要通过日志或错误文案输出 Token、密钥等敏感内容。",props:[{key:"code",required:!0,type:"string"},{key:"language",required:!1,type:"string"},{key:"diff",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"copyable",required:!1,type:"boolean"},{key:"maxHeight",required:!1,type:"number | string"}],events:[{key:"copied",required:!0,type:"[text: string]"},{key:"failed",required:!0,type:'[reason: "unsupported" | "denied"]'}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCodeBlock :code="snippet" language="ts" label="请求示例" />
    <HnCodeBlock :code="patch" language="diff" diff label="变更对比" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCodeBlock } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const snippet = [
  'const endpoint = "https://example.invalid/api";',
  'fetch(endpoint, { method: "POST" });',
].join("\\n")
const patch = [
  '@@ -1,3 +1,3 @@',
  ' const api = "/v1";',
  '-const timeout = 3000;',
  '+const timeout = 8000;',
].join("\\n")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCopyButton",title:"复制按钮",group:"数据展示",platform:'点击后真实调用 navigator.clipboard.writeText，Promise 成功后才显示「已复制」并发出 copied；失败或环境不支持时显示可读错误并发出 failed("unsupported" | "denied")，不伪造成功。manualFallback 开启时展开只读文本框并自动聚焦/全选，引导手动复制；成功提示 2 秒后复位，卸载与文本变化会清理计时器。',error:"复制内容可能包含 Token、口令或密钥：组件不记录、不持久化；失败时请让用户手动复制，不要输出到日志或遥测；微信端没有剪贴板 API 时只提示手动复制。",props:[{key:"text",required:!0,type:"string"},{key:"label",required:!1,type:"string"},{key:"copiedLabel",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"manualFallback",required:!1,type:"boolean"}],events:[{key:"copied",required:!0,type:"[text: string]"},{key:"failed",required:!0,type:"[reason: FailReason]"}],slots:[],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCopyButton :text="snippet" label="复制请求示例" manual-fallback @copied="onCopied" @failed="onFailed" />
    <span role="status">{{ status }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCopyButton } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const status = ref("等待操作")
const snippet = ['const endpoint = "https://example.invalid/api";', 'fetch(endpoint, { method: "POST" });'].join("\\n")
function onCopied() { status.value = "已复制，宿主收到 copied" }
function onFailed() { status.value = "复制失败，宿主收到 failed" }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRepeatable",title:"可重复行",group:"高级业务",platform:"v-model 为 RecordValues[]（每行一个对象）；默认 min 0、max 不限。行标题可取字符串前缀（自动加序号）、函数或默认“第 N 行”；每行默认用 fields 复用 HnDynamicForm 渲染，也可用 #row 静态作用域插槽（{ row, index, errors, setValue, remove }）自定义。行键优先取 id，其次内部稳定键，删除中间行不重建其它行。",error:"低于 min / 达到 max 时对应按钮禁用；show-errors 时才显示本地必填/行级校验错误，errors 外部错误始终显示。行数组受控：不直接修改传入数组；新行默认按 fields 的 defaultValue/类型空值生成，可传 default-row 工厂覆盖。",props:[{key:"modelValue",required:!0,type:"RecordValues[]"},{key:"fields",required:!1,type:"FieldSpec[]"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"addLabel",required:!1,type:"string"},{key:"emptyText",required:!1,type:"string"},{key:"title",required:!1,type:"string"},{key:"rowTitle",required:!1,type:"string | ((row: RecordValues, index: number) => string)"},{key:"disabled",required:!1,type:"boolean"},{key:"showErrors",required:!1,type:"boolean"},{key:"errors",required:!1,type:"Record<number, Record<string, string>>"},{key:"validate",required:!1,type:"(row: RecordValues, index: number, rows: RecordValues[]) => Record<string, string>"},{key:"columns",required:!1,type:"number"},{key:"groups",required:!1,type:"FormGroupSpec[]"},{key:"defaultRow",required:!1,type:"() => RecordValues"}],events:[{key:"update:modelValue",required:!0,type:"[rows: RecordValues[]]"},{key:"add",required:!0,type:"[index: number, row: RecordValues]"},{key:"remove",required:!0,type:"[index: number, row: RecordValues]"}],slots:["row"],methods:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRepeatable 
      v-model="rows"
      :fields="ruleFields"
      title="规则条件"
      row-title="条件"
      add-label="添加条件"
      :min="1"
      :max="4"
      :columns="2"
      show-errors
    />
    <span>当前 {{ rows.length }} 行：{{ summary() }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRepeatable } from "@vunojs-ui/vue"
defineProps<{ dark?: boolean }>()

const ruleFields = [
  { key: "field", label: "匹配字段", type: "select" as const, required: true, defaultValue: "path", options: [{ value: "path", label: "请求路径", description: "按 URL 路径匹配" }, { value: "method", label: "请求方法" }, { value: "ip", label: "来源 IP" }] },
  { key: "op", label: "运算符", type: "radio" as const, required: true, defaultValue: "包含", options: ["等于", "包含", "正则"] },
  { key: "value", label: "匹配值", required: true, placeholder: "例如：/admin", span: "full" as const },
];
const rows = ref<Record<string, string>[]>([{ field: "path", op: "包含", value: "/admin" }]);
const summary = (): string => rows.value.map((row) => row.field + " " + row.op + " " + row.value).join("、") || "—";
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`}],lt=y({__name:"DemoButton",props:{dark:{type:Boolean}},setup(o){const e=p(0),t=p(!1);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{primary:"",label:"新建项目",onClick:a[0]||(a[0]=l=>e.value++)}),i(n(V),{disabled:"",label:"暂不可用"}),d("span",null,"已点击 "+f(e.value)+" 次",1),i(n(V),{variant:"copy",label:"复制链接",copied:t.value,onClick:a[1]||(a[1]=l=>t.value=!t.value)},null,8,["copied"]),d("span",null,f(t.value?"已复制状态已显示":"点击查看复制反馈"),1)],2))}}),v=(o,e)=>{const t=o.__vccOpts||o;for(const[r,a]of e)t[r]=a;return t},ot=v(lt,[["__scopeId","data-v-12570a3c"]]),nt=y({__name:"DemoTag",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(M),{label:"草稿"}),i(n(M),{kind:"success",label:"已发布"}),i(n(M),{kind:"error",label:"发布失败"})],2))}}),it=v(nt,[["__scopeId","data-v-d0c11324"]]),dt=y({__name:"DemoInput",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=p("");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(se),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"项目名称",placeholder:"输入项目名称",limit:20,required:""},null,8,["modelValue"]),d("span",null,"已输入 "+f(e.value.length)+" 个字符",1),d("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=e.value)},"读取当前值"),d("span",null,"提交值："+f(t.value||"—"),1)],2))}}),ut=v(dt,[["__scopeId","data-v-daff8178"]]),pt=y({__name:"DemoSelect",props:{dark:{type:Boolean}},setup(o){const e=p([]),t=p("随笔"),r=["随笔","摄像","旅行","摄影"];return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(G),{modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=b=>t.value=b),label:"分类",options:r,searchable:""},null,8,["modelValue"]),i(n(G),{modelValue:e.value,"onUpdate:modelValue":l[1]||(l[1]=b=>e.value=b),multiple:"",label:"多个分类",options:r},null,8,["modelValue"])],2))}}),ct=v(pt,[["__scopeId","data-v-8b0f7da1"]]),mt=y({__name:"DemoDatePicker",props:{dark:{type:Boolean}},setup(o){const e=p("2028-02-29"),t=p(["2028-02-16","2028-02-29"]);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(K),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"发布日期"},null,8,["modelValue"]),i(n(K),{modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=l=>t.value=l),label:"统计周期",range:"",min:"2028-02-01",max:"2028-03-31"},null,8,["modelValue"])],2))}}),kt=v(mt,[["__scopeId","data-v-359a8a09"]]),yt=y({__name:"DemoRadio",props:{dark:{type:Boolean}},setup(o){const e=p("中"),t=["低","中","高"];return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(le),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"优先级",options:t},null,8,["modelValue"])],2))}}),vt=v(yt,[["__scopeId","data-v-603ff9d3"]]),ft=y({__name:"DemoCheckbox",props:{dark:{type:Boolean}},setup(o){const e=p(["设计"]),t=["设计","开发","归档"],r=["归档"];return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ue),{modelValue:e.value,"onUpdate:modelValue":l[0]||(l[0]=b=>e.value=b),label:"项目标签",options:t,"disabled-options":r},null,8,["modelValue"])],2))}}),bt=v(ft,[["__scopeId","data-v-c7f6bc07"]]),gt=y({__name:"DemoSwitch",props:{dark:{type:Boolean}},setup(o){const e=p(!0),t=p(!0);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(R),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),label:"更新提醒"},null,8,["modelValue"]),d("span",null,f(e.value?"已开启":"已关闭"),1),a[2]||(a[2]=d("span",{class:"hx-muted"},"墨滴变体",-1)),i(n(R),{variant:"ink",modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=l=>t.value=l),label:"墨滴提醒"},null,8,["modelValue"]),d("span",null,f(t.value?"墨滴已开启":"墨滴已关闭"),1)],2))}}),xt=v(gt,[["__scopeId","data-v-73ee78c4"]]),ht=y({__name:"DemoForm",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=p("");function r(){t.value="已提交 "+e.value.trim()}function a(){e.value="",t.value=""}return(l,b)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(pe),{label:"新建项目",invalid:!e.value.trim(),onReset:a,onSubmit:r},{default:$(()=>[i(n(se),{modelValue:e.value,"onUpdate:modelValue":b[0]||(b[0]=H=>e.value=H),required:"",label:"项目名称"},null,8,["modelValue"])]),_:1},8,["invalid"]),d("span",null,f(t.value),1)],2))}}),_t=v(ht,[["__scopeId","data-v-3879ccea"]]),qt=y({__name:"DemoDialog",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=p("");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"发布项目",primary:"",onClick:a[0]||(a[0]=l=>e.value=!0)}),i(n(ce),{modelValue:e.value,"onUpdate:modelValue":a[1]||(a[1]=l=>e.value=l),title:"确认发布",onConfirm:a[2]||(a[2]=l=>t.value="已发布"),onCancel:a[3]||(a[3]=l=>t.value="已取消")},{default:$(()=>[...a[4]||(a[4]=[P("发布后其他成员可见。",-1)])]),_:1},8,["modelValue"]),d("span",null,f(t.value),1)],2))}}),Ht=v(qt,[["__scopeId","data-v-1b8e4ec3"]]),$t={key:0},Vt=y({__name:"DemoPopup",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=p("");function r(a){t.value=["已选择项目详情","已选择成员管理"][a],e.value=!1}return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"更多操作",onClick:l[0]||(l[0]=b=>e.value=!0)}),i(n(me),{modelValue:e.value,"onUpdate:modelValue":l[3]||(l[3]=b=>e.value=b),position:"bottom",title:"项目操作"},{default:$(()=>[i(n(V),{label:"查看项目详情",onClick:l[1]||(l[1]=b=>r(0))}),i(n(V),{label:"管理成员",onClick:l[2]||(l[2]=b=>r(1))})]),_:1},8,["modelValue"]),t.value?(s(),u("span",$t,f(t.value),1)):c("v-if",!0)],2))}}),wt=v(Vt,[["__scopeId","data-v-e17cc21d"]]),Dt=y({__name:"DemoToast",props:{dark:{type:Boolean}},setup(o){const e=p("");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"显示提示",onClick:r[0]||(r[0]=a=>e.value="已保存草稿")}),i(n(ke),{modelValue:e.value,"onUpdate:modelValue":r[1]||(r[1]=a=>e.value=a),kind:"success",duration:2e3},null,8,["modelValue"])],2))}}),St=v(Dt,[["__scopeId","data-v-69cad1e2"]]),Pt=y({__name:"DemoLoading",props:{dark:{type:Boolean}},setup(o){const e=p(!0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(R),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),label:"显示加载提示"},null,8,["modelValue"]),i(n(ye),{active:e.value,label:"正在获取项目"},null,8,["active"])],2))}}),Bt=v(Pt,[["__scopeId","data-v-56f6ca61"]]),It={key:0},Ct={key:1},Tt=["aria-label","onClick"],jt=["aria-label","onClick"],Rt=y({__name:"DemoTable",props:{dark:{type:Boolean}},setup(o){const e=p([]),t=p("未选择"),r=p(""),a=[{key:"name",label:"项目名称"},{key:"amount",label:"金额（元）"}],l=[{id:"A1",name:"春日手账",amount:"128.5"},{id:"B2",name:"拾光日历",amount:"0"}];function b(H){return"¥"+Number(H).toFixed(2)}return(H,q)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ve),{label:"订单列表",columns:a,rows:l,selectable:"","checked-ids":e.value,"onUpdate:checkedIds":q[0]||(q[0]=_=>e.value=_),onSelect:q[1]||(q[1]=_=>t.value=_)},{cell:$(({row:_,column:D,value:w})=>[D.key==="amount"?(s(),u("span",It,f(b(w)),1)):(s(),u("span",Ct,f(w),1))]),actions:$(({row:_,select:D})=>[d("button",{class:"hx-link","aria-label":"查看详情："+_.name+"（"+_.id+"）",onClick:w=>D(_)},"查看详情",8,Tt),d("button",{class:"hx-link","aria-label":"复制编号："+_.name+"（"+_.id+"）",onClick:w=>r.value=String(_.id??"")},"复制编号",8,jt)]),_:1},8,["checked-ids"]),d("span",null,"已选 "+f(e.value.length)+" 项，查看编号 "+f(t.value),1),d("span",null,"已复制编号 "+f(r.value||"—")+"；0 元显示为 "+f(b(0)),1)],2))}}),Lt=v(Rt,[["__scopeId","data-v-98ae1a3c"]]),Mt=y({__name:"DemoPagination",props:{dark:{type:Boolean}},setup(o){const e=p(1),t=p(5),r=[5,10,20];return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(fe),{modelValue:e.value,"onUpdate:modelValue":l[0]||(l[0]=b=>e.value=b),"page-size":t.value,"onUpdate:pageSize":l[1]||(l[1]=b=>t.value=b),total:38,sizes:r},null,8,["modelValue","page-size"])],2))}}),zt=v(Mt,[["__scopeId","data-v-a9ca78ba"]]),Ut=y({__name:"DemoEmpty",props:{dark:{type:Boolean}},setup(o){const e=p(!0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[e.value?(s(),k(n(Y),{key:0,error:"",label:"加载失败",action:"重新加载",onAction:r[0]||(r[0]=a=>e.value=!1)})):(s(),k(n(Y),{key:1,label:"暂无项目"}))],2))}}),Et=v(Ut,[["__scopeId","data-v-dcb80ea4"]]),At={key:1},Nt=y({__name:"DemoSkeleton",props:{dark:{type:Boolean}},setup(o){const e=p(!0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(R),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),label:"模拟加载"},null,8,["modelValue"]),e.value?(s(),k(n(be),{key:0,rows:3,label:"加载项目"})):(s(),u("span",At,"春日手账"))],2))}}),Ft=v(Nt,[["__scopeId","data-v-444909d0"]]),Ot={class:"hx-space",style:{gap:"14px","align-items":"center"}},Gt=y({__name:"DemoIcon",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[d("div",Ot,[i(n(h),{name:"search",label:"搜索",size:28,"stroke-width":2}),i(n(h),{name:"home"}),i(n(h),{name:"user"}),i(n(h),{name:"users"}),i(n(h),{name:"settings"}),i(n(h),{name:"menu"}),i(n(h),{name:"layout-grid"}),i(n(h),{name:"list"}),i(n(h),{name:"plus"}),i(n(h),{name:"minus"}),i(n(h),{name:"pencil"}),i(n(h),{name:"trash-2"}),i(n(h),{name:"download"}),i(n(h),{name:"upload"}),i(n(h),{name:"calendar"}),i(n(h),{name:"clock"}),i(n(h),{name:"bell"}),i(n(h),{name:"mail"}),i(n(h),{name:"lock"}),i(n(h),{name:"eye"}),i(n(h),{name:"image"}),i(n(h),{name:"play"}),i(n(h),{name:"pause"}),i(n(h),{name:"heart"}),i(n(h),{name:"star"}),i(n(h),{name:"circle-check"}),i(n(h),{name:"triangle-alert"}),i(n(h),{name:"info"}),i(n(h),{name:"external-link"}),i(n(h),{name:"link"})]),t[0]||(t[0]=d("span",null,"Vuno 自研原创线性图标：24×24 视框、2px 圆角描边；210 个图标分 8 组，并保留 21 个旧名称别名。",-1))],2))}}),Kt=v(Gt,[["__scopeId","data-v-7d56acec"]]),Yt={style:{display:"flex","flex-wrap":"wrap","align-items":"flex-end",gap:"18px 22px"}},Wt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Jt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Xt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Zt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},Qt={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},er={style:{display:"flex","flex-direction":"column","align-items":"center",gap:"8px"}},ar=y({__name:"DemoMotionIcon",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[d("div",Yt,[d("div",Wt,[i(n(I),{name:"paper-fold",size:52,color:"var(--hn-accent)"}),t[0]||(t[0]=d("span",null,"纸张折叠",-1))]),d("div",Jt,[i(n(I),{name:"tide-ring",size:52,color:"var(--hn-accent)"}),t[1]||(t[1]=d("span",null,"潮环",-1))]),d("div",Xt,[i(n(I),{name:"pixel-snake",size:52,color:"var(--hn-accent)"}),t[2]||(t[2]=d("span",null,"方阵蛇",-1))]),d("div",Zt,[i(n(I),{name:"orbit-pair",size:52,color:"var(--hn-accent)"}),t[3]||(t[3]=d("span",null,"双星绕行",-1))]),d("div",Qt,[i(n(I),{name:"sand-turn",size:52,color:"var(--hn-accent)"}),t[4]||(t[4]=d("span",null,"翻转沙漏",-1))]),d("div",er,[i(n(I),{name:"draft-card",size:52,color:"var(--hn-accent)"}),t[5]||(t[5]=d("span",null,"文稿骨架",-1))])]),t[6]||(t[6]=d("span",null,"18 个原创动效图标，与 210 个静态 HnIcon 分开；这里展示 6 个，完整画廊见官网「动效图标」。",-1))],2))}}),tr=v(ar,[["__scopeId","data-v-9f8ce074"]]),rr=y({__name:"DemoTypography",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(W),{kind:"title"},{default:$(()=>[...t[0]||(t[0]=[P("每周摘要",-1)])]),_:1}),i(n(W),{lines:1,expandable:""},{default:$(()=>[...t[1]||(t[1]=[P("本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。",-1)])]),_:1})],2))}}),sr=v(rr,[["__scopeId","data-v-89bf1365"]]),lr=y({__name:"DemoLink",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(J),{href:"https://vunojs.com",label:"访问网站",external:""}),i(n(J),{href:"javascript:void(0)",label:"无效地址"})],2))}}),or=v(lr,[["__scopeId","data-v-f525388d"]]),nr=y({__name:"DemoDivider",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(L),{label:"今天"}),i(n(L),{gap:8})],2))}}),ir=v(nr,[["__scopeId","data-v-ee34182f"]]),dr=y({__name:"DemoSpace",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ge),{gap:12},{default:$(()=>[...t[0]||(t[0]=[d("span",null,"设计",-1),d("span",null,"开发",-1),d("span",null,"交付",-1)])]),_:1})],2))}}),ur=v(dr,[["__scopeId","data-v-2b678c63"]]),pr=y({__name:"DemoGrid",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(xe),{columns:3,cells:[{key:"a",label:"项目",span:2},{key:"b",label:"状态"}]})],2))}}),cr=v(pr,[["__scopeId","data-v-1ce9790e"]]),mr=y({__name:"DemoContainer",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(he),{width:460},{default:$(()=>[...t[0]||(t[0]=[P("居中的阅读区",-1)])]),_:1})],2))}}),kr=v(mr,[["__scopeId","data-v-e1cfeaea"]]),yr=y({__name:"DemoCard",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(_e),{title:"项目周报",description:"更新于周一"},{actions:$(()=>[...t[0]||(t[0]=[d("span",null,"草稿",-1)])]),default:$(()=>[t[1]||(t[1]=d("span",null,"本周完成组件中心验收。",-1))]),_:1})],2))}}),vr=v(yr,[["__scopeId","data-v-ca62d165"]]),fr=y({__name:"DemoSidebar",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(qe),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),title:"目录"},{default:$(()=>[...r[1]||(r[1]=[d("span",null,"项目概览",-1),d("span",null,"成员管理",-1)])]),_:1},8,["modelValue"])],2))}}),br=v(fr,[["__scopeId","data-v-4e19497d"]]),gr=y({__name:"DemoResponsive",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(He),{only:void 0},{narrow:$(()=>[...t[0]||(t[0]=[P("紧凑模式",-1)])]),default:$(()=>[t[1]||(t[1]=d("span",null,"宽屏模式",-1))]),_:1})],2))}}),xr=v(gr,[["__scopeId","data-v-db060c4b"]]),hr=y({__name:"DemoSplitter",props:{dark:{type:Boolean}},setup(o){const e=p(35);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n($e),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},{first:$(()=>[P("目录 "+f(e.value)+"%",1)]),default:$(()=>[r[1]||(r[1]=d("span",null,"文档内容",-1))]),_:1},8,["modelValue"])],2))}}),_r=v(hr,[["__scopeId","data-v-95130bfa"]]),qr=y({__name:"DemoSlider",props:{dark:{type:Boolean}},setup(o){const e=p([20,70]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ve),{label:"预算范围",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),step:5,ticks:[0,50,100]},null,8,["modelValue"])],2))}}),Hr=v(qr,[["__scopeId","data-v-d1ee1bd2"]]),$r=y({__name:"DemoInputNumber",props:{dark:{type:Boolean}},setup(o){const e=p(0),t=p("");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(we),{label:"人数",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),min:0,max:10},null,8,["modelValue"]),d("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=String(e.value??""))},"读取当前值"),d("span",null,"提交值："+f(t.value||"—"),1)],2))}}),Vr=v($r,[["__scopeId","data-v-c02fde1b"]]),wr=y({__name:"DemoTextarea",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=p("");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(De),{label:"描述",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),limit:120,"auto-height":""},null,8,["modelValue"]),d("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=e.value)},"读取当前值"),d("span",null,"提交值："+f(t.value||"—"),1)],2))}}),Dr=v(wr,[["__scopeId","data-v-1ab878ae"]]),Sr=y({__name:"DemoRating",props:{dark:{type:Boolean}},setup(o){const e=p(3.5),t=p(2);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(X),{label:"体验",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),half:"",clearable:""},null,8,["modelValue"]),a[2]||(a[2]=d("span",{class:"hx-muted"},"石子变体",-1)),i(n(X),{variant:"pebble",label:"石子评分",modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=l=>t.value=l)},null,8,["modelValue"])],2))}}),Pr=v(Sr,[["__scopeId","data-v-3f6b1667"]]),Br=y({__name:"DemoSegmented",props:{dark:{type:Boolean}},setup(o){const e=p("列表");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(oe),{label:"视图",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),options:["列表","看板","日历"]},null,8,["modelValue"])],2))}}),Ir=v(Br,[["__scopeId","data-v-90fbcb3b"]]),Cr=y({__name:"DemoTimePicker",props:{dark:{type:Boolean}},setup(o){const e=p("09:30");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Se),{label:"开始时间",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),step:15,min:"09:00",max:"18:00"},null,8,["modelValue"])],2))}}),Tr=v(Cr,[["__scopeId","data-v-c01eb90f"]]),jr=y({__name:"DemoCalendar",props:{dark:{type:Boolean}},setup(o){const e=p("2028-02-29");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Pe),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),marks:["2028-02-29"]},null,8,["modelValue"])],2))}}),Rr=v(jr,[["__scopeId","data-v-9397022c"]]),Lr=y({__name:"DemoYearMonthPicker",props:{dark:{type:Boolean}},setup(o){const e=p("2028-02");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Be),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),min:"2027-08",max:"2029-09"},null,8,["modelValue"])],2))}}),Mr=v(Lr,[["__scopeId","data-v-1b3a5510"]]),zr={role:"status"},Ur=y({__name:"DemoOtpInput",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=p(!1);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ie),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),length:4,label:"短信验证码",hint:"演示：输入任意 4 位数字",onComplete:a[1]||(a[1]=l=>t.value=!0)},null,8,["modelValue"]),d("span",zr,f(e.value?"已输入 "+e.value.length+" / 4 位":"请输入验证码")+f(t.value?" · 已完成":""),1)],2))}}),Er=v(Ur,[["__scopeId","data-v-2e7c2fe6"]]),Ar=y({__name:"DemoTree",props:{dark:{type:Boolean}},setup(o){const e=p(["b"]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ce),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),nodes:[{key:"a",label:"设计",children:[{key:"b",label:"视觉"},{key:"c",label:"交互"}]}]},null,8,["modelValue"])],2))}}),Nr=v(Ar,[["__scopeId","data-v-5eef2fcb"]]),Fr=y({__name:"DemoBadge",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Te),{value:126},{default:$(()=>[...t[0]||(t[0]=[d("span",null,"未读消息",-1)])]),_:1})],2))}}),Or=v(Fr,[["__scopeId","data-v-6fc155b1"]]),Gr=y({__name:"DemoAvatar",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(je),{name:"林青",size:48})],2))}}),Kr=v(Gr,[["__scopeId","data-v-d6f1c428"]]),Yr=y({__name:"DemoList",props:{dark:{type:Boolean}},setup(o){const e=p([{key:"0",title:"验收项目"}]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Re),{items:e.value,more:e.value.length<3,onMore:r[0]||(r[0]=a=>e.value.push({key:String(e.value.length),title:"新任务"}))},null,8,["items","more"])],2))}}),Wr=v(Yr,[["__scopeId","data-v-a31e6657"]]),Jr=y({__name:"DemoDescriptions",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Le),{items:[{label:"负责人",value:"陈明"},{label:"任务数",value:0},{label:"备注",span:2}]})],2))}}),Xr=v(Jr,[["__scopeId","data-v-bce296c7"]]),Zr=y({__name:"DemoStatistic",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Me),{label:"本月访问量",value:13268,trend:12.5})],2))}}),Qr=v(Zr,[["__scopeId","data-v-f6ec5e12"]]),es=y({__name:"DemoTimeline",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ze),{items:[{key:"1",time:"09:00",title:"提交申请"},{key:"2",time:"10:30",title:"完成审核",status:"通过"}]})],2))}}),as=v(es,[["__scopeId","data-v-efd16315"]]),ts=y({__name:"DemoCollapse",props:{dark:{type:Boolean}},setup(o){const e=p([]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ue),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),items:[{key:"a",title:"支持平台",content:"Vue 3、H5、微信小程序"}]},null,8,["modelValue"])],2))}}),rs=v(ts,[["__scopeId","data-v-d64f1c07"]]),ss=y({__name:"DemoProgress",props:{dark:{type:Boolean}},setup(o){const e=p(64);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Z),{label:"完成进度",value:75,threshold:70}),r[1]||(r[1]=d("span",{class:"hx-muted"},"潮汐变体",-1)),i(n(Z),{variant:"tide",label:"潮汐进度",value:e.value,threshold:80},null,8,["value"]),i(n(V),{label:"设为 100%",onClick:r[0]||(r[0]=a=>e.value=100)})],2))}}),ls=v(ss,[["__scopeId","data-v-4e991d5b"]]),os=y({__name:"DemoVirtualList",props:{dark:{type:Boolean}},setup(o){const e=Array.from({length:1e3},(t,r)=>({key:String(r),label:"项目 "+(r+1)}));return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ee),{items:n(e),height:176},null,8,["items"])],2))}}),ns=v(os,[["__scopeId","data-v-5b69b4f4"]]),is=y({__name:"DemoImage",props:{dark:{type:Boolean}},setup(o){const e=p("data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'));return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Q),{src:e.value,alt:"湖畔日出",ratio:2},null,8,["src"]),r[0]||(r[0]=d("span",null,"图片加载失败时",-1)),i(n(Q),{src:"",alt:"缺失的封面",ratio:4})],2))}}),ds=v(is,[["__scopeId","data-v-3d965c6a"]]),us=y({__name:"DemoWatermark",props:{dark:{type:Boolean}},setup(o){const e=p("Vuno JS · 内部资料");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ae),{content:e.value},{default:$(()=>[...r[1]||(r[1]=[d("div",{class:"hx-card",style:{padding:"24px","min-height":"120px"}},[d("span",null,"交付资料 · 内部预览")],-1)])]),_:1},8,["content"]),i(n(V),{label:"更换水印",onClick:r[0]||(r[0]=a=>e.value="仅限项目组 · 2026-12")}),d("span",null,"当前："+f(e.value),1)],2))}}),ps=v(us,[["__scopeId","data-v-673bd67b"]]),cs=y({__name:"DemoNotification",props:{dark:{type:Boolean}},setup(o){const e={key:"done",title:"保存完成",message:"草稿已保留",duration:5e3},t=p([e]);function r(){t.value=[{...e}]}return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"显示通知",onClick:r}),d("span",null,"通知队列 · "+f(t.value.length),1),i(n(Ne),{items:t.value,onClose:l[0]||(l[0]=b=>t.value=t.value.filter(H=>H.key!==b))},null,8,["items"])],2))}}),ms=v(cs,[["__scopeId","data-v-6cb2440d"]]),ks=y({__name:"DemoDrawer",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=["全部成员","林晓","陈雨"],r=p(t[0]),a=p(r.value);function l(){a.value=r.value,e.value=!0}function b(){r.value=a.value,e.value=!1}return(H,q)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"打开抽屉",onClick:l}),d("span",null,"负责人 · "+f(r.value),1),i(n(Fe),{title:"筛选项目",modelValue:e.value,"onUpdate:modelValue":q[1]||(q[1]=_=>e.value=_)},{default:$(()=>[i(n(le),{label:"负责人",options:t,modelValue:a.value,"onUpdate:modelValue":q[0]||(q[0]=_=>a.value=_)},null,8,["modelValue"]),i(n(V),{primary:"",label:"应用筛选",onClick:b})]),_:1},8,["modelValue"])],2))}}),ys=v(ks,[["__scopeId","data-v-fd798038"]]),vs=y({__name:"DemoPopconfirm",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Oe),{label:"删除草稿",message:"确认删除？",danger:"",onConfirmed:r[0]||(r[0]=a=>e.value=!0)})],2))}}),fs=v(vs,[["__scopeId","data-v-bd49704e"]]),bs=y({__name:"DemoAlert",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ge),{title:"同步提醒",message:"离线时只保留本地草稿。",closable:""})],2))}}),gs=v(bs,[["__scopeId","data-v-e48e702c"]]),xs=y({__name:"DemoResult",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ke),{title:"无法读取",status:"error",action:"重试",onAction:r[0]||(r[0]=a=>e.value++)}),d("span",null,"尝试 "+f(e.value)+" 次",1),i(n(L),{gap:4})],2))}}),hs=v(xs,[["__scopeId","data-v-d231b159"]]),_s=y({__name:"DemoTooltip",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ye),{label:"保留时长",content:"默认保留最近七天的操作记录。"})],2))}}),qs=v(_s,[["__scopeId","data-v-4e6651de"]]),Hs=y({__name:"DemoPopover",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(We),{label:"查看详情"},{default:$(()=>[...t[0]||(t[0]=[P("本周计划完成三次交付。",-1)])]),_:1})],2))}}),$s=v(Hs,[["__scopeId","data-v-24f6edd0"]]),Vs=y({__name:"DemoTour",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"开始引导",onClick:r[0]||(r[0]=a=>e.value=!0)}),i(n(Je),{modelValue:e.value,"onUpdate:modelValue":r[1]||(r[1]=a=>e.value=a),steps:[{title:"创建项目",message:"填写名称"},{title:"完成",message:"保存草稿"}]},null,8,["modelValue"])],2))}}),ws=v(Vs,[["__scopeId","data-v-7aeffb98"]]),Ds=y({__name:"DemoMenu",props:{dark:{type:Boolean}},setup(o){const e=[{key:"a",label:"项目",icon:"folder"},{key:"b",label:"成员",icon:"users"}],t=p("a");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Xe),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l),items:e},null,8,["modelValue"])],2))}}),Ss=v(Ds,[["__scopeId","data-v-469c1a0e"]]),Ps=y({__name:"DemoTabs",props:{dark:{type:Boolean}},setup(o){const e=[{key:"a",label:"项目"},{key:"b",label:"成员"}],t=p("a"),r=[{key:"a",label:"全部"},{key:"b",label:"进行中"},{key:"c",label:"已完成"}],a=p("a");return(l,b)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ee),{id:"leaf-sample",variant:"leaf",modelValue:a.value,"onUpdate:modelValue":b[0]||(b[0]=H=>a.value=H),items:r},null,8,["modelValue"]),i(n(ee),{id:"sample",modelValue:t.value,"onUpdate:modelValue":b[1]||(b[1]=H=>t.value=H),items:e,keep:""},null,8,["modelValue"])],2))}}),Bs=v(Ps,[["__scopeId","data-v-07e54420"]]),Is=y({__name:"DemoBreadcrumb",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ze),{items:["首页","项目","成员","详情"],max:3,onSelect:r[0]||(r[0]=a=>e.value=a)})],2))}}),Cs=v(Is,[["__scopeId","data-v-2e92ddd6"]]),Ts=y({__name:"DemoSteps",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Qe),{items:["填写","确认","完成"],current:1})],2))}}),js=v(Ts,[["__scopeId","data-v-be3f6a78"]]),Rs=y({__name:"DemoAnchor",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ea),{items:[{id:"overview",label:"概览"}]}),t[0]||(t[0]=d("div",{id:"overview"},"项目概览",-1)),i(n(L),{gap:4})],2))}}),Ls=v(Rs,[["__scopeId","data-v-bce2ff70"]]),Ms=y({__name:"DemoDropdown",props:{dark:{type:Boolean}},setup(o){const e=[{key:"a",label:"项目"},{key:"b",label:"成员"}],t=p("");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(aa),{label:"选择页面",items:e,onSelect:a[0]||(a[0]=l=>t.value=l)})],2))}}),zs=v(Ms,[["__scopeId","data-v-56c9bcab"]]),Us=y({__name:"DemoBackTop",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[t[0]||(t[0]=d("span",null,"滚动后点击右下角按钮",-1)),i(n(ta),{threshold:0,instant:""})],2))}}),Es=v(Us,[["__scopeId","data-v-8fc534a3"]]),As=y({__name:"DemoPageHeader",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ra),{title:"项目管理",description:"本周交付",back:"",onBack:r[0]||(r[0]=a=>e.value++)})],2))}}),Ns=v(As,[["__scopeId","data-v-141e668f"]]),Fs=y({__name:"DemoCommandPalette",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=p(""),r=[{key:"new-order",label:"新建订单",group:"操作",hint:"N"},{key:"export",label:"导出当前报表",group:"操作",hint:"E",keywords:"baobiao export"},{key:"orders",label:"打开订单中心",group:"导航",hint:"G O",keywords:"dingdan"},{key:"customers",label:"打开客户列表",group:"导航",hint:"G C",keywords:"kehu customer"},{key:"settings",label:"打开系统设置",group:"设置",hint:"G S",keywords:"shezhi"}];return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"打开命令面板",onClick:l[0]||(l[0]=b=>e.value=!0)}),d("span",null,"已选择："+f(t.value||"无"),1),i(n(sa),{modelValue:e.value,"onUpdate:modelValue":l[1]||(l[1]=b=>e.value=b),items:r,onSelect:l[2]||(l[2]=b=>t.value=b)},null,8,["modelValue"])],2))}}),Os=v(Fs,[["__scopeId","data-v-74ec27b5"]]),Gs=y({__name:"DemoCascader",props:{dark:{type:Boolean}},setup(o){const e=p(["CN","CN-33","CN-3301"]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(oa),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),nodes:n(la),label:"地址"},null,8,["modelValue","nodes"])],2))}}),Ks=v(Gs,[["__scopeId","data-v-4c66c7da"]]),Ys=y({__name:"DemoTreeSelect",props:{dark:{type:Boolean}},setup(o){const e=[{key:"east",label:"华东",children:[{key:"sh",label:"上海"}]},{key:"south",label:"华南",children:[{key:"gz",label:"广州"},{key:"gx",label:"广西"}]}],t=p([]);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(na),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l),nodes:e,multiple:"",label:"范围"},null,8,["modelValue"])],2))}}),Ws=v(Ys,[["__scopeId","data-v-98b695bc"]]),Js=y({__name:"DemoSearchSelect",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=async r=>["长沙","上海","北京","长春","长治"].filter(a=>a.includes(r));return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ia),{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),search:t,label:"城市"},null,8,["modelValue"])],2))}}),Xs=v(Js,[["__scopeId","data-v-78d9d812"]]),Zs=y({__name:"DemoDynamicForm",props:{dark:{type:Boolean}},setup(o){const e=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],t=p({});return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(da),{modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l),fields:e,"show-errors":""},null,8,["modelValue"])],2))}}),Qs=v(Zs,[["__scopeId","data-v-afe40c92"]]),el=y({__name:"DemoTransfer",props:{dark:{type:Boolean}},setup(o){const e=p(["设计"]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ua),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),items:["设计","研发","测试","测控"]},null,8,["modelValue"])],2))}}),al=v(el,[["__scopeId","data-v-2adea917"]]),tl=y({__name:"DemoProTable",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=[{id:"a",name:"周报"},{id:"b",name:"月报"},{id:"c",name:"项目计划"}],r=async({query:a})=>{e.value=a;const l=t.filter(b=>b.name.includes(a));return{rows:l,total:l.length}};return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(pa),{label:"项目",columns:[{key:"name",label:"项目名称"}],request:r}),d("span",null,"查询："+f(e.value||"—"),1)],2))}}),rl=v(tl,[["__scopeId","data-v-df0d6d8e"]]),sl=y({__name:"DemoProForm",props:{dark:{type:Boolean}},setup(o){const e=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}];let t={name:"周报"};const r=async()=>({...t}),a=async l=>{t={...l}};return(l,b)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ca),{fields:e,read:r,save:a})],2))}}),ll=v(sl,[["__scopeId","data-v-0f43c224"]]),ol=y({__name:"DemoUpload",props:{dark:{type:Boolean}},setup(o){const e=async()=>[{name:"模拟文件.txt",size:12,type:"text/plain"}],t=async()=>{throw new Error("演示失败")};return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ma),{choose:e,request:t,"max-size":1024})],2))}}),nl=v(ol,[["__scopeId","data-v-729cb060"]]),il=y({__name:"DemoAuth",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ka),{grants:["read"],requires:["edit"]},{fallback:$(()=>[...t[0]||(t[0]=[P("仅可查看",-1)])]),default:$(()=>[t[1]||(t[1]=d("span",null,"编辑",-1))]),_:1})],2))}}),dl=v(il,[["__scopeId","data-v-199d11ab"]]),ul=y({__name:"DemoSearchForm",props:{dark:{type:Boolean}},setup(o){const e=[{key:"name",label:"项目名称",required:!0},{key:"owner",label:"负责人"}],t=p({});return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ya),{fields:e,onSearch:a[0]||(a[0]=l=>t.value=l)}),d("span",null,"查询："+f(t.value.name||"—")+" · "+f(t.value.owner||"—"),1)],2))}}),pl=v(ul,[["__scopeId","data-v-5edde053"]]),cl=y({__name:"DemoTabBar",props:{dark:{type:Boolean}},setup(o){const e=p("a");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(va),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),inline:"",items:[{key:"a",label:"首页"},{key:"b",label:"消息",badge:3},{key:"c",label:"我的"}]},null,8,["modelValue"])],2))}}),ml=v(cl,[["__scopeId","data-v-4e5d4f5b"]]),kl=y({__name:"DemoActionSheet",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(V),{label:"展开操作",onClick:r[0]||(r[0]=a=>e.value=!0)}),i(n(fa),{modelValue:e.value,"onUpdate:modelValue":r[1]||(r[1]=a=>e.value=a),title:"项目操作",items:[{label:"分享"},{label:"删除",danger:!0}]},null,8,["modelValue"])],2))}}),yl=v(kl,[["__scopeId","data-v-e791df65"]]),vl=y({__name:"DemoSwiper",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ba),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),items:["春季计划","夏季计划","秋季计划"],loop:""},null,8,["modelValue"])],2))}}),fl=v(vl,[["__scopeId","data-v-224b7c3b"]]),bl=y({__name:"DemoPullRefresh",props:{dark:{type:Boolean}},setup(o){const e=async()=>{await new Promise(t=>setTimeout(t,300))};return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ga),{refresh:e})],2))}}),gl=v(bl,[["__scopeId","data-v-cb5a6b2f"]]),xl=y({__name:"DemoSwipeCell",props:{dark:{type:Boolean}},setup(o){const e=p("");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(xa),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),"item-key":"a",left:"归档",right:"删除",danger:""},{default:$(()=>[...r[1]||(r[1]=[P("收件箱",-1)])]),_:1},8,["modelValue"])],2))}}),hl=v(xl,[["__scopeId","data-v-458e36ef"]]),_l=y({__name:"DemoNavBar",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ha),{title:"项目",back:"",onBack:r[0]||(r[0]=a=>e.value++)})],2))}}),ql=v(_l,[["__scopeId","data-v-0c0c06ac"]]),Hl=y({__name:"DemoNoticeBar",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(_a),{message:"周五下午进行版本演示，请提前准备。",scroll:"",closable:""})],2))}}),$l=v(Hl,[["__scopeId","data-v-dbaffb9b"]]),Vl=y({__name:"DemoLoadMore",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(qa),{status:e.value?"end":"ready",onLoad:r[0]||(r[0]=a=>e.value=!0)},null,8,["status"])],2))}}),wl=v(Vl,[["__scopeId","data-v-200926e5"]]),Dl=y({__name:"DemoPicker",props:{dark:{type:Boolean}},setup(o){const e=p(["上午","整点"]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ha),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),label:"时段",columns:[[{label:"上午"},{label:"下午"}],[{label:"整点"},{label:"半点"}]]},null,8,["modelValue"])],2))}}),Sl=v(Dl,[["__scopeId","data-v-1480d741"]]),Pl={role:"status"},Bl=y({__name:"DemoDetentDial",props:{dark:{type:Boolean}},setup(o){const e=p(40);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n($a),{label:"输出档位",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),min:0,max:100,step:10},null,8,["modelValue"]),d("span",Pl,"v-model："+f(e.value)+" · "+f(e.value>=80?"高输出":e.value>=40?"标准输出":"低输出"),1)],2))}}),Il=v(Bl,[["__scopeId","data-v-64ddfeee"]]),Cl={role:"status"},Tl=y({__name:"DemoHoldButton",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ae),{label:"清空草稿","hold-label":"继续按住以清空",danger:"","hold-ms":1e3,onConfirm:r[0]||(r[0]=a=>e.value=e.value+1)}),i(n(ae),{label:"发布变更","hold-label":"继续按住以发布","hold-ms":900,onConfirm:r[1]||(r[1]=a=>e.value=e.value+1)}),d("span",Cl,"确认信号："+f(e.value)+" 次 · 组件只发 confirm，由宿主决定后续操作",1)],2))}}),jl=v(Tl,[["__scopeId","data-v-7e4eea65"]]),Rl={role:"status"},Ll=y({__name:"DemoOdometerStepper",props:{dark:{type:Boolean}},setup(o){const e=p(8);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Va),{label:"并发上限",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),min:0,max:99,step:1},null,8,["modelValue"]),d("span",Rl,"v-model："+f(e.value)+" 个并发槽位 · "+f(e.value===0?"已暂停":e.value>=80?"高负载":e.value>=10?"运行中":"低负载"),1)],2))}}),Ml=v(Ll,[["__scopeId","data-v-30fbb46f"]]),zl=y({__name:"DemoNotchSlider",props:{dark:{type:Boolean}},setup(o){const e=p(2),t=["XS","S","M","L","XL"];return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(wa),{label:"桌面显示尺寸档位（按屏幕宽度选择合适的一档）",modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l),min:0,max:4,step:1},null,8,["modelValue"]),d("span",null,"当前档位："+f(t[e.value]??"—")+" · 第 "+f(e.value+1)+" / "+f(t.length)+" 档",1)],2))}}),Ul=v(zl,[["__scopeId","data-v-5d59e067"]]),El=y({__name:"DemoStrokeChecklist",props:{dark:{type:Boolean}},setup(o){const e=[{key:"copy",label:"核对公告文案与错别字"},{key:"a11y",label:"键盘走查与读屏标签"},{key:"narrow",label:"320px 窄屏复查"},{key:"theme",label:"深色主题对比度"}],t=p(["a11y"]),r=a=>{var l;return((l=e.find(b=>b.key===a))==null?void 0:l.label)??a};return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Da),{label:"上线前自查",modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=b=>t.value=b),items:e},null,8,["modelValue"]),d("span",null,"已勾选 "+f(t.value.length)+" / "+f(e.length)+" 项："+f(t.value.length?t.value.map(r).join("、"):"尚未开始"),1)],2))}}),Al=v(El,[["__scopeId","data-v-a7d6a484"]]),Nl=y({__name:"DemoPlanPicker",props:{dark:{type:Boolean}},setup(o){const e=[{value:"starter",label:"轻享版",description:"1 位成员 · 3 个项目 · 社区支持",price:"¥0",badge:"免费"},{value:"team",label:"协作版",description:"10 位成员 · 不限项目",price:"¥36 / 月",badge:"推荐"},{value:"studio",label:"工作室版",description:"30 位成员 · 审批流 · 专属顾问",price:"¥98 / 月"}],t=p("team"),r=a=>{var l;return((l=e.find(b=>b.value===a))==null?void 0:l.label)??a};return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Sa),{label:"选择订阅方案",modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=b=>t.value=b),options:e},null,8,["modelValue"]),d("span",null,"已选方案："+f(r(t.value))+" · 当前值 "+f(t.value),1)],2))}}),Fl=v(Nl,[["__scopeId","data-v-e1166724"]]),Ol={role:"status"},Gl=y({__name:"DemoChipInput",props:{dark:{type:Boolean}},setup(o){const e=p(["设计","动效"]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Pa),{label:"技能标签",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),max:5,placeholder:"输入后按 Enter 或逗号"},null,8,["modelValue"]),d("span",Ol,"已添加 "+f(e.value.length)+" / 5 个标签："+f(e.value.length?e.value.join("、"):"暂无"),1)],2))}}),Kl=v(Gl,[["__scopeId","data-v-159be1c9"]]),Yl={role:"status"},Wl=y({__name:"DemoStrengthMeter",props:{dark:{type:Boolean}},setup(o){const e=p("Huanian@2026"),t=p(4),r=["未输入","弱","一般","良好","强"];function a(l){t.value=l}return(l,b)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ba),{label:"设置登录密码",modelValue:e.value,"onUpdate:modelValue":b[0]||(b[0]=H=>e.value=H),onStrength:a},null,8,["modelValue"]),d("span",Yl,"已输入 "+f(e.value.length)+" 位 · 当前强度："+f(r[t.value])+"（仅按长度与字符类别估算）",1)],2))}}),Jl=v(Wl,[["__scopeId","data-v-8617fffe"]]),Xl={role:"status"},Zl=y({__name:"DemoCodeShake",props:{dark:{type:Boolean}},setup(o){const e=p(""),t=p(!1),r=p(""),a=p();function l(q){e.value=q,t.value=!1,r.value=""}function b(q){q==="2468"?(t.value=!1,r.value="ok"):(t.value=!0,r.value="bad")}function H(){var q,_;e.value="",t.value=!1,r.value="",(_=(q=a.value)==null?void 0:q.focus)==null||_.call(q)}return(q,_)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ia),{ref_key:"shakeRef",ref:a,label:"四位验证码","model-value":e.value,error:t.value,hint:"演示验证码：2468（仅前端演示）","onUpdate:modelValue":l,onComplete:b},null,8,["model-value","error"]),d("span",Xl,"已输入："+f(e.value||"—")+" · "+f(r.value==="ok"?"本地演示：校验通过":r.value==="bad"?"验证码错误，已抖动提示":e.value.length===4?"已输完，待校验":"请输入 4 位数字"),1),d("button",{class:"hx-inline",onClick:H},"重新输入")],2))}}),Ql=v(Zl,[["__scopeId","data-v-3bb9d4f3"]]),eo={role:"status"},ao=y({__name:"DemoBellSwitch",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ca),{label:"消息通知",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),d("span",eo,"通知铃："+f(e.value?"已开启":"已关闭"),1)],2))}}),to=v(ao,[["__scopeId","data-v-d8e5180c"]]),ro={role:"status"},so=y({__name:"DemoRockerSwitch",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ta),{label:"书桌灯电源",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),d("span",ro,"书桌灯电源："+f(e.value?"已开启":"已关闭"),1)],2))}}),lo=v(so,[["__scopeId","data-v-1f5da593"]]),oo={role:"status"},no=y({__name:"DemoBloomSwitch",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(ja),{label:"花开来信",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),d("span",oo,"花开来信："+f(e.value?"已开启":"已关闭"),1)],2))}}),io=v(no,[["__scopeId","data-v-bcb907e5"]]),uo={role:"status"},po=y({__name:"DemoPullCordSwitch",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ra),{label:"床头拉绳灯",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),d("span",uo,"床头拉绳灯："+f(e.value?"已开启":"已关闭"),1)],2))}}),co=v(po,[["__scopeId","data-v-2840df9a"]]),mo=y({__name:"DemoFlipCoin",props:{dark:{type:Boolean}},setup(o){const e=p("");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(La),{onResult:r[0]||(r[0]=a=>e.value=a)}),d("span",null,"硬币结果："+f(e.value==="heads"?"正面":e.value==="tails"?"反面":"尚未抛掷"),1)],2))}}),ko=v(mo,[["__scopeId","data-v-0a6bb2e1"]]),yo=y({__name:"DemoLikeButton",props:{dark:{type:Boolean}},setup(o){const e=p(!1);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ma),{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),count:128},null,8,["modelValue"]),d("span",null,"当前："+f(e.value?"已赞":"未赞")+" · 显示 "+f(128+(e.value?1:0))+" 人（基础 128 + 自己 1）",1)],2))}}),vo=v(yo,[["__scopeId","data-v-32fc8e57"]]),fo={style:{display:"flex","flex-wrap":"wrap",gap:"8px"}},bo=y({__name:"DemoSendButton",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=p(!1);let r;const a=()=>{t.value||e.value||(t.value=!0,r&&clearTimeout(r),r=setTimeout(()=>{r=void 0,t.value&&(t.value=!1,e.value=!0)},900))},l=()=>{r&&clearTimeout(r),r=void 0,t.value=!1,e.value=!1};return(b,H)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(za),{sent:e.value,loading:t.value,onSend:a},null,8,["sent","loading"]),d("div",fo,[i(n(V),{label:"重置",disabled:!e.value&&!t.value,onClick:l},null,8,["disabled"])]),d("span",null,"宿主状态："+f(e.value?"已发送（模拟回执）":t.value?"发送中，等待模拟回执…":"待发送"),1)],2))}}),go=v(bo,[["__scopeId","data-v-6217350f"]]),xo={style:{display:"flex","flex-wrap":"wrap",gap:"8px"}},ho=y({__name:"DemoDownloadButton",props:{dark:{type:Boolean}},setup(o){const e=p("idle"),t=p(0);let r;const a=()=>{e.value!=="running"&&(r&&clearInterval(r),r=void 0,t.value=0,e.value="running",r=setInterval(()=>{t.value=Math.min(100,t.value+10),t.value>=100&&(r&&clearInterval(r),r=void 0,e.value="done")},140))},l=()=>{e.value==="running"&&(r&&clearInterval(r),r=void 0,e.value="error")},b=()=>{r&&clearInterval(r),r=void 0,t.value=0,e.value="idle"};return(H,q)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ua),{state:e.value,value:t.value,onClick:a},null,8,["state","value"]),d("div",xo,[i(n(V),{label:"模拟失败",disabled:e.value!=="running",onClick:l},null,8,["disabled"]),i(n(V),{label:"重置",disabled:e.value==="idle",onClick:b},null,8,["disabled"])]),d("span",null,"宿主状态："+f(e.value==="idle"?"待下载":e.value==="running"?"下载中":e.value==="done"?"已完成":"下载失败")+" · "+f(t.value)+"%",1)],2))}}),_o=v(ho,[["__scopeId","data-v-05d1cf9a"]]),qo={role:"status"},Ho=y({__name:"DemoSwipeConfirm",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ea),{label:"滑动确认","confirmed-label":"已确认","reset-delay":1600,onConfirm:r[0]||(r[0]=a=>e.value++)}),d("span",qo,"确认次数："+f(e.value)+" · 仅触发 confirm 事件，不执行真实提交",1)],2))}}),$o=v(Ho,[["__scopeId","data-v-4187f9de"]]),Vo={role:"status"},wo=y({__name:"DemoElasticString",props:{dark:{type:Boolean}},setup(o){const e=p(0);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Aa),{label:"弹弦",onPluck:r[0]||(r[0]=a=>e.value++)}),d("span",Vo,"已拨动 "+f(e.value)+" 次 · 松手后弹簧会逐渐停下",1)],2))}}),Do=v(wo,[["__scopeId","data-v-045545b4"]]),So={role:"status"},Po=y({__name:"DemoDominoRow",props:{dark:{type:Boolean}},setup(o){const e=p("已立起");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Na),{label:"七块骨牌",onChange:r[0]||(r[0]=a=>e.value=a?"已倒下":"已立起")}),d("span",So,"最新结果："+f(e.value),1)],2))}}),Bo=v(Po,[["__scopeId","data-v-daf278b1"]]),Io={role:"status"},Co=y({__name:"DemoScrubWave",props:{dark:{type:Boolean}},setup(o){const e=p(35);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Fa),{label:"波形拖动",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),bars:32,duration:30},null,8,["modelValue"]),d("span",Io,"当前位置："+f(e.value)+"% · 约 "+f(Math.round(e.value*.3))+" 秒 / 30 秒",1)],2))}}),To=v(Co,[["__scopeId","data-v-c6f9c9ad"]]),jo={role:"status"},Ro=y({__name:"DemoSnapGrid",props:{dark:{type:Boolean}},setup(o){const e=p(4);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Oa),{label:"拖动方块，松手吸附最近格",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a),cols:3,rows:3},null,8,["modelValue"]),d("span",jo,"当前落点：第 "+f(Math.floor(e.value/3)+1)+" 行 · 第 "+f(e.value%3+1)+" 列 · 索引 "+f(e.value),1),d("button",{class:"hx-inline",onClick:r[1]||(r[1]=a=>e.value=0)},"回到左上角")],2))}}),Lo=v(Ro,[["__scopeId","data-v-fd06f9a2"]]),Mo={role:"status"},zo=y({__name:"DemoRadialMenu",props:{dark:{type:Boolean}},setup(o){const e=[{key:"like",label:"喜欢"},{key:"save",label:"收藏"},{key:"share",label:"分享"},{key:"delete",label:"删除"}],t=p(""),r=p(0);function a(l){r.value+=1;const b=e.find(H=>H.key===l);t.value=b?b.label:l}return(l,b)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ga),{label:"快捷操作",items:e,onSelect:a}),d("span",Mo,"最近选择："+f(t.value||"尚未选择")+"（"+f(r.value)+" 次）",1)],2))}}),Uo=v(zo,[["__scopeId","data-v-ea03d428"]]),Eo={role:"status"},Ao=y({__name:"DemoStepTrack",props:{dark:{type:Boolean}},setup(o){const e=["选择方案","填写信息","确认细节","完成"],t=p(1);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ka),{label:"发布流程",steps:e,modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=l=>t.value=l)},null,8,["modelValue"]),d("span",Eo,"当前步骤："+f(e[t.value])+"（第 "+f(t.value+1)+" / "+f(e.length)+" 步）",1),d("button",{class:"hx-inline",onClick:a[1]||(a[1]=l=>t.value=0)},"回到第一步")],2))}}),No=v(Ao,[["__scopeId","data-v-248cac0a"]]),Fo={role:"status"},Oo=y({__name:"DemoBreathOrb",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=p("inhale");return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ya),{paused:e.value,"onUpdate:paused":a[0]||(a[0]=l=>e.value=l),onPhase:a[1]||(a[1]=l=>t.value=l)},null,8,["paused"]),d("span",Fo,"当前相位："+f(t.value==="paused"?"已暂停":t.value==="exhale"?"呼气":"吸气"),1),d("button",{class:"hx-inline",onClick:a[2]||(a[2]=l=>e.value=!e.value)},f(e.value?"继续练习":"暂停练习"),1)],2))}}),Go=v(Oo,[["__scopeId","data-v-d54bb460"]]),Ko={role:"status"},Yo=y({__name:"DemoPullRing",props:{dark:{type:Boolean}},setup(o){const e=p(!1),t=p(0);function r(){e.value||(e.value=!0,t.value+=1,setTimeout(()=>{e.value=!1},900))}return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Wa),{loading:e.value,onRefresh:r},{default:$(()=>[...l[0]||(l[0]=[d("div",{class:"hx-pullring-row"},[d("div",{class:"hx-pullring-dot"},"01"),d("div",{class:"hx-pullring-rowtext"},[d("span",{class:"hx-pullring-rowtitle"},"设计评审 · 周四 14:00"),d("span",{class:"hx-pullring-rowmeta"},"会议室 A · 5 人 · 待确认")])],-1),d("div",{class:"hx-pullring-row"},[d("div",{class:"hx-pullring-dot"},"02"),d("div",{class:"hx-pullring-rowtext"},[d("span",{class:"hx-pullring-rowtitle"},"发布清单 · 待确认 3 项"),d("span",{class:"hx-pullring-rowmeta"},"负责人：林晓 · 今天 18:00 前")])],-1),d("div",{class:"hx-pullring-row"},[d("div",{class:"hx-pullring-dot"},"03"),d("div",{class:"hx-pullring-rowtext"},[d("span",{class:"hx-pullring-rowtitle"},"周报草稿 · 已保存 09:20"),d("span",{class:"hx-pullring-rowmeta"},"覆盖 12 月 20 日 – 12 月 26 日")])],-1)])]),_:1},8,["loading"]),d("span",Ko,"已触发刷新 "+f(t.value)+" 次"+f(e.value?" · 刷新中…":""),1)],2))}}),Wo=v(Yo,[["__scopeId","data-v-55c38bec"]]),Jo=y({__name:"DemoMagnetGrid",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Ja),{label:"磁吸点阵",rows:5,cols:7}),t[0]||(t[0]=d("span",null,"移动指针或点击点阵吸引圆点，离开后回弹；聚焦后可用方向键移动虚拟指针，Esc 释放，空格或回车从中心波动。",-1))],2))}}),Xo=v(Jo,[["__scopeId","data-v-614e18ab"]]),Zo=y({__name:"DemoJellyCube",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Xa),{label:"果冻方块"}),t[0]||(t[0]=d("span",null,"按住方块拖动，或聚焦后按方向键推动；松手带弹性回弹到中央，Home 立即归位，回车或空格向上弹一下。",-1))],2))}}),Qo=v(Zo,[["__scopeId","data-v-1d07f8b8"]]),en=y({__name:"DemoHueOrbit",props:{dark:{type:Boolean}},setup(o){const e=p("#7c5cff");return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Za),{label:"主题色",modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=a=>e.value=a)},null,8,["modelValue"]),d("span",null,"当前颜色："+f(e.value),1)],2))}}),an=v(en,[["__scopeId","data-v-d2733a2c"]]),tn=y({__name:"DemoMergeDrops",props:{dark:{type:Boolean}},setup(o){const e=p(!1);function t(r){e.value=r}return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(Qa),{label:"融合水滴",onMerge:t}),d("span",null,"最近一次 merge 事件："+f(e.value?"已融合":"已分开"),1)],2))}}),rn=v(tn,[["__scopeId","data-v-d8024d4e"]]),sn=y({__name:"DemoRipplePad",props:{dark:{type:Boolean}},setup(o){return(e,t)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(et),{label:"涟漪画板"}),t[0]||(t[0]=d("span",null,"在画板上轻点或按住后松手，涟漪会从落点扩散并自动消失；「清空涟漪」可随时重置。聚焦画板后按空格或回车从中心触发。",-1))],2))}}),ln=v(sn,[["__scopeId","data-v-c7a9654e"]]),on=y({__name:"DemoSparkline",props:{dark:{type:Boolean}},setup(o){const e=p([18.2,21.4,19.8,24.1,22.6,27.3,25.8,29.4]),t=p([6,9,4,12,8,5,11,7]),r=p([3,NaN,1/0,5,2]);return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(C),{label:"请求量趋势",values:e.value,tone:"default",height:44,unit:"次/秒",precision:1,"show-last":""},null,8,["values"]),i(n(C),{label:"拦截趋势",values:t.value,tone:"danger",height:44,unit:"次",precision:0,"show-last":""},null,8,["values"]),i(n(C),{label:"单点数据",values:[42],tone:"success",height:44,unit:"次",precision:0,"show-last":""}),i(n(C),{label:"含非有限值",values:r.value,tone:"warning",height:44,unit:"次",precision:0,"show-last":""},null,8,["values"]),i(n(C),{label:"空数据",values:[],height:44}),l[0]||(l[0]=d("span",{class:"hx-muted"},"show-last 在图表上方显示最新值；label 同时用于可见说明与 aria-label 摘要；空数据与全无效值显示空态，单点显示圆点。",-1))],2))}}),nn=v(on,[["__scopeId","data-v-9ecd0a5c"]]),dn=y({__name:"DemoAreaChart",props:{dark:{type:Boolean}},setup(o){const e=p("1h"),t=p(["20:00","20:15","20:30","20:45","21:00"]),r=p([{name:"流量",values:[820,930,1010,960,1120]},{name:"拦截",values:[42,51,38,60,47]}]),a=p(["00:00","04:00","08:00","12:00","16:00","20:00","24:00"]),l=p([{name:"流量",values:[420,360,760,1240,1380,980,520]},{name:"拦截",values:[18,14,32,64,72,45,22]}]),b=p(["00:00","06:00","12:00","18:00"]),H=p([{name:"流量",values:[0,0,0,0]}]);return(q,_)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(oe),{label:"时间范围",modelValue:e.value,"onUpdate:modelValue":_[0]||(_[0]=D=>e.value=D),options:["1h","24h"]},null,8,["modelValue"]),i(n(z),{label:"流量与拦截趋势",series:e.value==="1h"?r.value:l.value,labels:e.value==="1h"?t.value:a.value,height:220,unit:"次",precision:0},null,8,["series","labels"]),i(n(z),{label:"全零数据",series:H.value,labels:b.value,height:160,unit:"次",precision:0},null,8,["series","labels"]),i(n(z),{label:"空数据",series:[],height:160}),_[1]||(_[1]=d("span",{class:"hx-muted"},"时间范围由宿主切换（HnSegmented 改变传入的 series/labels）；组件本身无状态、不发起请求。",-1))],2))}}),un=v(dn,[["__scopeId","data-v-97067f70"]]),pn=y({__name:"DemoDonut",props:{dark:{type:Boolean}},setup(o){const e=p([{label:"放行",value:8240,tone:"success"},{label:"拦截",value:1860,tone:"danger"},{label:"观察",value:420,tone:"warning"},{label:"限流",value:0,tone:"info"}]),t=p([{label:"放行",value:0,tone:"success"},{label:"拦截",value:0,tone:"danger"}]);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(U),{label:"处置结果分布",segments:e.value,unit:"次",size:148},null,8,["segments"]),i(n(U),{label:"零值分段",segments:t.value,unit:"次",precision:0,size:128},null,8,["segments"]),i(n(U),{label:"空数据",segments:[]}),a[0]||(a[0]=d("span",{class:"hx-muted"},"图例同时给出计数与占比；零值分段不进环形但在图例中弱化保留（0 / 0%）；全部为零时显示中性轨道环。",-1))],2))}}),cn=v(pn,[["__scopeId","data-v-3c1a2398"]]),mn=y({__name:"DemoBarRank",props:{dark:{type:Boolean}},setup(o){const e=p([{label:"SQL 注入特征",value:1280,tag:"自定义"},{label:"路径穿越",value:960,tag:"内置"},{label:"CC 频率限制",value:720,tag:"CC"},{label:"恶意 Bot 特征",value:410,tag:"内置"},{label:"敏感文件探测",value:160,tag:"自定义"},{label:"扫描器探测",value:90,tag:"内置"},{label:"待观察规则",value:0,tag:"自定义"}]);return(t,r)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(E),{label:"命中规则排行 Top 5",items:e.value,unit:"次",precision:0,limit:5},null,8,["items"]),i(n(E),{label:"完整排行（含零值）",items:e.value,unit:"次",precision:0},null,8,["items"]),i(n(E),{label:"空数据",items:[]}),r[0]||(r[0]=d("span",{class:"hx-muted"},"默认按数值降序；limit 取前 N 条；show-rank 控制序号；零值保留行并弱化；max 可固定比例上限。",-1))],2))}}),kn=v(mn,[["__scopeId","data-v-8777b6cd"]]),yn=y({__name:"DemoCodeBlock",props:{dark:{type:Boolean}},setup(o){const e=['const endpoint = "https://example.invalid/api";','fetch(endpoint, { method: "POST" });'].join(`
`),t=["@@ -1,3 +1,3 @@",' const api = "/v1";',"-const timeout = 3000;","+const timeout = 8000;"].join(`
`);return(r,a)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(te),{code:n(e),language:"ts",label:"请求示例"},null,8,["code"]),i(n(te),{code:n(t),language:"diff",diff:"",label:"变更对比"},null,8,["code"])],2))}}),vn=v(yn,[["__scopeId","data-v-844dcef0"]]),fn={role:"status"},bn=y({__name:"DemoCopyButton",props:{dark:{type:Boolean}},setup(o){const e=p("等待操作"),t=['const endpoint = "https://example.invalid/api";','fetch(endpoint, { method: "POST" });'].join(`
`);function r(){e.value="已复制，宿主收到 copied"}function a(){e.value="复制失败，宿主收到 failed"}return(l,b)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(at),{text:n(t),label:"复制请求示例","manual-fallback":"",onCopied:r,onFailed:a},null,8,["text"]),d("span",fn,f(e.value),1)],2))}}),gn=v(bn,[["__scopeId","data-v-50ff4473"]]),xn=y({__name:"DemoRepeatable",props:{dark:{type:Boolean}},setup(o){const e=[{key:"field",label:"匹配字段",type:"select",required:!0,defaultValue:"path",options:[{value:"path",label:"请求路径",description:"按 URL 路径匹配"},{value:"method",label:"请求方法"},{value:"ip",label:"来源 IP"}]},{key:"op",label:"运算符",type:"radio",required:!0,defaultValue:"包含",options:["等于","包含","正则"]},{key:"value",label:"匹配值",required:!0,placeholder:"例如：/admin",span:"full"}],t=p([{field:"path",op:"包含",value:"/admin"}]),r=()=>t.value.map(a=>a.field+" "+a.op+" "+a.value).join("、")||"—";return(a,l)=>(s(),u("div",{class:m(["hx-root demo-stack",{"hx-dark":o.dark}])},[i(n(tt),{modelValue:t.value,"onUpdate:modelValue":l[0]||(l[0]=b=>t.value=b),fields:e,title:"规则条件","row-title":"条件","add-label":"添加条件",min:1,max:4,columns:2,"show-errors":""},null,8,["modelValue"]),d("span",null,"当前 "+f(t.value.length)+" 行："+f(r()),1)],2))}}),hn=v(xn,[["__scopeId","data-v-56fd6957"]]),_n={class:"cat-shell"},qn={class:"cat-header",role:"banner"},Hn={class:"cat-layout"},$n={class:"cat-nav hx-card",role:"navigation","aria-label":"组件目录"},Vn={class:"hx-line"},wn={class:"hx-muted"},Dn=["aria-expanded"],Sn={key:0,class:"cat-missing"},Pn={class:"cat-section"},Bn=["aria-pressed","onClick"],In={class:"cat-en"},Cn={class:"cat-main",role:"main"},Tn={class:"cat-title",role:"heading","aria-level":"1"},jn={class:"cat-name"},Rn={class:"hx-card cat-live"},Ln={class:"hx-card cat-reference"},Mn={class:"cat-tabs"},zn=["aria-pressed"],Un=["aria-pressed"],En=["disabled"],An={key:0},Nn={key:0,class:"cat-message",role:"status"},Fn={class:"cat-code","user-select":"",selectable:""},On={key:1,class:"cat-contract"},Gn={class:"cat-key"},Kn={class:"cat-type"},Yn={class:"hx-muted"},Wn={key:0,class:"hx-muted"},Jn={class:"cat-key"},Xn={class:"cat-type"},Zn={key:1,class:"hx-muted"},Qn={class:"cat-method-head"},ei={class:"cat-key"},ai={class:"cat-type"},ti={class:"cat-method-meta"},ri={class:"cat-method-hint"},si={class:"cat-method-call","user-select":"",selectable:""},li={class:"hx-card cat-tips"},ni=y({__name:"Catalog",setup(o){function e(){location.hash="/"}function t(){window.scrollTo(0,0)}async function r(S){await navigator.clipboard.writeText(S)}const a=p(0),l=p(!1),b=p(!1),H=p(""),q=p(!1),_=p(!1),D=p(""),w=re(()=>A[a.value]),N=A.map(({title:S,name:g,group:x,methods:B},O)=>({title:S,name:g,group:x,index:O,methods:B.map(de=>de.name).join(" ")})),F=re(()=>{const S=H.value.trim().toLowerCase();return[...new Set(N.map(g=>g.group))].map(g=>({title:g,items:N.filter(x=>x.group===g&&(x.name+" "+x.title+" "+x.group+" "+x.methods).toLowerCase().includes(S))})).filter(g=>g.items.length)});function ne(S){t(),a.value=S,q.value=!1,D.value=""}async function ie(){if(_.value)return;const S=a.value;_.value=!0;try{await r(w.value.code),S===a.value&&(D.value="示例代码已复制")}catch{S===a.value&&(D.value="复制失败，请长按或选中下方代码手动复制")}finally{_.value=!1}}return(S,g)=>(s(),u("div",{class:m(["hx-root catalog",{"hn-dark":l.value,"hx-dark":l.value}])},[d("div",_n,[d("div",qn,[d("button",{class:"hx-btn cat-back",onClick:e},"返回项目"),g[6]||(g[6]=d("span",{class:"cat-brand"},"Vuno JS",-1)),d("button",{class:"hx-btn cat-theme",onClick:g[0]||(g[0]=x=>l.value=!l.value)},f(l.value?"浅色模式":"深色模式"),1)]),d("div",Hn,[d("div",$n,[d("div",Vn,[g[7]||(g[7]=d("span",{class:"hx-heading"},"组件中心",-1)),d("span",wn,f(n(A).length)+" 个组件",1)]),d("button",{class:"hx-btn cat-menu","aria-expanded":q.value,onClick:g[1]||(g[1]=x=>q.value=!q.value)},[P(f(q.value?"收起目录":"切换组件"),1),g[8]||(g[8]=d("span",{class:"hx-chevron","aria-hidden":"true"},null,-1))],8,Dn),d("div",{class:m(["cat-directory",{"cat-show":q.value}])},[rt(d("input",{class:"cat-search hx-control","onUpdate:modelValue":g[2]||(g[2]=x=>H.value=x),placeholder:"搜索组件或方法名","aria-label":"搜索组件或方法名"},null,512),[[st,H.value]]),F.value.length?c("v-if",!0):(s(),u("div",Sn,[g[9]||(g[9]=P("没有匹配的组件",-1)),d("button",{class:"hx-btn cat-reset",onClick:g[3]||(g[3]=x=>H.value="")}," 清空搜索 ")])),(s(!0),u(T,null,j(F.value,x=>(s(),u("div",{key:x.title},[d("div",Pn,f(x.title),1),(s(!0),u(T,null,j(x.items,B=>(s(),u("button",{key:B.name,class:m(["hx-btn cat-item",{"cat-current":B.index===a.value}]),"aria-pressed":B.index===a.value,onClick:O=>ne(B.index)},[d("span",null,f(B.title),1),d("span",In,f(B.name.slice(2)),1)],10,Bn))),128))]))),128))],2)]),d("div",Cn,[d("div",Tn,[d("span",null,f(w.value.title),1),d("span",jn,f(w.value.name),1)]),d("div",Rn,[g[10]||(g[10]=d("div",{class:"cat-kicker"},"交互演示",-1)),a.value===0?(s(),k(ot,{key:0,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===1?(s(),k(it,{key:1,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===2?(s(),k(ut,{key:2,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===3?(s(),k(ct,{key:3,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===4?(s(),k(kt,{key:4,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===5?(s(),k(vt,{key:5,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===6?(s(),k(bt,{key:6,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===7?(s(),k(xt,{key:7,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===8?(s(),k(_t,{key:8,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===9?(s(),k(Ht,{key:9,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===10?(s(),k(wt,{key:10,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===11?(s(),k(St,{key:11,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===12?(s(),k(Bt,{key:12,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===13?(s(),k(Lt,{key:13,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===14?(s(),k(zt,{key:14,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===15?(s(),k(Et,{key:15,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===16?(s(),k(Ft,{key:16,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===17?(s(),k(Kt,{key:17,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===18?(s(),k(tr,{key:18,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===19?(s(),k(sr,{key:19,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===20?(s(),k(or,{key:20,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===21?(s(),k(ir,{key:21,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===22?(s(),k(ur,{key:22,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===23?(s(),k(cr,{key:23,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===24?(s(),k(kr,{key:24,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===25?(s(),k(vr,{key:25,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===26?(s(),k(br,{key:26,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===27?(s(),k(xr,{key:27,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===28?(s(),k(_r,{key:28,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===29?(s(),k(Hr,{key:29,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===30?(s(),k(Vr,{key:30,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===31?(s(),k(Dr,{key:31,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===32?(s(),k(Pr,{key:32,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===33?(s(),k(Ir,{key:33,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===34?(s(),k(Tr,{key:34,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===35?(s(),k(Rr,{key:35,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===36?(s(),k(Mr,{key:36,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===37?(s(),k(Er,{key:37,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===38?(s(),k(Nr,{key:38,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===39?(s(),k(Or,{key:39,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===40?(s(),k(Kr,{key:40,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===41?(s(),k(Wr,{key:41,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===42?(s(),k(Xr,{key:42,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===43?(s(),k(Qr,{key:43,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===44?(s(),k(as,{key:44,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===45?(s(),k(rs,{key:45,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===46?(s(),k(ls,{key:46,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===47?(s(),k(ns,{key:47,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===48?(s(),k(ds,{key:48,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===49?(s(),k(ps,{key:49,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===50?(s(),k(ms,{key:50,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===51?(s(),k(ys,{key:51,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===52?(s(),k(fs,{key:52,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===53?(s(),k(gs,{key:53,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===54?(s(),k(hs,{key:54,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===55?(s(),k(qs,{key:55,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===56?(s(),k($s,{key:56,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===57?(s(),k(ws,{key:57,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===58?(s(),k(Ss,{key:58,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===59?(s(),k(Bs,{key:59,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===60?(s(),k(Cs,{key:60,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===61?(s(),k(js,{key:61,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===62?(s(),k(Ls,{key:62,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===63?(s(),k(zs,{key:63,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===64?(s(),k(Es,{key:64,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===65?(s(),k(Ns,{key:65,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===66?(s(),k(Os,{key:66,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===67?(s(),k(Ks,{key:67,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===68?(s(),k(Ws,{key:68,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===69?(s(),k(Xs,{key:69,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===70?(s(),k(Qs,{key:70,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===71?(s(),k(al,{key:71,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===72?(s(),k(rl,{key:72,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===73?(s(),k(ll,{key:73,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===74?(s(),k(nl,{key:74,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===75?(s(),k(dl,{key:75,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===76?(s(),k(pl,{key:76,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===77?(s(),k(ml,{key:77,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===78?(s(),k(yl,{key:78,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===79?(s(),k(fl,{key:79,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===80?(s(),k(gl,{key:80,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===81?(s(),k(hl,{key:81,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===82?(s(),k(ql,{key:82,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===83?(s(),k($l,{key:83,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===84?(s(),k(wl,{key:84,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===85?(s(),k(Sl,{key:85,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===86?(s(),k(Il,{key:86,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===87?(s(),k(jl,{key:87,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===88?(s(),k(Ml,{key:88,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===89?(s(),k(Ul,{key:89,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===90?(s(),k(Al,{key:90,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===91?(s(),k(Fl,{key:91,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===92?(s(),k(Kl,{key:92,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===93?(s(),k(Jl,{key:93,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===94?(s(),k(Ql,{key:94,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===95?(s(),k(to,{key:95,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===96?(s(),k(lo,{key:96,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===97?(s(),k(io,{key:97,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===98?(s(),k(co,{key:98,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===99?(s(),k(ko,{key:99,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===100?(s(),k(vo,{key:100,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===101?(s(),k(go,{key:101,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===102?(s(),k(_o,{key:102,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===103?(s(),k($o,{key:103,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===104?(s(),k(Do,{key:104,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===105?(s(),k(Bo,{key:105,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===106?(s(),k(To,{key:106,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===107?(s(),k(Lo,{key:107,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===108?(s(),k(Uo,{key:108,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===109?(s(),k(No,{key:109,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===110?(s(),k(Go,{key:110,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===111?(s(),k(Wo,{key:111,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===112?(s(),k(Xo,{key:112,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===113?(s(),k(Qo,{key:113,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===114?(s(),k(an,{key:114,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===115?(s(),k(rn,{key:115,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===116?(s(),k(ln,{key:116,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===117?(s(),k(nn,{key:117,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===118?(s(),k(un,{key:118,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===119?(s(),k(cn,{key:119,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===120?(s(),k(kn,{key:120,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===121?(s(),k(vn,{key:121,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===122?(s(),k(gn,{key:122,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0),a.value===123?(s(),k(hn,{key:123,dark:l.value,class:"catalog-sample"},null,8,["dark"])):c("v-if",!0)]),d("div",Ln,[d("div",Mn,[d("button",{class:m(["hx-btn cat-source",{"cat-current":!b.value}]),"aria-pressed":!b.value,onClick:g[4]||(g[4]=x=>b.value=!1)}," 示例代码 ",10,zn),d("button",{class:m(["hx-btn cat-api",{"cat-current":b.value}]),"aria-pressed":b.value,onClick:g[5]||(g[5]=x=>b.value=!0)}," 接口说明 ",10,Un),b.value?c("v-if",!0):(s(),u("button",{key:0,class:"hx-btn hx-primary cat-copy",disabled:_.value,onClick:ie}," 复制代码 ",8,En))]),b.value?(s(),u("div",On,[g[13]||(g[13]=d("div",{class:"cat-subhead"},"属性",-1)),(s(!0),u(T,null,j(w.value.props,x=>(s(),u("div",{class:"cat-row",key:x.key},[d("span",Gn,f(x.key),1),d("span",Kn,f(x.type),1),d("span",Yn,f(x.required?"必填":"可选"),1)]))),128)),g[14]||(g[14]=d("div",{class:"cat-subhead"},"事件",-1)),w.value.events.length?c("v-if",!0):(s(),u("span",Wn,"无自定义事件")),(s(!0),u(T,null,j(w.value.events,x=>(s(),u("div",{class:"cat-row",key:x.key},[d("span",Jn,f(x.key),1),d("span",Xn,f(x.type==="[]"?"无参数":x.type),1)]))),128)),g[15]||(g[15]=d("div",{class:"cat-subhead"},"插槽",-1)),d("span",null,f(w.value.slots.length?w.value.slots.join("、"):"无插槽"),1),g[16]||(g[16]=d("div",{class:"cat-subhead"},"实例方法",-1)),w.value.methods.length?c("v-if",!0):(s(),u("span",Zn,"无公开实例方法")),(s(!0),u(T,null,j(w.value.methods,x=>(s(),u("div",{key:x.name,class:"cat-method"},[d("div",Qn,[d("span",ei,f(x.name),1),d("span",ai,f(x.signature),1)]),d("div",ti,[d("span",null,"平台："+f(x.platform),1),d("span",null,"参数："+f(x.paramsText)+" · 返回："+f(x.returns),1)]),d("span",ri,f(x.hint),1),g[12]||(g[12]=d("span",{class:"cat-method-label"},"ref 调用示例",-1)),d("span",si,f(x.call),1)]))),128))])):(s(),u("div",An,[g[11]||(g[11]=d("div",{class:"cat-note"},"先在应用入口引入 @vunojs-ui/vue/style.css",-1)),D.value?(s(),u("div",Nn,f(D.value),1)):c("v-if",!0),c(' 用 view 而非 text：uni H5 的 text 会把源码里的 \\n 转义还原成换行，\n                   导致含 `.join("\\\\n")` 的示例代码显示与复制不一致。 '),d("div",Fn,f(w.value.code),1)]))]),d("div",li,[g[17]||(g[17]=d("div",{class:"cat-subhead"},"平台说明",-1)),d("div",null,f(w.value.platform),1),g[18]||(g[18]=d("div",{class:"cat-subhead"},"常见错误",-1)),d("div",null,f(w.value.error),1)])])])])],2))}});export{ni as default};
