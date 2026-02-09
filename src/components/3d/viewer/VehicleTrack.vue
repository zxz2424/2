<template>
  <!-- 三维场景容器（最小化配置，聚焦启动验证） -->
  <vc-viewer ref="viewerRef" class="cesium-viewer"></vc-viewer>
</template>

<script setup>
import { ref, onMounted, onUnmounted, markRaw } from 'vue'

const viewerRef = ref(null)
let cesiumViewer = null

onMounted(() => {
  // 简单判断实例是否就绪，避免异步初始化报错
  if (viewerRef.value?.cesiumViewer) {
    // 标记为非响应式，避免Proxy干扰（架构7.9节生命周期协同）
    cesiumViewer = markRaw(viewerRef.value.cesiumViewer)
    console.log('Cesium Viewer初始化成功：', cesiumViewer)

    // 基础相机飞行动作，验证核心功能
    if (window.Cesium) {
      cesiumViewer.camera.flyTo({
        destination: window.Cesium.Cartesian3.fromDegrees(116.403874, 39.914885, 5000),
        duration: 2
      })
    }
  }
})

// 组件销毁释放资源，避免内存泄漏（架构12.5节内存管理）
onUnmounted(() => {
  if (cesiumViewer) {
    cesiumViewer.entities.removeAll()
    cesiumViewer.destroy()
    cesiumViewer = null
  }
})
</script>

<style scoped>
.cesium-viewer {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>