const layoutRoutes = [
  {
    path: "/layout",
    name: "Layout",
    component: () => import("@/pages/layout/index.vue"),
    redirect: "/layout/dashboard",
    meta: {
      title: "Layout布局父组件",
      requiresAuth: false,
      layout: "default",
    },
    children: [
      {
        path: "/layout/dashboard",
        name: "Dashboard",
        component: () => import("@/pages/layout/dashboard/index.vue"),
        meta: {
          title: "图库面板",
          requiresAuth: false,
          layout: "default",
        },
      },
      {
        path: "/layout/analysis",
        name: "Analysis",
        component: () => import("@/pages/layout/analysis/index.vue"),
        meta: {
          title: "图库数据",
          requiresAuth: false,
          layout: "default",
        },
      },
      {
        path: "/layout/image-list",
        name: "ImageList",
        component: () => import("@/pages/layout/image-list/index.vue"),
        meta: {
          title: "图库展示",
          requiresAuth: false,
          layout: "default",
        },
      },
    ],
  },
];

export default layoutRoutes;
