// src/api/request.js
import axiosInstance from "./axios";

/**
 * HTTP请求工具类
 */
export class ApiRequest {
  /**
   * GET请求
   * @param {string} url - 请求地址
   * @param {Object} params - 查询参数
   * @param {Object} config - Axios配置
   * @returns {Promise}
   */
  static get(url, params = {}, config = {}) {
    return axiosInstance.get(url, { params, ...config });
  }

  /**
   * POST请求
   * @param {string} url - 请求地址
   * @param {Object} data - 请求体数据
   * @param {Object} config - Axios配置
   * @returns {Promise}
   */
  static post(url, data = {}, config = {}) {
    return axiosInstance.post(url, data, config);
  }

  /**
   * PUT请求
   * @param {string} url - 请求地址
   * @param {Object} data - 请求体数据
   * @param {Object} config - Axios配置
   * @returns {Promise}
   */
  static put(url, data = {}, config = {}) {
    return axiosInstance.put(url, data, config);
  }

  /**
   * DELETE请求
   * @param {string} url - 请求地址
   * @param {Object} params - 查询参数
   * @param {Object} config - Axios配置
   * @returns {Promise}
   */
  static delete(url, params = {}, config = {}) {
    return axiosInstance.delete(url, { params, ...config });
  }

  /**
   * 文件上传
   * @param {string} url - 上传地址
   * @param {File|FormData} file - 文件或FormData
   * @param {Object} config - Axios配置
   * @param {Function} onProgress - 上传进度回调
   * @returns {Promise}
   */
  static upload(url, file, config = {}, onProgress = null) {
    const formData = new FormData();

    if (file instanceof File) {
      formData.append("file", file);
    } else if (file instanceof FormData) {
      // 已经是FormData
    } else {
      throw new Error("file参数必须是File或FormData对象");
    }

    const uploadConfig = {
      ...config,
      headers: {
        "Content-Type": "multipart/form-data",
        ...(config.headers || {}),
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          onProgress(percentCompleted, progressEvent);
        }
      },
    };

    return axiosInstance.post(url, formData, uploadConfig);
  }

  /**
   * 文件下载
   * @param {string} url - 下载地址
   * @param {Object} params - 查询参数
   * @param {string} filename - 下载文件名
   * @param {Object} config - Axios配置
   * @returns {Promise}
   */
  static download(url, params = {}, filename = null, config = {}) {
    return axiosInstance
      .get(url, {
        params,
        responseType: "blob",
        ...config,
      })
      .then((response) => {
        // 创建下载链接
        const blob = new Blob([response.data]);
        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download =
          filename || getFilenameFromHeaders(response.headers) || "download";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(downloadUrl);

        return response;
      });
  }

  /**
   * 取消请求令牌
   * @returns {Object} 取消令牌
   */
  static cancelToken() {
    return axios.CancelToken.source();
  }

  /**
   * 并发请求
   * @param {Array} requests - 请求数组
   * @returns {Promise}
   */
  static all(requests) {
    return axios.all(requests);
  }

  /**
   * 测试服务器连接
   * @returns {Promise}
   */
  static testConnection() {
    return axiosInstance
      .get("/api/test")
      .then((response) => ({
        success: true,
        data: response,
        timestamp: new Date().toISOString(),
      }))
      .catch((error) => ({
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      }));
  }
}

// 从响应头获取文件名
function getFilenameFromHeaders(headers) {
  const disposition = headers["content-disposition"];
  if (disposition && disposition.includes("filename=")) {
    const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
    const matches = filenameRegex.exec(disposition);
    if (matches != null && matches[1]) {
      return matches[1].replace(/['"]/g, "");
    }
  }
  return null;
}

// 导出常用方法
export const request = {
  get: ApiRequest.get,
  post: ApiRequest.post,
  put: ApiRequest.put,
  delete: ApiRequest.delete,
  upload: ApiRequest.upload,
  download: ApiRequest.download,
  testConnection: ApiRequest.testConnection,
};

export default ApiRequest;
