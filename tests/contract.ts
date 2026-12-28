import {HnSelect,HnDatePicker,HnInputNumber,HnProTable,HnTree} from '@vunojs-ui/vue';
type P<T extends abstract new (...args:any)=>any> = InstanceType<T>['$props'];
const single:P<typeof HnSelect>={label:'x',options:['a'],modelValue:'a','onUpdate:modelValue':(v:string)=>{}};
const multi:P<typeof HnSelect>={label:'x',multiple:true,options:['a'],modelValue:['a'],'onUpdate:modelValue':(v:string[])=>{}};
const date:P<typeof HnDatePicker>={label:'x',range:true,modelValue:['2026-12-25','2026-12-26'],'onUpdate:modelValue':(v:string[])=>{}};
// @ts-expect-error multiple requires array
const bad:P<typeof HnSelect>={label:'x',multiple:true,options:['a'],modelValue:'a'};
// @ts-expect-error range requires array
const badDate:P<typeof HnDatePicker>={label:'x',range:true,modelValue:'2026-12-25'};
