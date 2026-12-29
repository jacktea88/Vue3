<template>
    <div id="container">
        <div id="title">使用者登入</div>
        <!-- 資訊輸入區 -->
        <el-row class="input">
            <el-col :span="3"><div class="label">帳號：</div></el-col>
            <el-col :span="9"><el-input v-model="account" prefix-icon="User" placeholder="請輸入帳號"></el-input></el-col>
        </el-row>
        <el-row class="input">
            <el-col :span="3"><div class="label">密碼：</div></el-col>
            <el-col :span="9"><el-input v-model="password" prefix-icon="Key" placeholder="請輸入密碼"></el-input></el-col>
        </el-row>
        <!-- 登入按鈕 -->
        <el-button @click="login" style="width:100px; margin-top: 20px; margin-left: 100px;" type="primary" :disabled="disabled">登入</el-button>
        <!-- 跳轉註冊頁面的連結 -->
        <div class="link"><el-link href="#/sign">還沒有帳號？立即註冊</el-link></div>
    </div>
</template>

<script>
import networkPath from '../../tools/Network';
import store from '../../tools/Store';
import { ElMessage } from 'element-plus';

export default {
    name: 'Login',
    data() {
        return {
            // 綁定到帳號輸入框的資料
            account: "",
            // 綁定到密碼輸入框的資料
            password: ""
        }
    },
    computed: {
        // 登入按鈕是否可用
        disabled() {
            return !(this.account && this.password)
        }
    },
    methods: {
        // 登入按鈕點擊方法
        login() {
            // 透過 axios 進行 GET 請求，登入介面需要 account 和 password 參數
            this.axios.get(networkPath.login + `?account=${this.account}&password=${this.password}`).then((response)=>{
                // 請求成功後，取得後端服務回傳的 content 資料
                let userInfo = response.data.content;
                // 進行使用者資訊的全域狀態修改
                store.commit('registUserInfo', userInfo);
                // 提示登入成功
                ElMessage({
                    message: '登入成功，即將跳轉到首頁~',
                    type: 'success',
                });
                // 3 秒後自動跳轉到首頁
                setTimeout(()=>{
                    this.$router.push({name:"home"})
                }, 3000);
            }).catch((error)=>{
                ElMessage.error(error.response.data.msg)
            })
        }
    }
}
</script>

<style scoped>
#container {
    margin: 0 auto;
    width: 800px;
    background-color: white;
    box-shadow: 5px 5px 10px #c1c1c1;
    border-radius: 5px;
    overflow:hidden
}

#title {
    margin: 10px 0px 0px 20px;
    font-size: 18px;
    font-weight: bold;
}

.label {
    display: flex;
    height: 100%;
    line-height: 100%;
    justify-content: center;
    align-items: center;
}

.input {
    margin-top: 20px;
    text-align: center;
}

.link {
    margin-left: 100px;
    margin-top: 15px;
    margin-bottom: 20px;
}

</style>
