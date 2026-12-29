// 匯入 Vue 框架中的 createApp 方法
import { createApp } from 'vue'
// 匯入 Vue Router 模組中的 createRouter 和 createWebHashHistory 方法
import { createRouter, createWebHashHistory } from 'vue-router' 
// 匯入我們自訂的根元件
import App from './App.vue'
// 匯入路由需要用到的自訂元件
import Demo1 from './components/Demo1.vue'
import Demo2 from './components/Demo2.vue'
import User from './components/User.vue'
import UserSetting from './components/UserSetting.vue'
import Category from './components/Category.vue'
import Friends from './components/Friends.vue'

// 掛載根元件
const app = createApp(App)
// 定義路由
// const routes = [
//   { path: '/demo1', component: Demo1 },
//   { path: '/demo2', component: Demo2 },
//   { path: '/user/:username/:id', component:User }
// ]

// const routes = [
//   { path: '/user/:username?', component:User },
//   { path: '/user/:id(\\d+)', component:UserSetting },
//   { path: '/category/:cat*', component:Category}
// ]
// const routes = [
//   { 
//     path: '/user/:username?', 
//     component:User,
//     children:[
//       {
//         path: 'friends/:count',
//         component: Friends
//       }
//     ]
//   }
// ]
// const routes = [
//   { 
//     path: '/user/:username?', 
//     name: 'user',
//     component:User
//   }
// ]
// const routes = [
//   {
//   path: '/home/:username/:id', 
//   components: {
//     topBar: User,
//     main: UserSetting
//   },
//   props: {topBar:true, default:true}
// },
// { path: '/user/:id(\\d+)', component:UserSetting, props:true }]
const routes = [
  {
    path: '/demo1', component: Demo1, name: 'Demo', beforeEnter: (router) => {
      console.log(router)
      return true
    }
  }
]
// 建立路由物件
const router = createRouter({
  history: createWebHashHistory(), // 歷史記錄使用 Hash 模式
  routes: routes
})
router.beforeEach((to, from) => {
  console.log(to)    // 將要跳轉到的路由物件
  console.log(from)  // 目前將要離開的路由物件
  return true       // 回傳 true 表示允許此次跳轉，回傳 false 表示禁止此次跳轉
})
// 註冊路由
app.use(router)
// 進行應用掛載
app.mount('#app')
