<template>
  <h1>HelloWorld</h1>
  <p>
    <router-link to="/user/小王/8888">小王</router-link>
    <br/>
    <router-link to="/user/小李/6666">小李</router-link>
  </p>
  <router-view></router-view>
</template>
<script>
export default { name: 'HelloWorld' }
</script>

<!-- 加上 "scoped" 屬性，讓 CSS 僅作用於此元件 -->
<style scoped>
h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>
