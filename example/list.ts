import { computed, onScopeDispose, ref, watch, type Ref } from "vue";

// 仅操作本地项目。切换筛选时清空选择，避免批量处理隐藏记录。
export function useProjectList<T extends { id: string; state: string }>(
  rows: Ref<T[]>,
  page: Ref<number>,
  filters: Ref<string>,
) {
  const checkedIds = ref<string[]>([]);
  const deleting = ref(false);
  const failedIds = ref<string[]>([]);
  const result = ref("");
  const phase = ref<"ready" | "loading" | "error">("ready");
  let timer: ReturnType<typeof setTimeout> | undefined;
  let sequence = rows.value.reduce((max, row) => Math.max(max, Number(row.id)), 0);
  const nextId = () => String(++sequence);
  const selectedCount = computed(() => checkedIds.value.length);

  function selectIds(ids: string[]) {
    checkedIds.value = ids;
    result.value = "";
    failedIds.value = [];
  }
  function resetList() {
    page.value = 1;
    selectIds([]);
    deleting.value = false;
  }
  watch(filters, resetList);
  function complete(simulate = false) {
    const targets = new Set(checkedIds.value);
    if (!targets.size || (simulate && targets.size < 2)) return;
    const failed = simulate ? checkedIds.value.slice(-1) : [];
    for (const row of rows.value) {
      if (targets.has(row.id) && !failed.includes(row.id)) row.state = "已完成";
    }
    failedIds.value = failed;
    checkedIds.value = failed;
    result.value =
      "已完成 " + (targets.size - failed.length) + " 项" + (failed.length ? "，失败 1 项" : "");
  }
  function retry() {
    if (!failedIds.value.length) return;
    checkedIds.value = failedIds.value;
    complete();
  }
  function remove() {
    const ids = new Set(checkedIds.value);
    if (!ids.size) return;
    rows.value = rows.value.filter((row) => !ids.has(row.id));
    selectIds([]);
    result.value = "已删除 " + ids.size + " 项";
  }
  function reload(simulate = false) {
    if (phase.value === "loading") return;
    phase.value = "loading";
    timer = setTimeout(() => {
      phase.value = simulate ? "error" : "ready";
    }, 650);
  }
  onScopeDispose(() => clearTimeout(timer));
  return {
    checkedIds,
    selectedCount,
    selectIds,
    resetList,
    deleting,
    remove,
    complete,
    failedIds,
    retry,
    result,
    phase,
    reload,
    nextId,
  };
}
