import "./brand-console";
// Vuno Moments · 原创动效图标数据（UI-53）。
// 交互概念参考 UI Moments 的加载动效（MIT，观默）；图形、关键帧与样式均为本项目独立实现，
// 未复制上游 CSS、HTML、JS、字体或示例资源。静态图标请使用 HnIcon。

export type MotionIconGroupId =
  | "geometry"
  | "rings"
  | "dots"
  | "lines"
  | "text"
  | "icons"
  | "states";

export type MotionIconName =
  | "paper-fold"
  | "tide-ring"
  | "pixel-snake"
  | "orbit-pair"
  | "signal-return"
  | "stack-blocks"
  | "metronome-dot"
  | "rising-words"
  | "sand-turn"
  | "clock-hands"
  | "gap-ring"
  | "square-lap"
  | "dot-field"
  | "level-bars"
  | "nested-squares"
  | "pendulum"
  | "flip-tile"
  | "draft-card";

export interface MotionIconDefinition {
  name: MotionIconName;
  label: string;
  en: string;
  group: MotionIconGroupId;
  description: string;
}

export const motionIconGroups: readonly { id: MotionIconGroupId; label: string }[] = [
  { id: "geometry", label: "几何" },
  { id: "rings", label: "环形" },
  { id: "dots", label: "圆点" },
  { id: "lines", label: "线条" },
  { id: "text", label: "文字" },
  { id: "icons", label: "符号" },
  { id: "states", label: "状态" },
];

export const motionIconCatalog: readonly MotionIconDefinition[] = [
  {
    name: "paper-fold",
    label: "纸张折叠",
    en: "Paper Fold",
    group: "geometry",
    description: "三张纸片沿折痕依次掀起，再落回原位。",
  },
  {
    name: "tide-ring",
    label: "潮环",
    en: "Tide Ring",
    group: "rings",
    description: "弧线一边旋转一边张合，像潮水推着圆环呼吸。",
  },
  {
    name: "pixel-snake",
    label: "方阵蛇",
    en: "Pixel Snake",
    group: "geometry",
    description: "高亮在方阵里沿路径游走，留下一段回环。",
  },
  {
    name: "orbit-pair",
    label: "双星绕行",
    en: "Orbit Pair",
    group: "rings",
    description: "两颗星点沿同一轨道反向绕行。",
  },
  {
    name: "signal-return",
    label: "信号回转",
    en: "Signal Return",
    group: "lines",
    description: "信号沿上方轨道出发，从下方轨道折返。",
  },
  {
    name: "stack-blocks",
    label: "叠块",
    en: "Stack Blocks",
    group: "geometry",
    description: "薄块依次落下叠齐，再一同滑走。",
  },
  {
    name: "metronome-dot",
    label: "节拍弹跳",
    en: "Beat Bounce",
    group: "dots",
    description: "圆点在两侧挡板之间来回弹跳。",
  },
  {
    name: "rising-words",
    label: "浮字",
    en: "Floating Text",
    group: "text",
    description: "字母依次上浮又落下，组成 Loading 的节拍。",
  },
  {
    name: "sand-turn",
    label: "翻转沙漏",
    en: "Sand Turn",
    group: "icons",
    description: "沙子漏到下半部，沙漏随即翻转。",
  },
  {
    name: "clock-hands",
    label: "时针",
    en: "Clock Hands",
    group: "lines",
    description: "分针不停走动，时针缓缓跟随。",
  },
  {
    name: "gap-ring",
    label: "缺环",
    en: "Broken Ring",
    group: "rings",
    description: "缺口圆环持续旋转，像一段正在接续的加载。",
  },
  {
    name: "square-lap",
    label: "绕方",
    en: "Square Track",
    group: "geometry",
    description: "圆点沿圆角方框跑完一圈。",
  },
  {
    name: "dot-field",
    label: "点阵波",
    en: "Dot Field",
    group: "dots",
    description: "点阵由中心向外泛起层层波纹。",
  },
  {
    name: "level-bars",
    label: "电平",
    en: "Level Bars",
    group: "lines",
    description: "五根电平条交错起伏。",
  },
  {
    name: "nested-squares",
    label: "回字",
    en: "Nested Squares",
    group: "geometry",
    description: "回字方框交替旋转与缩放。",
  },
  {
    name: "pendulum",
    label: "摆锤",
    en: "Pendulum",
    group: "lines",
    description: "摆锤围绕支点左右摆动。",
  },
  {
    name: "flip-tile",
    label: "翻块",
    en: "Flip Tile",
    group: "geometry",
    description: "方块沿纵轴翻转，露出背后的轮廓。",
  },
  {
    name: "draft-card",
    label: "文稿骨架",
    en: "Article Skeleton",
    group: "states",
    description: "骨架卡片上，一道高光扫过标题与正文。",
  },
];

export const motionIconNames: readonly MotionIconName[] = motionIconCatalog.map(
  (item) => item.name,
);

/** 每个图标的基础部件；特殊组合（方阵、点阵、浮字、摆锤）在组件模板中单独展开。 */
export const motionIconParts: Record<MotionIconName, readonly string[]> = {
  "paper-fold": ["leaf-back", "leaf-middle", "leaf-front"],
  "tide-ring": ["track", "arc"],
  "pixel-snake": [],
  "orbit-pair": ["track", "star-a", "star-b", "core"],
  "signal-return": ["rail-top", "rail-bottom", "rail-right", "terminal-a", "terminal-b", "signal"],
  "stack-blocks": ["block-1", "block-2", "block-3"],
  "metronome-dot": ["wall-left", "wall-right", "dot"],
  "rising-words": [],
  "sand-turn": [
    "cap-top",
    "cap-bottom",
    "bulb-top",
    "bulb-bottom",
    "sand-top",
    "sand-bottom",
    "stream",
  ],
  "clock-hands": [
    "face",
    "tick-1",
    "tick-2",
    "tick-3",
    "tick-4",
    "hand-hour",
    "hand-minute",
    "pin",
  ],
  "gap-ring": ["ring"],
  "square-lap": ["frame", "runner"],
  "dot-field": [],
  "level-bars": ["bar-1", "bar-2", "bar-3", "bar-4", "bar-5"],
  "nested-squares": ["box-1", "box-2", "box-3"],
  pendulum: [],
  "flip-tile": ["trace", "tile"],
  "draft-card": ["card", "avatar", "line-1", "line-2", "line-3", "sweep"],
};
