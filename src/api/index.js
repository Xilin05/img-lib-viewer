// src/api/index.js
import { libraryApi } from "./modules/library";
import { systemApi } from "./modules/system";
import { authApi } from "./modules/auth";

// 默认导出
export default {
  library: libraryApi,
  system: systemApi,
  auth: authApi,

  // 工具函数
  utils: {
    /**
     * 获取完整的静态文件URL
     * @param {string} relativePath - 相对路径
     * @param {string} type - 文件类型: 'thumbnails' | 'logs'
     * @returns {string} 完整URL
     */
    getStaticUrl(relativePath, type = "thumbnails") {
      if (!relativePath) return "";
      const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
      const prefix = type === "logs" ? "/logs" : "/thumbnails";
      return `${baseUrl}${prefix}/${relativePath.replace(/^\//, "")}`;
    },

    /**
     * 处理API错误
     * @param {Error} error - 错误对象
     * @param {string} defaultMessage - 默认错误消息
     */
    handleError(error, defaultMessage = "操作失败") {
      const errorMessage = error.message || error.msg || defaultMessage;

      // 这里可以集成消息提示组件
      console.error("API错误:", errorMessage, error);

      // 如果是网络错误，提示检查连接
      if (error.isNetworkError) {
        console.error("网络连接异常，请检查后端服务器是否运行");
      }

      return {
        success: false,
        message: errorMessage,
        error: error,
      };
    },
  },
};
