<template>
    <h1>計數器2:{{this.$store.state.helloWorld2.count2 }}</h1>
    <button @click="increment">增加</button>
  </template>
  
<script>
  
  export default {
    name: 'HelloWorld2',
    methods: {
      increment() {
        this.$store.commit('helloWorld2/increment2', {n:2})
      }
    }
  }
</script>