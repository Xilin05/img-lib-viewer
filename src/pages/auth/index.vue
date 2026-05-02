<template>
  <div class="auth-container">
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<style scoped>
.auth-container {
  width: 100%;
  height: 100%;
}
</style>
