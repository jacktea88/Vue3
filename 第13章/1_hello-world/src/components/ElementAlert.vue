<template>
    <div class="hello">
        <div class="sce">
            <el-alert title="成功提示的文案" type="success"> </el-alert>
            <br />
            <el-alert title="訊息提示的文案" type="info"> </el-alert>
            <br />
            <el-alert title="警告提示的文案" type="warning"> </el-alert>
            <br />
            <el-alert title="錯誤提示的文案" type="error"> </el-alert>
        </div>

        <div class="sce">
            <el-button @click="popTip">彈出訊息提示</el-button>
            </div>
            <div class="sce">
            <el-button @click="popAlert">彈出訊息提示</el-button>
            </div>
            <div class="sce">
            <el-button @click="notify">彈出訊息通知</el-button>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementAlert',
  methods: {
    // 彈出訊息提示
    popTip() {
      this.$message({
        message: "提示內容",
        type: "warning",
      });
    },
    popAlert() {
      this.$msgbox({
        title: "提示",
        message: "詳細的提示內容",
        type: "warning",
        showCancelButton: true,
        showConfirmButton: true,
        showInput: true,
      });
    },
    notify() {
      this.$notify({
        title: "通知標題",
        message: "通知內容",
        type: "success",
        duration: 3000,
        position: "top-right",
      });
    }
  }
}
</script>