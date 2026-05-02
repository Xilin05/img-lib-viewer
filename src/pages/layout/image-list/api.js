// image-list/api.js
/**
 * 图库API封装
 */
import { getApiBaseUrl } from "@/utils/env";
import { libraryApi } from "@/api/modules/library";

export const directoryApi = {
  async getDirectory(path = "") {
    try {
      const response = await libraryApi.getDirectory(path);
      return response.data;
    } catch (error) {
      console.error("获取目录失败:", error);
      throw error;
    }
  },
};

const API_BASE = getApiBaseUrl();
export const galleryApi = {
  /**
   * 获取目录内容
   */
  async getDirectory(path = "") {
    try {
      const response = await fetch(
        `${API_BASE}/api/directory?path=${encodeURIComponent(path)}`,
      );
      if (!response.ok) throw new Error(`HTTP错误: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("获取目录失败:", error);
      throw error;
    }
  },

  /**
   * 获取扁平化目录
   */
  async getFlatDirectory(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await fetch(`${API_BASE}/api/directory/flat?${query}`);
      if (!response.ok) throw new Error(`HTTP错误: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("获取扁平目录失败:", error);
      throw error;
    }
  },

  /**
   * 搜索文件
   */
  async searchFiles(query, type = "all", limit = 50) {
    if (!query || query.trim().length < 2) {
      return { success: true, data: { results: [] } };
    }

    try {
      const params = new URLSearchParams({ q: query, type, limit }).toString();
      const response = await fetch(
        `${API_BASE}/api/directory/search?${params}`,
      );
      if (!response.ok) throw new Error(`HTTP错误: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("搜索失败:", error);
      throw error;
    }
  },

  /**
   * 获取最近文件
   */
  async getRecentFiles(limit = 20) {
    try {
      const response = await fetch(
        `${API_BASE}/api/directory/recent?limit=${limit}`,
      );
      if (!response.ok) throw new Error(`HTTP错误: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("获取最近文件失败:", error);
      throw error;
    }
  },

  /**
   * 获取系统信息
   */
  async getSystemInfo() {
    try {
      const response = await fetch(`${API_BASE}/system/info`);
      if (!response.ok) throw new Error(`HTTP错误: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("获取系统信息失败:", error);
      throw error;
    }
  },

  /**
   * 获取缩略图URL
   */
  getThumbnailUrl(path, width = 300, height = 300) {
    if (!path) return "";
    // return `${API_BASE}/thumbnails/${path.replace(/^\//, "")}`;
    return `${API_BASE}/${path.replace(/^\//, "")}`;
  },
};
