import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const instance = createApp(App)
// 載入 ElementPlus 模組
instance.use(ElementPlus)
// 註冊圖示元件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    instance.component(key, component)
}
instance.mount('#app') 
