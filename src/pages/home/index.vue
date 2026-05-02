<template>
  <div class="home-page">
    <h1>系统工具展示</h1>
    <div class="tools-list">
      <div class="tool-item">
        <h2>Coupon合并分析</h2>
        <p>分析和合并优惠券数据</p>
      </div>
      <div class="tool-item">
        <h2>Coupon报货单生成</h2>
        <p>生成优惠券报货单</p>
      </div>
      <div class="tool-item">
        <h2>新雅图库展示</h2>
        <p>展示新雅图库内容</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 这里可以添加响应式数据和逻辑
const tools = ref([
  { name: 'Coupon合并分析', description: '分析和合并优惠券数据' },
  { name: 'Coupon报货单生成', description: '生成优惠券报货单' },
  { name: '新雅图库展示', description: '展示新雅图库内容' }
])
</script>

<style scoped>
.home-page {
  padding: 20px;
  text-align: center;
}

.tools-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}

.tool-item {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.tool-item h2 {
  margin: 0 0 10px 0;
}

.tool-item p {
  margin: 0;
}
</style>