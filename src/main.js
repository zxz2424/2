import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 核心：引入VueCesium及样式（架构7.1节集成规范）
import VueCesium from 'vue-cesium'
import 'vue-cesium/dist/index.css'
import 'cesium/Build/Cesium/Widgets/widgets.css'

const app = createApp(App)

// 全局注册VueCesium（最小化配置，确保基础功能）
app.use(VueCesium, {
  viewerOpts: {
    animation: false,
    timeline: false,
    baseLayerPicker: true,
    geocoder: false,
    navigationHelpButton: false
  }
})

app.mount('#app')