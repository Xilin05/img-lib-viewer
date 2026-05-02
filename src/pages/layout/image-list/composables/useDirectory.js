import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { VIEW_MODES, SORT_OPTIONS } from "../constants";
import { libraryApi } from "@/api/modules/library";

export function useDirectory() {
  const route = useRoute();
  const router = useRouter();
  const currentPath = ref("");
  const items = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const loadDirectory = async (path) => {
    loading.value = true;
    error.value = null;
    try {
      const data = await libraryApi.getDirectory(path);
      console.log("data", data);

      // items.value = data.items || [];
      items.value = data?.data?.items || [];
    } catch (err) {
      console.error("加载目录失败:", err);
      error.value = "无法加载目录内容";
    } finally {
      loading.value = false;
    }
  };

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

  return {
    currentPath,
    items,
    loading,
    error,
    loadDirectory,
  };
}
