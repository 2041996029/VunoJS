export const examples = [
  {
    name: "HnMagnetGrid",
    title: "磁吸点阵",
    group: "互动",
    body: '<HnMagnetGrid label="磁吸点阵" :rows="5" :cols="7" />\n<text>移动指针或点击点阵吸引圆点，离开后回弹；聚焦后可用方向键移动虚拟指针，Esc 释放，空格或回车从中心波动。</text>',
    platform:
      "H5 用 Pointer Events 与 requestAnimationFrame 跟随指针；鼠标移出立即回弹，触屏抬指后短暂停留再回弹。点击与辅助技术激活从中心波动，方向键移动虚拟指针（Home 归位）。rows/cols 钳制在 2–10，CSS 网格随宽度收缩，320px 不溢出；减少动效时点阵保持静止。",
    error:
      "rows 与 cols 传非数字或越界值时回退或钳制到 2–10；禁用时忽略指针与键盘。虚拟指针只在获得焦点时可用，指针离开、Esc 或失焦后回到静止态；组件不向外发状态事件，示例以内部状态文本反馈。",
  },
  {
    name: "HnJellyCube",
    title: "果冻方块",
    group: "互动",
    body: '<HnJellyCube label="果冻方块" />\n<text>按住方块拖动，或聚焦后按方向键推动；松手带弹性回弹到中央，Home 立即归位，回车或空格向上弹一下。</text>',
    platform:
      "H5 用 Pointer Events 与指针捕获：拖动时沿位移方向拉伸、垂直方向压扁，松手用弹性缓动与挤压关键帧回弹；再次抓住回弹中的方块会从当前位置继续拖。方向键连续推动最多偏移 44px，松手后回位。状态文本实时显示拖动中 / 按键推动中 / 回弹中。",
    error:
      "位置只在组件内部，不会提交或保存；减少动效时拖动直接跟随、松手立即归位，方向键改为直接移动并停留，需按 Home 或回车归位。禁用时忽略指针与键盘操作。",
  },
  {
    name: "HnHueOrbit",
    title: "色轮",
    group: "互动",
    body: '<HnHueOrbit label="主题色" v-model="value" />\n<text>当前颜色：{{ value }}</text>',
    state: 'const value = ref("#7c5cff")',
    platform:
      "真实色相选择器：饱和度固定 70%、亮度固定 55%，点击或拖动环形色块、或按方向键调色相（方向键 1°，Shift+方向键 10°，PageUp/PageDown 15°，Home/End 到 0°/359°），输出小写 #rrggbb。仅当 hex 实际变化时才触发 update:modelValue；外部传入 #rgb/#rrggbb 会同步旋钮与中心色块，非法或空值回退到 270° 默认色相。",
    error:
      "只选色相，不修改饱和度与亮度；若父级没有回写新值，旋钮与色块仍显示本次选择，但不会自动纠正父级数据。灰色外部值没有色相，旋钮停在 270°；外部改成非规范 hex 时只做显示归一化，不会自动 emit。",
  },
  {
    name: "HnMergeDrops",
    title: "融合水滴",
    group: "互动",
    body: '<HnMergeDrops label="融合水滴" @merge="onMerge" />\n<text>最近一次 merge 事件：{{ merged ? "已融合" : "已分开" }}</text>',
    state: 'const merged = ref(false)\nfunction onMerge(v: boolean) { merged.value = v }',
    platform:
      "一颗大水滴与两颗小水滴（54px / 44px 触控目标）：H5 用 Pointer Events 拖动任意水滴并钳制在画板内；小水滴进入大水滴的融合距离后即合并（大水滴随融合数量放大），靠近但未接触时两滴之间会显示一条随距离变浓的水桥。键盘可聚焦水滴后用方向键移动、回车吸附；「全部融合」与「还原水滴」按钮在各端都可用。merge 事件在「是否已有融合」翻转时触发。",
    error:
      "只做三滴的融合演示，不持久化位置或结果；融合后小水滴不再可聚焦，焦点会移到大水滴，还原后恢复。减少动效时去掉缩放与水桥过渡，融合即时生效。拖拽使用指针捕获，若指针被系统取消则不会触发融合。",
  },
  {
    name: "HnRipplePad",
    title: "涟漪画板",
    group: "互动",
    body: '<HnRipplePad label="涟漪画板" />\n<text>在画板上轻点或按住后松手，涟漪会从落点扩散并自动消失；「清空涟漪」可随时重置。聚焦画板后按空格或回车从中心触发。</text>',
    platform:
      "H5 用 Pointer Events：按下出现种子圆点并随按住时长放大，松手按按压时长决定涟漪大小（约 1 秒达到最大），每次荡开三圈并自动淡出；最多同时保留 12 圈，超出丢弃最早的一圈。原生 button 支持空格或回车从中心触发；清空会释放所有定时器并重置状态文本。",
    error:
      "涟漪只是视觉反馈，不对应真实数据或销毁操作；禁用时按钮不可聚焦也不响应。减少动效时不扩散，只在落点显示约 260ms 的静态圆环；快速连点可能提前淘汰最早的涟漪环，但状态栏的累计道数仍保留到清空。",
  },
];
