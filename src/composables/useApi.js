// src/composables/useApi.js
import { ref, onMounted } from "vue";
import api from "@/api";
import { useApiStore } from "@/stores/api";

/**
 * API组合式函数
 */
export function useApi() {
  const apiStore = useApiStore();

  // 创建响应式数据
  const data = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  // 调用API
  const call = async (apiCall, options = {}) => {
    const { showLoading = true, updateData = true, ...restOptions } = options;

    isLoading.value = showLoading;
    error.value = null;

    try {
      const result = await apiStore.callApi(apiCall, {
        showLoading: false,
        ...restOptions,
      });

      if (updateData) {
        data.value = result.data || result;
      }

      return result;
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  // 自动执行的API调用
  const useQuery = (apiCall, options = {}) => {
    const { autoExecute = true, ...restOptions } = options;

    const execute = () => call(apiCall, restOptions);

    if (autoExecute) {
      onMounted(execute);
    }

    return {
      data,
      isLoading,
      error,
      execute,
    };
  };

  return {
    // 状态
    data,
    isLoading,
    error,

    // 方法
    call,
    useQuery,

    // API模块
    gallery: api.gallery,
    system: api.system,

    // 工具函数
    getImageUrl: api.gallery.getImageUrl,
    formatFileSize: api.gallery.formatFileSize,
  };
}
