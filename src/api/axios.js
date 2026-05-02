// src/api/axios.js
import axios from "axios";
import { getApiBaseUrl } from "@/utils/env";

// 创建axios实例
const axiosInstance = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 30000, // 30秒超时
  headers: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
  mode: "cors",
  credentials: "include",
  // 跨域请求时是否发送凭证
  withCredentials: false,
  // 响应数据类型
  responseType: "json",
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config) => {
    // 开发环境日志
    if (import.meta.env.DEV) {
      console.log(`🚀 请求: ${config.method.toUpperCase()} ${config.url}`, {
        params: config.params,
        data: config.data,
        headers: config.headers,
      });
    }

    // 添加请求时间戳
    config.headers["X-Timestamp"] = Date.now();

    // 可以在这里添加认证token
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    if (import.meta.env.DEV) {
      console.error("❌ 请求配置错误:", error);
    }
    return Promise.reject(error);
  },
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  (response) => {
    const { config, data, status, headers } = response;
    const duration = Date.now() - (config.headers["X-Timestamp"] || Date.now());

    if (import.meta.env.DEV) {
      console.log(`✅ 响应: ${config.method.toUpperCase()} ${config.url}`, {
        status,
        duration: `${duration}ms`,
        data: data,
        headers: headers,
      });
    }

    // 统一处理API响应格式
    if (data && typeof data === "object") {
      // 如果后端返回了 success 字段，按照标准处理
      if ("success" in data) {
        if (data.success) {
          return data;
        } else {
          // 业务逻辑错误
          return Promise.reject({
            isBusinessError: true,
            message: data.message || "操作失败",
            code: data.code,
            data: data.data,
            response: response,
          });
        }
      }
    }

    return data;
  },
  (error) => {
    const { config, response, request, message } = error;

    // 开发环境错误日志
    if (import.meta.env.DEV) {
      console.error(
        `❌ 请求失败: ${config?.method?.toUpperCase() || "未知"} ${config?.url || "未知URL"}`,
        {
          message: error.message,
          status: response?.status,
          data: response?.data,
          isCancel: axios.isCancel(error),
        },
      );
    }

    // 统一错误处理
    const errorResult = {
      message: "",
      code: 0,
      status: 0,
      isNetworkError: false,
      isTimeout: false,
      isCancel: axios.isCancel(error),
      originalError: error,
    };

    if (response) {
      // 服务器返回了响应，但状态码不在2xx范围内
      errorResult.status = response.status;
      errorResult.data = response.data;

      switch (response.status) {
        case 400:
          errorResult.message = response.data?.message || "请求参数错误";
          errorResult.code = response.data?.code || 400;
          break;
        case 401:
          errorResult.message = "未授权，请重新登录";
          errorResult.code = 401;
          // 可以触发登出逻辑
          // localStorage.removeItem('auth_token');
          // window.location.href = '/login';
          break;
        case 403:
          errorResult.message = "拒绝访问，权限不足";
          errorResult.code = 403;
          break;
        case 404:
          errorResult.message = "请求的资源不存在";
          errorResult.code = 404;
          break;
        case 500:
          errorResult.message = "服务器内部错误";
          errorResult.code = 500;
          break;
        case 502:
        case 503:
        case 504:
          errorResult.message = "服务器连接失败，请稍后重试";
          errorResult.code = response.status;
          errorResult.isNetworkError = true;
          break;
        default:
          errorResult.message =
            response.data?.message || `请求失败: ${response.status}`;
          errorResult.code = response.data?.code || response.status;
      }
    } else if (request) {
      // 请求发送成功，但没有收到响应
      errorResult.message = "网络错误，请检查网络连接";
      errorResult.isNetworkError = true;
      errorResult.code = 0;

      // 检查是否是超时
      if (message && message.includes("timeout")) {
        errorResult.message = "请求超时，请检查网络或稍后重试";
        errorResult.isTimeout = true;
        errorResult.code = 408;
      }
    } else {
      // 请求配置错误
      errorResult.message = message || "请求发送失败";
      errorResult.code = 0;
    }

    return Promise.reject(errorResult);
  },
);

// 导出配置好的实例
export default axiosInstance;
