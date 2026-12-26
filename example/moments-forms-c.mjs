// UI-54 · 互动控件「表单 C」示例：HnChipInput / HnStrengthMeter / HnCodeShake。
// 三个示例都只演示自己的组件；验证码由示例宿主按本地演示规则判定，组件本身不判断对错。
export const examples = [
  {
    name: "HnChipInput",
    title: "标签输入",
    group: "互动",
    body:
      '<HnChipInput label="技能标签" v-model="tags" :max="5" placeholder="输入后按 Enter 或逗号" />\n<text role="status">已添加 {{ tags.length }} / 5 个标签：{{ tags.length ? tags.join("、") : "暂无" }}</text>',
    state: 'const tags = ref<string[]>(["设计", "动效"])',
    platform:
      "Vue / uni H5 使用真实 input：Enter 或逗号（半角/全角）添加，trim 后非空、去重、不超 max；空输入按退格删除最后一个；点 × 删除后焦点回到输入框；中文输入法合成期间 Enter 不会误提交。计数与上限提示随列表更新，重复/超限时抖动并显示文字。标签列表与动画由 v-model 驱动，不做业务合法性校验。",
    error:
      "重复或已满时不会加入，也不会清空已输入的文字（方便改完再提交）；超限部分留在草稿里。max 非法或小于 1 时回退到 5。小程序端用 confirm 提交、目前没有键盘退格（用 × 删除），H5 键盘行为已按普通 Vue 与 uni H5 设计。",
  },
  {
    name: "HnStrengthMeter",
    title: "密码强度",
    group: "互动",
    body:
      '<HnStrengthMeter label="设置登录密码" v-model="password" @strength="onStrength" />\n<text role="status">已输入 {{ password.length }} 位 · 当前强度：{{ names[strength] }}（仅按长度与字符类别估算）</text>',
    state:
      'const password = ref("Huanian@2026")\nconst strength = ref(4)\nconst names = ["未输入", "弱", "一般", "良好", "强"]\nfunction onStrength(level: number) {\n  strength.value = level\n}',
    platform:
      "真实 password/text 输入，输入事件驱动；autocomplete=\"new-password\"。四段强度条随等级填充并变色，同时显示「弱 / 一般 / 良好 / 强」文字与 role=meter 的 aria-valuenow/aria-valuetext；右侧眼睛按钮切换明文（aria-pressed、aria-label 同步，切换时眼睛眨一下），点击时输入框保持焦点。strength 事件回传 0–4 级，挂载后回传初始等级。",
    error:
      "强度只是按长度（≥8 / ≥12 位）与字符类别（小写、大写、数字、符号）做的启发式估算，不查泄露库、不评估字典词，不能用于安全审计。示例密码是演示数据，请勿填入真实密码；组件不保存、不提交、不校验密码。",
  },
  {
    name: "HnCodeShake",
    title: "验证码错误摇晃",
    group: "互动",
    body:
      '<HnCodeShake ref="shakeRef" label="四位验证码" :model-value="code" :error="wrong" hint="演示验证码：2468（仅前端演示）" @update:model-value="onEdit" @complete="check" />\n<text role="status">已输入：{{ code || "—" }} · {{ checked === "ok" ? "本地演示：校验通过" : checked === "bad" ? "验证码错误，已抖动提示" : code.length === 4 ? "已输完，待校验" : "请输入 4 位数字" }}</text>\n<button class="hx-inline" @click="retry">重新输入</button>',
    state:
      'const code = ref("")\nconst wrong = ref(false)\nconst checked = ref("")\nconst shakeRef = ref()\nfunction onEdit(value: string) {\n  code.value = value\n  wrong.value = false\n  checked.value = ""\n}\nfunction check(value: string) {\n  if (value === "2468") {\n    wrong.value = false\n    checked.value = "ok"\n  } else {\n    wrong.value = true\n    checked.value = "bad"\n  }\n}\nfunction retry() {\n  code.value = ""\n  wrong.value = false\n  checked.value = ""\n  shakeRef.value?.focus?.()\n}',
    platform:
      "一个透明原生 input 覆盖四个显示格：顺序输入自动前进、退格回退、整段粘贴与方向键沿用原生行为；默认 4 位数字（numeric=false 接受字母数字），输满 emit complete。error 为 true 时整组抖动、aria-invalid 生效、显示 message 或默认「验证码不正确，请重试」，并把焦点放回输入框、全选旧值便于直接重输；输入改变后调用方负责清除 error。暴露 focus() 供「重新输入」后聚焦（非 H5 为空实现）。",
    error:
      "组件不做校验、不宣称成功：示例只把 2468 当本地演示码，真实校验必须由服务端完成。无需在输入时清空 modelValue；错误态下继续输入由宿主把 error 置回 false。长度按 1–8 位处理（默认 4）；小程序端仅静态编译，焦点/选区与透明覆盖层的运行时表现待真机复核。",
  },
];
