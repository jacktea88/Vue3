<template>
    <div class="hello">
        <div class="sce">
            <el-time-picker
                :is-range="true"
                v-model="time"
                range-separator="~"
                :arrow-control="true"
                start-placeholder="開始時間"
                end-placeholder="結束時間"
            >
            </el-time-picker>
            </div>
            <div class="sce">
            <el-date-picker
                v-model="date"
                type="daterange"
                range-separator="至"
                start-placeholder="開始日期"
                end-placeholder="結束日期"
                >
            </el-date-picker>
            </div>
            <div class="sce">
            <el-color-picker :show-alpha="true" v-model="color"></el-color-picker>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementPicker',
  data() {
    return {
      time: "",
      date: "",
      color: ""
    }
  }
}
</script>