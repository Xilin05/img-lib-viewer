<!-- image-list/components/ThumbnailItem.vue -->
<template>
  <div
    class="thumbnail-item"
    :class="{ selected: isSelected, 'is-directory': item.type === 'directory' }"
    @click="handleClick"
    @dblclick="handleDoubleClick"
  >
    <!-- 目录 -->
    <div v-if="item.type === 'directory'" class="directory-thumbnail">
      <div class="directory-icon">📁</div>
      <div class="directory-name">{{ item.name }}</div>
    </div>

    <!-- 图片 -->
    <div v-else-if="item.isImage" class="image-thumbnail">
      <div class="image-container">
        <!-- :src="thumbnailUrl" -->
        <img
          :src="item.fullUrl"
          :alt="item.name"
          loading="lazy"
          @load="handleImageLoad"
          @error="handleImageError"
        />
        <div v-if="isSelected" class="selection-indicator">✓</div>
      </div>
      <div class="image-info">
        <div class="image-name">{{ item.name }}</div>
        <div class="image-meta">
          <span class="image-size">{{ formatFileSize(item.size) }}</span>
          <span class="image-date">{{ formatDate(item.mtime) }}</span>
        </div>
      </div>
    </div>

    <!-- 其他文件 -->
    <div v-else class="file-thumbnail">
      <div class="file-icon">{{ getFileIcon(item.name) }}</div>
      <div class="file-name">{{ item.name }}</div>
      <div class="file-meta">
        <span class="file-type">{{ getFileType(item.name) }}</span>
        <span class="file-size">{{ formatFileSize(item.size) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { formatFileSize, formatDate, getFileIcon, getFileType } from "../utils";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
  thumbnailSize: {
    type: Object,
    default: () => ({ width: 200, height: 200 }),
  },
});

const emit = defineEmits(["select", "open"]);

const isSelected = computed(() => props.selected);
const thumbnailUrl = computed(() => {
  if (props.item.type === "directory") return null;
  return `/thumbnails/${props.item.path}`;
});

const handleClick = (event) => {
  emit("select", {
    item: props.item,
    shiftKey: event.shiftKey,
    ctrlKey: event.ctrlKey || event.metaKey,
  });
};

const handleDoubleClick = () => {
  emit("open", props.item);
};

const handleImageLoad = (event) => {
  event.target.classList.add("loaded");
};

const handleImageError = (event) => {
  console.error("图片加载失败:", props.item.name);
  event.target.style.display = "none";
  event.target.parentElement.classList.add("error");
};
</script>

<style scoped>
.thumbnail-item {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.thumbnail-item:hover {
  border-color: #4a6cf7;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.thumbnail-item.selected {
  border-color: #4a6cf7;
  box-shadow: 0 0 0 2px rgba(74, 108, 247, 0.3);
}

/* 目录样式 */
.directory-thumbnail {
  padding: 20px;
  text-align: center;
}

.directory-icon {
  font-size: 48px;
  margin-bottom: 8px;
}

.directory-name {
  font-size: 14px;
  font-weight: 500;
  word-break: break-all;
  text-align: center;
}

/* 图片样式 */
.image-thumbnail {
  position: relative;
}

.image-container {
  position: relative;
  width: 100%;
  padding-top: 100%; /* 1:1 正方形 */
  background: #f5f5f5;
  overflow: hidden;
}

.image-container img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s;
  opacity: 0;
}

.image-container img.loaded {
  opacity: 1;
}

.selection-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  background: #4a6cf7;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  z-index: 1;
}

.image-info {
  padding: 12px;
  background: white;
}

.image-name {
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.image-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #666;
}

/* 文件样式 */
.file-thumbnail {
  padding: 20px;
  text-align: center;
}

.file-icon {
  font-size: 36px;
  margin-bottom: 8px;
}

.file-name {
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 4px;
  word-break: break-all;
  text-align: center;
}

.file-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #666;
}
</style>
