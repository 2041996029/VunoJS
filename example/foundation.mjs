const iconSample = [
  "search", "home", "user", "users", "settings", "menu",
  "layout-grid", "list", "plus", "minus", "pencil", "trash-2",
  "download", "upload", "calendar", "clock", "bell", "mail",
  "lock", "eye", "image", "play", "pause", "heart",
  "star", "circle-check", "triangle-alert", "info", "external-link", "link",
];
const iconBody =
  '<view class="hx-space" style="gap: 14px; align-items: center">\n' +
  iconSample
    .map((name) =>
      name === "search"
        ? '  <HnIcon name="search" label="搜索" :size="28" :stroke-width="2" />'
        : '  <HnIcon name="' + name + '" />',
    )
    .join("\n") +
  "\n</view>\n<text>Vuno 自研原创线性图标：24×24 视框、2px 圆角描边；210 个图标分 8 组，并保留 21 个旧名称别名。</text>";

const motionSample = [
  ["paper-fold", "纸张折叠"],
  ["tide-ring", "潮环"],
  ["pixel-snake", "方阵蛇"],
  ["orbit-pair", "双星绕行"],
  ["sand-turn", "翻转沙漏"],
  ["draft-card", "文稿骨架"],
];
const motionBody =
  '<view style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 18px 22px">\n' +
  motionSample
    .map(
      ([name, label]) =>
        '  <view style="display: flex; flex-direction: column; align-items: center; gap: 8px">' +
        '<HnMotionIcon name="' +
        name +
        '" :size="52" color="var(--hn-accent)" /><text>' +
        label +
        "</text></view>",
    )
    .join("\n") +
  "\n</view>\n<text>18 个原创动效图标，与 210 个静态 HnIcon 分开；这里展示 6 个，完整画廊见官网「动效图标」。</text>";

export const foundation = [
  {
    name: "HnIcon",
    title: "图标",
    group: "基础",
    body: iconBody,
    platform:
      "图标为 Vuno 自研原创：210 个图标、8 个分组、21 个旧名称别名（共 231 个可用名称）；24×24 视框、2px 圆角描边经 mask 用 currentColor 着色，全部从零绘制，不依赖任何第三方图标库。默认 20px，size 支持 12 至 96px，stroke-width 支持 1 至 3；完整清单见官网 /icons/。",
    error:
      "独立传意时提供 label，装饰性图标自动 aria-hidden；未知名称不渲染。图标清单与分组可导入 iconCatalog、iconGroups、iconNames。微信端仅静态编译，mask 运行时着色待真机复核。",
  },
  {
    name: "HnMotionIcon",
    title: "动效图标",
    group: "基础",
    body: motionBody,
    platform:
      "UI-53：把 UI Moments 的 18 个原创加载动效独立重实现为循环图标，与静态 HnIcon 分开（静态表意用 HnIcon，加载/处理中用 HnMotionIcon）。默认 64px，size 支持 24–160px；color 默认继承 currentColor；paused 可暂停；prefers-reduced-motion 下显示静态定格；H5 离屏自动暂停。全部是 view/text 与 CSS 关键帧，无图片、无运行时依赖。",
    error:
      "动效图标不能作为唯一的状态提示，请同时保留文字；循环图标不要替代静态表意图标或按钮文字。label 用于独立传意，装饰性自动 aria-hidden。完整 18 个形态见官网 /motion-icons/；微信端仅做静态编译，动画运行时待真机复核。",
  },
  {
    name: "HnTypography",
    title: "文字",
    group: "基础",
    body: '<HnTypography kind="title">每周摘要</HnTypography>\n<HnTypography :lines="1" expandable>本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。</HnTypography>',
    platform: "默认正文，设 lines 启用截断。",
    error: "展开按钮需要同时指定行数和 expandable。",
  },
  {
    name: "HnLink",
    title: "链接",
    group: "基础",
    body: '<HnLink href="https://vunojs.com" label="访问网站" external />\n<HnLink href="javascript:void(0)" label="无效地址" />',
    platform: "浏览器默认当前页，external 隔离新窗口。微信仅发 click，由宿主处理跳转。",
    error: "仅支持 HTTP(S)、站内绝对路径和锚点。",
  },
  {
    name: "HnDivider",
    title: "分割线",
    group: "基础",
    body: '<HnDivider label="今天" />\n<HnDivider :gap="8" />',
    platform: "默认水平，间距 12px。vertical 适合横排容器。",
    error: "无文字时仅用于装饰。",
  },
  {
    name: "HnSpace",
    title: "间距",
    group: "基础",
    body: '<HnSpace :gap="12"><text>设计</text><text>开发</text><text>交付</text></HnSpace>',
    platform: "默认横排，可换行，间距 8px。",
    error: "nowrap 可能导致长内容溢出。",
  },
  {
    name: "HnGrid",
    title: "栅格",
    group: "布局",
    body: "<HnGrid :columns=\"3\" :cells=\"[{key:'a',label:'项目',span:2},{key:'b',label:'状态'}]\" />",
    platform: "默认三列，窄屏一列。cells 的 span 和 offset 受列数约束。",
    error: "每个 cell 需要稳定唯一的 key。",
  },
  {
    name: "HnContainer",
    title: "容器",
    group: "布局",
    body: '<HnContainer :width="460">居中的阅读区</HnContainer>',
    platform: "默认最大宽度 1120px，两侧 16px。",
    error: "容器不接管页面滚动。",
  },
  {
    name: "HnCard",
    title: "卡片",
    group: "布局",
    body: '<HnCard title="项目周报" description="更新于周一"><template #actions><text>草稿</text></template><text>本周完成组件中心验收。</text></HnCard>',
    platform: "标题、说明均可省略，操作放入 actions。",
    error: "不要在嵌套面板重复添加留白。",
  },
  {
    name: "HnSidebar",
    title: "侧边栏",
    group: "布局",
    body: '<HnSidebar v-model="open" title="目录"><text>项目概览</text><text>成员管理</text></HnSidebar>',
    platform: "默认宽度 240px，窄屏抽屉，浏览器 Esc 关闭抽屉。",
    error: "需回写 v-model，导航由宿主处理。",
    state: "const open=ref(false)",
  },
  {
    name: "HnResponsive",
    title: "响应式布局",
    group: "布局",
    body: '<HnResponsive :only="undefined"><template #narrow>紧凑模式</template><text>宽屏模式</text></HnResponsive>',
    platform: "760px 以下使用 narrow 插槽，默认回退普通内容。",
    error: "切换插槽会销毁子树，请外置需要保留的状态。",
  },
  {
    name: "HnSplitter",
    title: "面板分隔",
    group: "布局",
    body: '<HnSplitter v-model="ratio"><template #first>目录 {{ratio}}%</template><text>文档内容</text></HnSplitter>',
    platform:
      "默认范围 15–85%，复位至 50%。浏览器支持拖动、左右键和 Home、End。微信使用折叠与复位。",
    error: "比例为数字，0 表示折叠。",
    state: "const ratio=ref(35)",
  },
];
