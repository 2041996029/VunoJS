<template>
  <view class="hx-root content-page editor">
    <view class="content-shell">
      <view class="hx-line">
        <view
          ><text class="content-brand">Vuno JS 工作区</text
          ><view class="content-title">内容编辑</view></view
        >
        <HnButton class="content-back" label="返回项目" @click="back" />
      </view>
      <view class="editor-layout">
        <view class="hx-card content-stack">
          <HnInput
            class="article-title"
            label="文章标题"
            v-model="article.title"
            placeholder="填写文章标题"
            required
            :limit="80"
          />
          <view class="hx-field">
            <view class="hx-line"
              ><text class="hx-label">正文 <text class="hx-required">*</text></text
              ><text class="hx-muted char-count">{{ count }} 字符</text></view
            >
            <textarea
              class="hx-control article-body"
              aria-label="正文"
              placeholder="写下你的故事…"
              maxlength="-1"
              v-model="article.body"
              @blur="touched = true"
            ></textarea>
            <text v-if="touched && !article.body.trim()" class="hx-error" role="alert"
              >正文不能为空</text
            >
          </view>
        </view>
        <view class="hx-card content-stack">
          <view class="hx-line"
            ><text class="hx-heading">发布设置</text
            ><HnTag
              class="article-state"
              :kind="published ? 'success' : 'info'"
              :label="published ? '已模拟发布' : '草稿'"
          /></view>
          <HnSelect class="article-kind" label="分类" v-model="article.kind" :options="kinds" />
          <HnDatePicker class="article-date" label="文章日期" v-model="article.date" />
          <HnSegmented v-model="article.cover" label="文章封面" :options="covers" /><view
            v-if="article.cover !== '无封面'"
            class="article-cover"
            :class="{ 'cover-dawn': article.cover === '晨曦' }"
            >{{ article.title }}</view
          >
          <HnSwitch class="article-comments" label="允许评论" v-model="article.comments" />
          <view class="hx-muted">草稿仅保存在本机，离开前请保存。模拟发布不会对外发送。</view>
          <view class="content-actions">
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
      </view>
      <HnPopup class="article-popup" v-model="preview" title="文章预览" cancel-label="关闭预览">
        <view class="content-stack article-copy"
          ><view
            v-if="article.cover !== '无封面'"
            class="article-cover"
            :class="{ 'cover-dawn': article.cover === '晨曦' }"
            >{{ article.title }}</view
          >
          <view class="hx-heading">{{ article.title || "无标题" }}</view>
          <text class="hx-muted"
            >{{ article.kind }} · {{ article.date || "未指定日期" }} ·
            {{ article.comments ? "允许评论" : "评论已关闭" }}</text
          >
          <view>{{ article.body }}</view>
        </view>
      </HnPopup>
    </view>
  </view>
</template>
<script setup lang="ts">
import { computed, ref, watch } from "vue";
/* imports */
import { back } from "./navigation";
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
const count = computed(() => Array.from(article.value.body).length);
const valid = computed(() => !!(article.value.title.trim() && article.value.body.trim()));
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
  } catch {
    failed.value = true;
    notice.value = "保存失败，内容仍在本页。请检查存储空间后重试。";
  }
}
function publish() {
  if (valid.value) published.value = true;
}
</script>
<style>
@import "./content.css";
.editor-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr);
  align-items: start;
  gap: 18px;
}
.editor .article-body {
  height: 320px;
  box-sizing: border-box;
  padding: 14px;
  line-height: 1.8;
  resize: vertical;
}
.article-cover {
  border-radius: var(--hn-radius-panel);
  background: linear-gradient(145deg, var(--hn-mint), var(--hn-selected));
  padding: 32px 20px;
  font-size: var(--hn-f-20);
  font-weight: 650;
  overflow-wrap: anywhere;
}
.cover-dawn {
  background: linear-gradient(145deg, var(--hn-selected), var(--hn-surface), var(--hn-field));
}
.article-copy {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
@media (max-width: 759px) {
  .editor-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .editor .article-body {
    height: 180px;
  }
}
</style>
