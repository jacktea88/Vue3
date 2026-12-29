<!-- <template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
</template> -->
<!-- <template>
  <h1>HelloWorld</h1>
  <p>
    <el-button type="primary" @click="toUser">使用者中心</el-button>
  </p>
  <router-view></router-view>
</template> -->
<template>
  <el-container>
    <el-header height="80px">
      <router-view name="topBar"></router-view>
    </el-header>
    <el-main>
      <router-view name="main"></router-view>
    </el-main>
    <router-view></router-view>
  </el-container>
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue';

export default {
  name: 'App',
  methods: {
    toUser() {
      // this.$router.push({
      //   path:"/user/小王"
      // })
      this.$router.push({
        name: 'user',
        params: {
          username:'小王'
        }
      })
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
