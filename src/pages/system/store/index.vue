<!-- src/components/TestApiStore.vue -->
<template>
  <div class="component-debug">
    <DebugApiStore />
  </div>
  <div class="test-api-store">
    <h2>API Store 测试</h2>

    <div class="status">
      <div>
        服务器状态: <span :class="statusClass">{{ serverStatusText }}</span>
      </div>
      <div>加载中: {{ isLoading ? "是" : "否" }}</div>
      <div>请求次数: {{ requestCount }}</div>
      <div>最后请求时间: {{ lastRequestTime || "无" }}</div>
      <div>缓存大小: {{ cacheStats.size || 0 }}</div>
      <div v-if="error" class="error-message">错误: {{ error.message }}</div>
    </div>

    <div class="actions">
      <button @click="testStoreMethods" :disabled="isLoading">
        测试Store方法
      </button>
      <button @click="testConnection" :disabled="isLoading">
        测试服务器连接
      </button>
      <button @click="testApiCall" :disabled="isLoading">
        {{ isLoading ? "调用中..." : "调用测试API" }}
      </button>
      <!-- <el-button @click="testApiCall" :disabled="isLoading"
        >调用测试API</el-button
      > -->
      <button @click="clearCache" :disabled="isLoading">清除缓存</button>
      <button @click="clearError" :disabled="!error">清除错误</button>
      <button @click="resetCount" :disabled="isLoading">重置请求计数</button>
    </div>

    <div v-if="apiResult" class="result">
      <h3>API调用结果</h3>
      <pre>{{ apiResult }}</pre>
    </div>

    <div v-if="cacheInfo" class="cache-info">
      <h3>缓存信息</h3>
      <pre>{{ cacheInfo }}</pre>
    </div>
  </div>
</template>

<script setup>
import DebugApiStore from "./components/DebugApiStore.vue";
import { ref, computed, watch } from "vue";
import { useApiStore } from "@/stores/api";
import { storeToRefs } from "pinia";
import api from "@/api";
import { ElButton } from "element-plus";

const apiStore = useApiStore();

// 状态
const apiResult = ref(null);
const cacheInfo = ref(null);

// 直接从store中获取响应式数据
const {
  loading: isLoading,
  error,
  requestCount,
  lastRequestTime,
  serverStatus,
  cacheStats,
} = storeToRefs(apiStore);

// 计算属性
const serverStatusText = computed(() => {
  const statusMap = {
    unknown: "未知",
    checking: "检查中",
    online: "在线",
    offline: "离线",
  };
  return statusMap[serverStatus] || "未知";
});

const statusClass = computed(() => {
  const classes = {
    unknown: "status-unknown",
    checking: "status-checking",
    online: "status-online",
    offline: "status-offline",
  };
  return classes[serverStatus] || "status-unknown";
});

// 监听缓存变化
watch(
  () => apiStore.cacheStats.size,
  (newSize) => {
    console.log("缓存大小变化:", newSize);
    updateCacheInfo();
  },
);

// 更新缓存信息显示
const updateCacheInfo = () => {
  cacheInfo.value = {
    cacheSize: apiStore.cacheStats.size,
    requestCount: apiStore.requestCount,
    lastRequestTime: apiStore.lastRequestTime,
    serverStatus: apiStore.serverStatus,
    updateTime: new Date().toLocaleTimeString(),
  };
};

// 测试Store的基本方法
const testStoreMethods = () => {
  console.log("🔧 测试Store基本方法...");

  // 测试状态设置
  apiStore.setLoading(true);
  console.log("✅ 设置loading为true");

  setTimeout(() => {
    apiStore.setLoading(false);
    console.log("✅ 设置loading为false");
  }, 1000);

  // 测试错误设置
  const testError = { message: "测试错误", code: 500 };
  apiStore.setError(testError);
  console.log("✅ 设置错误信息");

  // 测试统计
  console.log("当前请求次数:", apiStore.requestCount);
  console.log("最后请求时间:", apiStore.lastRequestTime);
  console.log("缓存统计:", apiStore.cacheStats);

  updateCacheInfo();
};

// 测试服务器连接
const testConnection = async () => {
  console.log("🔌 测试服务器连接...");
  const result = await apiStore.testConnection();
  console.log("连接测试结果:", result);
  apiResult.value = result;
  updateCacheInfo();
};

// 测试API调用
const testApiCall = async () => {
  console.log("🚀 测试API调用...");

  try {
    // 使用store的callApi方法包装API调用
    const result = await apiStore.callApi(
      () => api.system.getServerInfo(), // 你的API调用函数
      {
        showLoading: true,
        handleError: true,
        useCache: true,
        cacheKey: apiStore.getCacheKey("/api/test"),
        errorMessage: "测试API调用失败",
        autoRetry: true,
        maxRetries: 2,
      },
    );

    console.log("✅ API调用成功:", result);
    apiResult.value = result;

    // 更新缓存信息
    updateCacheInfo();
  } catch (err) {
    console.error("❌ API调用失败:", err);
  }
};

// 清除缓存
const clearCache = () => {
  console.log("🗑️ 清除缓存前，缓存大小:", apiStore.cacheStats.size);
  apiStore.clearCache();
  console.log("🗑️ 清除缓存后，缓存大小:", apiStore.cacheStats.size);

  // 强制更新缓存信息
  updateCacheInfo();

  // 添加一个提示
  setTimeout(() => {
    console.log("缓存已清除，当前缓存大小:", apiStore.cacheStats.size);
  }, 100);
};

// 清除错误
const clearError = () => {
  apiStore.clearError();
  console.log("✅ 已清除错误信息");
};

// 重置请求计数
const resetCount = () => {
  // 由于requestCount是ref，我们可以直接修改
  // 但为了安全，我们通过一个方法来重置
  apiStore.requestCount = 0;
  console.log("🔄 已重置请求计数");
  updateCacheInfo();
};
</script>

<style scoped>
.test-api-store {
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin: 20px 0;
  background: #f9f9f9;
}

h2 {
  margin-top: 0;
  color: #333;
  border-bottom: 2px solid #4a6cf7;
  padding-bottom: 10px;
}

.status {
  margin: 20px 0;
  padding: 15px;
  background: white;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.status div {
  margin: 8px 0;
  font-size: 14px;
  color: #555;
  display: flex;
  align-items: center;
}

.status-unknown {
  color: #666;
}
.status-checking {
  color: #2196f3;
}
.status-online {
  color: #4caf50;
  font-weight: bold;
}
.status-offline {
  color: #f44336;
  font-weight: bold;
}

.error-message {
  color: #f44336;
  background: #ffebee;
  padding: 8px;
  border-radius: 4px;
  margin-top: 10px;
  border-left: 4px solid #f44336;
}

.actions {
  display: flex;
  gap: 10px;
  margin: 20px 0;
  flex-wrap: wrap;
}

button {
  padding: 10px 16px;
  background: #4a6cf7;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  min-width: 140px;
}

button:hover:not(:disabled) {
  background: #3a5ce5;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  opacity: 0.6;
}

button:disabled:hover {
  background: #ccc;
  transform: none;
  box-shadow: none;
}

.result,
.cache-info {
  margin-top: 20px;
  padding: 15px;
  background: white;
  border-radius: 6px;
  border: 1px solid #ddd;
  max-height: 300px;
  overflow: auto;
}

.result h3,
.cache-info h3 {
  margin-top: 0;
  color: #333;
  border-bottom: 1px solid #eee;
  padding-bottom: 8px;
}

pre {
  margin: 0;
  white-space: pre-wrap;
  font-family: "Courier New", monospace;
  font-size: 12px;
  line-height: 1.4;
  color: #333;
}
</style>
