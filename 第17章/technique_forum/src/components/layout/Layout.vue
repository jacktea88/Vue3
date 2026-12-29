<template>
    <el-container id="container">
        <!-- 加入一個通用的頭部 -->
        <el-header style="margin:0;padding:0; box-shadow: 5px 5px 10px #c1c1c1;" height="80px">
            <el-container style="background-color:#FFFFFF;margin:0;padding:0;height:80px">
                <div style="margin: auto;margin-left:300px;">
                    <!-- 標題 -->
                    <h1 style="float: left;"> 開發者技術交流論壇</h1>
                    <!-- 搜尋框，只有登入狀態下才展示 -->
                    <div v-if="isLogin" style="margin: auto; margin-left: 60px;  float: left;">
                        <el-input
                            v-model="keyword"
                            style="height: 30px; width: 500px;"
                            placeholder="搜尋感興趣的貼文吧~">
                            <template #prepend>
                                <el-button icon="Search" />
                            </template>
                            <template #append>
                                <el-button v-on:click="toSearch">前往</el-button>
                            </template>
                        </el-input>
                    </div>
                    <!-- 登出按鈕，只有登入狀態下才展示 -->
                    <div v-if="isLogin" style="float: left; margin-left: 40px;">
                        <el-button type="danger" v-on:click="logout">登出</el-button>
                    </div>
                </div>
            </el-container>
        </el-header>
        <el-main style="padding:0; margin-top: 20px">
        <!-- 這裡用來渲染具體的功能模組 -->
        <router-view :key="$route.fullPath"></router-view>
        </el-main>
    </el-container>
</template>

<script>
import store from '../../tools/Store';

export default {
    name: 'Layout',
    data() {
        return {
            // 搜尋關鍵字
            keyword: ""
        }
    },
    computed: {
        // 是否登入
        isLogin() {
            return store.getters.isLogin;
        }
    },
    methods: {
        // 跳轉到搜尋頁面
        toSearch() {
            if (this.keyword) {
                this.$router.push({name:"search", params:{keyword: this.keyword}});
            }
        },
        // 登出操作
        logout() {
            store.commit('clearUserInfo');
            this.$router.push({name: 'login'});
        }
    }
}
</script>

<style scoped>

#container {
    height: 100%;
    width:100%;
    margin: 0px;
    padding: 0px;
}

</style>
