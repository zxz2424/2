import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import cesium from 'vite-plugin-cesium'
import path from 'path'

export default defineConfig({
  plugins: [vue(), cesium()], // 仅保留核心插件
  resolve: {
    // 路径别名配置，确保导入无报错（架构2.1.2节路径规范）
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    port: 5173,
    open: true,
    cors: true // 避免跨域导致的资源加载失败
  },
  define: {
    // 核心：配置Cesium基础路径，解决静态资源加载问题
    CESIUM_BASE_URL: JSON.stringify('/node_modules/cesium/Build/Cesium/')
  }
})