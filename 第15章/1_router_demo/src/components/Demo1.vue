<template>
    <h1>範例頁面1</h1>
    <el-button type="primary" @click="click">跳轉 Demo2</el-button>
  </template>
<script>
import Demo2 from './Demo2.vue'
export default {
  name: 'Demo1',
  beforeRouteEnter(to, from, next) {
    console.log(to, from, "前置守衛")
    next((w) => {
        console.log(w) // w 為目前元件實例
    })
	return true
  },
  beforeRouteUpdate(to, from) {
    console.log(to, from, "路由參數有更新時的守衛")
  },
  beforeRouteLeave(to, from) {
    console.log(to, from, "離開頁面")
  },
  created() {
    this.$router.addRoute({
      path: "/demo2",
      component: Demo2,
    })
  },
  methods: {
    click() {
      this.$router.push("/demo2");
    }
  }
}
</script>