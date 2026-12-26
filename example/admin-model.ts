import { computed, ref, watch } from "vue";

export const people = ["林晓", "陈雨", "周宁", "张远", "苏青"];
export const states = ["进行中", "待启动", "已完成", "已归档"];
export const filters = ["全部", ...states];
export const links = [
  { key: "dashboard", label: "工作台", icon: "layout-dashboard" as const },
  { key: "projects", label: "项目管理", icon: "kanban" as const },
  { key: "team", label: "团队成员", icon: "users" as const },
];
export const tools = [
  { key: "admin-pro", label: "运营中台 Pro", icon: "chart-column" as const },
  { key: "detail", label: "项目详情", icon: "file-text" as const },
  { key: "editor", label: "内容编辑", icon: "pencil" as const },
  { key: "settings", label: "工作区设置", icon: "settings" as const },
  { key: "login", label: "演示登录", icon: "key-round" as const },
];
const cardIcons = ["layers", "loader-circle", "clock", "circle-check"] as const;
const samples = [
  "官网视觉升级",
  "移动端体验优化",
  "品牌资源库",
  "组件文档迁移",
  "客户反馈中心",
  "季度运营报告",
  "内容审核流程",
  "数据看板改版",
  "设计规范整理",
  "主题配色方案",
  "小程序适配",
  "春季活动页",
];
const progress = [76, 52, 100, 38, 0, 100, 24, 65, 100, 0, 84, 100];
export type Project = {
  id: number;
  name: string;
  owner: string;
  percent: number;
  archived: boolean;
};
export function status(p: Project) {
  return p.archived ? 3 : p.percent === 100 ? 2 : p.percent === 0 ? 1 : 0;
}
function empty(): Project {
  return { id: 0, name: "", owner: people[0], percent: 0, archived: false };
}
export function useProjects() {
  const items = ref(
    samples.map((name, i) => ({
      id: i + 1,
      name,
      owner: people[i % people.length],
      percent: progress[i],
      archived: i === 11,
    })),
  );
  const page = ref(1),
    query = ref(""),
    owner = ref("全部"),
    filter = ref("全部"),
    section = ref("dashboard");
  const draft = ref(empty()),
    editing = ref(false),
    pending = ref<Project | null>(null),
    message = ref("");
  const selected = computed(() =>
    items.value.filter(
      (p) =>
        (owner.value === "全部" || owner.value === p.owner) &&
        (filter.value === "全部" || states[status(p)] === filter.value) &&
        (p.name + " " + p.owner)
          .toLowerCase()
          .includes(query.value.trim().toLowerCase()),
    ),
  );
  const rows = computed(() =>
    selected.value.slice((page.value - 1) * 5, page.value * 5),
  );
  watch(
    [query, filter, owner],
    () => {
      page.value = 1;
    },
    { flush: "sync" },
  );
  const counts = computed(() =>
    states.map((_, i) => items.value.filter((p) => status(p) === i).length),
  );
  const cards = computed(() =>
    ["项目总数", ...states.slice(0, 3)].map((label, i) => ({
      label,
      value: i ? counts.value[i - 1] : items.value.length,
      filter: filters[i],
      icon: cardIcons[i],
    })),
  );
  const team = computed(() =>
    people.map((name) => {
      const own = items.value.filter((p) => p.owner === name);
      return {
        name,
        total: own.length,
        active: own.filter((p) => status(p) === 0).length,
      };
    }),
  );
  const ring = computed(() => {
    const [active, waiting, done] = counts.value;
    // 颜色由 admin.css 的 --va-c1…4 提供，随深浅主题切换；无项目时整环为底色。
    const unit = items.value.length ? 100 / items.value.length : 0;
    return (
      "conic-gradient(var(--va-c1) " +
      active * unit +
      "%,var(--va-c2) 0 " +
      (active + waiting) * unit +
      "%,var(--va-c3) 0 " +
      (active + waiting + done) * unit +
      "%,var(--va-c4) 0)"
    );
  });
  function go(key: string, choice = "全部", member = "全部") {
    section.value = key;
    filter.value = choice;
    query.value = "";
    owner.value = member;
    page.value = 1;
  }
  function edit(item?: Project) {
    draft.value = item ? { ...item } : empty();
    editing.value = true;
  }
  const error = computed(() =>
    items.value.some(
      (p) => p.id !== draft.value.id && p.name === draft.value.name.trim(),
    )
      ? "项目名称已存在"
      : "",
  );
  function save() {
    const p = { ...draft.value, name: draft.value.name.trim() };
    if (!p.name || error.value) return;
    if (p.id) items.value = items.value.map((x) => (x.id === p.id ? p : x));
    else items.value.unshift({ ...p, id: items.value.length + 1 });
    editing.value = false;
    message.value = p.id ? "项目已更新" : "项目已创建";
    go(section.value === "team" ? "projects" : section.value);
    page.value =
      Math.floor(items.value.findIndex((x) => x.name === p.name) / 5) + 1;
  }
  function toggle() {
    const p = pending.value;
    if (!p) return;
    p.archived = !p.archived;
    message.value = p.archived ? "已移入归档" : "项目已恢复";
    pending.value = null;
    page.value = Math.max(
      1,
      Math.min(page.value, Math.ceil(selected.value.length / 5)),
    );
  }
  return {
    items,
    section,
    owner,
    query,
    page,
    filter,
    selected,
    rows,
    counts,
    cards,
    team,
    ring,
    draft,
    editing,
    error,
    pending,
    message,
    go,
    edit,
    save,
    toggle,
  };
}
