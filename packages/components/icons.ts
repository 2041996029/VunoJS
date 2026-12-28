import "./brand-console";
// 此文件由 lab/build/icons.mjs 依据 lab/build/icon-manifest.mjs 与 lab/build/icon-paths.mjs 生成；请勿手改图标路径。
// UI-56：全部 210 个图标均为 Vuno 自研原创线稿（从零绘制）；不包含任何第三方图标数据或许可。
// HnIcon 以 SVG mask + currentColor 渲染；旧名称通过 iconAliases 兼容。

export type IconGroupId = "nav" | "action" | "file" | "user" | "status" | "data" | "system" | "business";
export type IconName =
  | "home"
  | "menu"
  | "ellipsis"
  | "ellipsis-vertical"
  | "layout-grid"
  | "layout-dashboard"
  | "list"
  | "panel-left"
  | "panels-top-left"
  | "columns-3"
  | "monitor"
  | "smartphone"
  | "search"
  | "compass"
  | "map"
  | "map-pin"
  | "globe"
  | "navigation"
  | "locate-fixed"
  | "maximize-2"
  | "minimize-2"
  | "external-link"
  | "arrow-up"
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "chevron-up"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "plus"
  | "minus"
  | "x"
  | "check"
  | "pencil"
  | "trash-2"
  | "copy"
  | "save"
  | "share"
  | "download"
  | "upload"
  | "refresh-cw"
  | "rotate-ccw"
  | "rotate-cw"
  | "undo-2"
  | "redo-2"
  | "zoom-in"
  | "zoom-out"
  | "funnel"
  | "sliders-horizontal"
  | "scissors"
  | "clipboard"
  | "clipboard-check"
  | "clipboard-list"
  | "clipboard-paste"
  | "grip-vertical"
  | "link"
  | "unlink"
  | "file"
  | "file-text"
  | "file-plus"
  | "file-image"
  | "file-spreadsheet"
  | "file-code"
  | "folder"
  | "folder-open"
  | "archive"
  | "paperclip"
  | "image"
  | "images"
  | "camera"
  | "video"
  | "music"
  | "headphones"
  | "mic"
  | "play"
  | "pause"
  | "film"
  | "palette"
  | "brush"
  | "layers"
  | "bookmark"
  | "printer"
  | "qr-code"
  | "scan-line"
  | "book-open"
  | "user"
  | "users"
  | "user-plus"
  | "user-check"
  | "user-x"
  | "contact"
  | "id-card"
  | "building-2"
  | "briefcase"
  | "mail"
  | "inbox"
  | "send"
  | "message-square"
  | "messages-square"
  | "phone-call"
  | "bell"
  | "bell-ring"
  | "at-sign"
  | "hash"
  | "reply"
  | "forward"
  | "megaphone"
  | "share-2"
  | "rss"
  | "headset"
  | "info"
  | "triangle-alert"
  | "circle-check"
  | "circle-x"
  | "circle-help"
  | "circle-alert"
  | "circle-plus"
  | "circle-minus"
  | "loader-circle"
  | "ban"
  | "octagon-alert"
  | "shield-alert"
  | "shield-check"
  | "thumbs-up"
  | "thumbs-down"
  | "heart"
  | "star"
  | "flag"
  | "award"
  | "trophy"
  | "sparkles"
  | "zap"
  | "flame"
  | "smile"
  | "frown"
  | "badge-check"
  | "circle-dot"
  | "check-check"
  | "calendar"
  | "calendar-days"
  | "calendar-plus"
  | "calendar-check"
  | "clock"
  | "alarm-clock"
  | "timer"
  | "history"
  | "hourglass"
  | "chart-column"
  | "chart-line"
  | "chart-pie"
  | "trending-up"
  | "trending-down"
  | "activity"
  | "gauge"
  | "table-2"
  | "kanban"
  | "workflow"
  | "database"
  | "percent"
  | "calculator"
  | "settings"
  | "lock"
  | "lock-keyhole"
  | "unlock"
  | "key-round"
  | "eye"
  | "eye-off"
  | "shield"
  | "fingerprint"
  | "server"
  | "hard-drive"
  | "cloud"
  | "cloud-upload"
  | "cloud-download"
  | "wifi"
  | "wifi-off"
  | "battery-charging"
  | "cpu"
  | "memory-stick"
  | "power"
  | "sun"
  | "moon"
  | "command"
  | "terminal"
  | "code"
  | "code-xml"
  | "git-branch"
  | "bug"
  | "puzzle"
  | "rocket"
  | "package"
  | "boxes"
  | "shopping-cart"
  | "shopping-bag"
  | "store"
  | "wallet"
  | "credit-card"
  | "banknote"
  | "receipt"
  | "truck"
  | "gift"
  | "ticket"
  | "tag"
  | "target"
  | "lightbulb"
  | "crown"
  | "gem"
  | "coins"
  | "handshake"
  | "add"
  | "close"
  | "left"
  | "right"
  | "more"
  | "edit"
  | "warning"
  | "success"
  | "error"
  | "refresh"
  | "filter"
  | "external"
  | "help"
  | "message"
  | "phone"
  | "key"
  | "chart"
  | "panel"
  | "desktop"
  | "trash"
  | "grid";

export interface IconDefinition {
  name: IconName;
  label: string;
  group: IconGroupId;
  aliases?: readonly IconName[];
}

export const iconGroups: readonly { id: IconGroupId; label: string }[] = [
  { id: "nav", label: "导航与方向" },
  { id: "action", label: "操作与编辑" },
  { id: "file", label: "文件与媒体" },
  { id: "user", label: "用户与通信" },
  { id: "status", label: "状态与反馈" },
  { id: "data", label: "时间与数据" },
  { id: "system", label: "安全与系统" },
  { id: "business", label: "业务与开发" },
];

export const iconCatalog: readonly IconDefinition[] = [
  { name: "home", label: "首页", group: "nav" },
  { name: "menu", label: "菜单", group: "nav" },
  { name: "ellipsis", label: "更多", group: "nav", aliases: ["more"] },
  { name: "ellipsis-vertical", label: "更多（竖排）", group: "nav" },
  { name: "layout-grid", label: "网格", group: "nav", aliases: ["grid"] },
  { name: "layout-dashboard", label: "仪表盘", group: "nav" },
  { name: "list", label: "列表", group: "nav" },
  { name: "panel-left", label: "侧栏", group: "nav", aliases: ["panel"] },
  { name: "panels-top-left", label: "分栏布局", group: "nav" },
  { name: "columns-3", label: "三栏", group: "nav" },
  { name: "monitor", label: "桌面端", group: "nav", aliases: ["desktop"] },
  { name: "smartphone", label: "手机", group: "nav", aliases: ["phone"] },
  { name: "search", label: "搜索", group: "nav" },
  { name: "compass", label: "指南针", group: "nav" },
  { name: "map", label: "地图", group: "nav" },
  { name: "map-pin", label: "定位", group: "nav" },
  { name: "globe", label: "全球", group: "nav" },
  { name: "navigation", label: "导航", group: "nav" },
  { name: "locate-fixed", label: "定位到当前", group: "nav" },
  { name: "maximize-2", label: "放大", group: "nav" },
  { name: "minimize-2", label: "缩小", group: "nav" },
  { name: "external-link", label: "外部链接", group: "nav", aliases: ["external"] },
  { name: "arrow-up", label: "上箭头", group: "nav" },
  { name: "arrow-down", label: "下箭头", group: "nav" },
  { name: "arrow-left", label: "左箭头", group: "nav" },
  { name: "arrow-right", label: "右箭头", group: "nav" },
  { name: "chevron-up", label: "上折叠", group: "nav" },
  { name: "chevron-down", label: "下展开", group: "nav" },
  { name: "chevron-left", label: "向左", group: "nav", aliases: ["left"] },
  { name: "chevron-right", label: "向右", group: "nav", aliases: ["right"] },
  { name: "plus", label: "添加", group: "action", aliases: ["add"] },
  { name: "minus", label: "减少", group: "action" },
  { name: "x", label: "关闭", group: "action", aliases: ["close"] },
  { name: "check", label: "完成", group: "action" },
  { name: "pencil", label: "编辑", group: "action", aliases: ["edit"] },
  { name: "trash-2", label: "删除", group: "action", aliases: ["trash"] },
  { name: "copy", label: "复制", group: "action" },
  { name: "save", label: "保存", group: "action" },
  { name: "share", label: "分享", group: "action" },
  { name: "download", label: "下载", group: "action" },
  { name: "upload", label: "上传", group: "action" },
  { name: "refresh-cw", label: "刷新", group: "action", aliases: ["refresh"] },
  { name: "rotate-ccw", label: "逆时针旋转", group: "action" },
  { name: "rotate-cw", label: "顺时针旋转", group: "action" },
  { name: "undo-2", label: "撤销", group: "action" },
  { name: "redo-2", label: "重做", group: "action" },
  { name: "zoom-in", label: "放大镜 +", group: "action" },
  { name: "zoom-out", label: "放大镜 −", group: "action" },
  { name: "funnel", label: "筛选", group: "action", aliases: ["filter"] },
  { name: "sliders-horizontal", label: "调节", group: "action" },
  { name: "scissors", label: "剪切", group: "action" },
  { name: "clipboard", label: "剪贴板", group: "action" },
  { name: "clipboard-check", label: "已校验清单", group: "action" },
  { name: "clipboard-list", label: "清单", group: "action" },
  { name: "clipboard-paste", label: "粘贴", group: "action" },
  { name: "grip-vertical", label: "拖拽手柄", group: "action" },
  { name: "link", label: "链接", group: "action" },
  { name: "unlink", label: "取消链接", group: "action" },
  { name: "file", label: "文件", group: "file" },
  { name: "file-text", label: "文本文件", group: "file" },
  { name: "file-plus", label: "新建文件", group: "file" },
  { name: "file-image", label: "图片文件", group: "file" },
  { name: "file-spreadsheet", label: "表格文件", group: "file" },
  { name: "file-code", label: "代码文件", group: "file" },
  { name: "folder", label: "文件夹", group: "file" },
  { name: "folder-open", label: "打开文件夹", group: "file" },
  { name: "archive", label: "归档", group: "file" },
  { name: "paperclip", label: "附件", group: "file" },
  { name: "image", label: "图片", group: "file" },
  { name: "images", label: "图库", group: "file" },
  { name: "camera", label: "相机", group: "file" },
  { name: "video", label: "视频", group: "file" },
  { name: "music", label: "音乐", group: "file" },
  { name: "headphones", label: "耳机", group: "file" },
  { name: "mic", label: "麦克风", group: "file" },
  { name: "play", label: "播放", group: "file" },
  { name: "pause", label: "暂停", group: "file" },
  { name: "film", label: "影片", group: "file" },
  { name: "palette", label: "调色板", group: "file" },
  { name: "brush", label: "画笔", group: "file" },
  { name: "layers", label: "图层", group: "file" },
  { name: "bookmark", label: "收藏", group: "file" },
  { name: "printer", label: "打印", group: "file" },
  { name: "qr-code", label: "二维码", group: "file" },
  { name: "scan-line", label: "扫描", group: "file" },
  { name: "book-open", label: "阅读", group: "file" },
  { name: "user", label: "用户", group: "user" },
  { name: "users", label: "用户组", group: "user" },
  { name: "user-plus", label: "添加用户", group: "user" },
  { name: "user-check", label: "已认证用户", group: "user" },
  { name: "user-x", label: "移除用户", group: "user" },
  { name: "contact", label: "联系人", group: "user" },
  { name: "id-card", label: "身份卡", group: "user" },
  { name: "building-2", label: "组织楼宇", group: "user" },
  { name: "briefcase", label: "工作与职位", group: "user" },
  { name: "mail", label: "邮件", group: "user" },
  { name: "inbox", label: "收件箱", group: "user" },
  { name: "send", label: "发送", group: "user" },
  { name: "message-square", label: "消息", group: "user", aliases: ["message"] },
  { name: "messages-square", label: "多会话", group: "user" },
  { name: "phone-call", label: "通话", group: "user" },
  { name: "bell", label: "通知", group: "user" },
  { name: "bell-ring", label: "提醒", group: "user" },
  { name: "at-sign", label: "@ 提及", group: "user" },
  { name: "hash", label: "话题", group: "user" },
  { name: "reply", label: "回复", group: "user" },
  { name: "forward", label: "转发", group: "user" },
  { name: "megaphone", label: "公告", group: "user" },
  { name: "share-2", label: "共享", group: "user" },
  { name: "rss", label: "订阅", group: "user" },
  { name: "headset", label: "客服", group: "user" },
  { name: "info", label: "信息", group: "status" },
  { name: "triangle-alert", label: "警告", group: "status", aliases: ["warning"] },
  { name: "circle-check", label: "成功", group: "status", aliases: ["success"] },
  { name: "circle-x", label: "错误", group: "status", aliases: ["error"] },
  { name: "circle-help", label: "帮助", group: "status", aliases: ["help"] },
  { name: "circle-alert", label: "注意", group: "status" },
  { name: "circle-plus", label: "添加", group: "status" },
  { name: "circle-minus", label: "移除", group: "status" },
  { name: "loader-circle", label: "加载中", group: "status" },
  { name: "ban", label: "禁止", group: "status" },
  { name: "octagon-alert", label: "严重警告", group: "status" },
  { name: "shield-alert", label: "安全告警", group: "status" },
  { name: "shield-check", label: "安全通过", group: "status" },
  { name: "thumbs-up", label: "赞", group: "status" },
  { name: "thumbs-down", label: "踩", group: "status" },
  { name: "heart", label: "喜欢", group: "status" },
  { name: "star", label: "星标", group: "status" },
  { name: "flag", label: "标记", group: "status" },
  { name: "award", label: "奖励", group: "status" },
  { name: "trophy", label: "奖杯", group: "status" },
  { name: "sparkles", label: "智能", group: "status" },
  { name: "zap", label: "闪电", group: "status" },
  { name: "flame", label: "热门", group: "status" },
  { name: "smile", label: "满意", group: "status" },
  { name: "frown", label: "不满意", group: "status" },
  { name: "badge-check", label: "已认证", group: "status" },
  { name: "circle-dot", label: "当前", group: "status" },
  { name: "check-check", label: "全部完成", group: "status" },
  { name: "calendar", label: "日历", group: "data" },
  { name: "calendar-days", label: "日程", group: "data" },
  { name: "calendar-plus", label: "添加日程", group: "data" },
  { name: "calendar-check", label: "已排期", group: "data" },
  { name: "clock", label: "时间", group: "data" },
  { name: "alarm-clock", label: "闹钟", group: "data" },
  { name: "timer", label: "计时", group: "data" },
  { name: "history", label: "历史", group: "data" },
  { name: "hourglass", label: "等待", group: "data" },
  { name: "chart-column", label: "柱状图", group: "data", aliases: ["chart"] },
  { name: "chart-line", label: "折线图", group: "data" },
  { name: "chart-pie", label: "饼图", group: "data" },
  { name: "trending-up", label: "上升趋势", group: "data" },
  { name: "trending-down", label: "下降趋势", group: "data" },
  { name: "activity", label: "动态", group: "data" },
  { name: "gauge", label: "仪表盘", group: "data" },
  { name: "table-2", label: "表格", group: "data" },
  { name: "kanban", label: "看板", group: "data" },
  { name: "workflow", label: "工作流", group: "data" },
  { name: "database", label: "数据库", group: "data" },
  { name: "percent", label: "百分数", group: "data" },
  { name: "calculator", label: "计算器", group: "data" },
  { name: "settings", label: "设置", group: "system" },
  { name: "lock", label: "锁定", group: "system" },
  { name: "lock-keyhole", label: "密码锁", group: "system" },
  { name: "unlock", label: "解锁", group: "system" },
  { name: "key-round", label: "密钥", group: "system", aliases: ["key"] },
  { name: "eye", label: "显示", group: "system" },
  { name: "eye-off", label: "隐藏", group: "system" },
  { name: "shield", label: "安全", group: "system" },
  { name: "fingerprint", label: "指纹", group: "system" },
  { name: "server", label: "服务器", group: "system" },
  { name: "hard-drive", label: "硬盘", group: "system" },
  { name: "cloud", label: "云", group: "system" },
  { name: "cloud-upload", label: "上传云端", group: "system" },
  { name: "cloud-download", label: "下载云端", group: "system" },
  { name: "wifi", label: "无线网络", group: "system" },
  { name: "wifi-off", label: "断网", group: "system" },
  { name: "battery-charging", label: "充电", group: "system" },
  { name: "cpu", label: "处理器", group: "system" },
  { name: "memory-stick", label: "内存", group: "system" },
  { name: "power", label: "电源", group: "system" },
  { name: "sun", label: "浅色", group: "system" },
  { name: "moon", label: "深色", group: "system" },
  { name: "command", label: "命令键", group: "system" },
  { name: "terminal", label: "终端", group: "system" },
  { name: "code", label: "代码", group: "business" },
  { name: "code-xml", label: "源码", group: "business" },
  { name: "git-branch", label: "分支", group: "business" },
  { name: "bug", label: "缺陷", group: "business" },
  { name: "puzzle", label: "插件", group: "business" },
  { name: "rocket", label: "发布", group: "business" },
  { name: "package", label: "包裹", group: "business" },
  { name: "boxes", label: "资源包", group: "business" },
  { name: "shopping-cart", label: "购物车", group: "business" },
  { name: "shopping-bag", label: "购物袋", group: "business" },
  { name: "store", label: "店铺", group: "business" },
  { name: "wallet", label: "钱包", group: "business" },
  { name: "credit-card", label: "银行卡", group: "business" },
  { name: "banknote", label: "现金", group: "business" },
  { name: "receipt", label: "收据", group: "business" },
  { name: "truck", label: "物流", group: "business" },
  { name: "gift", label: "礼物", group: "business" },
  { name: "ticket", label: "票券", group: "business" },
  { name: "tag", label: "标签", group: "business" },
  { name: "target", label: "目标", group: "business" },
  { name: "lightbulb", label: "灵感", group: "business" },
  { name: "crown", label: "会员", group: "business" },
  { name: "gem", label: "精品", group: "business" },
  { name: "coins", label: "金币", group: "business" },
  { name: "handshake", label: "合作", group: "business" },
];

// 旧名称到 Vuno 正式名称的映射；新增图标时不要复用旧名称。
export const iconAliases: Readonly<Record<string, IconName>> = {
  "add": "plus",
  "close": "x",
  "left": "chevron-left",
  "right": "chevron-right",
  "more": "ellipsis",
  "edit": "pencil",
  "warning": "triangle-alert",
  "success": "circle-check",
  "error": "circle-x",
  "refresh": "refresh-cw",
  "filter": "funnel",
  "external": "external-link",
  "help": "circle-help",
  "message": "message-square",
  "phone": "smartphone",
  "key": "key-round",
  "chart": "chart-column",
  "panel": "panel-left",
  "desktop": "monitor",
  "trash": "trash-2",
  "grid": "layout-grid",
};

// 仅保存 SVG 内部图元，全部为 Vuno 自研原创；渲染时统一补 viewBox、描边与 currentColor。
export const iconBodies: Readonly<Record<string, string>> = {
  "home": `<path d="M3 11.4L12 4L21 11.4" /><path d="M5.4 10.2V18.5A1.5 1.5 0 0 0 6.9 20H17.1A1.5 1.5 0 0 0 18.6 18.5V10.2" /><path d="M10 20V15.8A2 2 0 0 1 14 15.8V20" /><path d="M15.8 7.6V4.4H18V9.4" />`,
  "menu": `<path d="M4 6.8H20" /><path d="M4 12H13.6" /><path d="M4 17.2H20" />`,
  "ellipsis": `<circle cx="5.6" cy="12" r="0.9" /><circle cx="12" cy="12" r="0.9" /><circle cx="18.4" cy="12" r="0.9" />`,
  "ellipsis-vertical": `<circle cx="12" cy="5.6" r="0.9" /><circle cx="12" cy="12" r="0.9" /><circle cx="12" cy="18.4" r="0.9" />`,
  "layout-grid": `<rect x="4" y="4" width="7" height="7" rx="2.2" /><circle cx="16.5" cy="7.5" r="3.5" /><rect x="4" y="13" width="7" height="7" rx="2.2" /><rect x="13" y="13" width="7" height="7" rx="2.2" />`,
  "layout-dashboard": `<rect x="4" y="4" width="10" height="7" rx="2.2" /><rect x="16" y="4" width="4" height="7" rx="2" /><rect x="4" y="13" width="4" height="7" rx="2" /><rect x="10" y="13" width="10" height="7" rx="2.2" />`,
  "list": `<circle cx="5.4" cy="6.8" r="1" /><circle cx="5.4" cy="12" r="1" /><circle cx="5.4" cy="17.2" r="1" /><path d="M9.6 6.8H20" /><path d="M9.6 12H20" /><path d="M9.6 17.2H16.6" />`,
  "panel-left": `<rect x="4" y="4" width="5.4" height="16" rx="2.2" /><rect x="11.6" y="4" width="8.4" height="16" rx="2.2" /><path d="M14.6 8.6H17.2" /><path d="M14.6 12H17.2" />`,
  "panels-top-left": `<rect x="4" y="4" width="16" height="4.6" rx="1.8" /><rect x="4" y="10.6" width="5.8" height="9.4" rx="2.2" /><rect x="11.8" y="10.6" width="8.2" height="9.4" rx="2.2" />`,
  "columns-3": `<rect x="3.5" y="4" width="3.6" height="16" rx="1.8" /><rect x="10.2" y="4" width="3.6" height="16" rx="1.8" /><rect x="16.9" y="4" width="3.6" height="16" rx="1.8" />`,
  "monitor": `<rect x="3" y="4.2" width="18" height="12" rx="3" /><path d="M12 16.4V19.4" /><path d="M8.4 20.1H15.6" />`,
  "smartphone": `<rect x="6.8" y="3" width="10.4" height="18" rx="2.8" /><path d="M10.6 5.7H13.4" /><path d="M10.4 18.2H13.6" />`,
  "search": `<circle cx="10.7" cy="10.7" r="6.5" /><path d="M15.5 15.5L20.2 20.2" />`,
  "compass": `<circle cx="12" cy="12" r="8.6" /><path d="M12 6.2L14.3 9.7L17.8 12L14.3 14.3L12 17.8L9.7 14.3L6.2 12L9.7 9.7Z" />`,
  "map": `<path d="M3.5 6.4L9 4.4V17.8L3.5 19.8Z" /><path d="M9 4.4L15.2 6.8V20.2L9 17.8Z" /><path d="M15.2 6.8L20.5 4.8V18.2L15.2 20.2Z" />`,
  "map-pin": `<path d="M12 20.8C9.3 17.6 5.8 14.4 5.8 10.4A6.2 6.2 0 1 1 18.2 10.4C18.2 14.4 14.7 17.6 12 20.8Z" /><circle cx="12" cy="10.4" r="2.2" />`,
  "globe": `<circle cx="12" cy="12" r="8.7" /><ellipse cx="12" cy="12" rx="3.9" ry="8.7" /><path d="M3.8 13.1C6.4 14.6 9.2 15.4 12 15.4C14.8 15.4 17.6 14.6 20.2 13.1" />`,
  "navigation": `<path d="M12 3.4L20.3 20.2L12 16.4L3.7 20.2Z" />`,
  "locate-fixed": `<circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="1.1" /><path d="M12 2.8V4.9" /><path d="M12 19.1V21.2" /><path d="M2.8 12H4.9" /><path d="M19.1 12H21.2" />`,
  "maximize-2": `<path d="M4 9.6V5.2A1.2 1.2 0 0 1 5.2 4H9.6" /><path d="M14.4 4H18.8A1.2 1.2 0 0 1 20 5.2V9.6" /><path d="M20 14.4V18.8A1.2 1.2 0 0 1 18.8 20H14.4" /><path d="M9.6 20H5.2A1.2 1.2 0 0 1 4 18.8V14.4" />`,
  "minimize-2": `<path d="M7 10.5V8.5A1.5 1.5 0 0 1 8.5 7H10.5" /><path d="M13.5 7H15.5A1.5 1.5 0 0 1 17 8.5V10.5" /><path d="M17 13.5V15.5A1.5 1.5 0 0 1 15.5 17H13.5" /><path d="M10.5 17H8.5A1.5 1.5 0 0 1 7 15.5V13.5" />`,
  "external-link": `<path d="M12.5 4.5H7.2A3.2 3.2 0 0 0 4 7.7V16.8A3.2 3.2 0 0 0 7.2 20H16.8A3.2 3.2 0 0 0 20 16.8V11.5" /><path d="M13.6 10.8L20.2 4.2" /><path d="M15.2 4.2H20.2V9.2" />`,
  "arrow-up": `<path d="M12 20.2V10.6" /><path d="M5.4 11.2L12 4.2L18.6 11.2Z" />`,
  "arrow-down": `<path d="M12 3.8V13.4" /><path d="M5.4 12.8L12 19.8L18.6 12.8Z" />`,
  "arrow-left": `<path d="M20.2 12H10.6" /><path d="M11.2 5.4L4.2 12L11.2 18.6Z" />`,
  "arrow-right": `<path d="M3.8 12H13.4" /><path d="M12.8 5.4L19.8 12L12.8 18.6Z" />`,
  "chevron-up": `<path d="M5.2 14.8L12 8L18.8 14.8" />`,
  "chevron-down": `<path d="M5.2 9.2L12 16L18.8 9.2" />`,
  "chevron-left": `<path d="M14.8 5.2L8 12L14.8 18.8" />`,
  "chevron-right": `<path d="M9.2 5.2L16 12L9.2 18.8" />`,
  "plus": `<path d="M4 12H20M12 4V20" />`,
  "minus": `<path d="M4 12H20" />`,
  "x": `<path d="M5 5L19 19M19 5L5 19" />`,
  "check": `<path d="M4.5 12.6L9.4 17.6L19.5 6.2" />`,
  "pencil": `<path d="M5.4 18.7L5.97 14.46L15.02 5.41A2.6 2.6 0 0 1 18.69 9.08L9.64 18.13Z" /><path d="M5.97 14.46L9.64 18.13" /><path d="M12.19 8.23L15.87 11.91" />`,
  "trash-2": `<path d="M4.4 6.6H19.6" /><path d="M9.3 6.6V5.2A1.2 1.2 0 0 1 10.5 4H13.5A1.2 1.2 0 0 1 14.7 5.2V6.6" /><path d="M7.1 8.4H16.9L15.9 18.9A2 2 0 0 1 13.9 20.7H10.1A2 2 0 0 1 8.1 18.9Z" /><path d="M10.3 11.9V16.8M13.7 11.9V16.8" />`,
  "copy": `<path d="M15.6 8V7.2A3.2 3.2 0 0 0 12.4 4H7.2A3.2 3.2 0 0 0 4 7.2V12.4A3.2 3.2 0 0 0 7.2 15.6H8" /><rect x="8" y="8" width="12" height="12" rx="3.4" />`,
  "save": `<path d="M4.4 8A3.6 3.6 0 0 1 8 4.4H15.8L19.6 8.2V16A3.6 3.6 0 0 1 16 19.6H8A3.6 3.6 0 0 1 4.4 16Z" /><path d="M8.5 4.8V8.6A1.4 1.4 0 0 0 9.9 10H14.1A1.4 1.4 0 0 0 15.5 8.6V4.8" /><path d="M7.8 19.4V16.2A1.5 1.5 0 0 1 9.3 14.7H14.7A1.5 1.5 0 0 1 16.2 16.2V19.4" />`,
  "share": `<path d="M5 11.4V16.8A3.2 3.2 0 0 0 8.2 20H15.8A3.2 3.2 0 0 0 19 16.8V11.4" /><path d="M12 15.4V4.4M7.8 8.5L12 4.4L16.2 8.5" />`,
  "download": `<path d="M12 4.4V16.2M7.6 12L12 16.4L16.4 12" /><path d="M4.4 20.2H19.6" />`,
  "upload": `<path d="M12 15.8V4.4M7.6 8.8L12 4.4L16.4 8.8" /><path d="M4.4 20.2H19.6" />`,
  "refresh-cw": `<path d="M8.4 5.76A7.2 7.2 0 0 1 19.09 10.75" /><path d="M16.54 8.66L19.09 10.75L20.77 7.91" /><path d="M15.6 18.24A7.2 7.2 0 0 1 4.91 13.25" /><path d="M7.46 15.34L4.91 13.25L3.23 16.09" />`,
  "rotate-ccw": `<path d="M15.64 18.77A7.2 7.2 0 1 0 5.98 12" /><path d="M8.33 9.5L5.98 12L3.63 9.5" />`,
  "rotate-cw": `<path d="M8.36 18.77A7.2 7.2 0 1 1 18.02 12" /><path d="M15.67 9.5L18.02 12L20.37 9.5" />`,
  "undo-2": `<path d="M8.8 5.6L4.2 10.6L8.8 15.6" /><path d="M4.2 10.6H14.8A4.4 4.4 0 0 1 14.8 19.4H10.2" />`,
  "redo-2": `<path d="M15.2 5.6L19.8 10.6L15.2 15.6" /><path d="M19.8 10.6H9.2A4.4 4.4 0 0 0 9.2 19.4H13.8" />`,
  "zoom-in": `<circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.1 15.1L20.2 20.2M7.3 10.5H13.7M10.5 7.3V13.7" />`,
  "zoom-out": `<circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.1 15.1L20.2 20.2M7.3 10.5H13.7" />`,
  "funnel": `<rect x="3.8" y="4.2" width="16.4" height="3.4" rx="1.7" /><path d="M5.8 9H18.2L13.8 14.8V18.6A1.6 1.6 0 0 1 12.2 20.2H11.8A1.6 1.6 0 0 1 10.2 18.6V14.8Z" />`,
  "sliders-horizontal": `<path d="M4.2 6.3H19.8M4.2 12H19.8M4.2 17.7H19.8" /><circle cx="15" cy="6.3" r="2.4" /><circle cx="8.7" cy="12" r="2.4" /><circle cx="13.3" cy="17.7" r="2.4" />`,
  "scissors": `<circle cx="6.9" cy="17.3" r="2.5" /><circle cx="17.1" cy="17.3" r="2.5" /><path d="M8.6 15.5L19.4 4.7M15.4 15.5L4.6 4.7" /><circle cx="12" cy="12.1" r="0.85" fill="black" stroke="none" />`,
  "clipboard": `<path d="M8.6 5.4H8A3 3 0 0 0 5 8.4V17.2A3 3 0 0 0 8 20.2H16A3 3 0 0 0 19 17.2V8.4A3 3 0 0 0 16 5.4H15.4" /><rect x="8.4" y="3" width="7.2" height="4.4" rx="2.2" /><circle cx="12" cy="5.2" r="0.95" fill="black" stroke="none" />`,
  "clipboard-check": `<path d="M8.6 5.4H8A3 3 0 0 0 5 8.4V17.2A3 3 0 0 0 8 20.2H16A3 3 0 0 0 19 17.2V8.4A3 3 0 0 0 16 5.4H15.4" /><rect x="8.4" y="3" width="7.2" height="4.4" rx="2.2" /><circle cx="12" cy="5.2" r="0.95" fill="black" stroke="none" /><path d="M8.9 12.8L11.3 15.2L15.4 10.4" />`,
  "clipboard-list": `<path d="M8.6 5.4H8A3 3 0 0 0 5 8.4V17.2A3 3 0 0 0 8 20.2H16A3 3 0 0 0 19 17.2V8.4A3 3 0 0 0 16 5.4H15.4" /><rect x="8.4" y="3" width="7.2" height="4.4" rx="2.2" /><circle cx="12" cy="5.2" r="0.95" fill="black" stroke="none" /><path d="M9 10.8H9.7M11.5 10.8H15.5M9 15.2H9.7M11.5 15.2H14.3" />`,
  "clipboard-paste": `<path d="M8.6 5.4H8A3 3 0 0 0 5 8.4V17.2A3 3 0 0 0 8 20.2H16A3 3 0 0 0 19 17.2V8.4A3 3 0 0 0 16 5.4H15.4" /><rect x="8.4" y="3" width="7.2" height="4.4" rx="2.2" /><circle cx="12" cy="5.2" r="0.95" fill="black" stroke="none" /><path d="M8.9 11.4A1.8 1.8 0 0 1 10.7 9.6H12.7L15.3 12.2V15.9A1.8 1.8 0 0 1 13.5 17.7H10.7A1.8 1.8 0 0 1 8.9 15.9Z" /><path d="M12.7 9.6V12.2H15.3" />`,
  "grip-vertical": `<circle cx="8.6" cy="6" r="1.6" /><circle cx="15.4" cy="6" r="1.6" /><circle cx="8.6" cy="12" r="1.6" /><circle cx="15.4" cy="12" r="1.6" /><circle cx="8.6" cy="18" r="1.6" /><circle cx="15.4" cy="18" r="1.6" />`,
  "link": `<path d="M9.6 7.6H8.2A4.5 4.5 0 0 0 8.2 16.4H9.6M14.4 7.6H15.8A4.5 4.5 0 0 1 15.8 16.4H14.4M8.4 12H15.6" />`,
  "unlink": `<path d="M8.6 7.6H7.2A4.5 4.5 0 0 0 7.2 16.4H8.6M15.4 7.6H16.8A4.5 4.5 0 0 1 16.8 16.4H15.4M8.8 12H10.4M13.6 12H15.2M14.6 5.2L9.4 18.8" />`,
  "file": `<path d="M5 6a2.6 2.6 0 0 1 2.6-2.6h6.1L19 8.6V18a2.6 2.6 0 0 1-2.6 2.6H7.6A2.6 2.6 0 0 1 5 18Z" /><path d="M13.7 3.4v3.2a2.2 2.2 0 0 0 2.2 2.2H19" />`,
  "file-text": `<path d="M5 6a2.6 2.6 0 0 1 2.6-2.6h6.1L19 8.6V18a2.6 2.6 0 0 1-2.6 2.6H7.6A2.6 2.6 0 0 1 5 18Z" /><path d="M13.7 3.4v3.2a2.2 2.2 0 0 0 2.2 2.2H19" /><path d="M8.6 11.6h6.8M8.6 14.6h6.8M8.6 17.6h4.2" />`,
  "file-plus": `<path d="M5 6a2.6 2.6 0 0 1 2.6-2.6h6.1L19 8.6V18a2.6 2.6 0 0 1-2.6 2.6H7.6A2.6 2.6 0 0 1 5 18Z" /><path d="M13.7 3.4v3.2a2.2 2.2 0 0 0 2.2 2.2H19" /><path d="M12 12.6v6M9 15.6h6" />`,
  "file-image": `<path d="M5 6a2.6 2.6 0 0 1 2.6-2.6h6.1L19 8.6V18a2.6 2.6 0 0 1-2.6 2.6H7.6A2.6 2.6 0 0 1 5 18Z" /><path d="M13.7 3.4v3.2a2.2 2.2 0 0 0 2.2 2.2H19" /><path d="M9.5 13.3h.01" /><path d="M8.2 18.4l3-3.8 2.3 2.6 1.5-1.6 1.9 2.1" />`,
  "file-spreadsheet": `<path d="M5 6a2.6 2.6 0 0 1 2.6-2.6h6.1L19 8.6V18a2.6 2.6 0 0 1-2.6 2.6H7.6A2.6 2.6 0 0 1 5 18Z" /><path d="M13.7 3.4v3.2a2.2 2.2 0 0 0 2.2 2.2H19" /><rect x="8" y="11.8" width="8" height="6.8" rx="1.2" /><path d="M8.5 15.2h7M12 12.3v5.8" />`,
  "file-code": `<path d="M5 6a2.6 2.6 0 0 1 2.6-2.6h6.1L19 8.6V18a2.6 2.6 0 0 1-2.6 2.6H7.6A2.6 2.6 0 0 1 5 18Z" /><path d="M13.7 3.4v3.2a2.2 2.2 0 0 0 2.2 2.2H19" /><path d="M9.8 12.9L7.3 15.6l2.5 2.7M14.2 12.9l2.5 2.7-2.5 2.7" />`,
  "folder": `<path d="M3.6 17.6V7.2A2.4 2.4 0 0 1 6 4.8h4.1a2.4 2.4 0 0 1 1.8.8l1.5 1.8H18a2.4 2.4 0 0 1 2.4 2.4v7.8a2.4 2.4 0 0 1-2.4 2.4H6a2.4 2.4 0 0 1-2.4-2.4Z" />`,
  "folder-open": `<path d="M3.6 17.6V7.2A2.4 2.4 0 0 1 6 4.8h4.1a2.4 2.4 0 0 1 1.8.8l1.5 1.8H18a2.4 2.4 0 0 1 2.4 2.4v1.6" /><path d="M5.2 18.2L5.8 12.8a2 2 0 0 1 1.8-1.8l10.4-1.3a2 2 0 0 1 2.2 2l.4 5.4a2.2 2.2 0 0 1-2 2.4l-11 .8a2.4 2.4 0 0 1-2.4-2.1Z" />`,
  "archive": `<rect x="3.6" y="4.4" width="16.8" height="4.8" rx="1.8" /><path d="M5.4 9.2v8.4a2.2 2.2 0 0 0 2.2 2.2h8.8a2.2 2.2 0 0 0 2.2-2.2V9.2" /><path d="M9.8 13.2h4.4" />`,
  "paperclip": `<path d="M5.76 10.92L10.92 5.76A4.4 4.4 0 0 1 17.14 11.98L10.42 18.7A2.8 2.8 0 0 1 6.46 14.74L12.19 9.01" />`,
  "image": `<rect x="3.5" y="4.5" width="17" height="15" rx="3" /><path d="M8.4 9.2h.01" /><path d="M5.8 17.3l4.1-4.4 2.8 2.9 2-1.9 3.5 3.3" />`,
  "images": `<path d="M8 7.4V7a2.6 2.6 0 0 1 2.6-2.6h7a2.8 2.8 0 0 1 2.8 2.8v7.4a2.6 2.6 0 0 1-2.6 2.6H16.9" /><rect x="3.6" y="7.4" width="13.8" height="12.8" rx="2.8" /><path d="M13.5 11.2h.01" /><path d="M6.8 17.5l2.8-3.3 2 2.2 1.4-1.4 2.2 2.3" />`,
  "camera": `<rect x="3.4" y="7" width="17.2" height="12.6" rx="3.2" /><path d="M8.2 7l1.2-2a1.8 1.8 0 0 1 1.5-.8h2.2a1.8 1.8 0 0 1 1.5.8l1.2 2" /><circle cx="12" cy="13.4" r="3.4" /><path d="M17.2 10.2h.01" />`,
  "video": `<rect x="3" y="7.2" width="11.6" height="10.2" rx="3" /><path d="M14.6 11.4l4-2.2a1.5 1.5 0 0 1 2.2 1.3v3.4a1.5 1.5 0 0 1-2.2 1.3l-4-2.2" />`,
  "music": `<circle cx="7.2" cy="17.2" r="2.2" /><circle cx="16.2" cy="15.7" r="2.2" /><path d="M9.4 17.2V6.8l9-2.1v11" /><path d="M9.4 9.9l9-2.1" />`,
  "headphones": `<path d="M4.4 13.8v-1.6a7.6 7.6 0 0 1 15.2 0v1.6" /><rect x="3.2" y="13" width="4.8" height="7.2" rx="2.4" /><rect x="16" y="13" width="4.8" height="7.2" rx="2.4" />`,
  "mic": `<rect x="8.8" y="3.3" width="6.4" height="10.4" rx="3.2" /><path d="M5.5 11.6a6.5 6.5 0 0 0 13 0" /><path d="M12 18.1v2.3" /><path d="M8.2 20.4h7.6" />`,
  "play": `<path d="M5.5 6.4c0-1.9 2.1-3.1 3.8-2.1l9.5 5.5c1.7 1 1.7 3.4 0 4.4l-9.5 5.5c-1.7 1-3.8-.2-3.8-2.1Z" />`,
  "pause": `<rect x="5.8" y="4.8" width="4.8" height="14.4" rx="2.4" /><rect x="13.4" y="4.8" width="4.8" height="14.4" rx="2.4" />`,
  "film": `<rect x="3.2" y="4.2" width="17.6" height="15.6" rx="2.8" /><path d="M9.2 4.2v15.6M14.8 4.2v15.6" /><path d="M9.2 12h5.6" /><path d="M5.6 7.4h1.2M5.6 12h1.2M5.6 16.6h1.2" /><path d="M17.2 7.4h1.2M17.2 12h1.2M17.2 16.6h1.2" />`,
  "palette": `<ellipse cx="12" cy="11.9" rx="8.6" ry="8.3" /><circle cx="7.6" cy="12.2" r="1" /><circle cx="9.9" cy="8.2" r="1" /><circle cx="14.2" cy="7.9" r="1" /><circle cx="15.6" cy="15.4" r="2.3" />`,
  "brush": `<path d="M18.15 3.45l2.4 2.4-5.65 5.65-2.4-2.4Z" /><path d="M11.86 8.47l3.68 3.68-1.84 1.84-3.68-3.68Z" /><path d="M10.1 10.5c-2.8 1.9-5 4.9-6.1 9.4 4.4-1.2 7.4-3.4 9.5-6.1" /><path d="M11.2 12.6c-1.5 1.2-2.5 2.8-3.1 4.9" />`,
  "layers": `<path d="M12 3.2l8.4 4.8L12 12.8 3.6 8Z" /><path d="M3.6 12.2L12 17l8.4-4.8" /><path d="M3.6 15.8L12 20.6l8.4-4.8" />`,
  "bookmark": `<path d="M5.8 4.9A1.7 1.7 0 0 1 7.5 3.2h9a1.7 1.7 0 0 1 1.7 1.7v15.6l-6.2-4.1-6.2 4.1Z" />`,
  "printer": `<path d="M7.4 15.4H5.9a2.3 2.3 0 0 1-2.3-2.3V9.6a2.3 2.3 0 0 1 2.3-2.3h12.2a2.3 2.3 0 0 1 2.3 2.3v3.5a2.3 2.3 0 0 1-2.3 2.3h-1.5" /><path d="M7.4 7.3V4.5A1.5 1.5 0 0 1 8.9 3h6.2a1.5 1.5 0 0 1 1.5 1.5v2.8" /><rect x="7.4" y="12.4" width="9.2" height="8.2" rx="1.8" /><path d="M9.8 16.4h4.4M9.8 18.4h2.8" /><path d="M18.1 10.4h.01" />`,
  "qr-code": `<rect x="3.6" y="3.6" width="6.6" height="6.6" rx="1.4" /><rect x="13.8" y="3.6" width="6.6" height="6.6" rx="1.4" /><rect x="3.6" y="13.8" width="6.6" height="6.6" rx="1.4" /><path d="M5.6 5.6h2.6v2.6H5.6ZM15.8 5.6h2.6v2.6H15.8ZM5.6 15.8h2.6v2.6H5.6Z" /><path d="M13.9 13.9h2.8v2.8h-2.8ZM17.5 13.9h2.8v1.3h-2.8ZM13.9 17.5h1.3v2.8h-1.3ZM17.5 17.5h2.8v2.8h-2.8Z" />`,
  "scan-line": `<path d="M4.2 8.2V6.6a2.4 2.4 0 0 1 2.4-2.4h1.6M16 4.2h1.4a2.4 2.4 0 0 1 2.4 2.4v1.6M19.8 15.8v1.6a2.4 2.4 0 0 1-2.4 2.4H16M8 19.8H6.6a2.4 2.4 0 0 1-2.4-2.4v-1.6" /><path d="M4.2 12h15.6" />`,
  "book-open": `<path d="M12 7c-2.1-1.6-5-2.2-8-1.5v12.2c3-.6 5.9 0 8 1.5" /><path d="M12 7c2.1-1.6 5-2.2 8-1.5v12.2c-3-.6-5.9 0-8 1.5" />`,
  "user": `<circle cx="12" cy="8" r="3.6" /><path d="M4.8 20.6v-1.5a5.5 5.5 0 0 1 5.5-5.5h3.4a5.5 5.5 0 0 1 5.5 5.5v1.5" />`,
  "users": `<circle cx="9" cy="8.2" r="3.3" /><path d="M2.8 20.6v-1.4a4.9 4.9 0 0 1 4.9-4.9h2.6a4.9 4.9 0 0 1 4.9 4.9v1.4" /><circle cx="17.2" cy="8.6" r="2.7" /><path d="M17.4 14.5a4.7 4.7 0 0 1 4 4.6v1.5" />`,
  "user-plus": `<circle cx="9.4" cy="8" r="3.3" /><path d="M3.2 20.6v-1.4a4.9 4.9 0 0 1 4.9-4.9h2.8a4.9 4.9 0 0 1 4.9 4.9v1.4" /><path d="M19 7.4v5.2M16.4 10h5.2" />`,
  "user-check": `<circle cx="9.4" cy="8" r="3.3" /><path d="M3.2 20.6v-1.4a4.9 4.9 0 0 1 4.9-4.9h2.8a4.9 4.9 0 0 1 4.9 4.9v1.4" /><polyline points="15.8 13.8 18 16 21.4 12.2" />`,
  "user-x": `<circle cx="9.4" cy="8" r="3.3" /><path d="M3.2 20.6v-1.4a4.9 4.9 0 0 1 4.9-4.9h2.8a4.9 4.9 0 0 1 4.9 4.9v1.4" /><path d="M16.2 11.2l5 5M21.2 11.2l-5 5" />`,
  "contact": `<rect x="4.8" y="3" width="15.4" height="18" rx="3.8" /><path d="M2.6 8h3.2M2.6 16h3.2" /><circle cx="13.2" cy="9.2" r="2.3" /><path d="M9.6 16.8a3.7 3.7 0 0 1 7.2 0" />`,
  "id-card": `<rect x="2.8" y="5" width="18.4" height="14" rx="4" /><circle cx="8.2" cy="10.2" r="2" /><path d="M5.4 15.6a3 3 0 0 1 5.6 0" /><path d="M13.8 10.2h4.4M13.8 13.8h3" />`,
  "building-2": `<path d="M5 21V6.3a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3V21" /><path d="M14 21V12.8a2.4 2.4 0 0 1 2.4-2.4h2a2.4 2.4 0 0 1 2.4 2.4V21" /><path d="M3.4 21h17.2" /><rect x="8" y="7.2" width="2.8" height="2.8" rx="1" /><rect x="8" y="12.4" width="2.8" height="2.8" rx="1" /><rect x="15.8" y="13.8" width="2.8" height="2.8" rx="1" />`,
  "briefcase": `<rect x="3" y="7.2" width="18" height="12.8" rx="3.6" /><path d="M8.4 7.2V6a2 2 0 0 1 2-2h3.2a2 2 0 0 1 2 2v1.2" /><rect x="10.2" y="10.9" width="3.6" height="3.2" rx="1.2" /><path d="M3.2 12.5h7M13.8 12.5h7" />`,
  "mail": `<rect x="2.8" y="5.2" width="18.4" height="13.6" rx="4" /><path d="M4.4 8L12 13.6 19.6 8" />`,
  "inbox": `<path d="M3.2 13.2v4a2.8 2.8 0 0 0 2.8 2.8h12a2.8 2.8 0 0 0 2.8-2.8v-4l-2.2-6.6A2.8 2.8 0 0 0 16 4.6H8a2.8 2.8 0 0 0-2.66 1.8L3.2 13.2Z" /><path d="M3.4 13.2h4.8l1.6 2.4h4.4l1.6-2.4h4.8" />`,
  "send": `<path d="M20.8 3.4L3.6 9.8l7.6 3 3 7.6L20.8 3.4Z" /><path d="M20.8 3.4l-9.6 9.4" />`,
  "message-square": `<rect x="3.2" y="4" width="17.6" height="13.6" rx="4.2" /><polyline points="7.4 17.6 7.4 20.8 11.8 17.6" />`,
  "messages-square": `<path d="M8.4 9.2V6.8A3.6 3.6 0 0 1 12 3.2h5.2a3.6 3.6 0 0 1 3.6 3.6v2.6a3.6 3.6 0 0 1-3.6 3.6h-1.7" /><rect x="3" y="9.6" width="12.6" height="10" rx="4" /><polyline points="6.6 19.6 6.6 21.6 9.8 19.6" />`,
  "phone-call": `<path d="M5 3.8h2.2a1.9 1.9 0 0 1 1.85 1.5l.7 3a1.9 1.9 0 0 1-.55 1.87l-1.7 1.5a11.7 11.7 0 0 0 4.83 4.83l1.5-1.7a1.9 1.9 0 0 1 1.87-.55l3 .7a1.9 1.9 0 0 1 1.5 1.85v2.2a1.6 1.6 0 0 1-1.74 1.6C10 19.9 4.1 14 3.5 5.54A1.6 1.6 0 0 1 5 3.8Z" /><path d="M15.2 4.4a5.4 5.4 0 0 1 5.4 5.4" /><path d="M15.2 7.6a2.2 2.2 0 0 1 2.2 2.2" />`,
  "bell": `<path d="M6.2 17v-6a5.8 5.8 0 0 1 11.6 0v6" /><path d="M4.2 17h15.6" /><path d="M9.8 19.5a2.4 2.4 0 0 0 4.4 0" /><path d="M12 5.2V3.6" />`,
  "bell-ring": `<path d="M7.4 16.8v-5.6a4.6 4.6 0 0 1 9.2 0v5.6" /><path d="M5.8 16.8h12.4" /><path d="M10.4 19.4a1.9 1.9 0 0 0 3.2 0" /><path d="M4.8 5.6a6 6 0 0 0 0 7.8" /><path d="M19.2 5.6a6 6 0 0 1 0 7.8" />`,
  "at-sign": `<circle cx="12" cy="12" r="3.2" /><path d="M15.2 9.2v4.2a2.5 2.5 0 0 0 5 0v-1.4a8.2 8.2 0 1 0-3.2 6.5" />`,
  "hash": `<path d="M9.6 3.8L7.4 20.2M16.6 3.8l-2.2 16.4" /><path d="M3.8 9.2h16.4M3.8 14.8h16.4" />`,
  "reply": `<polyline points="8.8 5.4 3.8 10.2 8.8 15" /><path d="M4.2 10.2h8.8a5.8 5.8 0 0 1 5.8 5.8v2.8" />`,
  "forward": `<polyline points="15.2 5.4 20.2 10.2 15.2 15" /><path d="M19.8 10.2h-8.8a5.8 5.8 0 0 0-5.8 5.8v2.8" />`,
  "megaphone": `<path d="M14.8 4.8v14.4l-7-3.4H4.2a1.6 1.6 0 0 1-1.6-1.6v-4.4a1.6 1.6 0 0 1 1.6-1.6h3.6l7-3.4Z" /><path d="M8.4 16.1l.75 2.7a1.4 1.4 0 0 0 1.35 1.02h1.1l-1.1-2.7" /><path d="M17.8 8.4a5 5 0 0 1 0 7.2" />`,
  "share-2": `<circle cx="5.8" cy="12" r="2.5" /><circle cx="18.2" cy="6" r="2.5" /><circle cx="18.2" cy="18" r="2.5" /><path d="M8.05 10.91l7.9-3.82M8.05 13.09l7.9 3.82" />`,
  "rss": `<circle cx="5.8" cy="18.2" r="1.5" fill="black" stroke="none" /><path d="M4 11.2a8.8 8.8 0 0 1 8.8 8.8" /><path d="M4 4.8a15.2 15.2 0 0 1 15.2 15.2" />`,
  "headset": `<path d="M4.6 13.2v-2.2a7.4 7.4 0 0 1 14.8 0v2.2" /><rect x="3.1" y="12.2" width="4.6" height="6.2" rx="2.3" /><rect x="16.3" y="12.2" width="4.6" height="6.2" rx="2.3" /><path d="M5.4 18.4v.4a2.1 2.1 0 0 0 2.1 2.1h3.4" /><circle cx="12.2" cy="20.9" r="1.1" />`,
  "info": `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.2" fill="black" stroke="none"/><line x1="12" y1="11.3" x2="12" y2="16.6"/>`,
  "triangle-alert": `<polygon points="12 3.6 20.8 19.2 3.2 19.2"/><line x1="12" y1="8.8" x2="12" y2="13"/><circle cx="12" cy="16.2" r="1.2" fill="black" stroke="none"/>`,
  "circle-check": `<circle cx="12" cy="12" r="9"/><polyline points="8 12.4 10.9 15.3 16.1 9.6"/>`,
  "circle-x": `<circle cx="12" cy="12" r="9"/><line x1="8.6" y1="8.6" x2="15.4" y2="15.4"/><line x1="15.4" y1="8.6" x2="8.6" y2="15.4"/>`,
  "circle-help": `<circle cx="12" cy="12" r="9"/><path d="M9.3 9.2C9.3 7.6 10.5 6.6 12 6.6C13.5 6.6 14.7 7.6 14.7 9.2C14.7 10.7 13.5 11.2 12.6 11.9C12.1 12.3 12 12.8 12 13.6"/><circle cx="12" cy="16.4" r="1.2" fill="black" stroke="none"/>`,
  "circle-alert": `<circle cx="12" cy="12" r="9"/><line x1="12" y1="7.6" x2="12" y2="12.8"/><circle cx="12" cy="16.3" r="1.2" fill="black" stroke="none"/>`,
  "circle-plus": `<circle cx="12" cy="12" r="9"/><line x1="8.3" y1="12" x2="15.7" y2="12"/><line x1="12" y1="8.3" x2="12" y2="15.7"/>`,
  "circle-minus": `<circle cx="12" cy="12" r="9"/><line x1="8.2" y1="12" x2="15.8" y2="12"/>`,
  "loader-circle": `<path d="M12 3.5A8.5 8.5 0 1 1 3.5 12"/><circle cx="6.5" cy="6.5" r="1.25" fill="black" stroke="none"/>`,
  "ban": `<circle cx="12" cy="12" r="9"/><line x1="6.1" y1="6.1" x2="17.9" y2="17.9"/>`,
  "octagon-alert": `<polygon points="8.2 3.2 15.8 3.2 20.8 8.2 20.8 15.8 15.8 20.8 8.2 20.8 3.2 15.8 3.2 8.2"/><line x1="12" y1="8.4" x2="12" y2="12.8"/><circle cx="12" cy="16.3" r="1.2" fill="black" stroke="none"/>`,
  "shield-alert": `<path d="M12 3L19 5.7V11.6C19 15.8 16.1 18.9 12 20.9C7.9 18.9 5 15.8 5 11.6V5.7Z"/><line x1="12" y1="8.2" x2="12" y2="12.4"/><circle cx="12" cy="15.8" r="1.15" fill="black" stroke="none"/>`,
  "shield-check": `<path d="M12 3L19 5.7V11.6C19 15.8 16.1 18.9 12 20.9C7.9 18.9 5 15.8 5 11.6V5.7Z"/><polyline points="8.6 11.8 10.9 14.1 15.5 9.3"/>`,
  "thumbs-up": `<rect x="3" y="9.6" width="3.5" height="10.4" rx="1.2"/><path d="M6.5 9.8H10C10.7 9.8 11.2 9.5 11.5 8.9L13.9 4.6C14.4 3.8 15.6 3.8 16.1 4.7C16.4 5.3 16.4 5.9 16.3 6.5L15.5 9.8H18.2C19.4 9.8 20.3 10.9 20.1 12.1L18.9 18C18.7 19.2 17.7 20 16.5 20H6.5"/><line x1="16.2" y1="13.4" x2="19.8" y2="13.4"/><line x1="16.2" y1="16.6" x2="19.2" y2="16.6"/>`,
  "thumbs-down": `<rect x="3" y="4" width="3.5" height="10.4" rx="1.2"/><path d="M6.5 14.2H10C10.7 14.2 11.2 14.5 11.5 15.1L13.9 19.4C14.4 20.2 15.6 20.2 16.1 19.3C16.4 18.7 16.4 18.1 16.3 17.5L15.5 14.2H18.2C19.4 14.2 20.3 13.1 20.1 11.9L18.9 6C18.7 4.8 17.7 4 16.5 4H6.5"/><line x1="16.2" y1="10.6" x2="19.8" y2="10.6"/><line x1="16.2" y1="7.4" x2="19.2" y2="7.4"/>`,
  "heart": `<path d="M12 6.6C10.9 4.6 8.9 3.6 7 4.5C4.4 5.7 3.6 9.2 4.8 11.8C6 14.4 9.6 17 12 20.4C14.4 17 18 14.4 19.2 11.8C20.4 9.2 19.6 5.7 17 4.5C15.1 3.6 13.1 4.6 12 6.6Z"/><path d="M7.6 8.1C8 7.1 9 6.5 10.1 6.6"/>`,
  "star": `<polygon points="12 3.8 14.56 9.08 20.37 9.88 16.14 13.94 17.17 19.72 12 16.95 6.83 19.72 7.86 13.94 3.63 9.88 9.44 9.08"/><circle cx="12" cy="12.9" r="1.15" fill="black" stroke="none"/>`,
  "flag": `<line x1="5.5" y1="3" x2="5.5" y2="21"/><path d="M5.5 4H18.8L15.2 9.4L18.8 14.8H5.5Z"/>`,
  "award": `<circle cx="12" cy="8.4" r="5.2"/><path d="M12 6.4L13.8 8.4L12 10.4L10.2 8.4Z"/><polyline points="7.9 11.6 5.9 20.9 7.9 19.2 10 20.9 10.9 13.5"/><polyline points="16.1 11.6 18.1 20.9 16.1 19.2 14 20.9 13.1 13.5"/>`,
  "trophy": `<path d="M7.4 4H16.6V8.2C16.6 11.8 14.6 14.1 12 14.8C9.4 14.1 7.4 11.8 7.4 8.2Z"/><path d="M7.4 5.6H4.4V8.4C4.4 10.1 5.5 11.4 8 11.9"/><path d="M16.6 5.6H19.6V8.4C19.6 10.1 18.5 11.4 16 11.9"/><line x1="12" y1="14.8" x2="12" y2="17.4"/><path d="M9.6 17.4H14.4L15.6 20.4H8.4Z"/>`,
  "sparkles": `<path d="M10 7C10.6 10.4 12.2 12.2 16.2 13.2C12.2 14.2 10.6 16 10 19.4C9.4 16 7.8 14.2 3.8 13.2C7.8 12.2 9.4 10.4 10 7Z"/><path d="M17.4 3.2C17.8 5.4 18.8 6.4 21 6.8C18.8 7.2 17.8 8.2 17.4 10.4C17 8.2 16 7.2 13.8 6.8C16 6.4 17 5.4 17.4 3.2Z"/><path d="M18.4 14.2C18.7 15.6 19.3 16.2 20.8 16.6C19.3 16.9 18.7 17.5 18.4 19C18.1 17.5 17.5 16.9 16 16.6C17.5 16.2 18.1 15.6 18.4 14.2Z"/>`,
  "zap": `<polygon points="13.5 3.2 6.2 13.2 11.2 13.2 10.5 20.8 17.8 10.8 12.8 10.8"/><path d="M5.4 4.5C5.65 5.65 6.15 6.15 7.3 6.4C6.15 6.65 5.65 7.15 5.4 8.3C5.15 7.15 4.65 6.65 3.5 6.4C4.65 6.15 5.15 5.65 5.4 4.5Z"/>`,
  "flame": `<path d="M12.2 20.6C8.4 20.6 5.2 17.9 5.2 14C5.2 11.2 6.8 9.3 8.6 7.2C9 8.8 9.9 9.9 10.9 10.5C11 7.8 12.5 4.4 15.8 3.2C15.2 6 16.4 8 17.6 10C18.4 11.3 18.8 12.6 18.8 14C18.8 17.7 16 20.6 12.2 20.6Z"/><path d="M12 17.4C10.4 17.4 9.2 16.2 9.2 14.6C9.2 13.1 10.5 12.2 11.4 10.9C11.7 11.8 12.3 12.3 13 12.9C13.9 13.5 14.8 14 14.8 15C14.8 16.4 13.6 17.4 12 17.4Z"/>`,
  "smile": `<circle cx="12" cy="12" r="9"/><line x1="9" y1="8.6" x2="9" y2="10.1"/><line x1="15" y1="8.6" x2="15" y2="10.1"/><path d="M8.2 13.9C9.3 16.5 14.7 16.5 15.8 13.9"/>`,
  "frown": `<circle cx="12" cy="12" r="9"/><line x1="9" y1="8.6" x2="9" y2="10.1"/><line x1="15" y1="8.6" x2="15" y2="10.1"/><path d="M8.2 17C9.3 14.4 14.7 14.4 15.8 17"/>`,
  "badge-check": `<polygon points="12 3 14.04 4.37 16.5 4.21 17.59 6.41 19.79 7.5 19.63 9.96 21 12 19.63 14.04 19.79 16.5 17.59 17.59 16.5 19.79 14.04 19.63 12 21 9.96 19.63 7.5 19.79 6.41 17.59 4.21 16.5 4.37 14.04 3 12 4.37 9.96 4.21 7.5 6.41 6.41 7.5 4.21 9.96 4.37"/><polyline points="8.4 12.2 10.9 14.7 15.7 9.4"/>`,
  "circle-dot": `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.7" fill="black" stroke="none"/>`,
  "check-check": `<polyline points="3.4 12 6.8 15.4 14.4 7.2"/><polyline points="9.8 15.6 12.1 17.9 20.6 8.6"/>`,
  "calendar": `<rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 2.8v3.4M16 2.8v3.4M3.2 10h17.6" /><circle cx="12" cy="15.8" r="1.4" fill="black" stroke="none" />`,
  "calendar-days": `<rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 2.8v3.4M16 2.8v3.4M3.2 10h17.6" /><path d="M8 13.6h.01M12 13.6h.01M16 13.6h.01M8 17.4h.01M12 17.4h.01M16 17.4h.01" />`,
  "calendar-plus": `<rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 2.8v3.4M16 2.8v3.4M3.2 10h17.6" /><path d="M12 13.2v5M9.5 15.7h5" />`,
  "calendar-check": `<rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 2.8v3.4M16 2.8v3.4M3.2 10h17.6" /><path d="M8.3 15.6l2.6 2.6 4.8-5.2" />`,
  "clock": `<circle cx="12" cy="12" r="9" /><path d="M12 7.3V12l3.4 2.1" />`,
  "alarm-clock": `<circle cx="12" cy="12.4" r="6.9" /><path d="M4.9 7.9a3.3 3.3 0 0 1 4.8-3.4M19.1 7.9a3.3 3.3 0 0 0-4.8-3.4" /><path d="M7.4 18.4l-1.6 1.6M16.6 18.4l1.6 1.6" /><path d="M12 8.6v3.9l2.6 1.6" />`,
  "timer": `<circle cx="12" cy="13.6" r="7.2" /><path d="M9.4 3.2h5.2M12 3.2v3.2M17.1 8.5l1.7-1.7" /><path d="M12 13.6V9.4" />`,
  "history": `<path d="M4.4 5.4v3.74h3.9" /><path d="M4.68 9.14A7.9 7.9 0 1 1 8.66 19.26" /><path d="M12 8.3v4.2l2.8 1.7" />`,
  "hourglass": `<path d="M6.4 3.2h11.2M6.4 20.8h11.2" /><path d="M8 3.2c0 4.3 4 5.5 4 8.8s-4 4.5-4 8.8M16 3.2c0 4.3-4 5.5-4 8.8s4 4.5 4 8.8" /><path d="M10 18.2h4" />`,
  "chart-column": `<path d="M4 4.5V20h16" /><rect x="6.8" y="13.6" width="3.2" height="6.4" rx="1.6" /><rect x="11.4" y="10.2" width="3.2" height="9.8" rx="1.6" /><rect x="16" y="6.6" width="3.2" height="13.4" rx="1.6" />`,
  "chart-line": `<path d="M4 4.5V20h16" /><polyline points="6.8,15.4 10.2,11.6 13.2,14 16.52,9.29" /><circle cx="17.5" cy="7.9" r="1.7" />`,
  "chart-pie": `<path d="M20.2 12A8.2 8.2 0 1 1 12 3.8" /><path d="M13.5 11.3V3.9A7.4 7.4 0 0 1 20.9 11.3Z" />`,
  "trending-up": `<polyline points="4.2,16.8 9.2,11.8 12.8,15 19.4,8.2" /><path d="M15.4 8.2h4.2v4.2" />`,
  "trending-down": `<polyline points="4.2,7.2 9.2,12.2 12.8,9 19.4,15.8" /><path d="M15.4 15.8h4.2v-4.2" />`,
  "activity": `<path d="M3 12h3.7M17 12H21" /><path d="M6.7 12l2.3-6.4 4.3 12.8 2.5-6.4H17" />`,
  "gauge": `<path d="M4.8 18.2A8.3 8.3 0 1 1 19.2 18.2" /><path d="M12 14.1 16.1 8.8" /><circle cx="12" cy="14.1" r="1.4" fill="black" stroke="none" />`,
  "table-2": `<rect x="3.2" y="4.5" width="17.6" height="15" rx="3" /><path d="M3.4 9.7h17.2M10.2 9.7v9.6M10.2 14.5h10.6" />`,
  "kanban": `<rect x="3.2" y="4" width="8" height="16" rx="2.6" /><rect x="12.8" y="4" width="8" height="11.6" rx="2.6" /><path d="M5.8 8.4h2.8M5.8 12.2h2.8M5.8 16h2.8M15.4 8.4h2.8M15.4 12.2h2.8" />`,
  "workflow": `<rect x="9.3" y="3.4" width="5.4" height="4.4" rx="1.6" /><rect x="3.3" y="15.6" width="5.4" height="4.4" rx="1.6" /><rect x="15.3" y="15.6" width="5.4" height="4.4" rx="1.6" /><path d="M12 7.8v2.8M12 10.6H7.4A1.4 1.4 0 0 0 6 12v3.6M12 10.6h4.6a1.4 1.4 0 0 1 1.4 1.4v3.6" />`,
  "database": `<ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12M20 6v12" /><path d="M4 12a8 3 0 0 0 16 0M4 18a8 3 0 0 0 16 0" />`,
  "percent": `<path d="M19 5.2C15 9 9 15 5 18.8" /><circle cx="7.5" cy="7.6" r="2.7" /><circle cx="16.5" cy="16.4" r="2.7" />`,
  "calculator": `<rect x="5" y="2.8" width="14" height="18.4" rx="3.2" /><rect x="8" y="5.8" width="8" height="3.6" rx="1.3" /><path d="M8.7 13.2h.01M12 13.2h.01M15.3 13.2h.01M8.7 17.3h.01M12 17.3h.01M15.3 17.3h.01" />`,
  "settings": `<path d="M9.04 5.66L10.09 3A9.2 9.2 0 0 1 13.91 3L14.96 5.66A7 7 0 0 1 17.12 7.23L19.97 7.4A9.2 9.2 0 0 1 21.15 11.04L18.95 12.85A7 7 0 0 1 18.12 15.39L18.84 18.16A9.2 9.2 0 0 1 15.74 20.4L13.34 18.87A7 7 0 0 1 10.66 18.87L8.26 20.4A9.2 9.2 0 0 1 5.16 18.16L5.88 15.39A7 7 0 0 1 5.05 12.85L2.85 11.04A9.2 9.2 0 0 1 4.03 7.4L6.88 7.23A7 7 0 0 1 9.04 5.66Z" /><circle cx="12" cy="12" r="2.7" />`,
  "lock": `<rect x="4.4" y="10" width="15.2" height="10.2" rx="3" /><path d="M7.9 10V7.6a4.1 4.1 0 0 1 8.2 0V10" /><path d="M9 15.1h6" />`,
  "lock-keyhole": `<rect x="4.4" y="10" width="15.2" height="10.2" rx="3" /><path d="M7.9 10V7.6a4.1 4.1 0 0 1 8.2 0V10" /><circle cx="12" cy="14.2" r="1.6" /><path d="M12 15.5v2.2" />`,
  "unlock": `<rect x="4.4" y="10" width="15.2" height="10.2" rx="3" /><path d="M7.9 10V7.5a4.1 4.1 0 0 1 7.8-1.4" /><path d="M9 15.1h6" />`,
  "key-round": `<circle cx="6.9" cy="12" r="4.3" /><path d="M11.2 12h9M15.4 12v3.2M18.2 12v2.3" />`,
  "eye": `<path d="M2.7 12C2.7 8.58 6.86 5.8 12 5.8C17.14 5.8 21.3 8.58 21.3 12C21.3 15.42 17.14 18.2 12 18.2C6.86 18.2 2.7 15.42 2.7 12Z" /><circle cx="12" cy="12" r="3.2" /><circle cx="13.4" cy="10.6" r="0.9" fill="black" stroke="none" />`,
  "eye-off": `<path d="M2.7 12C2.7 8.58 6.86 5.8 12 5.8C17.14 5.8 21.3 8.58 21.3 12C21.3 15.42 17.14 18.2 12 18.2C6.86 18.2 2.7 15.42 2.7 12Z" /><circle cx="12" cy="12" r="3.2" /><path d="M4.4 4.4 19.6 19.6" />`,
  "shield": `<path d="M12 2.8C9.7 4.2 6.9 4.9 4.1 5v5.7c0 4.7 3.1 8.3 7.9 10.9 4.8-2.6 7.9-6.2 7.9-10.9V5c-2.8-.1-5.6-.8-7.9-2.2Z" />`,
  "fingerprint": `<path d="M5.1 18.7C4 16.9 3.3 14.7 3.3 12.3 3.3 7.2 7.2 3.1 12 3.1s8.7 4.1 8.7 9.2c0 2.4-.6 4.7-1.9 6.5" /><path d="M7.3 19.9c-1-1.8-1.5-3.8-1.5-5.9 0-3.6 2.7-6.5 6.2-6.5s6.2 2.9 6.2 6.5c0 2.1-.5 4.1-1.5 6" /><path d="M10 20.9c-.8-1.7-1.2-3.5-1.2-5.5 0-1.9 1.4-3.5 3.2-3.5s3.2 1.6 3.2 3.5c0 2-.4 3.9-1.2 5.6" /><path d="M12 15.2c0 2.1.5 4.1 1.6 5.8" />`,
  "server": `<rect x="4" y="3.6" width="16" height="3.6" rx="1.8" /><rect x="4" y="10.2" width="16" height="3.6" rx="1.8" /><rect x="4" y="16.8" width="16" height="3.6" rx="1.8" /><path d="M7 5.4h4.2M7 12h4.2M7 18.6h4.2" /><circle cx="16.4" cy="5.4" r="0.9" /><circle cx="16.4" cy="12" r="0.9" /><circle cx="16.4" cy="18.6" r="0.9" />`,
  "hard-drive": `<rect x="3.2" y="4.8" width="17.6" height="14.4" rx="3.2" /><path d="M3.6 12.2h16.8" /><path d="M6.8 16h4" /><circle cx="16.7" cy="16" r="1" fill="black" stroke="none" />`,
  "cloud": `<path d="M6.9 18.8H16.9A3.8 3.8 0 1 0 16.57 11.21A4.8 4.8 0 1 0 7.05 11.4A3.7 3.7 0 0 0 6.9 18.8Z" />`,
  "cloud-upload": `<path d="M6.9 18.8H16.9A3.8 3.8 0 1 0 16.57 11.21A4.8 4.8 0 1 0 7.05 11.4A3.7 3.7 0 0 0 6.9 18.8Z" /><path d="M12 16.9V9.2M9.3 11.9L12 9.2L14.7 11.9" />`,
  "cloud-download": `<path d="M6.9 18.8H16.9A3.8 3.8 0 1 0 16.57 11.21A4.8 4.8 0 1 0 7.05 11.4A3.7 3.7 0 0 0 6.9 18.8Z" /><path d="M12 9.2V16.9M9.3 14.2L12 16.9L14.7 14.2" />`,
  "wifi": `<path d="M2.79 10.5A12.4 12.4 0 0 1 21.21 10.5" /><path d="M5.91 13.31A8.2 8.2 0 0 1 18.09 13.31" /><path d="M9.1 16.19A3.9 3.9 0 0 1 14.9 16.19" /><circle cx="12" cy="19.3" r="1.25" fill="black" stroke="none" />`,
  "wifi-off": `<path d="M2.79 10.5A12.4 12.4 0 0 1 21.21 10.5" /><path d="M5.91 13.31A8.2 8.2 0 0 1 18.09 13.31" /><path d="M9.1 16.19A3.9 3.9 0 0 1 14.9 16.19" /><circle cx="12" cy="19.3" r="1.25" fill="black" stroke="none" /><path d="M4 4l16 16" />`,
  "battery-charging": `<rect x="2.8" y="7.8" width="16.2" height="8.4" rx="2.6" /><path d="M21 10.8v2.4" /><path d="M13 9.2L10.1 12.4h3.1L11 15.4" />`,
  "cpu": `<rect x="5.8" y="5.8" width="12.4" height="12.4" rx="2.4" /><path d="M12 8.4L15.6 12L12 15.6L8.4 12Z" /><path d="M9.8 2.8v3M14.2 2.8v3M9.8 18.2v3M14.2 18.2v3M2.8 9.8h3M2.8 14.2h3M18.2 9.8h3M18.2 14.2h3" />`,
  "memory-stick": `<rect x="2.8" y="4.6" width="18.4" height="12.4" rx="2.8" /><rect x="5.8" y="7.6" width="3.6" height="4.4" rx="1.1" /><rect x="10.2" y="7.6" width="3.6" height="4.4" rx="1.1" /><rect x="14.6" y="7.6" width="3.6" height="4.4" rx="1.1" /><path d="M6.4 17v3.2M9.4 17v3.2M12.4 17v3.2M15.4 17v3.2M18.4 17v3.2" />`,
  "power": `<path d="M6.5 8.05a7.4 7.4 0 1 0 11 0" /><path d="M12 2.9v8.3" />`,
  "sun": `<circle cx="12" cy="12" r="3.8" /><path d="M12 2.9v2.7M12 18.4v2.7M2.9 12h2.7M18.4 12h2.7M6 6l1.7 1.7M16.3 16.3 18 18M18 6l-1.7 1.7M7.7 16.3 6 18" />`,
  "moon": `<path d="M11.43 4A8.3 8.3 0 1 0 19.76 13.16A6.2 6.2 0 0 1 11.43 4Z" /><path d="M17.6 3.9v3.8M15.7 5.8h3.8" />`,
  "command": `<circle cx="6.55" cy="6.55" r="2.2" /><circle cx="17.45" cy="6.55" r="2.2" /><circle cx="6.55" cy="17.45" r="2.2" /><circle cx="17.45" cy="17.45" r="2.2" /><rect x="8.7" y="8.7" width="6.6" height="6.6" rx="1.2" />`,
  "terminal": `<rect x="2.8" y="4" width="18.4" height="16" rx="2.8" /><path d="M2.8 8.5h18.4" /><path d="M6.8 11.6 9.6 14.2 6.8 16.8" /><path d="M13 16.8h4.4" />`,
  "code": `<polyline points="8.8 5.4 3.6 12 8.8 18.6" /><polyline points="15.2 5.4 20.4 12 15.2 18.6" /><line x1="14" y1="4.4" x2="10" y2="19.6" />`,
  "code-xml": `<rect x="3" y="3.6" width="18" height="16.8" rx="4.4" /><path d="M8.8 8.6 5.4 12l3.4 3.4" /><line x1="13.2" y1="8" x2="10.8" y2="16" /><path d="M15.2 8.6 18.6 12l-3.4 3.4" />`,
  "git-branch": `<circle cx="7" cy="5.4" r="2" /><circle cx="7" cy="18.8" r="2" /><circle cx="17" cy="7.6" r="2" /><path d="M7 7.4v9.4" /><path d="M7 13.4h4.6c2.8 0 5.4-1.4 5.4-3.8V9.6" />`,
  "bug": `<ellipse cx="12" cy="14.2" rx="5.4" ry="6.2" /><circle cx="12" cy="6.6" r="2.4" /><path d="M10.3 4.9 8.9 3.5M13.7 4.9l1.4-1.4" /><path d="M12 9.4v10.8" /><path d="M7.3 11.2 4.4 10M6.8 15.2H3.9M7.6 18.4 5.2 20.2M16.7 11.2l2.9-1.2M17.2 15.2h2.9M16.4 18.4l2.4 1.8" />`,
  "puzzle": `<path d="M5.4 9.2h4.4a2.4 2.4 0 0 1 4.8 0h4v3a2.4 2.4 0 0 0 0 4.8v3.4H5.4Z" /><circle cx="12" cy="14.6" r="1.25" fill="black" stroke="none" />`,
  "rocket": `<path d="M12 3c3.4 2.8 4.3 7.5 2.6 13H9.4C7.7 10.5 8.6 5.8 12 3Z" /><circle cx="12" cy="8.9" r="1.7" /><path d="M9.6 13.4C7.8 14.1 6.6 15.7 6.2 17.8l3.2-1.6M14.4 13.4c1.8.7 3 2.3 3.4 4.4l-3.2-1.6" /><path d="M10.2 18.5C10.3 19.9 10.9 21.1 12 21.8C13.1 21.1 13.7 19.9 13.8 18.5Z" />`,
  "package": `<path d="M4.6 10h14.8v8.8a1.8 1.8 0 0 1-1.8 1.8H6.4a1.8 1.8 0 0 1-1.8-1.8Z" /><path d="M4.6 10 3.2 6.2c-.2-.7.3-1.4 1-1.4h5.2c.5 0 .9.3 1 .8L11.3 10M12.7 10l1-4.4c.1-.5.5-.8 1-.8h5.2c.7 0 1.2.7 1 1.4L19.4 10" />`,
  "boxes": `<rect x="3.8" y="4" width="7.2" height="7.2" rx="1.9" /><rect x="13" y="4" width="7.2" height="7.2" rx="1.9" /><rect x="8.4" y="12.8" width="7.2" height="7.2" rx="1.9" /><path d="M7.4 4v2.2M16.6 4v2.2M12 12.8V15" />`,
  "shopping-cart": `<polyline points="3 4.4 5.4 4.4 8.6 14.6 19.4 14.6 20.8 6.8 6.2 6.8" /><circle cx="9.8" cy="19.2" r="1.4" /><circle cx="17.6" cy="19.2" r="1.4" />`,
  "shopping-bag": `<path d="M5.4 8.6h13.2v10.2a2.2 2.2 0 0 1-2.2 2.2H7.6a2.2 2.2 0 0 1-2.2-2.2Z" /><path d="M8.8 8.6V6.8a3.2 3.2 0 0 1 6.4 0v1.8" />`,
  "store": `<path d="M4 9.4 6 4.8h12l2 4.6a2.67 2.67 0 0 1-5.33 0 2.67 2.67 0 0 1-5.34 0 2.67 2.67 0 0 1-5.33 0Z" /><path d="M5.6 11.3V19.4a1.3 1.3 0 0 0 1.3 1.3h10.2a1.3 1.3 0 0 0 1.3-1.3V11.3" /><path d="M9.8 20.7v-4.1a1.4 1.4 0 0 1 1.4-1.4h1.6a1.4 1.4 0 0 1 1.4 1.4v4.1" />`,
  "wallet": `<rect x="3.6" y="6.6" width="16.8" height="12.8" rx="3.2" /><rect x="13.6" y="10.3" width="6.8" height="5.4" rx="2.2" /><circle cx="17.1" cy="13" r="1.05" fill="black" stroke="none" />`,
  "credit-card": `<rect x="3" y="5.4" width="18" height="13.2" rx="3" /><path d="M3 9.8h18" /><rect x="6.4" y="12.8" width="4.6" height="3.2" rx="1.2" />`,
  "banknote": `<rect x="3" y="6.2" width="18" height="11.6" rx="2.8" /><circle cx="12" cy="12" r="2.5" /><path d="M6.7 10.1c-.5.7-.5 3.1 0 3.8M17.3 10.1c.5.7.5 3.1 0 3.8" />`,
  "receipt": `<path d="M6 4.6C6 3.7 6.7 3 7.6 3h8.8C17.3 3 18 3.7 18 4.6V20.6l-2.5-1.8L13 20.6l-2.5-1.8L8 20.6l-2-1.7Z" /><path d="M9 8.6h6M9 12h6M9 15.4h3.6" />`,
  "truck": `<rect x="3.2" y="6.2" width="10.8" height="10" rx="2.2" /><path d="M14 9.5h3.3l3.1 3.1v3.6H14Z" /><circle cx="7.6" cy="17.9" r="1.7" /><circle cx="17" cy="17.9" r="1.7" />`,
  "gift": `<path d="M4.6 10.6h14.8v8a2.2 2.2 0 0 1-2.2 2.2H6.8a2.2 2.2 0 0 1-2.2-2.2Z" /><rect x="3.2" y="7.2" width="17.6" height="3.6" rx="1.6" /><path d="M12 7.4v13.2" /><path d="M12 7.4C10.8 4.8 7.6 3.8 6.6 5.6 5.6 7.6 9 8.2 12 7.4ZM12 7.4c1.2-2.6 4.4-3.6 5.4-1.8 1 2-2.4 2.6-5.4 1.8Z" />`,
  "ticket": `<path d="M5 5.6h14a2.1 2.1 0 0 1 2.1 2.1v2a2.4 2.4 0 0 0 0 4.6v2a2.1 2.1 0 0 1-2.1 2.1H5a2.1 2.1 0 0 1-2.1-2.1v-2a2.4 2.4 0 0 0 0-4.6v-2A2.1 2.1 0 0 1 5 5.6Z" /><path d="M15.2 8.5v1.9M15.2 11.2v1.6M15.2 13.6v1.9" /><circle cx="7.8" cy="12" r="1.4" />`,
  "tag": `<path d="M5.5 5H12l8 6.4c.8.6.8 1.8 0 2.4L12 19H5.5A2 2 0 0 1 3.5 17V7A2 2 0 0 1 5.5 5Z" /><circle cx="7.8" cy="9.2" r="1.5" /><path d="M11.2 12.1h4.4" />`,
  "target": `<circle cx="12" cy="12" r="8.4" /><circle cx="12" cy="12" r="4.3" /><circle cx="12" cy="12" r="1.3" fill="black" stroke="none" />`,
  "lightbulb": `<path d="M9.8 16.2v-.6c0-.9-.5-1.6-1.3-2.4C7.3 12 6.5 10.7 6.5 9c0-2.9 2.4-5.2 5.5-5.2s5.5 2.3 5.5 5.2c0 1.7-.8 3-2 4.2-.8.8-1.3 1.5-1.3 2.4v.6Z" /><rect x="9.4" y="16.2" width="5.2" height="4.2" rx="1.8" /><path d="M10.2 18.4h3.6" />`,
  "crown": `<path d="M4.2 17.4 5.2 7.9l4 3.5L12 5l2.8 6.4 4-3.5 1 9.5Z" /><path d="M5 20.2h14" /><circle cx="12" cy="13.6" r="1.15" fill="black" stroke="none" />`,
  "gem": `<path d="M8 4.8h8l4.3 5-8.3 10-8.3-10Z" /><path d="M3.7 9.8h16.6M8 4.8l1.2 5 2.8 10 2.8-10 1.2-5" />`,
  "coins": `<ellipse cx="12" cy="7.6" rx="7" ry="3.1" /><path d="M5 7.6v8.7c0 1.7 3.1 3.2 7 3.2 3.9 0 7-1.5 7-3.2V7.6" /><path d="M5 12c0 1.7 3.1 3.1 7 3.1s7-1.4 7-3.1" /><circle cx="12" cy="7.6" r="1.2" fill="black" stroke="none" />`,
  "handshake": `<path d="M3.4 5.6 H8 M3.4 5.6 V12.6 C3.4 13.8 3.9 14.9 4.8 15.6 L9 18.8 A1.75 1.75 0 1 0 11.8 16.5" /><path d="M8 5.6 C9.2 3.7 11 2.8 12.8 3 C14.8 3.2 16.2 4 17.2 5.6 H20.6 V12.4 C20.6 13.6 20.1 14.7 19.2 15.4 L17.2 17" /><path d="M11.8 5.4 C10.8 6.8 8.8 7.6 8.2 9.4 C7.8 10.6 8.6 11.6 9.8 11.6 C11.2 11.6 12.4 10.4 13.2 9 C13.8 8 14.8 7.6 15.8 8.2 L17.2 9.8 C18.2 11 18.4 12.6 17.8 14 C17.2 15.2 16 15.8 14.8 15.4" /><path d="M9.8 14.6 L12 16.8 A1.7 1.7 0 1 0 14.6 14.3" />`,
};

export const iconNames: readonly IconName[] = [
  ...iconCatalog.map((icon) => icon.name),
  ...(Object.keys(iconAliases) as IconName[]),
];
