import { createRouter, createWebHashHistory } from "vue-router";
import routes from "./routes";
import { setupRouterGuards } from "./guard";

console.log("routes", routes);

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0, left: 0 };
    }
  },
});

setupRouterGuards(router);

export default router;
