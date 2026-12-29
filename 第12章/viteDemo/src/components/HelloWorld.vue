<script setup>
import { ref } from 'vue'

defineProps({ msg: String })

const count = ref(0)
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <button type="button" @click="count++">計數為 {{ count }}</button>
    <p>
      編輯
      <code>components/HelloWorld.vue</code> 來測試 HMR
    </p>
  </div>

  <p>
    請參考
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
      >create-vue</a
    >，官方的 Vue + Vite 起始範本
  </p>
  <p>
    在你的 IDE 中安裝
    <a href="https://github.com/johnsoncodehk/volar" target="_blank">Volar</a>
    以獲得更好的開發體驗
  </p>
  <p class="read-the-docs">點擊 Vite 和 Vue 的標誌以了解更多</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
