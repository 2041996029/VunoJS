<template>
  <view ref="root" class="hx-schema hx-upload"
    ><button class="hx-btn hx-upload-pick" :disabled="picking" @click="add">{{ label }}</button
    ><text v-if="hintText" class="hx-hint hx-upload-hint">{{ hintText }}</text
    ><text class="hx-error" v-if="error" role="alert">{{ error }}</text
    ><button
      v-if="!autoSubmit && waitingCount > 0"
      class="hx-btn hx-upload-start"
      :disabled="picking"
      @click="run()"
    >
      {{ submitLabel }}</button
    ><view v-for="item in queue" :key="item.id" class="hx-entry"
      ><text>{{ item.file.name }} · {{ item.status }} {{ item.progress }}%</text
      ><view class="hx-space"
        ><button class="hx-inline" @click="emit('preview', item.file)">预览</button
        ><button v-if="item.status === '上传中'" class="hx-inline" @click="task.cancel()">
          取消</button
        ><button
          v-if="item.status === '失败' || item.status === '已取消'"
          class="hx-inline"
          @click="retry(item)"
        >
          重试</button
        ><button class="hx-inline" @click="remove(item)">移除</button></view
      ></view
    ></view
  >
</template>
<script setup lang="ts">
import "./brand-console";
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useTask } from "./task";
import type { UploadItem, LocalFile } from "./schema";

// VUNO-13 · 文件选择与写-only 约定：
// 1) choose 可省略：H5（普通 Vue / uni H5）会在挂载时创建并隐藏一个真实原生 <input type="file">，
//    点击「选择文件」按钮（真实 button，可键盘操作）触发系统选择器；选中后只把 File 转成
//    LocalFile { name, size, type }，不读取文件内容、不上传任何外部服务。accept 同时支持扩展名
//    （含 .tar.gz 双扩展名，大小写不敏感）、MIME 精确值与 type/* 通配；maxSize 以字节计。
//    微信小程序没有 DOM/file input，H5 分支会被条件编译剥离，此时仍由宿主传入 choose；
//    缺失时显示可理解提示，不会入队或伪造成功。
// 2) choose / request / 校验 / 队列 / 取消 / 重试 / 预览 / success 行为保持原契约；新增 select
//    事件（通过校验并已入队的文件，保序）与 autoSubmit（默认 true；false 时先选后提交）。
// 3) 写-only：口令、Token、API Key、SMTP 密码、回源密钥等敏感字段应留在宿主表单里，编辑时
//    留空表示「保持原值」，不预填、不回显已保存值，也不进入 URL、日志或错误文案；本组件不接收、
//    不记录这些字段。验证码沿用 HnOtpInput 的 one-time-code 与数字槽位，只提交给服务端、不写入日志。
// 4) 文件类型/大小仅作客户端提示，服务端仍须复验权限、类型、大小与内容。

type AcceptRules = { raw: string[]; extensions: string[]; mimes: string[] };

/** 归一化 accept：扩展名按小写后缀匹配（.tar.gz 原样保留），MIME 支持精确值与 type/* 通配。 */
function parseAccept(accept?: string[]): AcceptRules {
  const raw: string[] = [];
  const extensions: string[] = [];
  const mimes: string[] = [];
  if (!Array.isArray(accept)) return { raw, extensions, mimes };
  for (const entry of accept) {
    if (typeof entry !== "string") continue;
    for (const piece of entry.split(",")) {
      const token = piece.trim();
      if (!token || token === "." || token === "*") continue;
      const lower = token.toLowerCase();
      let attr = token;
      if (!token.startsWith(".") && !token.includes("/")) attr = "." + token;
      if (!raw.includes(attr)) raw.push(attr);
      if (lower.startsWith(".")) {
        if (lower.length > 1 && !extensions.includes(lower)) extensions.push(lower);
      } else if (lower.includes("/")) {
        if (!mimes.includes(lower)) mimes.push(lower);
      } else {
        const ext = "." + lower;
        if (!extensions.includes(ext)) extensions.push(ext);
      }
    }
  }
  return { raw, extensions, mimes };
}

function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "?";
  if (bytes < 1024) return Math.round(bytes) + " B";
  if (bytes < 1024 * 1024) {
    const value = bytes / 1024;
    return (Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1)) + " KB";
  }
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(1) + " GB";
}

const props = withDefaults(
  defineProps<{
    choose?: () => Promise<LocalFile[]>;
    request: (
      file: LocalFile,
      progress: (n: number) => void,
      cancel: (fn: () => void) => void,
    ) => Promise<void>;
    accept?: string[];
    maxSize?: number;
    multiple?: boolean;
    label?: string;
    autoSubmit?: boolean;
    submitLabel?: string;
  }>(),
  { multiple: false, label: "选择文件", autoSubmit: true, submitLabel: "开始上传" },
);
const emit = defineEmits<{
  preview: [file: LocalFile];
  success: [file: LocalFile];
  select: [files: LocalFile[]];
}>();
const picking = ref(false),
  queue = ref<UploadItem[]>([]),
  error = ref(""),
  task = useTask();
const root = ref<unknown>(null);
const nativeAvailable = ref(false);
const acceptRules = computed(() => parseAccept(props.accept));
const sizeLimit = computed(() => {
  const limit = props.maxSize;
  return typeof limit === "number" && Number.isFinite(limit) && limit >= 0 ? limit : Infinity;
});
const hasPicker = computed(() => typeof props.choose === "function" || nativeAvailable.value);
const waitingCount = computed(() => queue.value.filter((item) => item.status === "等待").length);
const hintText = computed(() => {
  if (!hasPicker.value) return "当前环境不支持系统文件选择器，请由宿主传入 choose 回调选择文件";
  const rules = acceptRules.value;
  const parts: string[] = [];
  if (rules.raw.length) parts.push("允许类型：" + rules.raw.join("、"));
  if (sizeLimit.value !== Infinity) parts.push("单个文件不超过 " + formatSize(sizeLimit.value));
  if (props.multiple) parts.push("可多选");
  return parts.join("；");
});

let id = 0,
  active = false,
  disposed = false,
  nativeInput: HTMLInputElement | null = null;

function typeAllowed(file: LocalFile, rules: AcceptRules): boolean {
  if (!rules.extensions.length && !rules.mimes.length) return true;
  if (rules.mimes.includes("*/*")) return true;
  const name = (typeof file.name === "string" ? file.name : "").toLowerCase();
  // 大小写不敏感的后缀匹配；.tar.gz 等双扩展名按整体后缀匹配，".json" 不匹配名为 ".json" 的隐藏文件。
  if (rules.extensions.some((ext) => name.length > ext.length && name.endsWith(ext))) return true;
  const mime = (typeof file.type === "string" ? file.type : "").split(";")[0].trim().toLowerCase();
  if (!mime) return false;
  return rules.mimes.some(
    (rule) => rule === "*/*" || rule === mime || (rule.endsWith("/*") && mime.startsWith(rule.slice(0, -1))),
  );
}

function validateFile(file: LocalFile, rules: AcceptRules, limit: number): string {
  if (!file || typeof file !== "object") return "选择结果无效，未加入队列";
  const name = typeof file.name === "string" && file.name.trim() ? file.name : "未命名文件";
  if (typeof file.name !== "string" || !file.name.trim()) return "文件缺少名称，未加入队列";
  if (typeof file.size !== "number" || !Number.isFinite(file.size) || file.size < 0) {
    return "文件「" + name + "」大小无效，未加入队列";
  }
  if (file.size > limit) {
    return "文件「" + name + "」大小 " + formatSize(file.size) + " 超过上限 " + formatSize(limit);
  }
  if (!typeAllowed(file, rules)) {
    return "文件「" + name + "」类型不符合要求（允许：" + rules.raw.join("、") + "）";
  }
  return "";
}

/** 校验后入队；不合法的文件逐条给出可读原因且不进入队列，合法文件照常继续。 */
function enqueue(files: LocalFile[]) {
  if (disposed) return;
  error.value = "";
  const list = Array.isArray(files) ? files : [];
  const rules = acceptRules.value;
  const limit = sizeLimit.value;
  const problems: string[] = [];
  const accepted: LocalFile[] = [];
  for (const file of list) {
    const reason = validateFile(file, rules, limit);
    if (reason) {
      problems.push(reason);
      continue;
    }
    accepted.push(file);
    queue.value.push({ id: ++id, file, progress: 0, status: "等待" });
  }
  if (problems.length) error.value = problems.join("；");
  if (accepted.length) {
    emit("select", accepted);
    if (props.autoSubmit) run();
  }
}

// #ifdef H5
// 原生选择器只存在于 H5：把隐藏 input 挂在组件根节点内，卸载/宿主改传 choose 时移除。
function hostElement(): Element | null {
  if (typeof Element === "undefined") return null;
  const raw = root.value;
  const host = raw && typeof raw === "object" && "$el" in raw ? (raw as { $el?: unknown }).$el : raw;
  if (host instanceof Element) return host;
  return null;
}

function detachNative() {
  if (!nativeInput) return;
  nativeInput.removeEventListener("change", onNativeChange);
  if (nativeInput.parentNode) nativeInput.parentNode.removeChild(nativeInput);
  nativeInput = null;
}

function onNativeChange(event?: Event) {
  const input = (event?.target as HTMLInputElement | null) ?? nativeInput;
  if (!input) return;
  const picked = input.files ? Array.from(input.files) : [];
  // 清空 value，允许再次选择同一个文件时仍触发 change。
  input.value = "";
  if (!picked.length) return;
  // 只转换元数据，不读取内容；H5 的 File 没有可信本地路径，path 留空。
  const files: LocalFile[] = picked.map((file) => ({
    name: file.name,
    size: file.size,
    type: file.type || "",
  }));
  enqueue(files);
}

function syncNative(): boolean {
  if (typeof document === "undefined" || typeof Element === "undefined") {
    nativeAvailable.value = false;
    return false;
  }
  if (typeof props.choose === "function") {
    detachNative();
    nativeAvailable.value = false;
    return false;
  }
  const host = hostElement();
  if (!host) {
    nativeAvailable.value = false;
    return false;
  }
  if (!nativeInput || !nativeInput.isConnected) {
    detachNative();
    const input = document.createElement("input");
    input.type = "file";
    input.className = "hx-upload-native";
    input.tabIndex = -1;
    input.setAttribute("aria-hidden", "true");
    // 内联兜底隐藏，避免样式分片未加载时出现可见输入框。
    input.style.position = "absolute";
    input.style.width = "1px";
    input.style.height = "1px";
    input.style.margin = "0";
    input.style.padding = "0";
    input.style.border = "0";
    input.style.opacity = "0";
    input.style.overflow = "hidden";
    input.style.pointerEvents = "none";
    input.style.clip = "rect(0 0 0 0)";
    input.addEventListener("change", onNativeChange);
    host.appendChild(input);
    nativeInput = input;
  }
  nativeInput.accept = acceptRules.value.raw.join(",");
  nativeInput.multiple = !!props.multiple;
  nativeAvailable.value = true;
  return true;
}

function openNative() {
  if (!syncNative()) {
    error.value = "当前环境无法打开系统文件选择器，请由宿主传入 choose 回调选择文件";
    return;
  }
  error.value = "";
  nativeInput?.click();
}
// #endif

onMounted(() => {
  // #ifdef H5
  syncNative();
  // #endif
});
// accept / multiple / choose 变化时同步原生 input（仅在 H5 存在）。
watch([() => props.choose, acceptRules, () => props.multiple], () => {
  // #ifdef H5
  syncNative();
  // #endif
});
onBeforeUnmount(() => {
  disposed = true;
  // #ifdef H5
  detachNative();
  // #endif
});

async function add() {
  if (picking.value) return;
  if (typeof props.choose === "function") {
    picking.value = true;
    error.value = "";
    try {
      const files = await props.choose();
      if (disposed) return;
      enqueue(Array.isArray(files) ? files : []);
    } catch {
      if (!disposed) error.value = "选择失败，请重试";
    } finally {
      picking.value = false;
    }
    return;
  }
  // #ifdef H5
  if (typeof document !== "undefined") {
    openNative();
    return;
  }
  // #endif
  error.value = "当前环境无法打开系统文件选择器，请由宿主传入 choose 回调选择文件";
}
function remove(x: UploadItem) {
  if (x.status === "上传中") task.cancel();
  queue.value = queue.value.filter((i) => i.id !== x.id);
}
function retry(x: UploadItem) {
  x.status = "等待";
  x.progress = 0;
  run();
}
async function run() {
  if (active || disposed) return;
  const x = queue.value.find((i) => i.status === "等待");
  if (!x) return;
  active = true;
  x.status = "上传中";
  let live = true;
  const result = await task.run(
    (cancel) =>
      props.request(
        x.file,
        (n) => {
          if (live && !disposed && Number.isFinite(n)) x.progress = Math.max(0, Math.min(100, n));
        },
        cancel,
      ),
    60000,
  );
  live = false;
  active = false;
  x.status =
    result.status === "success" ? "完成" : result.status === "cancelled" ? "已取消" : "失败";
  if (result.status === "success") {
    x.progress = 100;
    emit("success", x.file);
  }
  run();
}
</script>
