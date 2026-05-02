<template>
  <div class="system-test">
    <h1>系统测试模块</h1>
    <!-- 服务器状态 -->
    <div class="section">
      <h2>服务器状态</h2>
      <p>状态: {{ serverStatus }}</p>
      <button @click="checkServerStatus">检查状态</button>
    </div>
    <!-- 服务器连通测试 -->
    <div class="section">
      <h2>服务器连通测试</h2>
      <input v-model="testUrl" placeholder="输入URL" />
      <button @click="testConnectivity">测试连通</button>
      <el-button type="primary" @click="testConnectivity">测试连通</el-button>
      <p>结果: {{ connectivityResult }}</p>
    </div>
    <!-- 服务器信息 -->
    <div class="section">
      <h2>服务器信息</h2>
      <p>IP: {{ serverInfo.ip }}</p>
      <p>版本: {{ serverInfo.version }}</p>
    </div>
    <!-- 系统信息 -->
    <div class="section">
      <h2>系统信息</h2>
      <p>操作系统: {{ systemInfo.os }}</p>
      <p>内存: {{ systemInfo.memory }}</p>
    </div>

    <hr />

    <div class="test-api-store">
      <h2>API Store 测试</h2>

      <div class="status">
        <div>服务器状态: {{ serverStatus }}</div>
        <div>加载中: {{ isLoading ? "是" : "否" }}</div>
        <div>请求次数: {{ requestCount }}</div>
        <div v-if="error">错误: {{ error.message }}</div>
      </div>

      <div class="actions">
        <button @click="testStore">测试Store</button>
        <button @click="testConnection">测试连接</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ElButton } from "element-plus";
import { getServerInfo } from "./api";

// 响应式数据
const serverStatus = ref("未知");
const testUrl = ref("");
const connectivityResult = ref("");
const serverInfo = ref({ ip: "", version: "" });
const systemInfo = ref({ os: "", memory: "" });

// 方法
const checkServerStatus = async () => {
  // 模拟检查服务器状态
  serverStatus.value = "在线";
};

const testConnectivity = async () => {
  // 模拟连通测试
  connectivityResult.value = "连通";
};

// 模拟数据
serverInfo.value = { ip: "192.168.1.1", version: "1.0" };
systemInfo.value = { os: "Linux", memory: "8GB" };

onMounted(async () => {
  // 获取服务器信息
  const info = await getServerInfo();
  console.log("info", info);

  serverInfo.value = info.server;
  systemInfo.value = info.system;
});
</script>

<style scoped>
.system-test {
  padding: 20px;
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 0 auto;
}

.section {
  margin-bottom: 20px;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

h2 {
  color: #555;
  margin-bottom: 10px;
}

p {
  margin: 5px 0;
}

button {
  background: #007bff;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}

button:hover {
  background: #0056b3;
}

input {
  padding: 5px;
  margin-right: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
</style>
