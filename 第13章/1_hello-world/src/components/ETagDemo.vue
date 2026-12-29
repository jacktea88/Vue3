<template>
    <div class="hello">  
      <template v-for="(tag,index) in tags" :key="tag">
        <el-tag :closable="true" @close="closeTag(index)">{{tag}}</el-tag>
        <span style="padding:10px"></span>
      </template>
      <el-input style="width: 90px"
                v-if="show"
                v-model="inputValue"
                @keyup.enter="handleInputConfirm"
                @blur="handleInputConfirm"
                size="small">
      </el-input>
      <el-button size="small" v-else @click="showInput">新建標籤 +</el-button>
    </div>
</template>

<script>
export default {
  name: 'ETagDemo',
  // 組件中的資料
  data() {
    return {
      tags: ["男裝", "女裝", "帽子", "鞋子"],
      show: false,
      inputValue: ""
    }
  },
  // 下面是組件中的方法
  methods: {
    // 關閉某個 tag
    closeTag(index) {
      this.tags.splice(index, 1);
    },
    // 顯示輸入框
    showInput() {
      this.show = true
    },
    // 處理確認輸入操作
    handleInputConfirm() {
      let inputValue = this.inputValue
      if (inputValue) {
        this.tags.push(inputValue)
      }
      this.show = false
      this.inputValue = ''
    }
  }
}
</script>