<template>
  <view class="hx-watermark">
    <slot />
    <view class="hx-watermark-layer" aria-hidden="true" :style="layerStyle" />
  </view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
const props = withDefaults(
  defineProps<{
    content: string | string[];
    fontSize?: number;
    color?: string;
    rotate?: number;
    gapX?: number;
    gapY?: number;
    opacity?: number;
    zIndex?: number;
  }>(),
  {
    fontSize: 16,
    color: "#7b8496",
    rotate: -22,
    gapX: 140,
    gapY: 120,
    opacity: 0.16,
    zIndex: 1,
  },
);
function clamp(value: number | undefined, fallback: number, min: number, max: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
}
function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
const lines = computed(() =>
  (Array.isArray(props.content) ? props.content : [props.content ?? ""])
    .flatMap((line) => String(line).split("\n"))
    .map((line) => line.trim())
    .filter(Boolean),
);
const tile = computed(() => {
  const texts = lines.value;
  const size = clamp(props.fontSize, 16, 8, 72);
  const gapX = clamp(props.gapX, 140, 24, 480);
  const gapY = clamp(props.gapY, 120, 24, 480);
  const rotate = clamp(props.rotate, -22, -90, 90);
  const opacity = clamp(props.opacity, 0.16, 0, 1);
  const step = Math.round(size * 1.45);
  const maxLength = Math.max(1, ...texts.map((line) => line.length));
  const width = Math.max(gapX, Math.round(maxLength * size + 24));
  const height = Math.max(gapY, texts.length * step + 24);
  const cx = width / 2;
  const top = height / 2 - ((texts.length - 1) * step) / 2;
  const spans = texts
    .map((line, index) => `<text x="${cx}" y="${top + index * step}">${esc(line)}</text>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g fill="${esc(props.color)}" fill-opacity="${opacity}" font-family="sans-serif" font-size="${size}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rotate} ${cx} ${height / 2})">${spans}</g></svg>`;
  return { svg, width, height, zIndex: clamp(props.zIndex, 1, 0, 9999) };
});
const layerStyle = computed(() => ({
  backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(tile.value.svg)}")`,
  backgroundSize: `${tile.value.width}px ${tile.value.height}px`,
  zIndex: tile.value.zIndex,
}));
</script>
