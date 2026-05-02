// image-list/composables/useGallery.js
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { galleryApi } from "../api";
import { VIEW_MODES, SORT_OPTIONS } from "../constants";
/**
 * 图库核心逻辑组合式函数
 */
export function useGallery() {
  const route = useRoute();
  const router = useRouter();

  // 状态
  const currentPath = ref("");
  const items = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const viewMode = ref(VIEW_MODES.GRID);
  const sortOption = ref(SORT_OPTIONS.NAME_ASC);
  const pageSize = ref(50);
  const currentPage = ref(1);
  const searchQuery = ref("");
  const searchResults = ref([]);
  const selectedItems = ref(new Set());

  // 从路由获取当前路径
  watch(
    () => route.params.path,
    (newPath) => {
      if (newPath !== undefined) {
        currentPath.value = newPath || "";
        loadDirectory(newPath || "");
      }
    },
    { immediate: true },
  );

  // 计算属性
  const hasSelection = computed(() => selectedItems.value.size > 0);
  const selectionCount = computed(() => selectedItems.value.size);
  const directories = computed(() =>
    items.value.filter((item) => item.type === "directory"),
  );
  const files = computed(() =>
    items.value.filter((item) => item.type === "file"),
  );
  const images = computed(() => files.value.filter((file) => file.isImage));
  const breadcrumbPaths = computed(() => {
    if (!currentPath.value) return [];
    return currentPath.value.split("/").filter((p) => p);
  });

  // 排序后的项目
  const sortedItems = computed(() => {
    const itemsCopy = [...items.value];
    const { field, order } = sortOption.value;

    return itemsCopy.sort((a, b) => {
      let aVal, bVal;

      if (field === "name") {
        aVal = a.name.toLowerCase();
        bVal = b.name.toLowerCase();
      } else if (field === "size") {
        aVal = a.size || 0;
        bVal = b.size || 0;
      } else if (field === "mtime") {
        aVal = new Date(a.mtime).getTime();
        bVal = new Date(b.mtime).getTime();
      } else {
        aVal = a.name.toLowerCase();
        bVal = b.name.toLowerCase();
      }

      if (order === "desc") {
        return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
      }
      return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    });
  });

  // 分页后的项目
  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value;
    const end = start + pageSize.value;
    return sortedItems.value.slice(start, end);
  });

  // 总页数
  const totalPages = computed(() =>
    Math.ceil(sortedItems.value.length / pageSize.value),
  );

  // 方法
  const loadDirectory = async (path = "") => {
    loading.value = true;
    error.value = null;

    try {
      const result = await galleryApi.getDirectory(path);

      if (result.success) {
        items.value = result.data.items || [];
      } else {
        error.value = result.message || "加载目录失败";
      }
    } catch (err) {
      error.value = err.message || "网络错误";
      console.error("加载目录失败:", err);
    } finally {
      loading.value = false;
    }
  };

  const refreshDirectory = () => {
    loadDirectory(currentPath.value);
  };

  const enterDirectory = (directoryName) => {
    const newPath = currentPath.value
      ? `${currentPath.value}/${directoryName}`
      : directoryName;

    router.push(`/browser/${newPath}`);
  };

  const goUpDirectory = () => {
    if (!currentPath.value) return;

    const parts = currentPath.value.split("/");
    parts.pop();
    const parentPath = parts.join("/");

    router.push(`/browser/${parentPath}`);
  };

  const goToRoot = () => {
    router.push("/browser");
  };

  const selectItem = (item, shiftKey = false, ctrlKey = false) => {
    const itemPath = item.path;

    if (!shiftKey && !ctrlKey) {
      selectedItems.value.clear();
      selectedItems.value.add(itemPath);
    } else if (ctrlKey) {
      if (selectedItems.value.has(itemPath)) {
        selectedItems.value.delete(itemPath);
      } else {
        selectedItems.value.add(itemPath);
      }
    }
  };

  const toggleSelectAll = () => {
    if (selectedItems.value.size === sortedItems.value.length) {
      selectedItems.value.clear();
    } else {
      sortedItems.value.forEach((item) => {
        selectedItems.value.add(item.path);
      });
    }
  };

  const clearSelection = () => {
    selectedItems.value.clear();
  };

  const setViewMode = (mode) => {
    if (Object.values(VIEW_MODES).includes(mode)) {
      viewMode.value = mode;
    }
  };

  const setSort = (option) => {
    sortOption.value = option;
  };

  const setPage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page;
    }
  };

  const setPageSize = (size) => {
    pageSize.value = size;
    currentPage.value = 1;
  };

  const searchFiles = async (query) => {
    if (!query || query.trim().length < 2) {
      searchResults.value = [];
      return;
    }

    try {
      const result = await galleryApi.searchFiles(query);
      if (result.success) {
        searchResults.value = result.data.results || [];
      }
    } catch (err) {
      console.error("搜索失败:", err);
    }
  };

  const getThumbnailUrl = (imagePath) => {
    return galleryApi.getThumbnailUrl(imagePath);
  };

  return {
    // 状态
    currentPath,
    items,
    loading,
    error,
    viewMode,
    sortOption,
    pageSize,
    currentPage,
    searchQuery,
    searchResults,
    selectedItems,

    // 计算属性
    hasSelection,
    selectionCount,
    directories,
    files,
    images,
    breadcrumbPaths,
    sortedItems,
    paginatedItems,
    totalPages,

    // 方法
    loadDirectory,
    refreshDirectory,
    enterDirectory,
    goUpDirectory,
    goToRoot,
    selectItem,
    toggleSelectAll,
    clearSelection,
    setViewMode,
    setSort,
    setPage,
    setPageSize,
    searchFiles,
    getThumbnailUrl,
  };
}
