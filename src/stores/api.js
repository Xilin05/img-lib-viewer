// src/stores/api.js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useApiStore = defineStore("api", () => {
  // ========== 状态定义 ==========

  // 1. 加载状态
  const loading = ref(false);

  // 2. 错误信息
  const error = ref(null);

  // 3. 请求统计
  const requestCount = ref(0);
  const lastRequestTime = ref(null);

  // 4. 服务器状态
  const serverStatus = ref("unknown"); // unknown, checking, online, offline

  // 5. 数据缓存
  const cache = new Map();

  // ========== 计算属性 ==========

  const isLoading = computed(() => loading.value);
  const hasError = computed(() => !!error.value);
  const isServerOnline = computed(() => serverStatus.value === "online");
  const isServerOffline = computed(() => serverStatus.value === "offline");
  const cacheStats = computed(() => ({
    size: cache.size,
  }));

  // ========== 状态操作方法 ==========

  const setLoading = (value) => {
    loading.value = value;
  };

  const setError = (err) => {
    error.value = err;
  };

  const clearError = () => {
    error.value = null;
  };

  const incrementRequestCount = () => {
    requestCount.value++;
  };

  const updateLastRequestTime = () => {
    lastRequestTime.value = new Date().toISOString();
  };

  const updateServerStatus = (status) => {
    serverStatus.value = status;
  };

  // ========== 缓存操作方法 ==========

  const setCache = (key, data, ttl = 5 * 60 * 1000) => {
    cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  };

  const getCache = (key) => {
    const cached = cache.get(key);

    if (!cached) {
      return null;
    }

    if (Date.now() - cached.timestamp > cached.ttl) {
      cache.delete(key);
      return null;
    }

    return cached.data;
  };

  const deleteCache = (key) => {
    cache.delete(key);
  };

  const clearCache = () => {
    cache.clear();
  };

  const getCacheKey = (endpoint, params = {}) => {
    const sortedParams = Object.keys(params)
      .sort()
      .map((key) => `${key}=${params[key]}`)
      .join("&");

    return `${endpoint}?${sortedParams}`;
  };

  // ========== API调用包装方法 ==========

  const callApi = async (apiCall, options = {}) => {
    const {
      showLoading = true,
      handleError = true,
      useCache = false,
      cacheKey = null,
      cacheTtl = 5 * 60 * 1000,
      errorMessage = "请求失败",
      autoRetry = false,
      maxRetries = 3,
      retryDelay = 1000,
    } = options;

    console.log("🔍 callApi 被调用，选项:", options);
    console.log("当前请求计数:", requestCount.value);

    if (useCache && cacheKey) {
      const cachedData = getCache(cacheKey);
      console.log("cachedData", cachedData);

      if (cachedData) {
        console.log(`✅ 缓存命中: ${cacheKey}`);
        return cachedData;
      }
    }

    if (showLoading) {
      setLoading(true);
    }

    clearError();

    let retryCount = 0;

    const executeWithRetry = async () => {
      try {
        const result = await apiCall();

        incrementRequestCount();
        updateLastRequestTime();
        updateServerStatus("online");

        if (useCache && cacheKey) {
          setCache(cacheKey, result, cacheTtl);
        }

        return result;
      } catch (err) {
        if (err.isNetworkError || err.isTimeout) {
          updateServerStatus("offline");

          if (autoRetry && retryCount < maxRetries) {
            retryCount++;
            console.log(`🔄 重试 ${retryCount}/${maxRetries}: ${errorMessage}`);

            await new Promise((resolve) => setTimeout(resolve, retryDelay));
            return executeWithRetry();
          }
        }

        if (handleError) {
          setError({
            ...err,
            message: err.message || errorMessage,
            retryCount,
          });

          console.error(`❌ API调用失败: ${errorMessage}`, err);
        }

        throw err;
      } finally {
        if (showLoading) {
          setLoading(false);
        }
      }
    };

    return executeWithRetry();
  };

  const testConnection = async () => {
    try {
      updateServerStatus("checking");

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/test`);

      if (response.ok) {
        updateServerStatus("online");
        return { success: true, message: "服务器连接正常" };
      } else {
        updateServerStatus("offline");
        return { success: false, message: "服务器响应异常" };
      }
    } catch (err) {
      updateServerStatus("offline");
      return {
        success: false,
        message: "服务器连接失败",
        error: err.message,
      };
    }
  };

  const callAll = async (apiCalls, options = {}) => {
    const { showLoading = true } = options;

    if (showLoading) {
      setLoading(true);
    }

    try {
      const results = await Promise.allSettled(
        apiCalls.map((call) =>
          callApi(call, { ...options, showLoading: false }),
        ),
      );

      const fulfilled = results.filter((r) => r.status === "fulfilled");
      const rejected = results.filter((r) => r.status === "rejected");

      if (rejected.length > 0) {
        console.warn(`⚠️ ${rejected.length}个API调用失败`);
      }

      return {
        allSettled: results,
        fulfilled: fulfilled.map((r) => r.value),
        rejected: rejected.map((r) => r.reason),
        successCount: fulfilled.length,
        failureCount: rejected.length,
      };
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  const resetRequestCount = () => {
    requestCount.value = 0;
  };

  return {
    // 状态
    loading,
    error,
    requestCount,
    lastRequestTime,
    serverStatus,

    // 计算属性
    isLoading,
    hasError,
    isServerOnline,
    isServerOffline,
    cacheStats,

    // 状态操作方法
    setLoading,
    setError,
    clearError,
    incrementRequestCount,
    updateLastRequestTime,
    updateServerStatus,

    // 缓存操作方法
    setCache,
    getCache,
    deleteCache,
    clearCache,
    getCacheKey,

    // API调用方法
    callApi,
    testConnection,
    callAll,

    // 新增：重置请求计数
    resetRequestCount,
  };
});
