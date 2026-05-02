// image-list/utils.js
/**
 * 图库工具函数
 */

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

/**
 * 检查是否是图片文件
 */
export function isImageFile(filename) {
  if (!filename) return false;
  const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp"];
  const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
  return imageExtensions.includes(ext);
}

/**
 * 获取文件图标
 */
export function getFileIcon(filename) {
  if (!filename) return "📄";

  const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));

  if (isImageFile(filename)) {
    return "🖼️";
  }

  const iconMap = {
    ".pdf": "📕",
    ".doc": "📘",
    ".docx": "📘",
    ".txt": "📃",
    ".zip": "🗜️",
    ".rar": "🗜️",
    ".mp3": "🎵",
    ".mp4": "🎬",
    ".avi": "🎬",
  };

  return iconMap[ext] || "📄";
}

/**
 * 获取文件类型描述
 */
export function getFileType(filename) {
  if (!filename) return "文件";

  const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));

  if (isImageFile(filename)) {
    return "图片";
  }

  const typeMap = {
    ".pdf": "PDF文档",
    ".doc": "Word文档",
    ".docx": "Word文档",
    ".txt": "文本文件",
    ".zip": "压缩文件",
    ".rar": "压缩文件",
    ".mp3": "音频文件",
    ".mp4": "视频文件",
  };

  return typeMap[ext] || "文件";
}

/**
 * 格式化日期
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return (
      "今天 " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  } else if (diffDays === 1) {
    return (
      "昨天 " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  } else if (diffDays < 7) {
    const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    return days[date.getDay()];
  } else {
    return date.toLocaleDateString();
  }
}
