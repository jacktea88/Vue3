<template>
  <Weather/>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue';
import Weather from './components/Weather.vue'

export default {
  name: 'App',
  components: {
    HelloWorld,
    Weather
  },
  // mounted() {
  //   const instance =this.axios.create({
  //     baseURL: '/myApi',
  //     timeout: 1000,
  //     headers: {'X-Custom-Header': 'custom'}
  //   });
  //   let i = instance.interceptors.request.use((config)=>{
  //       alert("請求將要開始")
  //       return config
  //   },(error)=>{
  //       alert("請求出現錯誤")
  //       return Promise.reject(error)
  //   })
  //   let city = "上海"
  //   city = encodeURI(city)
  //   let api = `/simpleWeather/query?city=${city}&key=cffe158caf3fe63aa2959767a503xxxx`
  //   instance.get(api).then((response)=>{
  //       console.log(response)
  //   })
  //   instance.interceptors.request.eject(i)
  // }
}
</script>

<style>

</style>
