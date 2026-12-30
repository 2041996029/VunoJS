import "./brand-console";
import { ref } from "vue";
import { iconAliases, iconBodies } from "./icons";
import type { IconName } from "./icons";

/**
 * VUNO-17 · 自定义图标注册表（宿主扩展 HnIcon 的公开入口）。
 *
 * - 查找顺序：自定义图标 body → 自定义别名 → 内置别名 → 内置自研图标 body。
 *   自定义图标可覆盖内置同名图标；resetIcons() 恢复内置 231 个名称。
 * - 自定义图标只接受「自闭合的 SVG 图元片段」（path / circle / line / polyline / polygon /
 *   rect / ellipse），属性仅限几何值与 fill / stroke；注册时逐项校验并抛出可读 Error，
 *   一次调用里任意一项不合法则整批不生效（原子提交），不会把未校验内容交给渲染层。
 * - 渲染仍走 HnIcon 的 CSS mask + currentColor（SVG body 经 encodeURIComponent 组成
 *   data:image/svg+xml URL），不使用 v-html / innerHTML / eval，也不在运行时解析 HTML。
 * - 注册表是模块级共享状态（同一页面内所有 HnIcon 共享），宿主应在应用启动时注册；
 *   组件卸载不自动清理，需要时由宿主调用 unregisterIcons / resetIcons。
 * - 注册表变更会触发响应式版本号，已挂载的 HnIcon 自动更新（无需重挂）。
 */
export type IconNameInput = IconName | (string & {});

type IconSourceMap = Record<string, string>;
type IconAliasMap = Record<string, string>;

const NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
const MAX_BODY_LENGTH = 8192;
const MAX_PRIMITIVES = 64;
const MAX_ERROR_NAME = 64;

const ALLOWED_TAGS = new Set([
  "path",
  "circle",
  "line",
  "polyline",
  "polygon",
  "rect",
  "ellipse",
]);
const ALLOWED_ATTRS = new Set([
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "width",
  "height",
  "x1",
  "y1",
  "x2",
  "y2",
  "points",
  "fill",
  "stroke",
]);
const NUMERIC_ATTRS = new Set([
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "width",
  "height",
  "x1",
  "y1",
  "x2",
  "y2",
]);
// 与自研图标一致：只允许把形状涂黑（填充点）或留空/不描边；颜色由 currentColor 统一控制。
const PAINT_VALUES = new Set(["black", "none", "currentColor"]);
const PATH_DATA = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]+$/;
const POINT_DATA = /^[0-9.,\s+-]+$/;
const NUMBER_VALUE = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;
// 只匹配小写标签名的自闭合图元，属性值用双引号；其余任何字符（注释、脚本、闭合标签、文本）都会落空。
const PRIMITIVE = /^<([a-z][a-z0-9-]*)((?:\s+[a-z][a-z0-9-]*="[^"]*")*)\s*\/>/;
const ATTRIBUTE = /([a-z][a-z0-9-]*)="([^"]*)"/g;
const DANGEROUS = /<\s*\/?\s*(?:script|style|foreignObject|iframe|object|embed|use|image|a|animate|set|text|tspan|g|defs|svg|html|body|link|meta)\b/i;

const customBodies = new Map<string, string>();
const customAliases = new Map<string, string>();
// HnIcon 的 computed 读取它来订阅注册表变化；模块内部调度，不对外暴露。
const version = ref(0);

function short(value: unknown): string {
  const text = typeof value === "string" ? value : String(value);
  return text.length > MAX_ERROR_NAME ? text.slice(0, MAX_ERROR_NAME) + "…" : text;
}

function fail(name: unknown, reason: string): Error {
  return new Error(`VunoJS 图标注册失败：「${short(name)}」${reason}`);
}

function assertName(name: unknown): asserts name is string {
  if (typeof name !== "string" || !NAME_PATTERN.test(name)) {
    throw new Error(
      `VunoJS 图标注册失败：图标名称「${short(name)}」不合法（需以字母开头，仅含字母、数字、连字符或下划线，最长 64 个字符）`,
    );
  }
}

function parsePaint(name: string, key: string, value: string) {
  if (!PAINT_VALUES.has(value)) {
    throw fail(name, `的属性 ${key} 仅支持 black、none 或 currentColor`);
  }
}

function validatePrimitive(name: string, token: string, attrs: string) {
  const tag = token;
  if (!ALLOWED_TAGS.has(tag)) {
    throw fail(name, `包含不允许的图元 <${tag}>（仅支持 ${[...ALLOWED_TAGS].join("/")}）`);
  }
  for (const match of attrs.matchAll(ATTRIBUTE)) {
    const key = match[1];
    const value = match[2];
    if (!ALLOWED_ATTRS.has(key)) {
      throw fail(name, `使用了不允许的属性 ${key}（仅支持几何属性与 fill/stroke）`);
    }
    if (key === "fill" || key === "stroke") parsePaint(name, key, value);
    else if (key === "d") {
      if (!PATH_DATA.test(value)) throw fail(name, "的 path d 属性包含非法字符");
    } else if (key === "points") {
      if (!POINT_DATA.test(value)) throw fail(name, "的 points 属性包含非法字符");
    } else if (NUMERIC_ATTRS.has(key) && !NUMBER_VALUE.test(value)) {
      throw fail(name, `的属性 ${key} 必须是数字`);
    }
  }
}

function validateBody(name: string, raw: unknown): string {
  if (typeof raw !== "string") throw fail(name, "的图标内容必须是 SVG 图元字符串");
  const body = raw.replace(/\s+/g, " ").trim();
  if (!body) throw fail(name, "的图标内容为空");
  if (body.length > MAX_BODY_LENGTH) {
    throw fail(name, `的图标内容过长（最多 ${MAX_BODY_LENGTH} 个字符）`);
  }
  if (DANGEROUS.test(body)) {
    throw fail(
      name,
      `包含不允许的标签（仅支持自闭合的 ${[...ALLOWED_TAGS].join("/")} 图元，禁止 script/style/foreignObject/事件属性等）`,
    );
  }
  let rest = body;
  let count = 0;
  while (rest.length) {
    const match = PRIMITIVE.exec(rest);
    if (!match) {
      throw fail(
        name,
        `的 SVG 内容不合法：仅支持自闭合的 ${[...ALLOWED_TAGS].join("/")} 图元（属性用双引号，禁止脚本、样式、事件属性、文本或闭合标签）`,
      );
    }
    validatePrimitive(name, match[1], match[2]);
    count++;
    if (count > MAX_PRIMITIVES) throw fail(name, `的图元数量超过上限 ${MAX_PRIMITIVES}`);
    rest = rest.slice(match[0].length).trimStart();
  }
  if (!count) throw fail(name, "至少需要包含一个图元");
  return body;
}

function assertMap(map: unknown, api: string, what: string): asserts map is Record<string, unknown> {
  if (!map || typeof map !== "object" || Array.isArray(map)) {
    throw new Error(`VunoJS 图标注册失败：${api} 需要一个「${what}」对象`);
  }
}

/**
 * 注册或覆盖自定义图标。map 为「图标名 → SVG 图元片段字符串」，例如
 * `{ "brand-mark": '<circle cx="12" cy="12" r="9" /><path d="M8 12h8" />' }`。
 * 名称需以字母开头（字母/数字/连字符/下划线，≤64 字符）；内容校验失败时抛出可读 Error 且整批不生效。
 */
export function registerIcons(icons: IconSourceMap): void {
  assertMap(icons, "registerIcons", "图标名 → SVG 图元字符串");
  const entries = Object.entries(icons);
  if (!entries.length) return;
  const next = new Map<string, string>();
  for (const [name, raw] of entries) {
    assertName(name);
    next.set(name, validateBody(name, raw));
  }
  for (const [name, body] of next) customBodies.set(name, body);
  version.value++;
}

function aliasTarget(name: string, target: unknown): string {
  if (typeof target !== "string" || !NAME_PATTERN.test(target)) {
    throw fail(name, `的别名目标「${short(target)}」不合法（需为合法图标名）`);
  }
  if (target === name) throw fail(name, "的别名不能指向自身");
  return target;
}

function aliasExists(current: string, candidate: Map<string, string>): string | undefined {
  if (customBodies.has(current)) return undefined;
  const alias =
    candidate.get(current) ??
    customAliases.get(current) ??
    (Object.hasOwn(iconAliases, current) ? iconAliases[current] : undefined);
  if (alias) return alias;
  if (Object.hasOwn(iconBodies, current)) return undefined;
  throw fail(current, "不存在，别名无法解析");
}

/**
 * 注册或覆盖自定义别名：map 为「别名 → 目标图标名」。目标可为内置图标、自定义图标、
 * 内置别名或本次/已注册的自定义别名；目标不存在、指向自身或形成别名环时抛出可读 Error 且整批不生效。
 */
export function registerIconAliases(aliases: IconAliasMap): void {
  assertMap(aliases, "registerIconAliases", "别名 → 目标图标名");
  const entries = Object.entries(aliases);
  if (!entries.length) return;
  const candidate = new Map<string, string>();
  for (const [name, target] of entries) {
    assertName(name);
    candidate.set(name, aliasTarget(name, target));
  }
  for (const name of candidate.keys()) {
    const seen = new Set<string>();
    let current: string | undefined = name;
    while (current) {
      if (seen.has(current)) throw fail(name, "的别名链存在循环");
      seen.add(current);
      const next = aliasExists(current, candidate);
      if (next === undefined) break;
      current = next;
    }
  }
  for (const [name, target] of candidate) customAliases.set(name, target);
  version.value++;
}

/**
 * 移除指定名称的自定义图标与自定义别名（内置图标/别名不可被移除，未知名称忽略）。
 * 指向已移除目标的其它别名会暂时无法解析，直到目标重新注册或被移除。
 */
export function unregisterIcons(names: readonly string[]): void {
  if (!Array.isArray(names) || !names.length) return;
  let changed = false;
  for (const name of names) {
    if (typeof name !== "string") continue;
    if (customBodies.delete(name)) changed = true;
    if (customAliases.delete(name)) changed = true;
  }
  if (changed) version.value++;
}

/** 清空全部自定义图标与自定义别名，恢复内置 210 个自研图标 + 21 个内置别名（共 231 个名称）。 */
export function resetIcons(): void {
  if (!customBodies.size && !customAliases.size) return;
  customBodies.clear();
  customAliases.clear();
  version.value++;
}

/**
 * 解析图标名对应的 SVG body（自定义图标 → 自定义别名 → 内置别名 → 内置 body）。
 * 供 HnIcon 与测试使用；未注册的名称返回 undefined（不渲染图标）。
 */
export function resolveIconBody(name: string): string | undefined {
  // 读取响应式版本号：HnIcon 的 computed 借此在注册/注销/重置后自动重算。
  void version.value;
  if (typeof name !== "string" || !name) return undefined;
  const seen = new Set<string>();
  let current: string | undefined = name;
  while (current && !seen.has(current)) {
    seen.add(current);
    const custom = customBodies.get(current);
    if (custom !== undefined) return custom;
    const alias: string | undefined =
      customAliases.get(current) ??
      (Object.hasOwn(iconAliases, current) ? iconAliases[current] : undefined);
    if (alias) {
      current = alias;
      continue;
    }
    if (Object.hasOwn(iconBodies, current)) return iconBodies[current];
    return undefined;
  }
  return undefined;
}
