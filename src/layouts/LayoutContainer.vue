<!-- src/layouts/LayoutContainer.vue -->
<template>
  <!-- 动态组件，根据路由元信息切换布局 -->
  <component :is="layoutComponent">
    <router-view />
  </component>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { DefaultLayout, BlankLayout } from "./index";

const route = useRoute();

// 根据路由元信息决定使用哪个布局
const layoutComponent = computed(() => {
  const layout = route.meta.layout || "default";

  const layoutMap = {
    default: DefaultLayout,
    blank: BlankLayout,
  };

  return layoutMap[layout] || DefaultLayout;
});
</script>
