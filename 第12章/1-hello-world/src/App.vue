<!-- 元件的 HTML 範本部分 -->
<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="歡迎使用 Vue.js + JavaScript 應用程式"/>
</template>

<!-- 元件 JS 邏輯部分 -->
<script>
import HelloWorld from './components/HelloWorld.vue';

// 定義並匯出 App 根元件
export default {
  name: 'App',
  components: {
    HelloWorld
  }
}
</script>

<!-- 下面是 CSS 樣式程式碼 -->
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
