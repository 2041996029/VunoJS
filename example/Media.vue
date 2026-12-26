<template>
  <view class="hx-root content-page media">
    <view class="content-shell" role="main">
      <view class="hx-line" role="navigation" aria-label="页面导航">
        <view
          ><text class="content-brand">Vuno JS 工作区</text
          ><view class="content-title" role="heading" aria-level="1">媒体中心</view></view
        >
        <HnButton class="content-back" label="返回项目" @click="back" />
      </view>
      <view class="hx-card content-stack">
        <view class="hx-line">
          <text class="hx-heading media-count">已选 {{ photos.length }} / 10</text>
          <HnButton
            class="media-pick"
            primary
            label="选择本地图片"
            :disabled="busy || photos.length >= 10"
            @click="pick"
          />
        </view>
        <view class="hx-muted"
          >每次选择 1 张 PNG、JPEG 或 WebP，每张不超过 5
          MB。仅本地预览，不会上传，离开后清除。</view
        >
        <view
          v-if="message"
          class="media-message"
          :class="error ? 'hx-error' : 'hx-hint'"
          role="status"
          >{{ message }}</view
        >
        <HnEmpty v-if="!photos.length" label="暂无图片" />
        <view v-else class="media-grid">
          <view v-for="(photo, index) in photos" :key="photo.id" class="media-card">
            <button
              class="media-thumb"
              :aria-label="'预览图片 ' + (index + 1)"
              @click="show(index)"
            >
              <image
                class="media-image"
                :src="photo.url"
                mode="aspectFill"
                alt="本地图片"
                @error="broken(photo.id)"
              />
            </button>
            <view class="hx-line"
              ><text>图片 {{ index + 1 }}</text
              ><HnButton class="media-remove" label="移除" @click="remove(photo.id)"
            /></view>
          </view>
        </view>
      </view>
      <HnPopup v-model="preview" title="图片预览" cancel-label="关闭预览">
        <view class="content-stack" v-if="current">
          <image
            class="media-full"
            :src="current.url"
            mode="aspectFit"
            alt="本地图片预览"
            @error="broken(current.id)"
          />
          <view class="hx-line">
            <HnButton class="media-prev" label="上一张" :disabled="index === 0" @click="index--" />
            <text>{{ index + 1 }} / {{ photos.length }}</text>
            <HnButton
              class="media-next"
              label="下一张"
              :disabled="index === photos.length - 1"
              @click="index++"
            />
          </view>
        </view>
      </HnPopup>
    </view>
  </view>
</template>
<script setup lang="ts">
import { ref, computed, onUnmounted } from "vue";
/* imports */
import { back } from "./navigation";
import { usePageKeyboard } from "./content-keyboard";
import { choosePhoto, openPreview } from "./platform";
import { formatError, type Photo } from "./content-model";
usePageKeyboard(".content-page");
const photos = ref<(Photo & { id: number })[]>([]);
const busy = ref(false),
  error = ref(false),
  message = ref("");
const preview = ref(false),
  index = ref(0);
const current = computed(() => photos.value[index.value]);
let disposed = false,
  sequence = 0;
let cancel: (() => void) | undefined;
function report(text: string, failed = false) {
  message.value = text;
  error.value = failed;
}
async function pick() {
  if (busy.value || photos.value.length >= 10) return;
  busy.value = true;
  report("正在选择图片…");
  try {
    const photo = await choosePhoto((stop) => {
      cancel = stop;
    });
    if (disposed) {
      photo?.release();
      return;
    }
    if (!photo) {
      report("已取消选择");
      return;
    }
    photos.value.push({ ...photo, id: ++sequence });
    report(photos.value.length === 10 ? "已达 10 张，移除后可继续选择" : "点击图片查看大图");
  } catch (e) {
    if (!disposed) report(e instanceof Error ? e.message : formatError, true);
  } finally {
    busy.value = false;
    cancel = undefined;
  }
}
function remove(id: number) {
  const pos = photos.value.findIndex((item) => item.id === id);
  if (pos < 0) return;
  photos.value.splice(pos, 1)[0].release();
  report("已从本页移除");
}
function broken(id: number) {
  preview.value = false;
  remove(id);
  report("图片已失效，请重新选择", true);
}
function show(position: number) {
  if (
    openPreview(
      photos.value.map((item) => item.url),
      position,
      () => report("无法预览，请重试", true),
    )
  )
    return;
  index.value = position;
  preview.value = true;
}
onUnmounted(() => {
  disposed = true;
  cancel?.();
  for (const photo of photos.value) photo.release();
});
</script>
<style>
@import "./content.css";
.media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.media-thumb {
  width: 100%;
  padding: 0;
  display: block;
  border: none;
  border-radius: var(--hn-radius-panel);
  overflow: hidden;
  background: var(--hn-field);
  margin: 0 0 8px;
  cursor: pointer;
}
.media-thumb::after {
  border: 0;
}
.media-image,
.media-full {
  display: block;
  width: 100%;
  height: 160px;
  object-fit: cover;
}
.media-full {
  height: 44vh;
  object-fit: contain;
}
@media (max-width: 759px) {
  .media-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .media-image {
    height: 120px;
  }
  .media-card .hx-line {
    flex-wrap: wrap;
    gap: 4px;
  }
}
</style>
