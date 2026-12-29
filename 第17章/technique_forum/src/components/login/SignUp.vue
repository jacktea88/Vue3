<template>
    <div id="container">
        <div id="title"> 使用者註冊 </div>
        <el-row class="input">
            <el-col :span="3"><div class="label">帳號：</div></el-col>
            <el-col :span="9"><el-input v-model="account" prefix-icon="User" placeholder="請輸入帳號"></el-input></el-col>
        </el-row>
        <el-row class="input">
            <el-col :span="3"><div class="label">暱稱：</div></el-col>
            <el-col :span="9"><el-input v-model="nickname" prefix-icon="Reading" placeholder="取個暱稱吧"></el-input></el-col>
        </el-row>
        <el-row class="input">
            <el-col :span="3"><div class="label">密碼：</div></el-col>
            <el-col :span="9"><el-input v-model="password" prefix-icon="Key" placeholder="請輸入密碼"></el-input></el-col>
        </el-row>
        <el-button @click="signUp" style="width:100px; margin-top: 20px; margin-left: 100px;" type="primary" :disabled="disabled">立即註冊</el-button>
        <div class="link"><el-link href="#/login">已有帳號？返回登入</el-link></div>
    </div>
</template>

<script>
import networkPath from '../../tools/Network';
import store from '@/tools/Store';
import { ElMessage } from 'element-plus'

export default {
    name: 'SignUp',
    data() {
        return {
            // 帳號名稱
            account: "",
            // 密碼
            password: "",
            // 暱稱
            nickname: ""
        }
    },
    computed: {
        // 註冊按鈕是否可用
        disabled() {
            return !(this.account && this.password && this.nickname)
        }
    },
    methods: {
        // 註冊按鈕點擊執行的方法
        signUp() {
            // 透過 axios 進行 POST 請求，註冊介面需要 account、nickname 和 password 參數
            this.axios.post(networkPath.signUp, {
                account: this.account,
                nickname: this.nickname,
                password: this.password
            }).then((response)=>{
                // 請求成功後，取得後端服務回傳的 content 資料
                let userInfo = response.data.content;
                // 進行使用者資訊的全域狀態修改
                store.commit('registUserInfo', userInfo);
                // 提示註冊成功
                ElMessage({
                    message: '註冊成功，即將跳轉到首頁~',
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
