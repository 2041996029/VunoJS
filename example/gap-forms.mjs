// VUNO-04 演示：可重复行 HnRepeatable（类型化字段 + 增删行 + 行级校验 + 两列布局）。
// 仅使用公开组件接口与可跨端编译的标签；数据均为内存模拟，不连接真实服务。
// 注：HnProForm 已有既有示例（example/business.mjs），复杂表单能力由 tests/gap-forms.mjs 独立覆盖。
export const examples = [
  {
    name: "HnRepeatable",
    title: "可重复行",
    group: "高级业务",
    body: `<HnRepeatable 
  v-model="rows"
  :fields="ruleFields"
  title="规则条件"
  row-title="条件"
  add-label="添加条件"
  :min="1"
  :max="4"
  :columns="2"
  show-errors
/>
<text>当前 {{ rows.length }} 行：{{ summary() }}</text>`,
    state: `const ruleFields = [
  { key: "field", label: "匹配字段", type: "select" as const, required: true, defaultValue: "path", options: [{ value: "path", label: "请求路径", description: "按 URL 路径匹配" }, { value: "method", label: "请求方法" }, { value: "ip", label: "来源 IP" }] },
  { key: "op", label: "运算符", type: "radio" as const, required: true, defaultValue: "包含", options: ["等于", "包含", "正则"] },
  { key: "value", label: "匹配值", required: true, placeholder: "例如：/admin", span: "full" as const },
];
const rows = ref<Record<string, string>[]>([{ field: "path", op: "包含", value: "/admin" }]);
const summary = (): string => rows.value.map((row) => row.field + " " + row.op + " " + row.value).join("、") || "—";`,
    platform:
      "v-model 为 RecordValues[]（每行一个对象）；默认 min 0、max 不限。行标题可取字符串前缀（自动加序号）、函数或默认“第 N 行”；每行默认用 fields 复用 HnDynamicForm 渲染，也可用 #row 静态作用域插槽（{ row, index, errors, setValue, remove }）自定义。行键优先取 id，其次内部稳定键，删除中间行不重建其它行。",
    error:
      "低于 min / 达到 max 时对应按钮禁用；show-errors 时才显示本地必填/行级校验错误，errors 外部错误始终显示。行数组受控：不直接修改传入数组；新行默认按 fields 的 defaultValue/类型空值生成，可传 default-row 工厂覆盖。",
  },
];
