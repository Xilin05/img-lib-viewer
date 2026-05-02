const systemRoutes = [
  {
    path: "/system",
    name: "System",
    component: () => import("@/pages/system/index.vue"),
    meta: {
      title: "系统测试",
      requiresAuth: false,
      layout: "blank",
    },
  },
  {
    path: "/system-store",
    name: "SystemStore",
    component: () => import("@/pages/system/store/index.vue"),
    meta: {
      title: "系统缓存测试",
      requiresAuth: false,
      layout: "blank",
    },
  },
];

export default systemRoutes;
