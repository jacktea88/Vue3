import { createApp } from 'vue'
import axios from 'axios'
import VueAxios from 'vue-axios'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// 建立 App 實例
const app = createApp(App)
// 註冊網路元件
app.use(VueAxios, axios)
// 載入 ElementPlus 模組
app.use(ElementPlus)
// 掛載根元件
app.mount('#app')
