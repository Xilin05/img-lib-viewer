// src/config/env.js

/**
 * 环境配置管理
 * Vite会自动加载 .env 文件，变量通过 import.meta.env 访问
 */

// 基础配置
export const envConfig = {
  // 应用信息
  appTitle: import.meta.env.VITE_APP_TITLE || "图库预览系统",
  appVersion: import.meta.env.VITE_APP_VERSION || "1.0.0",

  // API配置
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  apiPrefix: "/api",

  // 静态文件配置
  thumbnailsBaseUrl: `${import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"}/thumbnails`,
  logsBaseUrl: `${import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"}/logs`,

  // 功能开关
  useProxy: import.meta.env.VITE_USE_PROXY === "true",
  enableMock: import.meta.env.VITE_ENABLE_MOCK === "true",

  // 日志级别
  logLevel: import.meta.env.VITE_LOG_LEVEL || "info",

  // 环境标识
  mode: import.meta.env.MODE || "development",
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  isTest: import.meta.env.MODE === "test",

  // 构建信息
  buildTime: import.meta.env.VITE_BUILD_TIME || new Date().toISOString(),
  commitHash: import.meta.env.VITE_COMMIT_HASH || "dev",
  branchName: import.meta.env.VITE_BRANCH_NAME || "local",
};

// 网络配置
export const networkConfig = {
  // 请求超时时间（毫秒）
  timeout: 30000,

  // 重试配置
  retry: {
    maxRetries: 3,
    retryDelay: 1000,
  },

  // 文件上传限制
  upload: {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ["image/jpeg", "image/png", "image/gif", "image/webp"],
  },
};

// 功能配置
export const featureConfig = {
  // 图片配置
  image: {
    // 缩略图尺寸
    thumbnail: {
      width: 300,
      height: 300,
      quality: 0.8,
    },
    // 预览图尺寸
    preview: {
      width: 1200,
      height: 1200,
      quality: 0.9,
    },
  },

  // 分页配置
  pagination: {
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
  },

  // 搜索配置
  search: {
    debounceTime: 300, // 防抖时间（毫秒）
    minLength: 2, // 最小搜索长度
  },
};

// 调试配置
export const debugConfig = {
  // 是否启用调试模式
  enabled: envConfig.isDev,

  // 调试模块
  modules: {
    api: true, // API请求日志
    router: true, // 路由日志
    performance: true, // 性能日志
  },

  // 模拟数据
  mock: {
    enabled: false,
    delay: 200, // 模拟延迟
  },
};

/**
 * 获取当前环境配置
 * @returns {object} 环境配置对象
 */
export function getConfig() {
  return {
    env: envConfig,
    network: networkConfig,
    features: featureConfig,
    debug: debugConfig,
  };
}

/**
 * 获取环境变量
 * @param {string} key - 环境变量键名
 * @param {any} defaultValue - 默认值
 * @returns {string|any} 环境变量值
 */
export function getEnv(key, defaultValue = "") {
  return import.meta.env[key] || defaultValue;
}

/**
 * 检查是否是特定环境
 * @param {string} mode - 环境模式
 * @returns {boolean} 是否匹配
 */
export function isMode(mode) {
  return import.meta.env.MODE === mode;
}

/**
 * 获取当前环境的API基础URL
 * @returns {string} API基础URL
 */
export function getApiBaseUrl() {
  return envConfig.apiBaseUrl;
}

/**
 * 获取完整的API URL
 * @param {string} path - API路径
 * @returns {string} 完整的API URL
 */
export function getApiUrl(path) {
  const baseUrl = getApiBaseUrl();
  const apiPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${apiPath}`;
}

/**
 * 获取静态文件URL
 * @param {string} path - 文件路径
 * @param {string} type - 文件类型: 'thumbnails' | 'logs'
 * @returns {string} 完整的静态文件URL
 */
export function getStaticUrl(path, type = "thumbnails") {
  const baseUrl =
    type === "logs" ? envConfig.logsBaseUrl : envConfig.thumbnailsBaseUrl;
  const filePath = path.startsWith("/") ? path.substring(1) : path;
  return `${baseUrl}/${filePath}`;
}

/**
 * 打印环境配置（仅开发环境）
 */
export function logEnvConfig() {
  if (envConfig.isDev) {
    console.group("🎯 环境配置信息");
    console.log("模式:", envConfig.mode);
    console.log("API基础URL:", envConfig.apiBaseUrl);
    console.log("使用代理:", envConfig.useProxy);
    console.log("应用标题:", envConfig.appTitle);
    console.log("应用版本:", envConfig.appVersion);
    console.log("构建时间:", envConfig.buildTime);
    console.groupEnd();
  }
}

export default envConfig;
