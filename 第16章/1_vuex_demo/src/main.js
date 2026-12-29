import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
// 引入 createStore 方法
import { createStore } from 'vuex'

// 建立模組
const module1 = {
    namespaced: true,
    state() {
        return {
            count1:7
        }
    },
    mutations: {
        increment1(state, payload) {
            state.count1 += payload.n
        }
    }
}
const module2 = {
    namespaced: true,
    state() {
        return {
            count2:0
        }
    },
    mutations: {
        increment2(state, payload) {
            state.count2 += payload.n
        }
    }
}
// 建立 Vuex 倉庫 store 實例
const store = createStore({})
store.registerModule('helloWorld1', module1)
store.registerModule('helloWorld2', module2)
const instance = createApp(App)
// 注入 Vuex 的 store
instance.use(store)
// 載入 ElementPlus 模組
instance.use(ElementPlus)
instance.mount('#app') 
