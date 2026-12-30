<template>
  <view class="hx-root vw content-page editor">
    <view class="vw-top" role="banner">
      <view class="vw-topbar">
        <view class="vw-brand">
          <view class="vw-mark" aria-hidden="true"></view>
          <view class="vw-brand-text">
            <text class="content-brand">Vuno JS 工作区</text>
            <text class="vw-brand-sub">Workspace</text>
          </view>
        </view>
        <view class="vw-nav" role="navigation" aria-label="工作区导航">
          <button type="button" class="vw-tab" @click="visit('dashboard')">
            <HnIcon name="layout-dashboard" :size="16" /><text>工作台</text>
          </button>
          <button type="button" class="vw-tab" @click="visit('detail')">
            <HnIcon name="folder" :size="16" /><text>项目</text>
          </button>
          <button
            type="button"
            class="vw-tab vw-tab-on"
            aria-current="page"
            @click="visit('editor')"
          >
            <HnIcon name="pencil" :size="16" /><text>内容</text>
          </button>
        </view>
        <view class="vw-grow"></view>
        <text class="vw-demo editor-draft-state" role="status">{{ draftStateText }}</text>
        <HnButton class="content-back vw-back" label="返回项目" @click="back" />
        <HnAvatar class="vw-me" name="林青" :size="32" />
      </view>
    </view>

    <view class="vw-body editor-body" role="main">
      <view class="vw-head">
        <view class="vw-head-main">
          <view class="vw-crumb" role="navigation" aria-label="面包屑">
            <text>工作区</text><text class="vw-sep" aria-hidden="true">/</text><text>内容</text
            ><text class="vw-sep" aria-hidden="true">/</text
            ><text class="vw-crumb-cur">编辑文章</text>
          </view>
          <view class="vw-title" role="heading" aria-level="1">内容编辑</view>
          <text class="vw-desc"
            >撰写文章、选择封面与发布设置；未保存的更改离开后不会保留，手动保存的草稿保存在本机。</text
          >
        </view>
        <view class="vw-head-actions editor-head-meta">
          <view class="editor-meta-item">
            <HnIcon name="save" :size="15" /><text>{{ draftMetaText }}</text>
          </view>
        </view>
      </view>

      <view class="editor-layout">
        <view class="editor-main">
          <view class="vw-card editor-card">
            <view class="editor-card-head">
              <view class="editor-card-title">
                <view class="vw-card-title">文章内容</view>
                <text class="editor-sub">标题与正文为必填项，正文支持换行与纯文本</text>
              </view>
            </view>
            <HnInput
              class="article-title"
              label="文章标题"
              v-model="article.title"
              placeholder="填写文章标题"
              required
              :limit="80"
            />
            <view class="hx-field editor-body-field">
              <view class="hx-line editor-body-head">
                <text class="hx-label">正文 <text class="hx-required" aria-hidden="true">*</text></text>
                <view class="editor-body-meta">
                  <text class="hx-muted char-count">{{ count }} 字符</text>
                  <text class="hx-muted">约 {{ readMinutes }} 分钟读完</text>
                </view>
              </view>
              <textarea
                class="hx-control article-body"
                aria-label="正文"
                placeholder="写下你的故事…"
                maxlength="-1"
                v-model="article.body"
                @blur="touched = true"
              ></textarea>
              <view class="editor-body-foot">
                <text v-if="touched && !article.body.trim()" class="hx-error" role="alert"
                  >正文不能为空</text
                >
                <text v-else class="hx-hint">建议 300–800 字；发布前可先预览确认排版。</text>
                <text class="hx-hint">{{ paragraphs }} 个段落</text>
              </view>
            </view>
            <view class="editor-tip">
              <HnIcon name="info" :size="15" />
              <text
                >正文按纯文本保存，换行会保留。草稿只写入当前设备的本地存储，不会上传或同步到其他设备。</text
              >
            </view>
          </view>
        </view>

        <view class="editor-side">
          <view class="vw-card content-stack editor-publish">
            <view class="editor-publish-head">
              <view class="editor-card-title">
                <view class="vw-card-title">发布设置</view>
                <text class="editor-sub">分类、日期、封面与评论</text>
              </view>
              <HnTag
                class="article-state"
                :kind="published ? 'success' : 'info'"
                :label="published ? '已模拟发布' : '草稿'"
              />
            </view>
            <HnSelect class="article-kind" label="分类" v-model="article.kind" :options="kinds" />
            <HnDatePicker class="article-date" label="文章日期" v-model="article.date" />
            <view class="editor-cover">
              <text class="hx-label">文章封面</text>
              <HnSegmented v-model="article.cover" label="文章封面" :options="covers" />
              <view
                v-if="article.cover !== '无封面'"
                class="article-cover"
                :class="{
                  'cover-dawn': article.cover === '晨曦',
                  'cover-lake': article.cover === '湖畔',
                }"
              >
                <text class="article-cover-kicker">封面预览 · {{ article.cover }}</text>
                <text class="article-cover-title">{{ article.title || "未命名文章" }}</text>
              </view>
              <text v-else class="hx-hint">未设置封面时，预览与列表使用默认底色。</text>
            </view>
            <HnSwitch class="article-comments" label="允许评论" v-model="article.comments" />
            <view class="editor-note">
              <HnIcon name="info" :size="15" />
              <text
                >手动保存的草稿仅保存在本机，离开前请保存；模拟发布不会对外发送，也不会清除草稿。</text
              >
            </view>
            <view class="content-actions editor-actions">
              <HnButton class="draft-save" label="保存草稿" @click="save" />
              <HnButton class="article-preview" label="文章预览" @click="preview = true" />
              <HnButton
                class="article-publish"
                label="模拟发布"
                primary
                :disabled="!valid || published"
                @click="publish"
              />
            </view>
            <view
              v-if="notice"
              :class="failed ? 'hx-error' : 'hx-hint'"
              class="draft-notice"
              role="status"
              >{{ notice }}</view
            >
          </view>

          <view class="vw-card editor-checks">
            <view class="editor-card-head">
              <view class="editor-card-title">
                <view class="vw-card-title">发布检查</view>
                <text class="editor-sub">标题与正文通过校验后才能模拟发布</text>
              </view>
              <HnTag :label="valid ? '可以发布' : '待完善'" :kind="valid ? 'success' : 'info'" />
            </view>
            <view class="editor-check-grid">
              <view
                class="editor-check"
                v-for="item in checks"
                :key="item.label"
                :class="{ 'editor-check-ok': item.ok }"
              >
                <view class="editor-check-icon">
                  <HnIcon :name="item.ok ? 'circle-check' : 'circle-dot'" :size="16" />
                </view>
                <text class="editor-check-label">{{ item.label }}</text>
                <text class="editor-check-state">{{ item.state }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="vw-foot">
        <text>Vuno JS 工作区 · 内容编辑本地演示</text>
        <text>草稿保存在本机，模拟发布不会对外发送</text>
      </view>
    </view>

    <HnPopup class="article-popup" v-model="preview" title="文章预览" cancel-label="关闭预览">
      <view class="content-stack article-copy">
        <view
          v-if="article.cover !== '无封面'"
          class="article-cover article-cover-preview"
          :class="{
            'cover-dawn': article.cover === '晨曦',
            'cover-lake': article.cover === '湖畔',
          }"
        >
          <text class="article-cover-kicker">封面 · {{ article.cover }}</text>
          <text class="article-cover-title">{{ article.title || "无标题" }}</text>
        </view>
        <view class="article-preview-head">
          <HnTag :label="article.kind" />
          <text class="hx-muted"
            >{{ article.date || "未指定日期" }} ·
            {{ article.comments ? "允许评论" : "评论已关闭" }}</text
          >
        </view>
        <view class="article-preview-title">{{ article.title || "无标题" }}</view>
        <view class="article-preview-body">{{ article.body }}</view>
        <view class="article-preview-foot">
          <HnIcon name="info" :size="14" /><text>以上为本地预览，不会对外发送。</text>
        </view>
      </view>
    </HnPopup>
  </view>
</template>
<script setup lang="ts">
import { computed, ref, watch } from "vue";
/* imports */
import { back, visit } from "./navigation";
import { usePageKeyboard } from "./content-keyboard";
import { readDraft, writeDraft } from "./platform";
usePageKeyboard(".content-page");
const kinds = ["随笔", "旅行"];
const covers = ["无封面", "晨曦", "湖畔"];
const article = ref({
  cover: covers[0],
  title: "风从山谷来",
  body: "清晨绕过山脚，湖面刚刚亮起来。",
  kind: kinds[0],
  date: "",
  comments: true,
});
const published = ref(false),
  preview = ref(false),
  touched = ref(false);
const notice = ref(""),
  failed = ref(false);
// VUNO-UX-203：存储不可用时顶栏不能承诺“草稿已保存在本机”；只有成功写入/读取才显示本机草稿承诺。
const storageFailed = ref(false);
const draftStateText = computed(() =>
  storageFailed.value
    ? "本机存储不可用 · 未保存更改离开后不保留，当前无法保存草稿"
    : "未保存更改离开后不保留 · 手动保存的草稿保存在本机",
);
const draftMetaText = computed(() =>
  storageFailed.value ? "本机存储不可用，草稿未保存" : "手动保存的草稿保存在本机",
);
const count = computed(() => Array.from(article.value.body).length);
const valid = computed(() => !!(article.value.title.trim() && article.value.body.trim()));
const readMinutes = computed(() => Math.max(1, Math.ceil(count.value / 300)));
const paragraphs = computed(
  () => article.value.body.split(/\n+/).filter((line) => line.trim()).length,
);
const checks = computed(() => {
  const a = article.value;
  return [
    { label: "文章标题", ok: !!a.title.trim(), state: a.title.trim() ? "已就绪" : "待填写" },
    { label: "正文内容", ok: !!a.body.trim(), state: a.body.trim() ? "已就绪" : "待填写" },
    { label: "文章日期", ok: !!a.date, state: a.date ? "已设置" : "可选" },
    { label: "文章封面", ok: a.cover !== "无封面", state: a.cover !== "无封面" ? "已设置" : "可选" },
  ];
});
function restore() {
  try {
    const raw = readDraft();
    if (raw == null || raw === "") return;
    if (typeof raw !== "string") throw new Error();
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") throw new Error();
    const { title, body, kind, date, comments, cover = "无封面" } = data as Record<string, unknown>;
    if (
      typeof cover !== "string" ||
      !covers.includes(cover) ||
      typeof title !== "string" ||
      title.length > 80 ||
      typeof body !== "string" ||
      typeof kind !== "string" ||
      !kinds.includes(kind) ||
      typeof date !== "string" ||
      (date !== "" && (!isValidDate(date) || date < "1900-01-01" || date > "2100-12-31")) ||
      typeof comments !== "boolean"
    )
      throw new Error();
    article.value = { title, body, kind, date, comments, cover };
    notice.value = "已恢复本机草稿";
  } catch {
    failed.value = true;
    storageFailed.value = true;
    notice.value = "无法读取本机草稿。请检查存储后重新进入，保存会覆盖原草稿。";
  }
}
restore();
watch(
  article,
  () => {
    published.value = false;
    if (!failed.value) notice.value = "有未保存的修改";
  },
  { deep: true, flush: "sync" },
);
function save() {
  try {
    writeDraft(JSON.stringify(article.value));
    notice.value = "已保存到本机";
    failed.value = false;
    storageFailed.value = false;
  } catch {
    failed.value = true;
    storageFailed.value = true;
    notice.value = "保存失败，内容仍在本页。请检查存储空间后重试。";
  }
}
function publish() {
  if (!valid.value) return;
  published.value = true;
  failed.value = false;
  notice.value = "已模拟发布到本地演示环境，不会对外发送。";
}
</script>
<style>
@import "./content.css";
/* ---------- Vuno Workspace shell (shared by the workspace templates) ---------- */
.vw {
  background: var(--hn-canvas);
  color: var(--hn-ink);
  min-height: 100vh;
  font-size: 14px;
  line-height: 1.55;
  font-variant-numeric: tabular-nums;
}
.vw-top {
  position: sticky;
  top: 0;
  z-index: 8;
  background: var(--hn-surface);
  border-bottom: 1px solid var(--hn-line);
}
.vw-topbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  max-width: 1320px;
  min-height: 64px;
  margin: 0 auto;
  padding: 8px clamp(14px, 3vw, 32px);
  box-sizing: border-box;
}
.vw-brand,
.vw-brand-text,
.vw-nav,
.vw-head-actions {
  display: flex;
  align-items: center;
}
.vw-brand {
  gap: 10px;
  flex: none;
}
.vw-mark {
  width: 28px;
  height: 24px;
  flex: none;
  background: linear-gradient(62deg, #142678 49%, #466aff 50%);
  clip-path: polygon(0 0, 31% 0, 50% 45%, 69% 0, 100% 0, 56% 100%, 44% 100%);
}
.vw-brand-text {
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.vw-brand-sub {
  padding-left: 8px;
  border-left: 1px solid var(--hn-line);
  color: var(--hn-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.vw .dash-brand,
.vw .content-brand {
  color: var(--hn-ink);
  font-size: 17px;
  font-weight: 750;
  letter-spacing: -0.2px;
  white-space: nowrap;
}
.vw-grow {
  flex: 1 1 auto;
}
.vw-nav {
  gap: 2px;
  flex: none;
}
.vw-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 38px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--hn-muted);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
}
.vw-tab::after {
  border: 0;
}
.vw-tab:hover {
  color: var(--hn-ink);
  background: var(--hn-field);
}
.vw-tab-on,
.vw-tab-on:hover {
  color: var(--hn-accent);
  background: var(--hn-selected);
  font-weight: 600;
}
.vw-demo {
  color: var(--hn-muted);
  font-size: 12px;
  white-space: nowrap;
}
.vw .vw-back.hx-btn {
  flex: none;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 9px;
  font-size: 13px;
}
.vw-me {
  flex: none;
}
.vw-body {
  max-width: 1320px;
  margin: 0 auto;
  padding: 26px clamp(14px, 3vw, 32px) 40px;
  box-sizing: border-box;
}
.vw-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 20px;
  margin-bottom: 20px;
}
.vw-head-main {
  min-width: 0;
}
.vw-crumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  color: var(--hn-muted);
  font-size: 12px;
}
.vw-crumb-cur {
  color: var(--hn-ink);
  font-weight: 500;
}
.vw-sep {
  color: var(--hn-edge);
  opacity: 0.7;
}
.vw-title {
  font-size: clamp(24px, 2.1vw, 30px);
  font-weight: 750;
  letter-spacing: -0.6px;
  line-height: 1.25;
}
.vw-desc {
  display: block;
  margin-top: 6px;
  color: var(--hn-muted);
  font-size: 14px;
}
.vw-head-actions {
  flex-wrap: wrap;
  gap: 8px;
}
.vw-card {
  min-width: 0;
  box-sizing: border-box;
  padding: 20px;
  border: 1px solid var(--hn-line);
  border-radius: var(--hn-radius-panel);
  background: var(--hn-surface);
}
.vw-card-title {
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.1px;
}
.vw-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 16px;
  margin-top: 22px;
  color: var(--hn-muted);
  font-size: 12px;
}
.vw :focus-visible {
  outline: 2px solid var(--hn-accent);
  outline-offset: 2px;
}
.vw .hx-btn.hx-primary {
  border-color: transparent;
  background: var(--hn-accent);
  color: var(--hn-surface);
  font-weight: 600;
}

/* ---------- Content editor ---------- */
.content-page.editor {
  padding: 0;
}
.editor uni-button:focus-visible {
  outline: 2px solid var(--hn-accent);
  outline-offset: 2px;
}
.editor-head-meta {
  gap: 8px;
}
.editor-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  background: var(--hn-field);
  color: var(--hn-muted);
  font-size: 12.5px;
}
.editor-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(300px, 380px);
  align-items: start;
  gap: 14px;
}
.editor-main,
.editor-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.editor-side {
  position: sticky;
  top: 84px;
}
.editor-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px;
}
.editor-card-head,
.editor-publish-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
}
.editor-card-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.editor-sub {
  color: var(--hn-muted);
  font-size: 12.5px;
}
.editor-body-head {
  gap: 8px 12px;
}
.editor-body-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 12px;
}
.editor-body .article-body {
  display: block;
  width: 100%;
  height: 340px;
  min-height: 240px;
  box-sizing: border-box;
  padding: 14px 16px;
  border-color: var(--hn-line);
  border-radius: var(--hn-radius-control);
  background: var(--hn-field);
  color: var(--hn-ink);
  font-family: inherit;
  font-size: 15px;
  line-height: 1.85;
  text-align: left;
  resize: vertical;
}
.editor-body-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
  min-height: 20px;
}
.editor-tip,
.editor-note {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--hn-field);
  color: var(--hn-muted);
  font-size: 12.5px;
  line-height: 1.6;
}
.editor-publish {
  gap: 16px;
  padding: 22px;
}
.editor-cover {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.editor-cover .hx-segments {
  width: 100%;
}
.editor-cover .hx-segments .hx-btn {
  min-height: 40px;
  font-size: 13px;
}
.article-cover {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  box-sizing: border-box;
  min-height: 112px;
  padding: 16px 18px;
  border-radius: var(--hn-radius-panel);
  background: linear-gradient(140deg, var(--hn-mint), var(--hn-selected));
  overflow-wrap: anywhere;
}
.cover-dawn {
  background: linear-gradient(140deg, var(--hn-sand), var(--hn-rose) 55%, var(--hn-selected));
}
.cover-lake {
  background: linear-gradient(140deg, var(--hn-mint), var(--hn-selected) 70%, var(--hn-lilac));
}
.article-cover-kicker {
  color: var(--hn-muted);
  font-size: 11.5px;
  letter-spacing: 0.04em;
}
.article-cover-title {
  color: var(--hn-ink);
  font-size: var(--hn-f-20);
  font-weight: 650;
  line-height: 1.35;
}
.editor-actions {
  gap: 8px;
}
.editor-actions .hx-btn {
  flex: 1 1 auto;
  min-height: 44px;
  padding: 0 12px;
  border-radius: 9px;
  font-size: 13px;
  white-space: nowrap;
}
.editor-actions .article-publish.hx-btn {
  flex: 1.3 1 auto;
}
.draft-notice {
  display: block;
}
.editor-checks {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.editor-check-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.editor-check {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  padding: 9px 10px;
  border: 1px solid var(--hn-line);
  border-radius: 10px;
  background: var(--hn-canvas);
}
.editor-check-icon {
  display: flex;
  flex: none;
  color: var(--hn-muted);
}
.editor-check-ok .editor-check-icon {
  color: var(--hn-success);
}
.editor-check-label {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 550;
  overflow-wrap: anywhere;
}
.editor-check-state {
  flex: none;
  color: var(--hn-muted);
  font-size: 11.5px;
}
.editor-check-ok .editor-check-state {
  color: var(--hn-success);
}
.article-copy {
  align-items: stretch;
  gap: 14px;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
.article-cover-preview {
  min-height: 136px;
}
.article-preview-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  font-size: 13px;
}
.article-preview-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.3px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.article-preview-body {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 15px;
  line-height: 1.9;
}
.article-preview-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--hn-line);
  color: var(--hn-muted);
  font-size: 12px;
}
@media (max-width: 1080px) {
  .editor-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .editor-side {
    position: static;
  }
}
@media (max-width: 900px) {
  .vw-top {
    position: static;
  }
  .vw-topbar {
    padding-top: 10px;
    padding-bottom: 6px;
  }
  .vw-nav {
    order: 10;
    flex: 1 0 100%;
    overflow-x: auto;
    margin: 0 -4px;
    padding-bottom: 2px;
  }
  .vw-tab {
    min-height: 40px;
    padding: 0 10px;
  }
  .vw-demo {
    display: none;
  }
  .editor-layout {
    gap: 10px;
  }
  .editor-main,
  .editor-side {
    gap: 10px;
  }
}
@media (max-width: 759px) {
  .vw-body {
    padding: 18px 14px 30px;
  }
  .vw-head {
    align-items: flex-start;
    margin-bottom: 16px;
  }
  .vw-me {
    display: none;
  }
  .vw-title {
    font-size: 22px;
  }
  .vw-desc {
    font-size: 13px;
  }
  .vw .vw-back.hx-btn {
    min-height: 44px;
  }
  .vw-tab {
    min-height: 44px;
  }
  .vw-card {
    padding: 16px;
    border-radius: 14px;
  }
  .vw-brand-sub {
    display: none;
  }
  .editor-card,
  .editor-publish {
    padding: 16px;
    gap: 14px;
  }
  .editor-body .article-body {
    height: 240px;
    min-height: 200px;
  }
  .editor-cover .hx-segments .hx-btn {
    min-height: 44px;
  }
  .editor-check-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .editor-check {
    min-height: 44px;
    padding: 10px 12px;
  }
}
@media (max-width: 420px) {
  .editor-actions {
    gap: 6px;
  }
  .editor-actions .hx-btn {
    padding: 0 8px;
    font-size: 12.5px;
  }
  .article-cover-title {
    font-size: 17px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vw-tab,
  .vw .hx-btn {
    transition: none;
    animation: none;
  }
}
/* ---------- 宽屏工作区（≥1280）：编辑器 / 发布设置 / 发布检查充分利用横向空间 ---------- */
/* 1280–1599 沿用原 1600 档的展开规则（1fr + 340–460px 侧栏）；1900/2100 进阶规则不变。 */
@media (min-width: 1280px) {
  .vw-topbar {
    max-width: none;
    padding: 10px clamp(32px, 2.4vw, 56px);
  }
  .vw-body {
    max-width: none;
    margin: 0;
    padding: 34px clamp(32px, 2.4vw, 56px) 56px;
  }
  .vw-head {
    align-items: center;
    margin-bottom: 24px;
  }
  .vw-title {
    font-size: 34px;
  }
  .vw-card {
    padding: 24px 26px;
  }
  .editor-layout {
    grid-template-columns: minmax(0, 1fr) minmax(340px, 460px);
    gap: 18px;
  }
  .editor-main,
  .editor-side {
    gap: 18px;
  }
  .editor-card,
  .editor-publish {
    gap: 18px;
    padding: 24px 26px;
  }
  .editor-body .article-body {
    height: 420px;
    padding: 18px 20px;
    font-size: 15.5px;
  }
  .editor-side {
    top: 90px;
  }
  .editor-tip,
  .editor-note {
    padding: 12px 14px;
    font-size: 13px;
  }
  .article-cover {
    min-height: 132px;
  }
  .editor-actions .hx-btn {
    min-height: 46px;
  }
  .editor-check {
    padding: 11px 12px;
  }
}
@media (min-width: 1900px) {
  /* 宽屏下把「发布设置」与「发布检查」拆成两列，正文编辑区不再被拉成超长行。 */
  .editor-layout {
    grid-template-columns:
      minmax(0, 1.65fr) minmax(320px, 0.72fr)
      minmax(300px, 0.63fr);
    gap: 20px;
  }
  .editor-side {
    display: contents;
  }
  .editor-publish {
    grid-column: 2;
    grid-row: 1;
    align-self: start;
    position: sticky;
    top: 90px;
  }
  .editor-checks {
    grid-column: 3;
    grid-row: 1;
    align-self: start;
    position: sticky;
    top: 90px;
  }
  .editor-body .article-body {
    height: 460px;
  }
}
@media (min-width: 2100px) {
  .vw-body {
    padding-top: 38px;
  }
  .editor-body .article-body {
    height: 500px;
    padding: 20px 22px;
  }
  .editor-publish,
  .editor-checks {
    top: 94px;
  }
}
/* #ifdef H5 */
/* uni-app H5 scopes page styles; repeat component-internal rules via :deep(). */
.editor-cover :deep(.hx-segments .hx-btn) {
  min-height: 40px;
  font-size: 13px;
}
.editor-cover :deep(.hx-segments .hx-btn.hx-primary) {
  border-color: transparent;
  background: var(--hn-accent);
  color: var(--hn-surface);
  font-weight: 600;
}
@media (max-width: 759px) {
  .editor-cover :deep(.hx-segments .hx-btn) {
    min-height: 44px;
  }
}
/* #endif */
</style>
