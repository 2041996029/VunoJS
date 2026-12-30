<template>
  <view
    class="hx-icon"
    :class="'hx-icon-' + name"
    :style="{ fontSize: Math.min(96, Math.max(12, size || 20)) + 'px', color }"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="!label"
    ><view class="hx-icon-path" :style="pathStyle"
  /></view>
</template>
<script setup lang="ts">
import "./brand-console";
import { computed } from "vue";
import { resolveIconBody, type IconNameInput } from "./icon-registry";
// UI-56：全部 210 个图标为 Vuno 自研原创线稿（24×24、2px 圆角描边），
// 仍以 SVG mask + currentColor 交付，不增加运行时依赖；旧名称由 iconAliases 兼容。
// VUNO-17：宿主可通过 icon-registry 的 registerIcons / registerIconAliases 扩展图标或别名；
// 查找顺序「自定义图标 → 别名（自定义优先，其次内置）→ 内置 body」，注册内容经过白名单校验，
// 这里只把解析出的受信 body 拼进 SVG data URL，不使用 v-html / innerHTML / eval。
const props = defineProps<{
  name: IconNameInput;
  size?: number;
  color?: string;
  label?: string;
  strokeWidth?: number;
}>();
const pathStyle = computed(() => {
  const body = resolveIconBody(props.name);
  if (!body) return undefined;
  const stroke = Math.min(3, Math.max(1, Number(props.strokeWidth) || 2));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const image = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return {
    backgroundColor: "currentColor",
    WebkitMaskImage: image,
    maskImage: image,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskSize: "contain",
    maskSize: "contain",
  };
});
</script>
