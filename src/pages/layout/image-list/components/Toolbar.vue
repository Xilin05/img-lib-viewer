<!-- image-list/components/Toolbar.vue -->
<template>
  <div class="gallery-toolbar">
    <!-- 左侧：选择和面包屑 -->
    <div class="toolbar-left">
      <!-- 选择状态 -->
      <div v-if="hasSelection" class="selection-info">
        <span>已选择 {{ selectionCount }} 个项目</span>
        <button class="btn-clear" @click="clearSelection">清空</button>
      </div>

      <!-- 面包屑 -->
      <div v-else class="breadcrumb">
        <button class="btn-home" @click="goToRoot" title="返回根目录">
          🏠
        </button>
        <button
          v-if="currentPath"
          class="btn-up"
          @click="goUpDirectory"
          title="返回上级目录"
        >
          ⬆
        </button>
        <span class="breadcrumb-path">{{ currentPath || "根目录" }}</span>
      </div>
    </div>

    <!-- 中间：视图切换 -->
    <div class="toolbar-center">
      <div class="view-toggle">
        <button
          class="btn-view"
          :class="{ active: viewMode === 'grid' }"
          @click="setViewMode('grid')"
          title="网格视图"
        >
          ⬛⬛
        </button>
        <button
          class="btn-view"
          :class="{ active: viewMode === 'list' }"
          @click="setViewMode('list')"
          title="列表视图"
        >
          ☰
        </button>
      </div>

      <!-- 排序 -->
      <div class="sort-dropdown">
        <select v-model="currentSort" @change="handleSortChange">
          <option
            v-for="option in sortOptions"
            :key="option.label"
            :value="option"
          >
            {{ option.label }}
          </option>
        </select>
      </div>
    </div>

    <!-- 右侧：操作按钮 -->
    <div class="toolbar-right">
      <!-- 刷新 -->
      <button class="btn-refresh" @click="refreshDirectory" title="刷新">
        🔄
      </button>

      <!-- 全选 -->
      <button
        v-if="!hasSelection"
        class="btn-select-all"
        @click="toggleSelectAll"
        title="全选"
      >
        ☑
      </button>

      <!-- 搜索 -->
      <div class="search-box">
        <input
          type="text"
          v-model="searchText"
          placeholder="搜索..."
          @keyup.enter="handleSearch"
        />
        <button class="btn-search" @click="handleSearch">🔍</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { SORT_OPTIONS } from "../constants";

const props = defineProps({
  currentPath: {
    type: String,
    default: "",
  },
  hasSelection: {
    type: Boolean,
    default: false,
  },
  selectionCount: {
    type: Number,
    default: 0,
  },
  viewMode: {
    type: String,
    default: "grid",
  },
  sortOption: {
    type: Object,
    default: () => SORT_OPTIONS.NAME_ASC,
  },
});

const emit = defineEmits([
  "refresh",
  "goToRoot",
  "goUpDirectory",
  "setViewMode",
  "setSort",
  "toggleSelectAll",
  "clearSelection",
  "search",
]);

const currentSort = ref(props.sortOption);
const searchText = ref("");

const sortOptions = computed(() => Object.values(SORT_OPTIONS));

const handleSortChange = () => {
  emit("setSort", currentSort.value);
};

const handleSearch = () => {
  if (searchText.value.trim()) {
    emit("search", searchText.value);
  }
};
</script>

<style scoped>
.gallery-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;
}

.toolbar-left,
.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

/* 选择信息 */
.selection-info {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #4a6cf7;
  font-weight: 500;
}

.btn-clear {
  padding: 4px 8px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
}

.btn-clear:hover {
  background: #e0e0e0;
}

/* 面包屑 */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-home,
.btn-up {
  padding: 6px 10px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-home:hover,
.btn-up:hover {
  background: #e0e0e0;
}

.breadcrumb-path {
  padding: 6px 12px;
  background: #f9f9f9;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  max-width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 视图切换 */
.view-toggle {
  display: flex;
  gap: 4px;
  background: #f5f5f5;
  border-radius: 6px;
  padding: 2px;
}

.btn-view {
  padding: 8px 12px;
  background: transparent;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-view:hover {
  background: white;
}

.btn-view.active {
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* 排序下拉框 */
.sort-dropdown select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  min-width: 120px;
}

.sort-dropdown select:focus {
  border-color: #4a6cf7;
  outline: none;
}

/* 操作按钮 */
.btn-refresh,
.btn-select-all {
  padding: 8px 12px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-refresh:hover,
.btn-select-all:hover {
  background: #e0e0e0;
}

/* 搜索框 */
.search-box {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 20px;
  padding: 4px 8px;
  transition: all 0.3s;
}

.search-box:focus-within {
  border-color: #4a6cf7;
  box-shadow: 0 0 0 2px rgba(74, 108, 247, 0.1);
}

.search-box input {
  border: none;
  background: transparent;
  padding: 4px 8px;
  width: 200px;
  outline: none;
  font-size: 14px;
}

.btn-search {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  padding: 4px;
  border-radius: 50%;
  transition: background 0.2s;
}

.btn-search:hover {
  background: rgba(0, 0, 0, 0.1);
}
</style>
