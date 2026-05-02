<template>
  <div class="error-page">
    <div class="error-card">
      <div class="error-code">401</div>
      <div class="error-title">无权限访问</div>
      <div class="error-message">您没有权限查看此页面，可能需要登录或联系管理员。</div>
      <div class="error-actions">
        <button type="button" @click="goBack">返回上一页</button>
        <button type="button" @click="goHome">返回首页</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Error401Page',
  methods: {
    goBack() {
      if (this.$router && this.$router.history) {
        this.$router.back()
      } else if (window.history.length > 1) {
        window.history.back()
      } else {
        this.goHome()
      }
    },
    goHome() {
      if (this.$router) {
        this.$router.push({ path: '/' })
      } else {
        window.location.href = '/'
      }
    }
  }
}
</script>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  padding: 20px;
}
.error-card {
  max-width: 480px;
  width: 100%;
  padding: 32px;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 16px 32px rgba(25, 50, 80, 0.08);
  text-align: center;
}
.error-code {
  font-size: 96px;
  font-weight: 800;
  color: #0254f2;
  margin-bottom: 12px;
}
.error-title {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 12px;
}
.error-message {
  font-size: 16px;
  color: #545f7d;
  margin-bottom: 24px;
  line-height: 1.6;
}
.error-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}
.error-actions button {
  min-width: 120px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.error-actions button:first-of-type {
  background: #f3f4f6;
  color: #334155;
}
.error-actions button:last-of-type {
  background: #2563eb;
  color: #ffffff;
}
.error-actions button:hover {
  opacity: 0.92;
}
</style>
