// src/router/constant.js
/**
 * 路由常量定义
 */

// 路由名称常量
export const ROUTE_NAMES = {
  // 基础路由
  HOME: "home",
  LOGIN: "login",
  NOT_FOUND: "not-found",

  // 图库模块
  BROWSE: "browse",
  BROWSE_FLAT: "browse-flat",
  SEARCH: "search",
  RECENT: "recent",
  DIRECTORY: "directory",
  DIRECTORY_DETAIL: "directory-detail",
  IMAGE_DETAIL: "image-detail",

  // 系统模块
  SYSTEM: "system",
  SYSTEM_INFO: "system-info",
  SYSTEM_LOGS: "system-logs",
  SYSTEM_SETTINGS: "system-settings",
};

// 路由路径常量
export const ROUTE_PATHS = {
  // 基础路由
  HOME: "/",
  LOGIN: "/login",
  NOT_FOUND: "/:pathMatch(.*)*",

  // 图库模块
  BROWSE: "/browse",
  BROWSE_FLAT: "/browse/flat",
  SEARCH: "/search",
  RECENT: "/recent",
  DIRECTORY: "/directory",
  DIRECTORY_DETAIL: "/directory/:path*",
  IMAGE_DETAIL: "/image/:path*",

  // 系统模块
  SYSTEM: "/system",
  SYSTEM_INFO: "/system/info",
  SYSTEM_LOGS: "/system/logs",
  SYSTEM_SETTINGS: "/system/settings",
};

// 路由元信息常量
export const ROUTE_META = {
  // 布局类型
  LAYOUT: {
    DEFAULT: "default",
    BLANK: "blank",
    AUTH: "auth",
  },

  // 权限级别
  AUTH: {
    PUBLIC: 0, // 公开访问
    USER: 1, // 需要登录
    ADMIN: 2, // 需要管理员权限
  },

  // 页面类型
  PAGE_TYPE: {
    BROWSE: "browse",
    DETAIL: "detail",
    SETTINGS: "settings",
  },
};
