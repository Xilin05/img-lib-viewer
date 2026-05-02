// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import { DefaultLayout, BlankLayout } from "@/layouts";

// 定义路由
const routes = [
  {
    path: "/",
    redirect: "/browser",
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/LoginView.vue"),
    meta: {
      layout: "blank", // 使用空白布局
      requiresAuth: false,
    },
  },
  {
    path: "/browser",
    name: "browser",
    component: () => import("@/views/BrowserView.vue"),
    meta: {
      layout: "default", // 使用默认布局
      title: "图库浏览",
      requiresAuth: false,
    },
  },
  {
    path: "/browser/:path*",
    name: "browser-path",
    component: () => import("@/views/BrowserView.vue"),
    props: true,
    meta: {
      layout: "default",
      title: "目录浏览",
      requiresAuth: false,
    },
  },
  {
    path: "/search",
    name: "search",
    component: () => import("@/views/SearchView.vue"),
    meta: {
      layout: "default",
      title: "搜索",
      requiresAuth: false,
    },
  },
  {
    path: "/recent",
    name: "recent",
    component: () => import("@/views/RecentView.vue"),
    meta: {
      layout: "default",
      title: "最近图片",
      requiresAuth: false,
    },
  },
  {
    path: "/system",
    name: "system",
    component: () => import("@/views/SystemView.vue"),
    meta: {
      layout: "default",
      title: "系统信息",
      requiresAuth: false,
    },
  },
  {
    path: "/404",
    name: "404",
    component: () => import("@/views/NotFoundView.vue"),
    meta: {
      layout: "blank",
      title: "页面未找到",
    },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// 路由守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    const appTitle = import.meta.env.VITE_APP_TITLE || "图库预览系统";
    document.title = `${to.meta.title} - ${appTitle}`;
  }

  // 这里可以添加权限验证
  if (to.meta.requiresAuth) {
    // 如果需要认证，检查登录状态
    // const isAuthenticated = checkAuth();
    // if (!isAuthenticated) {
    //   next('/login');
    //   return;
    // }
  }

  next();
});

export default router;
