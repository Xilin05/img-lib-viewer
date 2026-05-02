// src/router/guard.js
import { ROUTE_NAMES, ROUTE_META } from "./constant";
import { ElMessage } from "element-plus";
/**
 * 路由守卫配置
 */

export function setupRouterGuards(router) {
  /**
   * 全局前置守卫
   * @param {Object} to - 目标路由
   * @param {Object} from - 来源路由
   * @param {Function} next - 继续函数
   */
  router.beforeEach(async (to, from, next) => {
    // 设置页面标题
    setPageTitle(to);

    // 检查是否需要认证
    if (requiresAuth(to) && !isAuthenticated()) {
      // 如果需要认证但未登录，重定向到登录页
      next({ name: ROUTE_NAMES.LOGIN });
      return;
    }

    // 检查权限
    if (!hasPermission(to)) {
      // 如果没有权限，重定向到首页或显示无权限页面
      next({ name: ROUTE_NAMES.HOME });
      return;
    }

    // 记录路由跳转（开发环境）
    if (import.meta.env.DEV) {
      console.log(`🔀 路由跳转: ${from.path} -> ${to.path}`);
    }

    next();
  });

  /**
   * 全局后置守卫
   * @param {Object} to - 目标路由
   * @param {Object} from - 来源路由
   */
  router.afterEach((to, from) => {
    // 可以在这里添加页面访问统计
    if (import.meta.env.PROD) {
      // trackPageView(to.path);
    }
  });

  router.onError((error) => {
    console.error("路由错误:", error);
    ElMessage.error("路由发生错误，请稍后再试");
  });
}

/**
 * 设置页面标题
 * @param {Object} route - 当前路由
 */
function setPageTitle(route) {
  const { title, pageTitle } = route.meta || {};
  const appTitle = import.meta.env.VITE_APP_TITLE || "图库预览系统";

  if (title || pageTitle) {
    document.title = `${title || pageTitle} - ${appTitle}`;
  } else {
    document.title = appTitle;
  }
}

/**
 * 检查路由是否需要认证
 * @param {Object} route - 路由对象
 * @returns {boolean} 是否需要认证
 */
function requiresAuth(route) {
  const authLevel = route.meta?.authLevel || ROUTE_META.AUTH.PUBLIC;
  return authLevel > ROUTE_META.AUTH.PUBLIC;
}

/**
 * 检查用户是否已认证
 * @returns {boolean} 是否已认证
 */
function isAuthenticated() {
  // 这里实现你的认证逻辑
  // 例如检查 localStorage 中的 token
  const token = localStorage.getItem("auth_token");
  return !!token;

  // 对于公开访问的项目，可以直接返回 true
  // return true;
}

/**
 * 检查用户是否有权限访问
 * @param {Object} route - 路由对象
 * @returns {boolean} 是否有权限
 */
function hasPermission(route) {
  const requiredLevel = route.meta?.authLevel || ROUTE_META.AUTH.PUBLIC;
  const userLevel = getUserAuthLevel();

  return userLevel >= requiredLevel;
}

/**
 * 获取用户权限级别
 * @returns {number} 权限级别
 */
function getUserAuthLevel() {
  // 这里实现你的权限检查逻辑
  // 默认返回用户级别
  return ROUTE_META.AUTH.USER;

  // 对于不需要权限管理的项目，可以返回管理员级别
  // return ROUTE_META.AUTH.ADMIN;
}
