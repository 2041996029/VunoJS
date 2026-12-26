export const examples = [
  {
    name: "HnNotchSlider",
    title: "档位滑块",
    group: "互动",
    body: '<HnNotchSlider label="桌面显示尺寸档位（按屏幕宽度选择合适的一档）" v-model="size" :min="0" :max="4" :step="1" />\n<text>当前档位：{{ sizes[size] ?? "—" }} · 第 {{ size + 1 }} / {{ sizes.length }} 档</text>',
    state: 'const size = ref(2)\nconst sizes = ["XS", "S", "M", "L", "XL"]',
    platform:
      "默认 min=0、max=100、step=20；示例改为 0–4 五档（XS–XL）。轨道上有真实刻度与数值标签，拖动、点击轨道或标签即吸附到最近档位；方向键逐档，PageUp/PageDown 跳两档，Home/End 到首尾档。role=slider 同步 aria-valuenow / aria-valuetext。H5 用指针拖动；微信端仅静态编译，无指针坐标时点击逐档推进，未做真机验证。",
    error:
      "modelValue 落在档位之间时只吸附显示最近档，挂载时不回写，首次操作才 emit。min 不小于 max 时只保留一档；step 非正时按 5 等分；档位超过 200 个会退化为 21 个等距档位；超过 8 个档位时数值标签等距抽稀（约 7 个），避免重叠。",
  },
  {
    name: "HnStrokeChecklist",
    title: "划线清单",
    group: "互动",
    body: '<HnStrokeChecklist label="上线前自查" v-model="done" :items="tasks" />\n<text>已勾选 {{ done.length }} / {{ tasks.length }} 项：{{ done.length ? done.map(nameOf).join("、") : "尚未开始" }}</text>',
    state:
      'const tasks = [\n  { key: "copy", label: "核对公告文案与错别字" },\n  { key: "a11y", label: "键盘走查与读屏标签" },\n  { key: "narrow", label: "320px 窄屏复查" },\n  { key: "theme", label: "深色主题对比度" },\n]\nconst done = ref(["a11y"])\nconst nameOf = (key: string) => tasks.find((task) => task.key === key)?.label ?? key',
    platform:
      "每项是独立可聚焦的 role=checkbox，点击、Enter 或 Space 切换；勾选时对勾弹出、手绘感划线自左向右划过，未勾选项保持原文可读。v-model 每次回传新数组，按 item.key 记录；顶部显示完成数与进度条。",
    error:
      "disabled 时各项退出 Tab 顺序、不响应点击与按键。请用稳定的 key（不要用项文案）；modelValue 中不属于 items 的旧键会原样保留，但不计入完成数。",
  },
  {
    name: "HnPlanPicker",
    title: "方案卡片",
    group: "互动",
    body: '<HnPlanPicker label="选择订阅方案" v-model="plan" :options="plans" />\n<text>已选方案：{{ labelOf(plan) }} · 当前值 {{ plan }}</text>',
    state:
      'const plans = [\n  { value: "starter", label: "轻享版", description: "1 位成员 · 3 个项目 · 社区支持", price: "¥0", badge: "免费" },\n  { value: "team", label: "协作版", description: "10 位成员 · 不限项目", price: "¥36 / 月", badge: "推荐" },\n  { value: "studio", label: "工作室版", description: "30 位成员 · 审批流 · 专属顾问", price: "¥98 / 月" },\n]\nconst plan = ref("team")\nconst labelOf = (value: string) => plans.find((p) => p.value === value)?.label ?? value',
    platform:
      "radiogroup 内的卡片是 role=radio，卡片显示名称、描述、价格与徽标。roving tabindex 只保留一个 Tab 停靠点；左右/上下方向键循环切换并选中，Home/End 跳首尾，Enter/Space 选中当前卡片。选中卡片以描边、底色和勾选圆点三重提示，到达时轻微回弹。H5 窄于 480px 时改为单列。",
    error:
      "受控单选：点击已选项不重复发事件；options 为空时显示「暂无可选方案」。禁用时卡片退出 Tab 顺序并忽略点击与按键。option.value 必须唯一；options 由宿主传入，组件不修改。",
  },
];
