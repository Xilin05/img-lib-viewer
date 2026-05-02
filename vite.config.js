import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "url";
import path from "path";
import ElementPlus from "unplugin-element-plus/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const envDir = path.resolve(process.cwd(), "env");
  const env = loadEnv(mode, envDir, "");
  // 打印重要的环境变量用于调试
  console.log(`\n🎯 当前模式: ${mode}`);
  console.log(`🌍 API地址: ${env.VITE_API_BASE_URL || "未设置"}`);
  console.log(`🔧 使用代理: ${env.VITE_USE_PROXY === "true" ? "是" : "否"}`);

  return {
    envDir: envDir,
    envPrefix: "VITE_",
    plugins: [vue(), ElementPlus({})],
    server: {
      port: 5173, // 前端开发服务器端口
      host: "0.0.0.0", // 允许局域网访问
      open: false, // 自动打开浏览器
      // proxy: {
      //   // 代理API请求到后端服务器
      //   "/api": {
      //     target: "http://192.168.1.100:5012", // B电脑的后端服务器
      //     changeOrigin: true,
      //     rewrite: (path) => path.replace(/^\/api/, "/api"),
      //   },
      //   // 代理缩略图静态文件
      //   "/thumbnails": {
      //     target: "http://192.168.1.100:5012",
      //     changeOrigin: true,
      //   },
      //   // 代理日志文件
      //   "/logs": {
      //     target: "http://192.168.1.100:5012",
      //     changeOrigin: true,
      //   },
      // },
    },
    // 构建配置
    build: {
      outDir: "dist",
      sourcemap: mode === "development",
      minify: mode === "production" ? "terser" : false,
      rollupOptions: {
        output: {
          chunkFileNames: "assets/js/[name]-[hash].js",
          entryFileNames: "assets/js/[name]-[hash].js",
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
        },
      },
    },
    // 预览服务器配置
    preview: {
      port: 4173,
      host: "0.0.0.0",
      proxy: {
        "/api": {
          target: env.VITE_API_BASE_URL || "http://localhost:3000",
          changeOrigin: true,
        },
      },
    },
    // 路径别名
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@env": fileURLToPath(new URL("./env", import.meta.url)),
      },
    },
    // CSS配置
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/styles/variables.scss";`,
        },
      },
    },
    // 优化依赖
    optimizeDeps: {
      include: ["vue", "vue-router", "pinia", "axios"],
    },
    // 定义全局常量
    define: {
      __APP_VERSION__: JSON.stringify(env.VITE_APP_VERSION || "1.0.0"),
      __APP_ENV__: JSON.stringify(mode),
      __APP_TITLE__: JSON.stringify(env.VITE_APP_TITLE || "新雅图库-地毯类目"),
    },
  };
});
