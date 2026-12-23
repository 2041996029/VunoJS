export const business = [
  {
    name: "HnCascader",
    title: "级联选择",
    group: "高级表单",
    body: '<HnCascader v-model="path" :nodes="nodes" label="地区" />',
    platform: "以键数组返回完整路径，支持懒加载。",
    error: "搜索只包含已加载节点。",
    state:
      "const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const path=ref<string[]>([])",
  },
  {
    name: "HnTreeSelect",
    title: "树形选择",
    group: "高级表单",
    body: '<HnTreeSelect v-model="keys" :nodes="nodes" multiple label="范围" />',
    platform: "默认单选，多选按叶子键级联。",
    error: "单选同样以数组回写。",
    state:
      "const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const keys=ref<string[]>([])",
  },
  {
    name: "HnSearchSelect",
    title: "搜索选择",
    group: "高级表单",
    body: '<HnSearchSelect v-model="value" :search="search" label="城市" />',
    platform: "默认防抖 250ms，保留最新响应。",
    error: "样例使用内存数据，真实请求通过第二参数登记取消。",
    state:
      "const value=ref('');const search=async(q:string)=>['长沙','上海','北京'].filter(x=>x.includes(q))",
  },
  {
    name: "HnDynamicForm",
    title: "动态表单",
    group: "高级表单",
    body: '<HnDynamicForm v-model="values" :fields="fields" show-errors />',
    platform: "支持文本字段、条件和分组，editable 可上移、移除、触发添加。",
    error: "动态增删由宿主回写 fields。",
    state:
      "const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const values=ref<Record<string,string>>({})",
  },
  {
    name: "HnTransfer",
    title: "穿梭框",
    group: "高级表单",
    body: "<HnTransfer v-model=\"keys\" :items=\"['设计','研发','测试']\" />",
    platform: "支持筛选，移动当前筛选内已选项。",
    error: "项目文本必须唯一。",
    state: "const keys=ref(['设计'])",
  },
  {
    name: "HnProTable",
    title: "高级表格",
    group: "高级业务",
    body: '<HnProTable label="项目" :columns="[{key:\'name\',label:\'项目名称\'}]" :request="request" />',
    platform: "默认每页十条，跨页保留选择，查询重置选择。",
    error: "示例使用内存数据，批量操作需宿主授权。",
    state:
      "const request=async({query}:{query:string})=>{const rows=[{id:'a',name:'周报'}].filter(x=>x.name.includes(query));return {rows,total:rows.length}}",
  },
  {
    name: "HnProForm",
    title: "高级表单",
    group: "高级业务",
    body: '<HnProForm :fields="fields" :read="read" :save="save" />',
    platform: "读取和保存由宿主提供，保存后回读。",
    error: "模拟数据刷新后丢失。",
    state:
      "const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];let data:Record<string,string>={name:'周报'};const read=async()=>({...data});const save=async(v:Record<string,string>)=>{data={...v}}",
  },
  {
    name: "HnUpload",
    title: "上传管理",
    group: "高级业务",
    body: '<HnUpload :choose="choose" :request="request" :max-size="1024" />',
    platform: "串行队列，默认超时 60 秒，使用本地失败样本演示重试。",
    error: "未上传真实文件，服务端必须复验权限、类型和大小。",
    state:
      "const choose=async()=>[{name:'模拟文件.txt',size:12,type:'text/plain'}];const request=async()=>{throw new Error('演示失败')}",
  },
  {
    name: "HnAuth",
    title: "权限控制",
    group: "高级业务",
    body: "<HnAuth :grants=\"['read']\" :requires=\"['edit']\"><text>编辑</text><template #fallback>仅可查看</template></HnAuth>",
    platform: "默认要求全部权限，any 表示任一。",
    error: "仅控制界面，服务端仍需鉴权。",
    state: "",
  },
  {
    name: "HnSearchForm",
    title: "搜索表单",
    group: "高级业务",
    body: '<HnSearchForm :fields="fields" @search="query=$event" />',
    platform: "默认显示两个字段，支持自定义序列化。",
    error: "查询由宿主执行。",
    state:
      "const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const query=ref<Record<string,string>>({})",
  },
];
