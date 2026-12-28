import "./brand-console";
import { computed, ref, watch, type Ref } from "vue";

export function positive(n: number) {
  return Number.isSafeInteger(n) && n > 0 ? n : 1;
}
export function pageCount(total: number, size: number) {
  return Math.ceil(positive(total) / positive(size));
}
export function pageNumber(page: number, pages: number) {
  return Math.min(positive(page), pages);
}

// 仅切分已经筛选好的本地数据，远端分页可单独使用 HnPagination。
export function usePagination<T>(source: Readonly<Ref<readonly T[]>>, initialSize = 10) {
  const page = ref(1);
  const pageSize = ref(positive(initialSize));
  const pages = computed(() => pageCount(source.value.length, pageSize.value));
  const current = computed(() => pageNumber(page.value, pages.value));
  watch(pageSize, () => {
    page.value = 1;
  });
  watch([page, pages], () => {
    if (page.value !== current.value) page.value = current.value;
  });
  const items = computed(() => {
    const size = positive(pageSize.value);
    const start = (current.value - 1) * size;
    return source.value.slice(start, start + size);
  });
  return { page, pageSize, pages, items };
}
