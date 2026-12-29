// 模組匯入
import { createRouter, createWebHashHistory } from 'vue-router'
import store from '../tools/Store'
import Layout from '../components/layout/Layout.vue'
import Login from '../components/login/Login.vue'
import SignUp from '../components/login/SignUp.vue'
import Home from '../components/home/Home.vue'
import PublishPost from '../components/home/PublishPost.vue'
import PostDetail from '../components/post/PostDetail.vue'
import SearchPage from '../components/home/SearchPage.vue'
// 建立路由物件
const router = createRouter({
    history:createWebHashHistory(),
    routes:[
        {
            path:'/',
            component:Layout,
            name:"Layout",
            children: [
                {
                    path:'home', // 首頁,
                    component:Home,
                    name:"home"
                },
                {
                    path:'login', // 登入頁面,
                    component:Login,
                    name:"login"
                },
                {
                    path:'sign', // 註冊頁面,
                    component:SignUp,
                    name:"sign"
                },
                {
                    path:'publish/:category_id', // 發佈頁面,
                    component:PublishPost,
                    name:"publish",
                    props: true
                },
                {
                    path:'post/:id', // 貼文詳情,
                    component:PostDetail,
                    name:"detail",
                    props: true
                },
                {
                    path:'search/:keyword', // 搜尋結果
                    component: SearchPage,
                    name:"search",
                    props:true
                }
            ]
        }
    ]
})
// 建立前置路由守衛
router.beforeEach((from) => {
    // 取得登入狀態
    const isLogin = store.getters.isLogin;
    // 如果已經登入或者訪問的是登入註冊模組的頁面，則允許
    if (isLogin || from.name == 'login' || from.name == 'sign') {
        return true;
    } else {
        // 未登入下訪問其他頁面都跳轉到登入頁面
        return {name: 'login'}
    }
    
})

export default router;
