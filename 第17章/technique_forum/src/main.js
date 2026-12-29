import { createApp } from 'vue'
// 引入 Element Plus 模組
import ElementPlus from 'element-plus'
// 引入 CSS 樣式
import 'element-plus/dist/index.css'
// 引入圖示
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 引入 vue-axios 模組
import VueAxios from 'vue-axios'
import axios from 'axios';
// 引入 router 物件
import router from './tools/Router'
// 引入 store 物件
import store from './tools/Store'
// 引入 App 元件
import App from './App.vue'
// 建立 App 實例
const app = createApp(App)
// 遍歷 ElementPlusIconsVue 中的所有元件進行註冊
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    // 向應用實例中全域註冊圖示元件
    app.component(key, component)
}
// 註冊 ElementPlus
app.use(ElementPlus)
// 註冊 axios
app.use(VueAxios, axios)
// 註冊 router
app.use(router)
// 註冊 Vuex
app.use(store)
// 將元件掛載到 HTML 元素上
app.mount('#app')
