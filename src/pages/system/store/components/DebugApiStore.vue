<!-- src/components/DebugApiStore.vue -->
<template>
  <div class="debug-api-store">
    <h3>🔧 API Store 调试工具</h3>

    <div class="debug-controls">
      <button @click="forceRefresh">强制刷新状态</button>
      <button @click="logStoreState">打印Store状态</button>
      <button @click="checkCache">检查缓存</button>
    </div>

    <div class="debug-info" v-if="debugData">
      <h4>调试信息</h4>
      <pre>{{ debugData }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useApiStore } from "@/stores/api";

const apiStore = useApiStore();
const debugData = ref(null);

const forceRefresh = () => {
  debugData.value = {
    timestamp: new Date().toISOString(),
    storeState: {
      loading: apiStore.loading,
      isLoading: apiStore.isLoading,
      requestCount: apiStore.requestCount,
      lastRequestTime: apiStore.lastRequestTime,
      serverStatus: apiStore.serverStatus,
      cacheStats: apiStore.cacheStats,
      hasError: apiStore.hasError,
      isServerOnline: apiStore.isServerOnline,
      isServerOffline: apiStore.isServerOffline,
    },
  };
  console.log("🔄 强制刷新Store状态", debugData.value);
};

const logStoreState = () => {
  console.log("📊 API Store 状态:", {
    loading: apiStore.loading,
    isLoading: apiStore.isLoading,
    requestCount: apiStore.requestCount,
    lastRequestTime: apiStore.lastRequestTime,
    serverStatus: apiStore.serverStatus,
    cacheSize: apiStore.cacheStats.size,
    hasError: apiStore.hasError,
    isServerOnline: apiStore.isServerOnline,
    isServerOffline: apiStore.isServerOffline,
  });

  // 检查内部缓存
  if (apiStore.cache && apiStore.cache.entries) {
    console.log("🗂️ 缓存内容:");
    for (const [key, value] of apiStore.cache.entries()) {
      console.log(`  ${key}:`, value);
    }
  }
};

const checkCache = () => {
  console.log("🔍 检查缓存...");
  console.log("缓存Map类型:", apiStore.cache?.constructor?.name);
  console.log("缓存大小:", apiStore.cache?.size);
  console.log("cacheStats:", apiStore.cacheStats);

  debugData.value = {
    cacheCheck: {
      cacheType: apiStore.cache?.constructor?.name,
      cacheSize: apiStore.cache?.size,
      cacheStats: apiStore.cacheStats,
      entries: apiStore.cache ? Array.from(apiStore.cache.entries()) : [],
    },
  };
};
</script>

<style scoped>
.debug-api-store {
  padding: 15px;
  border: 1px dashed #4a6cf7;
  border-radius: 8px;
  margin: 20px 0;
  background: #f0f4ff;
}

.debug-controls {
  display: flex;
  gap: 10px;
  margin: 10px 0;
}

.debug-controls button {
  padding: 8px 12px;
  background: #4a6cf7;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.debug-info {
  margin-top: 10px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  border: 1px solid #ddd;
  max-height: 200px;
  overflow: auto;
}

.debug-info h4 {
  margin: 0 0 8px 0;
  color: #333;
}

pre {
  margin: 0;
  font-size: 11px;
  line-height: 1.3;
}
</style>
