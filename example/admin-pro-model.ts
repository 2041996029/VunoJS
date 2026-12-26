import { computed, ref, watch } from "vue";
import {
  campaignSeed,
  customers,
  makeOrders,
  money,
  noticeSeed,
  nextStatus,
  teamSeed,
  todoOptions,
  today,
  type Campaign,
  type Channel,
  type Customer,
  type Member,
  type Notice,
  type Order,
  type OrderStatus,
  type SectionKey,
} from "./admin-pro-data";
import {
  ADMIN_PRO_STORAGE_VERSION,
  clearAdminProWorkspace,
  readAdminProWorkspace,
  writeAdminProWorkspace,
  type AdminProWorkspace,
  type TrendMode,
} from "./admin-pro-workspace";

export * from "./admin-pro-data";

export function useAdminPro() {
  const restored = readAdminProWorkspace();
  const saved = restored.status === "ok" ? restored.workspace : null;
  const section = ref<SectionKey>(saved?.section ?? "dashboard");
  const orders = ref<Order[]>(saved ? saved.orders.map((order) => ({ ...order })) : makeOrders());
  const selectedOrders = ref<string[]>([]);
  const orderQuery = ref("");
  const orderStatus = ref("全部");
  const orderChannel = ref("全部");
  const orderPage = ref(1);
  const orderPageSize = ref(saved?.orderPageSize ?? 8);
  const detailOpen = ref(false);
  const detailOrder = ref<Order | null>(null);
  const createOpen = ref(false);
  const draft = ref({ customer: "", product: "", channel: "官网" as Channel, amount: null as number | null });
  const canCreate = computed(() => !!draft.value.customer.trim() && !!draft.value.product.trim() && (draft.value.amount || 0) > 0);

  const message = ref("");
  const toastKind = ref<"info" | "success" | "error">("success");
  function say(text: string, kind: "info" | "success" | "error" = "success") {
    toastKind.value = kind;
    message.value = text;
  }
  // 本地快照损坏 / 存储不可用时，除一次性 toast 外保留一条可关闭的可见提示；重置演示数据后清除。
  const storageNotice = ref(restored.status === "invalid" || restored.status === "error");
  if (restored.status === "invalid" || restored.status === "error") {
    say("已保存的演示数据不可读，已恢复初始状态", "info");
  }

  const filteredOrders = computed(() => {
    const q = orderQuery.value.trim().toLowerCase();
    return orders.value.filter(
      (o) =>
        (orderStatus.value === "全部" || o.status === orderStatus.value) &&
        (orderChannel.value === "全部" || o.channel === orderChannel.value) &&
        (!q || (o.customer + " " + o.id + " " + o.product + " " + o.contact).toLowerCase().includes(q)),
    );
  });
  const pagedOrders = computed(() =>
    filteredOrders.value.slice((orderPage.value - 1) * orderPageSize.value, orderPage.value * orderPageSize.value),
  );
  watch([orderQuery, orderStatus, orderChannel], () => {
    orderPage.value = 1;
    selectedOrders.value = [];
  });
  watch([orderPageSize, () => filteredOrders.value.length], () => {
    const pages = Math.max(1, Math.ceil(filteredOrders.value.length / orderPageSize.value));
    if (orderPage.value > pages) orderPage.value = pages;
  });
  const orderColumns = [
    { key: "customer", label: "客户" },
    { key: "number", label: "订单号" },
    { key: "amount", label: "金额" },
    { key: "channel", label: "渠道" },
    { key: "status", label: "状态" },
    { key: "date", label: "下单时间" },
  ];
  function orderRow(o: Order) {
    return {
      id: o.id,
      customer: o.customer,
      number: o.id,
      amount: "¥" + money(o.amount),
      channel: o.channel,
      status: o.status,
      date: o.date.slice(5) + " " + o.time,
    };
  }
  const pagedRows = computed(() => pagedOrders.value.map(orderRow));
  const recentRows = computed(() => orders.value.slice(0, 4).map(orderRow));
  const selectedPending = computed(() => selectedOrders.value.filter((id) => orders.value.some((o) => o.id === id && o.status === "待发货")).length);
  function resetOrderFilters() {
    orderQuery.value = "";
    orderStatus.value = "全部";
    orderChannel.value = "全部";
    orderPage.value = 1;
    selectedOrders.value = [];
  }
  function openOrder(id: string) {
    const order = orders.value.find((o) => o.id === id);
    if (!order) return;
    detailOrder.value = order;
    detailOpen.value = true;
  }
  function advanceCurrent() {
    const order = detailOrder.value;
    if (!order) return;
    const next = nextStatus(order.status);
    if (!next) return;
    order.status = next;
    say(`订单 ${order.id} 已更新为「${next}」`);
  }
  function batchShip() {
    const ids = new Set(selectedOrders.value);
    let count = 0;
    for (const order of orders.value) {
      if (ids.has(order.id) && order.status === "待发货") {
        order.status = "已发货";
        count++;
      }
    }
    selectedOrders.value = [];
    say(count ? `已为 ${count} 个订单发货` : "所选订单中没有待发货订单", count ? "success" : "info");
  }
  function openCreate(customer = "") {
    draft.value = { customer, product: "", channel: "官网", amount: null };
    createOpen.value = true;
  }
  function submitCreate() {
    if (!canCreate.value) return;
    const o: Order = {
      id: "SO-" + (9001 + orders.value.length),
      customer: draft.value.customer.trim(),
      contact: customers.find((c) => c.name === draft.value.customer)?.contact || "新客户",
      product: draft.value.product.trim(),
      qty: 1,
      amount: draft.value.amount || 0,
      status: "待付款",
      channel: draft.value.channel,
      date: today,
      time: "刚刚",
    };
    orders.value.unshift(o);
    createOpen.value = false;
    section.value = "orders";
    resetOrderFilters();
    say(`订单 ${o.id} 已创建，等待付款`);
  }

  const customerQuery = ref("");
  const customerTier = ref("全部");
  const customerPage = ref(1);
  const customerPageSize = 6;
  const customerOpen = ref(false);
  const customerActive = ref<Customer | null>(null);
  const filteredCustomers = computed(() => {
    const q = customerQuery.value.trim().toLowerCase();
    return customers.filter(
      (c) =>
        (customerTier.value === "全部" || c.tier === customerTier.value) &&
        (!q || (c.name + " " + c.contact + " " + c.city + " " + c.tags.join(" ")).toLowerCase().includes(q)),
    );
  });
  const pagedCustomers = computed(() =>
    filteredCustomers.value.slice((customerPage.value - 1) * customerPageSize, customerPage.value * customerPageSize),
  );
  watch([customerQuery, customerTier], () => (customerPage.value = 1));
  watch(
    () => filteredCustomers.value.length,
    () => {
      const pages = Math.max(1, Math.ceil(filteredCustomers.value.length / customerPageSize));
      if (customerPage.value > pages) customerPage.value = pages;
    },
  );
  function openCustomer(id: string) {
    const c = customers.find((x) => x.id === id);
    if (!c) return;
    customerActive.value = c;
    customerOpen.value = true;
  }
  const customerEvents = computed(() => {
    const c = customerActive.value;
    if (!c) return [];
    return [
      { key: "t1", title: `最近活跃 · ${c.lastActive}`, time: "最近" },
      { key: "t2", title: `累计 ${c.count} 笔订单 · ¥${money(c.total)}`, time: "历史" },
      { key: "t3", title: `客户标签：${c.tags.join("、")}`, time: "画像" },
    ];
  });

  const campaigns = ref<Campaign[]>(saved ? saved.campaigns.map((c) => ({ ...c })) : campaignSeed.map((c) => ({ ...c })));
  const campaignStatus = ref("全部");
  const filteredCampaigns = computed(() =>
    campaigns.value.filter((c) => campaignStatus.value === "全部" || c.status === campaignStatus.value),
  );
  const campaignDialogOpen = ref(false);
  const campaignDraft = ref({ name: "", channel: "官网", budget: null as number | null });
  const canAddCampaign = computed(() => !!campaignDraft.value.name.trim() && (campaignDraft.value.budget || 0) > 0);
  function openCampaign() {
    campaignDraft.value = { name: "", channel: "官网", budget: null };
    campaignDialogOpen.value = true;
  }
  function addCampaign() {
    if (!canAddCampaign.value) return;
    const c: Campaign = {
      id: "CP-0" + (42 + campaigns.value.length),
      name: campaignDraft.value.name.trim(),
      channel: campaignDraft.value.channel,
      period: "12-26 — 01-08",
      status: "待开始",
      budget: campaignDraft.value.budget || 0,
      spent: 0,
      revenue: 0,
      leads: 0,
    };
    campaigns.value.unshift(c);
    campaignDialogOpen.value = false;
    campaignStatus.value = "全部";
    say(`活动「${c.name}」已创建`);
  }
  function budgetPercent(c: Campaign) {
    return c.budget ? Math.min(100, Math.round((c.spent / c.budget) * 100)) : 0;
  }

  const dept = ref<string[]>(["all"]);
  const team = ref<Member[]>(
    saved ? saved.team.map((m) => ({ ...m, grants: [...m.grants] })) : teamSeed.map((m) => ({ ...m, grants: [...m.grants] })),
  );
  const memberKey = ref("lin");
  const activeMember = computed(
    () => team.value.find((m) => m.key === memberKey.value) || team.value[0]!,
  );
  const visibleMembers = computed(() =>
    team.value.filter((m) => dept.value.includes("all") || dept.value.includes(m.dept)),
  );
  function chooseDept(value: string | string[]) {
    dept.value = Array.isArray(value) ? value : [value];
  }

  const notices = ref<Notice[]>(saved ? saved.notices.map((n) => ({ ...n })) : noticeSeed.map((n) => ({ ...n })));
  const noticeOpen = ref(false);
  const unread = computed(() => notices.value.filter((n) => !n.read).length);
  function openNotice(n: Notice) {
    n.read = true;
    noticeOpen.value = false;
    section.value = n.to;
  }
  function readAllNotices() {
    for (const n of notices.value) n.read = true;
    say("已全部标为已读");
  }

  const dark = ref(saved?.prefs.dark ?? false);
  const compact = ref(saved?.prefs.compact ?? false);
  const notifyOrder = ref(saved?.prefs.notifyOrder ?? true);
  const notifyWeekly = ref(saved?.prefs.notifyWeekly ?? false);
  const notifyStock = ref(saved?.prefs.notifyStock ?? true);
  function resetPrefs() {
    dark.value = false;
    compact.value = false;
    notifyOrder.value = true;
    notifyWeekly.value = false;
    notifyStock.value = true;
    trendMode.value = "成交额";
    orderPageSize.value = 8;
    say("已恢复默认设置", "info");
  }
  function savePrefs() {
    if (persistWorkspace()) say("设置已保存到本地");
  }

  const doneTodos = ref<string[]>(saved ? [...saved.doneTodos] : todoOptions[1] ? [todoOptions[1]] : []);
  const trendMode = ref<TrendMode>(saved?.trendMode ?? "成交额");

  function workspaceSnapshot(): AdminProWorkspace {
    return {
      version: ADMIN_PRO_STORAGE_VERSION,
      section: section.value,
      orders: orders.value,
      campaigns: campaigns.value,
      team: team.value,
      notices: notices.value,
      doneTodos: doneTodos.value,
      trendMode: trendMode.value,
      orderPageSize: orderPageSize.value,
      prefs: {
        dark: dark.value,
        compact: compact.value,
        notifyOrder: notifyOrder.value,
        notifyWeekly: notifyWeekly.value,
        notifyStock: notifyStock.value,
      },
    };
  }
  let storageWarned = false;
  function persistWorkspace(): boolean {
    const ok = writeAdminProWorkspace(workspaceSnapshot());
    if (ok) storageWarned = false;
    else if (!storageWarned) {
      storageWarned = true;
      say("本地存储不可用，更改仅在当前页面有效", "error");
    }
    return ok;
  }
  watch(
    [section, orders, campaigns, team, notices, doneTodos, trendMode, orderPageSize, dark, compact, notifyOrder, notifyWeekly, notifyStock],
    () => persistWorkspace(),
    { deep: true },
  );
  if (restored.status === "invalid") persistWorkspace();

  function resetDemoData() {
    clearAdminProWorkspace();
    orders.value = makeOrders();
    detailOrder.value = null;
    detailOpen.value = false;
    resetOrderFilters();
    customerQuery.value = "";
    customerTier.value = "全部";
    customerPage.value = 1;
    customerOpen.value = false;
    customerActive.value = null;
    campaigns.value = campaignSeed.map((c) => ({ ...c }));
    campaignStatus.value = "全部";
    campaignDialogOpen.value = false;
    dept.value = ["all"];
    team.value = teamSeed.map((m) => ({ ...m, grants: [...m.grants] }));
    memberKey.value = "lin";
    notices.value = noticeSeed.map((n) => ({ ...n }));
    noticeOpen.value = false;
    doneTodos.value = todoOptions[1] ? [todoOptions[1]] : [];
    trendMode.value = "成交额";
    orderPageSize.value = 8;
    dark.value = false;
    compact.value = false;
    notifyOrder.value = true;
    notifyWeekly.value = false;
    notifyStock.value = true;
    storageNotice.value = false;
    say("已重置全部演示数据");
  }

  return {
    section,
    orders,
    selectedOrders,
    orderQuery,
    orderStatus,
    orderChannel,
    orderPage,
    orderPageSize,
    detailOpen,
    detailOrder,
    createOpen,
    draft,
    canCreate,
    message,
    toastKind,
    say,
    filteredOrders,
    pagedOrders,
    pagedRows,
    recentRows,
    orderColumns,
    selectedPending,
    resetOrderFilters,
    openOrder,
    advanceCurrent,
    batchShip,
    openCreate,
    submitCreate,
    customerQuery,
    customerTier,
    customerPage,
    customerPageSize,
    customerOpen,
    customerActive,
    filteredCustomers,
    pagedCustomers,
    openCustomer,
    customerEvents,
    campaigns,
    campaignStatus,
    filteredCampaigns,
    campaignDialogOpen,
    campaignDraft,
    canAddCampaign,
    openCampaign,
    addCampaign,
    budgetPercent,
    dept,
    team,
    memberKey,
    activeMember,
    visibleMembers,
    chooseDept,
    notices,
    noticeOpen,
    unread,
    openNotice,
    readAllNotices,
    dark,
    compact,
    notifyOrder,
    notifyWeekly,
    notifyStock,
    resetPrefs,
    savePrefs,
    doneTodos,
    trendMode,
    resetDemoData,
    storageNotice,
  };
}
