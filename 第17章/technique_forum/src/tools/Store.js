import { createStore } from 'vuex'

const store = createStore({
    // 進行狀態資料初始化
    state () {
        return {
            account:"",
            nickname:"",
            id:NaN
        }
    },
    // 提供一個 Getter 方法來取得登入狀態
    getters: {
        isLogin: (state) => {
            return !isNaN(state.id);
        }
    },
    // 提供修改使用者資訊和清空使用者資訊的方法
    mutations: {
        clearUserInfo(state) {
            state.account = "";
            state.nickname = "";
            state.id = NaN
        },
        registUserInfo(state, userinfo) {
            state.account = userinfo.account;
            state.nickname = userinfo.nickname;
            state.id = userinfo.id;
        }
    }
})

export default store;