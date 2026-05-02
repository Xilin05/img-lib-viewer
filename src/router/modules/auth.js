const layoutRoutes = [
  {
    path: "/auth",
    name: "Auth",
    component: () => import("@/pages/auth/index.vue"),
    redirect: "/auth/login",
    meta: {
      title: "权限管理中转路由",
      requiresAuth: false,
      layout: "blank",
    },
    children: [
      {
        path: "login",
        name: "Login",
        component: () => import("@/pages/auth/login/index.vue"),
        meta: {
          title: "登录页",
          requiresAuth: false,
          layout: "blank",
        },
      },
      {
        path: "register",
        name: "Register",
        component: () => import("@/pages/auth/register/index.vue"),
        meta: {
          title: "注册页",
          requiresAuth: false,
          layout: "blank",
        },
      },
    ],
  },
];

export default layoutRoutes;
