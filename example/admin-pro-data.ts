export type SectionKey = "dashboard" | "orders" | "customers" | "campaigns" | "team" | "settings";
export type OrderStatus = "待付款" | "待发货" | "已发货" | "已完成" | "已退款";
export type Channel = "小程序" | "官网" | "门店" | "分销";
export type Tier = "黑金" | "金卡" | "银卡" | "普通";

export interface NavItem {
  key: SectionKey;
  label: string;
  group: string;
  icon: NavIcon;
}
export type NavIcon =
  | "layout-dashboard"
  | "shopping-cart"
  | "users"
  | "megaphone"
  | "shield-check"
  | "settings";
export const navItems: NavItem[] = [
  { key: "dashboard", label: "工作台", group: "总览", icon: "layout-dashboard" },
  { key: "orders", label: "订单中心", group: "业务", icon: "shopping-cart" },
  { key: "customers", label: "客户管理", group: "业务", icon: "users" },
  { key: "campaigns", label: "营销活动", group: "增长", icon: "megaphone" },
  { key: "team", label: "团队与权限", group: "管理", icon: "shield-check" },
  { key: "settings", label: "系统设置", group: "管理", icon: "settings" },
];
export const pageMeta: Record<SectionKey, { title: string; subtitle: string; eyebrow: string }> = {
  dashboard: { title: "工作台", subtitle: "欢迎回来，林晓。这里是今天的运营概况。", eyebrow: "2026 年 12 月 24 日 · 周四" },
  orders: { title: "订单中心", subtitle: "查看全渠道订单，处理发货与售后进度。", eyebrow: "业务 · 订单履约" },
  customers: { title: "客户管理", subtitle: "按等级与消费贡献查看客户，跟进近期互动。", eyebrow: "业务 · 客户资产" },
  campaigns: { title: "营销活动", subtitle: "跟踪投放进度与转化，规划下一波增长。", eyebrow: "增长 · 投放与转化" },
  team: { title: "团队与权限", subtitle: "维护组织架构与成员权限；权限变更仅保存在当前浏览器。", eyebrow: "管理 · 组织与权限" },
  settings: { title: "系统设置", subtitle: "调整界面偏好与消息提醒；更改会自动保存在此浏览器。", eyebrow: "管理 · 偏好与数据" },
};

export const today = "2026-12-24";
export const orderStatuses: OrderStatus[] = ["待付款", "待发货", "已发货", "已完成", "已退款"];
export const orderChannels: Channel[] = ["小程序", "官网", "门店", "分销"];
export const channels = orderChannels;

export interface Order {
  id: string;
  customer: string;
  contact: string;
  product: string;
  qty: number;
  amount: number;
  status: OrderStatus;
  channel: Channel;
  date: string;
  time: string;
}
const products = [
  "山野手账礼盒",
  "冬日暖灯套装",
  "新年限定红包",
  "雾蓝香薰礼盒",
  "星轨胶片相机",
  "檐下雨声蓝牙音箱",
  "松木桌面收纳",
  "手绘城市明信片",
  "云朵保温杯",
  "暖绒盖毯",
];
const amountSeed = [2999, 698, 1880, 499, 2680, 1290, 899, 4250, 1299, 368];
const times = ["09:42", "10:24", "10:40", "11:08", "11:36", "12:02", "13:18", "14:06"];
const orderDays: [string, number][] = [
  ["2026-12-24", 6],
  ["2026-12-23", 4],
  ["2026-12-22", 3],
  ["2026-12-21", 3],
  ["2026-12-20", 3],
  ["2026-12-19", 3],
  ["2026-12-18", 3],
  ["2026-12-17", 3],
  ["2026-12-16", 4],
  ["2026-12-14", 4],
  ["2026-12-11", 4],
];
const statusPlan: OrderStatus[] = [
  "待付款",
  "待发货",
  "已完成",
  "已完成",
  "已发货",
  "已完成",
  "待付款",
  "已完成",
  "已发货",
  "已完成",
  "待发货",
  "已完成",
  "已退款",
  "已完成",
  "已完成",
  "已发货",
  "已完成",
  "待发货",
  "已完成",
  "已完成",
  "已发货",
  "已完成",
  "待付款",
  "已完成",
  "已完成",
  "已退款",
  "待发货",
  "已完成",
  "已发货",
  "已完成",
  "已完成",
  "待发货",
  "已完成",
  "已退款",
  "已发货",
  "已完成",
  "已完成",
  "已发货",
  "已完成",
  "已完成",
];

export interface Customer {
  id: string;
  name: string;
  contact: string;
  city: string;
  tier: Tier;
  total: number;
  count: number;
  lastActive: string;
  health: number;
  tags: string[];
}
export const customers: Customer[] = [
  { id: "C-01", name: "山间工作室", contact: "周予安", city: "杭州", tier: "金卡", total: 128640, count: 24, lastActive: "今天 10:12", health: 92, tags: ["内容联名", "高复购"] },
  { id: "C-02", name: "拾光杂货", contact: "林之遥", city: "成都", tier: "银卡", total: 64280, count: 13, lastActive: "昨天 16:40", health: 78, tags: ["杂货", "稳定复购"] },
  { id: "C-03", name: "海岸画廊", contact: "陈知远", city: "厦门", tier: "金卡", total: 96420, count: 18, lastActive: "12-22 14:20", health: 85, tags: ["艺术展", "联名"] },
  { id: "C-04", name: "木星书店", contact: "沈星遥", city: "南京", tier: "银卡", total: 42180, count: 9, lastActive: "12-20 11:08", health: 74, tags: ["书店", "内容合作"] },
  { id: "C-05", name: "雾岛花艺", contact: "顾清禾", city: "苏州", tier: "普通", total: 18760, count: 5, lastActive: "12-18 09:40", health: 61, tags: ["新客"] },
  { id: "C-06", name: "北辰文创", contact: "江一帆", city: "北京", tier: "黑金", total: 208300, count: 37, lastActive: "今天 09:40", health: 96, tags: ["年度合作", "高价值"] },
  { id: "C-07", name: "云间茶事", contact: "苏晚晴", city: "大理", tier: "银卡", total: 55920, count: 12, lastActive: "12-19 15:30", health: 76, tags: ["茶空间"] },
  { id: "C-08", name: "野旷设计", contact: "贺川", city: "上海", tier: "金卡", total: 89410, count: 16, lastActive: "12-23 17:05", health: 83, tags: ["设计", "礼赠"] },
  { id: "C-09", name: "夏至烘焙", contact: "唐可心", city: "广州", tier: "普通", total: 22360, count: 6, lastActive: "12-15 10:24", health: 58, tags: ["新客", "节日礼盒"] },
  { id: "C-10", name: "松果家居", contact: "白露", city: "深圳", tier: "黑金", total: 176240, count: 31, lastActive: "12-21 13:16", health: 90, tags: ["长期合作", "家居"] },
];
export const customerTiers = ["全部", "黑金", "金卡", "银卡", "普通"];

export function makeOrders(): Order[] {
  const list: Order[] = [];
  let i = 0;
  for (const [day, count] of orderDays) {
    for (let n = 0; n < count; n++, i++) {
      const customer = customers[i % customers.length];
      list.push({
        id: "SO-" + (9001 + i),
        customer: customer.name,
        contact: customer.contact,
        product: products[i % products.length],
        qty: 1 + (i % 3),
        amount: amountSeed[i % amountSeed.length] * (1 + (i % 3)),
        status: statusPlan[i],
        channel: orderChannels[i % orderChannels.length],
        date: day,
        time: times[i % times.length],
      });
    }
  }
  return list;
}

export interface Campaign {
  id: string;
  name: string;
  channel: string;
  period: string;
  status: "进行中" | "已结束" | "待开始";
  budget: number;
  spent: number;
  revenue: number;
  leads: number;
}
export const campaignSeed: Campaign[] = [
  { id: "CP-041", name: "冬日暖礼季", channel: "全渠道", period: "12-10 — 12-25", status: "进行中", budget: 60000, spent: 38400, revenue: 128600, leads: 1820 },
  { id: "CP-040", name: "双旦预购计划", channel: "小程序", period: "12-26 — 01-05", status: "待开始", budget: 40000, spent: 0, revenue: 0, leads: 0 },
  { id: "CP-039", name: "山野手账联名", channel: "官网 / 门店", period: "12-01 — 12-20", status: "进行中", budget: 28000, spent: 24700, revenue: 76300, leads: 960 },
  { id: "CP-038", name: "黑五会员日", channel: "全渠道", period: "11-20 — 11-30", status: "已结束", budget: 52000, spent: 52000, revenue: 142800, leads: 2140 },
];

export interface Member {
  key: string;
  name: string;
  role: string;
  dept: string;
  active: boolean;
  grants: string[];
}
export const permissionOptions = ["查看数据", "管理订单", "编辑内容", "管理成员", "系统设置"];
export const deptNodes = [
  { key: "all", label: "全部成员" },
  { key: "ops", label: "运营组" },
  { key: "design", label: "设计组" },
  { key: "content", label: "内容组" },
  { key: "tech", label: "技术组" },
];
export const teamSeed: Member[] = [
  { key: "lin", name: "林晓", role: "运营管理员", dept: "ops", active: true, grants: [...permissionOptions] },
  { key: "chen", name: "陈雨", role: "内容编辑", dept: "content", active: true, grants: ["查看数据", "编辑内容"] },
  { key: "zhou", name: "周宁", role: "设计师", dept: "design", active: true, grants: ["查看数据", "编辑内容"] },
  { key: "zhang", name: "张远", role: "数据分析师", dept: "tech", active: true, grants: ["查看数据"] },
  { key: "su", name: "苏青", role: "客服专员", dept: "ops", active: true, grants: ["查看数据", "管理订单"] },
  { key: "he", name: "何川", role: "系统管理员", dept: "tech", active: false, grants: ["查看数据", "管理成员", "系统设置"] },
];

export interface Notice {
  key: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  to: SectionKey;
}
export const noticeSeed: Notice[] = [
  { key: "n1", title: "3 个订单等待发货", detail: "今日 10:40 前付款的订单已进入待发货队列。", time: "2 分钟前", read: false, to: "orders" },
  { key: "n2", title: "北辰文创提交了新需求", detail: "年度联名套盒计划加单 200 套，请及时跟进。", time: "30 分钟前", read: false, to: "customers" },
  { key: "n3", title: "冬日暖礼季预算使用已达标", detail: "当前预算使用率 64%，成交额 ¥128,600。", time: "1 小时前", read: true, to: "campaigns" },
];

export const todoOptions = [
  "确认冬日暖礼季主视觉终稿",
  "审核 3 条待发布内容",
  "跟进北辰文创年度联名需求",
  "复核本周退款订单",
  "同步 12 月团队排班",
];
export const activitySeed = [
  { key: "a1", title: "陈雨 更新了活动「冬日暖礼季」的落地页", time: "10:24" },
  { key: "a2", title: "周宁 上传了 6 张商品主图", time: "09:52" },
  { key: "a3", title: "系统 自动归档了 2 笔已退款订单", time: "09:30" },
  { key: "a4", title: "林晓 调整了运营组成员的订单权限", time: "昨天 18:10" },
  { key: "a5", title: "张远 导出了 11 月渠道分析报表", time: "昨天 16:36" },
];

export function money(value: number) {
  return value.toLocaleString("zh-CN");
}
export function compactMoney(value: number) {
  return value >= 10000 ? (value / 10000).toFixed(1) + "万" : money(value);
}
export function nextStatus(status: OrderStatus): OrderStatus | null {
  if (status === "待付款") return "待发货";
  if (status === "待发货") return "已发货";
  if (status === "已发货") return "已完成";
  return null;
}
