// Admin Pro 本地工作区：演示状态只写当前浏览器或小程序本地存储，不连接服务器。
// 读入时按版本逐字段校验；损坏、过期或结构不符的数据回落到初始演示数据。
import {
  navItems,
  orderChannels,
  orderStatuses,
  permissionOptions,
  todoOptions,
  type Campaign,
  type Channel,
  type Member,
  type Notice,
  type Order,
  type OrderStatus,
  type SectionKey,
} from "./admin-pro-data";

export const ADMIN_PRO_STORAGE_KEY = "vunojs.admin-pro.v1";
export const ADMIN_PRO_STORAGE_VERSION = 1;

export type TrendMode = "成交额" | "订单量";

export interface AdminProPrefs {
  dark: boolean;
  compact: boolean;
  notifyOrder: boolean;
  notifyWeekly: boolean;
  notifyStock: boolean;
}

export interface AdminProWorkspace {
  version: typeof ADMIN_PRO_STORAGE_VERSION;
  section: SectionKey;
  orders: Order[];
  campaigns: Campaign[];
  team: Member[];
  notices: Notice[];
  doneTodos: string[];
  trendMode: TrendMode;
  orderPageSize: number;
  prefs: AdminProPrefs;
}

export type WorkspaceRead =
  | { status: "ok"; workspace: AdminProWorkspace }
  | { status: "empty" }
  | { status: "invalid" }
  | { status: "error" };

type UniStorage = {
  getStorageSync: (key: string) => unknown;
  setStorageSync: (key: string, value: string) => void;
  removeStorageSync?: (key: string) => void;
};

function getUniStorage(): UniStorage | null {
  const api = (globalThis as { uni?: Partial<UniStorage> }).uni;
  if (!api) return null;
  if (typeof api.getStorageSync !== "function" || typeof api.setStorageSync !== "function") return null;
  return api as UniStorage;
}

function getWebStorage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export function readAdminProWorkspace(): WorkspaceRead {
  let raw: unknown;
  try {
    const uni = getUniStorage();
    if (uni) {
      raw = uni.getStorageSync(ADMIN_PRO_STORAGE_KEY);
      if (raw === "" || raw === undefined || raw === null) return { status: "empty" };
    } else {
      const web = getWebStorage();
      if (!web) return { status: "error" };
      raw = web.getItem(ADMIN_PRO_STORAGE_KEY);
      if (raw === null) return { status: "empty" };
    }
  } catch {
    return { status: "error" };
  }
  try {
    const parsed: unknown = typeof raw === "string" ? JSON.parse(raw) : raw;
    const workspace = parseAdminProWorkspace(parsed);
    return workspace ? { status: "ok", workspace } : { status: "invalid" };
  } catch {
    return { status: "invalid" };
  }
}

export function writeAdminProWorkspace(workspace: AdminProWorkspace): boolean {
  try {
    const payload = JSON.stringify(workspace);
    const uni = getUniStorage();
    if (uni) {
      uni.setStorageSync(ADMIN_PRO_STORAGE_KEY, payload);
    } else {
      const web = getWebStorage();
      if (!web) return false;
      web.setItem(ADMIN_PRO_STORAGE_KEY, payload);
    }
    return true;
  } catch {
    return false;
  }
}

export function clearAdminProWorkspace(): boolean {
  try {
    const uni = getUniStorage();
    if (uni) {
      if (uni.removeStorageSync) uni.removeStorageSync(ADMIN_PRO_STORAGE_KEY);
      else uni.setStorageSync(ADMIN_PRO_STORAGE_KEY, "");
    } else {
      const web = getWebStorage();
      if (!web) return false;
      web.removeItem(ADMIN_PRO_STORAGE_KEY);
    }
    return true;
  } catch {
    return false;
  }
}

type Dict = Record<string, unknown>;

function isDict(value: unknown): value is Dict {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === "string" && value.length <= 2000;
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isFlag(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function isArrayOf<T>(value: unknown, check: (item: unknown) => item is T, max: number): value is T[] {
  return Array.isArray(value) && value.length <= max && value.every((item) => check(item));
}

function isSection(value: unknown): value is SectionKey {
  return navItems.some((item) => item.key === value);
}

function isOrderStatus(value: unknown): value is OrderStatus {
  return orderStatuses.some((status) => status === value);
}

function isChannel(value: unknown): value is Channel {
  return orderChannels.some((channel) => channel === value);
}

function isOrder(value: unknown): value is Order {
  if (!isDict(value)) return false;
  return (
    isText(value.id) &&
    isText(value.customer) &&
    isText(value.contact) &&
    isText(value.product) &&
    isNumber(value.qty) &&
    Number.isInteger(value.qty) &&
    value.qty >= 1 &&
    value.qty <= 9999 &&
    isNumber(value.amount) &&
    value.amount >= 0 &&
    isOrderStatus(value.status) &&
    isChannel(value.channel) &&
    isText(value.date) &&
    isText(value.time)
  );
}

function isCampaign(value: unknown): value is Campaign {
  if (!isDict(value)) return false;
  const status = value.status;
  if (status !== "进行中" && status !== "已结束" && status !== "待开始") return false;
  return (
    isText(value.id) &&
    isText(value.name) &&
    isText(value.channel) &&
    isText(value.period) &&
    isNumber(value.budget) &&
    value.budget >= 0 &&
    isNumber(value.spent) &&
    value.spent >= 0 &&
    isNumber(value.revenue) &&
    value.revenue >= 0 &&
    isNumber(value.leads) &&
    value.leads >= 0
  );
}

function isMember(value: unknown): value is Member {
  if (!isDict(value)) return false;
  if (!isArrayOf(value.grants, isText, permissionOptions.length)) return false;
  if (!value.grants.every((grant) => permissionOptions.includes(grant))) return false;
  return (
    isText(value.key) &&
    isText(value.name) &&
    isText(value.role) &&
    isText(value.dept) &&
    isFlag(value.active)
  );
}

function isNotice(value: unknown): value is Notice {
  if (!isDict(value)) return false;
  return (
    isText(value.key) &&
    isText(value.title) &&
    isText(value.detail) &&
    isText(value.time) &&
    isFlag(value.read) &&
    isSection(value.to)
  );
}

function isPrefs(value: unknown): value is AdminProPrefs {
  return (
    isDict(value) &&
    isFlag(value.dark) &&
    isFlag(value.compact) &&
    isFlag(value.notifyOrder) &&
    isFlag(value.notifyWeekly) &&
    isFlag(value.notifyStock)
  );
}

export function parseAdminProWorkspace(value: unknown): AdminProWorkspace | null {
  if (!isDict(value) || value.version !== ADMIN_PRO_STORAGE_VERSION) return null;
  const { section, orders, campaigns, team, notices, doneTodos, trendMode, orderPageSize, prefs } = value;
  if (!isSection(section)) return null;
  if (!isArrayOf(orders, isOrder, 500)) return null;
  if (!isArrayOf(campaigns, isCampaign, 200)) return null;
  if (!isArrayOf(team, isMember, 200) || team.length === 0) return null;
  if (!isArrayOf(notices, isNotice, 200)) return null;
  if (!isArrayOf(doneTodos, isText, todoOptions.length)) return null;
  if (!doneTodos.every((item) => todoOptions.includes(item))) return null;
  if (trendMode !== "成交额" && trendMode !== "订单量") return null;
  if (orderPageSize !== 4 && orderPageSize !== 8 && orderPageSize !== 12 && orderPageSize !== 16) return null;
  if (!isPrefs(prefs)) return null;
  return {
    version: ADMIN_PRO_STORAGE_VERSION,
    section,
    orders,
    campaigns,
    team,
    notices,
    doneTodos,
    trendMode,
    orderPageSize,
    prefs,
  };
}
