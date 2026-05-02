<template>
  <div class="analysis-page">
    <header class="analysis-header">
      <h1>图库数据分析</h1>
      <p>基于图库使用情况与统计的数据分析页面。</p>
    </header>

    <section class="summary-cards">
      <div class="card">
        <div class="card-title">图片总数</div>
        <div class="card-value">{{ totalImages }}</div>
      </div>
      <div class="card">
        <div class="card-title">活跃图库</div>
        <div class="card-value">{{ activeLibraries }}</div>
      </div>
      <div class="card">
        <div class="card-title">每日访问</div>
        <div class="card-value">{{ dailyVisits }}</div>
      </div>
    </section>

    <section class="chart-panel">
      <h2>趋势概览</h2>
      <div class="chart-placeholder">图表区域</div>
      <div class="update-note">{{ summaryText }}</div>
    </section>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'

export default {
  name: 'AnalysisPage',
  setup() {
    const totalImages = ref(1280)
    const activeLibraries = ref(24)
    const dailyVisits = ref(860)
    const latestUpdate = ref('2026-04-30')

    const summaryText = computed(() => `最新更新：${latestUpdate.value}`)

    onMounted(() => {
      // TODO: 在此处调用后台接口获取图库分析数据
    })

    return {
      totalImages,
      activeLibraries,
      dailyVisits,
      latestUpdate,
      summaryText
    }
  }
}
</script>

<style scoped>
.analysis-page {
  padding: 24px;
  font-family: Arial, sans-serif;
  color: #333;
}

.analysis-header {
  margin-bottom: 24px;
}

.analysis-header h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.analysis-header p {
  margin: 0;
  color: #666;
}

.summary-cards {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.card {
  flex: 1 1 180px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .05);
}

.card-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 8px;
}

.card-value {
  font-size: 32px;
  font-weight: 700;
  color: #222;
}

.chart-panel {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
}

.chart-panel h2 {
  margin-top: 0;
  font-size: 18px;
}

.chart-placeholder {
  min-height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  background: #fafafa;
  border: 1px dashed #d1d5db;
  border-radius: 8px;
}

.update-note {
  margin-top: 16px;
  color: #555;
  font-size: 14px;
}
</style>
