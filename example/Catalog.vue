<template>
  <view class="hx-root catalog" :class="{ 'hn-dark': dark, 'hx-dark': dark }">
    <view class="cat-shell">
      <view class="cat-header" role="banner">
        <button class="hx-btn cat-back" @click="back">返回项目</button>
        <text class="cat-brand">Vuno JS</text>
        <button class="hx-btn cat-theme" @click="dark = !dark">
          {{ dark ? "浅色模式" : "深色模式" }}
        </button>
      </view>
      <view class="cat-layout">
        <view class="cat-nav hx-card" role="navigation" aria-label="组件目录">
          <view class="hx-line">
            <text class="hx-heading">组件中心</text>
            <text class="hx-muted">{{ entries.length }} 个组件</text>
          </view>
          <button class="hx-btn cat-menu" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? "收起目录" : "切换组件"
            }}<text class="hx-chevron" aria-hidden="true"></text>
          </button>
          <view class="cat-directory" :class="{ 'cat-show': expanded }">
            <input
              class="cat-search hx-control"
              v-model="query"
              placeholder="搜索组件或方法名"
              aria-label="搜索组件或方法名"
            />
            <view v-if="!groups.length" class="cat-missing"
              >没有匹配的组件<button class="hx-btn cat-reset" @click="query = ''">
                清空搜索
              </button></view
            >
            <view v-for="group in groups" :key="group.title">
              <view class="cat-section">{{ group.title }}</view>
              <button
                v-for="item in group.items"
                :key="item.name"
                class="hx-btn cat-item"
                :class="{ 'cat-current': item.index === active }"
                :aria-pressed="item.index === active"
                @click="choose(item.index)"
              >
                <text>{{ item.title }}</text
                ><text class="cat-en">{{ item.name.slice(2) }}</text>
              </button>
            </view>
          </view>
        </view>
        <view class="cat-main" role="main">
          <view class="cat-title" role="heading" aria-level="1"
            ><text>{{ entry.title }}</text
            ><text class="cat-name">{{ entry.name }}</text></view
          >
          <view class="hx-card cat-live">
            <view class="cat-kicker">交互演示</view>
            <!-- previews -->
          </view>
          <view class="hx-card cat-reference">
            <view class="cat-tabs">
              <button
                class="hx-btn cat-source"
                :class="{ 'cat-current': !api }"
                :aria-pressed="!api"
                @click="api = false"
              >
                示例代码
              </button>
              <button
                class="hx-btn cat-api"
                :class="{ 'cat-current': api }"
                :aria-pressed="api"
                @click="api = true"
              >
                接口说明
              </button>
              <button
                v-if="!api"
                class="hx-btn hx-primary cat-copy"
                :disabled="copying"
                @click="copy"
              >
                复制代码
              </button>
            </view>
            <view v-if="!api">
              <view class="cat-note">先在应用入口引入 PACKAGE_STYLE</view>
              <view v-if="message" class="cat-message" role="status">{{ message }}</view>
              <!-- 用 view 而非 text：uni H5 的 text 会把源码里的 \n 转义还原成换行，
                   导致含 `.join("\\n")` 的示例代码显示与复制不一致。 -->
              <view class="cat-code" user-select selectable>{{ entry.code }}</view>
            </view>
            <view v-else class="cat-contract">
              <view class="cat-subhead">属性</view>
              <view class="cat-row" v-for="prop in entry.props" :key="prop.key">
                <text class="cat-key">{{ prop.key }}</text
                ><text class="cat-type">{{ prop.type }}</text
                ><text class="hx-muted">{{ prop.required ? "必填" : "可选" }}</text>
              </view>
              <view class="cat-subhead">事件</view>
              <text v-if="!entry.events.length" class="hx-muted">无自定义事件</text>
              <view class="cat-row" v-for="event in entry.events" :key="event.key">
                <text class="cat-key">{{ event.key }}</text
                ><text class="cat-type">{{ event.type === "[]" ? "无参数" : event.type }}</text>
              </view>
              <view class="cat-subhead">插槽</view>
              <text>{{ entry.slots.length ? entry.slots.join("、") : "无插槽" }}</text>
              <view class="cat-subhead">实例方法</view>
              <text v-if="!entry.methods.length" class="hx-muted">无公开实例方法</text>
              <view v-for="method in entry.methods" :key="method.name" class="cat-method">
                <view class="cat-method-head">
                  <text class="cat-key">{{ method.name }}</text>
                  <text class="cat-type">{{ method.signature }}</text>
                </view>
                <view class="cat-method-meta">
                  <text>平台：{{ method.platform }}</text>
                  <text>参数：{{ method.paramsText }} · 返回：{{ method.returns }}</text>
                </view>
                <text class="cat-method-hint">{{ method.hint }}</text>
                <text class="cat-method-label">ref 调用示例</text>
                <text class="cat-method-call" user-select selectable>{{ method.call }}</text>
              </view>
            </view>
          </view>
          <view class="hx-card cat-tips">
            <view class="cat-subhead">平台说明</view>
            <view>{{ entry.platform }}</view>
            <view class="cat-subhead">常见错误</view>
            <view>{{ entry.error }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { entries } from "./entries";
/* demos */
/* platform */
const active = ref(0);
const dark = ref(false);
const api = ref(false);
const query = ref("");
const expanded = ref(false);
const copying = ref(false);
const message = ref("");
const entry = computed(() => entries[active.value]);
const directory = entries.map(({ title, name, group, methods }, index) => ({
  title,
  name,
  group,
  index,
  methods: methods.map((method) => method.name).join(" "),
}));
const groups = computed(() => {
  const search = query.value.trim().toLowerCase();
  return [...new Set(directory.map((item) => item.group))]
    .map((title) => ({
      title,
      items: directory.filter(
        (item) =>
          item.group === title &&
          (item.name + " " + item.title + " " + item.group + " " + item.methods)
            .toLowerCase()
            .includes(search),
      ),
    }))
    .filter((group) => group.items.length);
});
function choose(index: number) {
  scrollHome();
  active.value = index;
  expanded.value = false;
  message.value = "";
}
async function copy() {
  if (copying.value) return;
  const index = active.value;
  copying.value = true;
  try {
    await copyCode(entry.value.code);
    if (index === active.value) message.value = "示例代码已复制";
  } catch {
    if (index === active.value) message.value = "复制失败，请长按或选中下方代码手动复制";
  } finally {
    copying.value = false;
  }
}
</script>
<style>
.catalog {
  min-height: 100vh;
  padding: 0 32px 40px;
  box-sizing: border-box;
}
/* 窄桌面还需容纳系统滚动条和完整日历。 */
@media (min-width: 760px) and (max-width: 800px) {
  .catalog {
    padding-left: 20px;
    padding-right: 20px;
  }
}
.cat-shell {
  max-width: 1120px;
  margin: auto;
}
.cat-header,
.cat-tabs,
.cat-title {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.cat-header {
  padding: 22px 0;
  justify-content: space-between;
}
.cat-brand {
  padding-left: 26px;
  background: url("data:image/svg+xml;base64,VUNO_ICON") left center / 22px 22px no-repeat;
  font-size: 17px;
  font-weight: 700;
}
.cat-layout {
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}
.cat-nav {
  position: sticky;
  top: 16px;
  max-height: calc(100vh - 32px);
  overflow: auto;
  box-sizing: border-box;
}
.cat-nav .cat-menu {
  display: none;
}
.cat-search {
  margin: 16px 0 8px;
}
.cat-section,
.cat-kicker,
.cat-note,
.cat-en,
.cat-missing {
  font-size: 13px;
  color: var(--hn-muted);
}
.cat-section {
  margin: 20px 0 6px;
}
.cat-missing {
  padding: 12px 0;
}
.cat-missing .cat-reset {
  margin-top: 8px;
}
.cat-nav .cat-item {
  width: 100%;
  justify-content: space-between;
  border: 0;
  padding: 0 10px;
}
.catalog .cat-current {
  background: var(--hn-selected);
  color: var(--hn-accent);
  border-color: transparent;
}
.cat-current .cat-en {
  color: inherit;
}
.cat-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.cat-title {
  font-weight: 700;
  font-size: 26px;
  padding: 4px 0;
}
.cat-name {
  font-size: 16px;
  color: var(--hn-muted);
  font-weight: 500;
}
.cat-kicker {
  margin-bottom: 18px;
}
.cat-tabs .cat-copy {
  margin-left: auto;
}
.cat-note,
.cat-message {
  margin-top: 12px;
  overflow-wrap: anywhere;
}
.cat-message {
  color: var(--hn-accent);
}
.cat-code {
  display: block;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
  user-select: text;
  background: var(--hn-field);
  padding: 16px;
  border-radius: var(--hn-radius-control);
  margin-top: 14px;
  font:
    13px/1.7 Consolas,
    monospace;
}
.cat-subhead {
  font-weight: 650;
  margin: 20px 0 6px;
}
.cat-tips .cat-subhead:first-child {
  margin-top: 0;
}
.cat-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) auto;
  gap: 10px;
  border-bottom: 1px solid var(--hn-line);
  padding: 10px 0;
  overflow-wrap: anywhere;
}
.cat-type,
.cat-key {
  font:
    13px/1.6 Consolas,
    monospace;
}
.cat-key {
  color: var(--hn-accent);
}
.cat-method {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 0;
  border-bottom: 1px solid var(--hn-line);
  overflow-wrap: anywhere;
}
.cat-method-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 10px;
}
.cat-method-head .cat-key {
  font-weight: 650;
}
.cat-method-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  color: var(--hn-muted);
}
.cat-method-hint {
  font-size: 13px;
}
.cat-method-label {
  margin-top: 4px;
  font-size: 12px;
  color: var(--hn-muted);
}
.cat-method-call {
  display: block;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
  user-select: text;
  background: var(--hn-field);
  padding: 10px 12px;
  border-radius: var(--hn-radius-control);
  font:
    12px/1.7 Consolas,
    monospace;
}
@media (max-width: 759px) {
  .catalog {
    padding: 0 14px 30px;
  }
  .cat-header {
    padding: 12px 0;
  }
  .cat-layout {
    display: block;
  }
  .cat-nav {
    position: static;
    max-height: none;
    margin-bottom: 14px;
  }
  .cat-nav .cat-menu {
    display: flex;
    width: 100%;
    margin-top: 12px;
    justify-content: space-between;
  }
  .cat-nav .cat-menu[aria-expanded="true"] .hx-chevron {
    transform: rotate(180deg);
  }
  .cat-directory {
    display: none;
  }
  .cat-directory.cat-show {
    display: block;
    max-height: 46vh;
    overflow: auto;
  }
  .cat-main {
    gap: 12px;
  }
  .cat-title {
    font-size: 22px;
  }
  .cat-tabs {
    gap: 4px;
  }
  .cat-tabs .hx-btn,
  .cat-header .hx-btn {
    padding: 0 8px;
    font-size: 13px;
  }
  .cat-code {
    padding: 12px;
    font-size: 12px;
  }
}
</style>
