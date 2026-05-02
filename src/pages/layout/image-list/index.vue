<!-- image-list/index.vue -->
<template>
  <div class="gallery-page">
    <!-- 工具栏 -->
    <Toolbar
      :current-path="currentPath"
      :has-selection="hasSelection"
      :selection-count="selectionCount"
      :view-mode="viewMode"
      :sort-option="sortOption"
      @refresh="refreshDirectory"
      @goToRoot="goToRoot"
      @goUpDirectory="goUpDirectory"
      @setViewMode="setViewMode"
      @setSort="setSort"
      @toggleSelectAll="toggleSelectAll"
      @clearSelection="clearSelection"
      @search="searchFiles"
    />

    <!-- 加载状态 -->
    <div v-if="loading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>正在加载目录内容...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <p>❌ {{ error }}</p>
      <button @click="refreshDirectory">重试</button>
    </div>

    <!-- 空状态 -->
    <div v-else-if="!items.length" class="empty-state">
      <p>📁 此目录为空</p>
    </div>

    <!-- 内容区域 -->
    <div v-else class="content-area">
      <!-- 网格视图 -->
      <!-- :items="paginatedItems" -->
      <ImageGrid
        v-if="viewMode === 'grid'"
        :items="items"
        :selected-items="selectedItems"
        :columns="gridColumns"
        @select="handleSelect"
        @open="handleOpen"
      />

      <!-- 列表视图（可以后续实现） -->
      <div v-else-if="viewMode === 'list'" class="list-view">
        列表视图（待实现）
      </div>

      <!-- 分页 -->
      <div v-if="showPagination" class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="PAGE_SIZES"
          :total="totalItems"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="setPageSize"
          @current-change="setPage"
        />
      </div>
    </div>

    <!-- 图片预览对话框（可以后续实现） -->
    <!-- <ImagePreview v-if="previewImage" :image="previewImage" @close="closePreview" /> -->
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { ElPagination } from "element-plus";
import { useGallery } from "./composables/useGallery";
import { PAGE_SIZES } from "./constants";
import Toolbar from "./components/Toolbar.vue";
import ImageGrid from "./components/ImageGrid.vue";

import { useDirectory } from "./composables/useDirectory";

const { currentPath, items, loading, error, loadDirectory } = useDirectory();

// 使用图库组合式函数
const {
  // currentPath,
  // items,
  // loading,
  // error,
  viewMode,
  sortOption,
  pageSize,
  currentPage,
  searchResults,
  selectedItems,
  hasSelection,
  selectionCount,
  directories,
  files,
  images,
  breadcrumbPaths,
  sortedItems,
  paginatedItems,
  totalPages,
  // loadDirectory,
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
} = useGallery();

const router = useRouter();

// 计算属性
const totalItems = computed(() => items.value.length);
const showPagination = computed(() => totalPages.value > 1);
const gridColumns = computed(() => {
  const width = window.innerWidth;
  if (width < 768) return 2;
  if (width < 1024) return 3;
  if (width < 1280) return 4;
  return 5;
});

// 方法
const handleSelect = ({ item, shiftKey, ctrlKey }) => {
  selectItem(item, shiftKey, ctrlKey);
};

const handleOpen = (item) => {
  if (item.type === "directory") {
    enterDirectory(item.name);
  } else {
    // TODO: 打开图片预览
    console.log("预览图片:", item);
  }
};

// 键盘快捷键
const handleKeydown = (event) => {
  // Ctrl+A 全选
  if (event.ctrlKey && event.key === "a") {
    event.preventDefault();
    toggleSelectAll();
  }
  // ESC 取消选择
  if (event.key === "Escape") {
    clearSelection();
  }
  // 回车打开第一个选中的项目
  if (event.key === "Enter" && selectedItems.value.size === 1) {
    const selectedPath = Array.from(selectedItems.value)[0];
    const selectedItem = items.value.find((item) => item.path === selectedPath);
    if (selectedItem) {
      handleOpen(selectedItem);
    }
  }
};

// 窗口大小变化监听
const handleResize = () => {
  // 可以在这里处理响应式布局
};

// 生命周期
onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
  window.addEventListener("resize", handleResize);

  loadDirectory(currentPath.value);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
.gallery-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f5f5f5;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(74, 108, 247, 0.3);
  border-radius: 50%;
  border-top-color: #4a6cf7;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-state p {
  color: #666;
  font-size: 16px;
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  background: #ffebee;
  border-radius: 8px;
  margin: 20px;
}

.error-state p {
  color: #f44336;
  font-size: 16px;
  margin-bottom: 20px;
}

.error-state button {
  padding: 8px 16px;
  background: #4a6cf7;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.error-state button:hover {
  background: #3a5ce5;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  text-align: center;
  color: #666;
  font-size: 18px;
}

.empty-state p {
  margin-bottom: 20px;
}

/* 内容区域 */
.content-area {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px 20px;
}

/* 分页 */
.pagination-wrapper {
  margin-top: 20px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  display: flex;
  justify-content: center;
}

/* 列表视图 */
.list-view {
  padding: 20px;
  background: white;
  border-radius: 8px;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 16px;
}
</style>
