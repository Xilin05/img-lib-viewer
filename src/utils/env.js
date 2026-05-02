// src/utils/env.js
/**
 * 环境变量工具函数
 */

// 获取当前环境模式
export const getEnvMode = () => {
  return import.meta.env.MODE || "development";
};

// 是否是开发环境
export const isDev = () => {
  return import.meta.env.DEV;
};

// 是否是生产环境
export const isProd = () => {
  return import.meta.env.PROD;
};

// 获取API基础URL
export const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
};

// 是否使用代理
export const useProxy = () => {
  return import.meta.env.VITE_USE_PROXY === "true";
};

// 获取应用标题
export const getAppTitle = () => {
  return import.meta.env.VITE_APP_TITLE || "图库预览系统";
};

// 获取应用版本
export const getAppVersion = () => {
  return import.meta.env.VITE_APP_VERSION || "1.0.0";
};

// 获取完整的API URL
export const getApiUrl = (endpoint) => {
  const baseUrl = getApiBaseUrl();
  const apiPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${baseUrl}${apiPath}`;
};

// 获取缩略图URL
export const getThumbnailUrl = (path) => {
  const baseUrl = getApiBaseUrl();
  const imagePath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}/thumbnails${imagePath}`;
};

// 获取日志文件URL
export const getLogUrl = (path) => {
  const baseUrl = getApiBaseUrl();
  const logPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}/logs${logPath}`;
};

// 获取所有环境变量
export const getAllEnvVars = () => {
  return {
    mode: getEnvMode(),
    isDev: isDev(),
    isProd: isProd(),
    apiBaseUrl: getApiBaseUrl(),
    useProxy: useProxy(),
    appTitle: getAppTitle(),
    appVersion: getAppVersion(),
    buildTime: import.meta.env.VITE_BUILD_TIME,
    commitHash: import.meta.env.VITE_COMMIT_HASH,
    branchName: import.meta.env.VITE_BRANCH_NAME,
  };
};

// 打印环境信息
export const printEnvInfo = () => {
  if (isDev()) {
    console.group("🌍 环境配置信息");
    const envVars = getAllEnvVars();
    Object.entries(envVars).forEach(([key, value]) => {
      console.log(`${key}:`, value);
    });
    console.groupEnd();
  }
};

export default {
  getEnvMode,
  isDev,
  isProd,
  getApiBaseUrl,
  useProxy,
  getAppTitle,
  getAppVersion,
  getApiUrl,
  getThumbnailUrl,
  getLogUrl,
  getAllEnvVars,
  printEnvInfo,
};
