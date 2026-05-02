<!-- src/layouts/DefaultLayout.vue -->
<template>
  <div class="default-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar" :class="{ collapsed: isCollapsed }">
      <!-- 侧边栏内容 -->
      <div class="sidebar-header">
        <div class="logo" @click="toggleCollapse">
          <span class="logo-icon">🏞️</span>
          <span v-if="!isCollapsed" class="logo-text">图库预览</span>
        </div>
      </div>

      <!-- 导航菜单 -->
      <nav v-if="!isCollapsed" class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-text">{{ item.title }}</span>
        </router-link>
      </nav>

      <!-- 服务器状态 -->
      <div v-if="!isCollapsed" class="sidebar-footer">
        <div class="server-status" :class="serverStatus">
          <span class="status-dot"></span>
          <span class="status-text">
            {{ statusText }}
          </span>
        </div>
      </div>
    </aside>

    <!-- 主内容区 -->
    <main class="main-content" :class="{ 'sidebar-collapsed': isCollapsed }">
      <!-- 顶部导航栏 -->
      <header class="main-header">
        <div class="header-left">
          <!-- 面包屑导航 -->
          <!-- <button
            class="collapse-btn"
            @click="toggleCollapse"
            :title="isCollapsed ? '展开侧边栏' : '折叠侧边栏'"
          >
            {{ isCollapsed ? "→" : "←" }}
          </button> -->
          <nav class="breadcrumb" v-if="breadcrumb.length > 0">
            <router-link to="/" class="breadcrumb-item">首页</router-link>
            <span v-for="(item, index) in breadcrumb" :key="index">
              <span class="breadcrumb-separator">/</span>
              <router-link
                v-if="item.path"
                :to="item.path"
                class="breadcrumb-item"
              >
                {{ item.title }}
              </router-link>
              <span v-else class="breadcrumb-item current">
                {{ item.title }}
              </span>
            </span>
          </nav>
        </div>

        <div class="header-right">
          <!-- 搜索框 -->
          <div class="search-box" v-if="showSearch">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="搜索图片..."
              @keyup.enter="handleSearch"
            />
            <button class="search-btn" @click="handleSearch">🔍</button>
          </div>

          <!-- 用户信息/设置 -->
          <div class="user-actions">
            <button class="btn-refresh" @click="refreshPage" title="刷新">
              🔄
            </button>
            <button class="btn-settings" title="设置">⚙️</button>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <div class="content-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>

      <!-- 页脚 -->
      <footer class="main-footer" v-if="!isCollapsed">
        <div class="footer-content">
          <span>图库预览系统 v{{ appVersion }}</span>
          <span class="footer-separator">|</span>
          <span>服务器: {{ serverAddress }}</span>
        </div>
      </footer>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useApiStore } from "@/stores/api";

const route = useRoute();
const router = useRouter();
const apiStore = useApiStore();

// 侧边栏折叠状态
const isCollapsed = ref(false);

// 搜索查询
const searchQuery = ref("");
const showSearch = ref(true);

// 从环境变量获取应用信息
const appVersion = import.meta.env.VITE_APP_VERSION || "1.0.0";
const serverAddress = import.meta.env.VITE_API_BASE_URL || "localhost:3000";

// 从API Store获取服务器状态
const { serverStatus } = storeToRefs(apiStore);

// 计算属性
const statusText = computed(() => {
  const statusMap = {
    unknown: "未知",
    checking: "检查中...",
    online: "在线",
    offline: "离线",
  };
  return statusMap[serverStatus.value] || "未知";
});

// 菜单项
const menuItems = ref([
  { path: "/layout/dashboard", title: "图库数据面板", icon: "📊" },
  { path: "/layout/analysis", title: "图库数据统计", icon: "📈" },
  { path: "/layout/image-list", title: "图库浏览", icon: "📁" },
  { path: "/system", title: "系统信息", icon: "⚙️" },
]);

// 检查当前路由是否激活
const isActive = (path) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(path);
};

// 面包屑导航
const breadcrumb = computed(() => {
  const { path } = route;
  if (path === "/") return [];

  const parts = path.split("/").filter((p) => p);
  const breadcrumbItems = [];

  let currentPath = "";
  parts.forEach((part, index) => {
    currentPath += `/${part}`;
    const isLast = index === parts.length - 1;

    // 这里可以优化，根据路由元信息获取更好的标题
    breadcrumbItems.push({
      title: part.charAt(0).toUpperCase() + part.slice(1),
      path: isLast ? null : currentPath,
    });
  });

  return breadcrumbItems;
});

// 方法
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value;
  // 保存到本地存储
  localStorage.setItem("sidebar-collapsed", isCollapsed.value);
};

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({
      path: "/search",
      query: { q: searchQuery.value },
    });
  }
};

const refreshPage = () => {
  router.go(0);
};

// 从本地存储恢复侧边栏状态
const savedState = localStorage.getItem("sidebar-collapsed");
if (savedState !== null) {
  isCollapsed.value = savedState === "true";
}
</script>

<style scoped>
.default-layout {
  display: flex;
  min-height: 100vh;
  background: #f5f5f5;
}

/* 侧边栏样式 */
.sidebar {
  width: 160px;
  background: linear-gradient(180deg, #2c3e50 0%, #1a252f 100%);
  color: white;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  position: relative;
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-header {
  padding: 20px 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  min-height: 60px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
  flex: 1;
}

.logo-icon {
  font-size: 24px;
  min-width: 24px;
}

.logo-text {
  font-size: 16px;
  font-weight: bold;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.collapse-btn {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: rgb(92, 92, 92);
  width: 30px;
  height: 30px;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  flex-shrink: 0;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* 导航菜单 */
.sidebar-nav {
  flex: 1;
  padding: 20px 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.2s;
  cursor: pointer;
  white-space: nowrap;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.nav-item.active {
  background: rgba(52, 152, 219, 0.2);
  color: white;
  border-right: 3px solid #3498db;
}

.nav-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}

.nav-text {
  font-size: 14px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 侧边栏页脚 */
.sidebar-footer {
  padding: 15px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.server-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #7f8c8d;
  display: inline-block;
}

.server-status.online .status-dot {
  background: #2ecc71;
  box-shadow: 0 0 5px #2ecc71;
}

.server-status.offline .status-dot {
  background: #e74c3c;
}

/* 主内容区 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 防止内容溢出 */
  transition: margin-left 0.3s ease;
}

.main-content.sidebar-collapsed {
  margin-left: 0;
}

/* 顶部导航栏 */
.main-header {
  height: 60px;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  z-index: 10;
  position: sticky;
  top: 0;
}

.header-left {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.breadcrumb-item {
  color: #666;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
  white-space: nowrap;
}

.breadcrumb-item:hover {
  color: #4a6cf7;
}

.breadcrumb-item.current {
  color: #333;
  font-weight: 500;
}

.breadcrumb-separator {
  margin: 0 8px;
  color: #999;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.search-box {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 20px;
  padding: 5px 10px;
  border: 1px solid #ddd;
  transition: all 0.3s;
}

.search-box:focus-within {
  border-color: #4a6cf7;
  box-shadow: 0 0 0 2px rgba(74, 108, 247, 0.1);
}

.search-box input {
  border: none;
  background: transparent;
  padding: 5px 10px;
  width: 200px;
  outline: none;
  font-size: 14px;
}

.search-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  padding: 5px;
  border-radius: 50%;
  transition: background 0.2s;
}

.search-btn:hover {
  background: rgba(0, 0, 0, 0.1);
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-refresh,
.btn-settings {
  background: none;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-refresh:hover,
.btn-settings:hover {
  background: #f0f0f0;
  color: #333;
}

/* 内容包装器 */
.content-wrapper {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: #f5f5f5;
}

/* 页脚 */
.main-footer {
  height: 40px;
  background: white;
  border-top: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #666;
}

.footer-content {
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer-separator {
  color: #ddd;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    height: 100vh;
    z-index: 1000;
  }

  .sidebar:not(.collapsed) {
    width: 250px;
  }

  .main-content {
    margin-left: 0;
  }

  .search-box input {
    width: 150px;
  }
}
</style>
