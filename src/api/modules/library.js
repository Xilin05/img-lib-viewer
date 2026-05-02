import { request } from "../request";
import { directoryUrl } from "../url/directory";

export const libraryApi = {
  // 获取图片列表
  getDirectory(path = "") {
    return request.get(directoryUrl.content, { path });
  },

  getDirectoryTree(params = {}) {
    return request.get(directoryUrl.tree, params);
  },

  getDirectoryFlat(params = {}) {
    return request.get(directoryUrl.flatEnhanced, params);
  },

  getDirectoryStats(path = "") {
    return request.get(directoryUrl.stats, { path });
  },

  getFileInfo(path = "") {
    if (!path) {
      return Promise.reject(new Error("文件路径不能为空"));
    }
    return request.get(directoryUrl.info, { path });
  },

  searchFiles({ query, type = "all", limit = 50 }) {
    if (!query || query.trim().length < 2) {
      return Promise.resolve({ success: true, data: { results: [] } });
    }
    return request.get(directoryUrl.search, { q: query, type, limit });
  },

  getRecentFiles(limit = 20) {
    return request.get(directoryUrl.recent, { limit });
  },

  getSystemInfo() {
    return request.get(directoryUrl.system);
  },

  getImageUrl(path) {
    if (!path) return "";
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    return `${baseUrl}/thumbnails/${path.replace(/^\//, "")}`;
  },

  /**
   * 格式化文件大小
   * @param {number} bytes - 字节数
   * @returns {string} 格式化大小
   */
  formatFileSize(bytes) {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  },

  /**
   * 检查是否是图片文件
   * @param {string} filename - 文件名
   * @returns {boolean} 是否是图片
   */
  isImageFile(filename) {
    if (!filename) return false;
    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".bmp",
      ".webp",
      ".tif",
      ".tiff",
    ];
    const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
    return imageExtensions.includes(ext);
  },
};
