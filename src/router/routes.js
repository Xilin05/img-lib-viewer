const modules = import.meta.glob("./modules/*.js", { eager: true });

const additionalRoutes = [];

console.log("modules", modules);

Object.keys(modules).forEach((key) => {
  const module = modules[key];
  additionalRoutes.push(...module.default);
});

const basicRoutes = [
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/home",
    name: "Home",
    component: () => import("@/pages/home/index.vue"),
    meta: {
      title: "系统首页",
      requiresAuth: false,
      layout: "blank",
    },
  },
  {
    path: "/401",
    name: "Unauthorized",
    component: () => import("@/pages/error/401/index.vue"),
    meta: {
      title: "401 Unauthorized",
      requiresAuth: false,
      layout: "blank",
    },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
    layout: "blank",
  },
];

export default [...basicRoutes, ...additionalRoutes];
