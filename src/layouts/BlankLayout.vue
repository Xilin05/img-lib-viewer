<!-- src/layouts/BlankLayout.vue -->
<template>
  <div class="blank-layout">
    <!-- 只显示路由内容，没有任何装饰 -->
    <router-view />
  </div>
</template>

<script setup>
// 这个布局非常简单，不需要任何逻辑
</script>

<style scoped>
.blank-layout {
  min-height: 100vh;
  background: #f5f5f5;
}
</style>
