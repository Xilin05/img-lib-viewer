import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

import "./assets/styles/global.css";

// 创建Vue应用实例
const app = createApp(App);
app.use(router);

// 安装Pinia状态管理
const pinia = createPinia();
app.use(pinia);

// 挂载应用
app.mount("#app");
