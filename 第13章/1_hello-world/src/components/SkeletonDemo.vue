<template>
    <div class="hello">
      <el-skeleton :rows="1" :animated="true" :loading="loading">
        <h1>這裡是真實的頁面元素</h1>
        <p>{{message}}</p>
        </el-skeleton>
    </div>
</template>

<script>
export default {
  name: 'SkeletonDemo',
  data() {
    return {
      loading: true,
      message: undefined // 模擬請求到的資料
    }
  },
  mounted() {
    setTimeout(this.getData, 3000); // 延遲 3 秒後執行 getData 方法
  },
  methods: {
    getData() {
      this.message = "這裡是請求到的資料"
      // 解除 loading 狀態
      this.loading = false
    }
  }
}
</script>
