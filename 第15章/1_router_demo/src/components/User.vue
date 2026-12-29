<!-- <template>
    <h1>姓名：{{$route.params.username}}</h1>
    <h2>id:{{$route.params.id}}</h2>
</template> -->
<!-- <template>
    <h1>使用者中心</h1>
    <h1>姓名：{{$route.params.username}}</h1>
</template> -->
<template>
    <h1>使用者中心</h1>
    <h1>姓名：{{$route.params.username}}</h1>
    <router-view></router-view>
</template>

<script>
export default {
    name: 'User',
    // 路由鉤子方法，當路由參數更新時會呼叫
    beforeRouteUpdate(to, from) {
        console.log(to,from)
        alert(`元件載入，請求資料。路由參數為name:${to.params.username} id:${to.params.id}`)
    }
}
</script>