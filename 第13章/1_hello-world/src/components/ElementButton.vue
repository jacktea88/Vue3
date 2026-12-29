<template>
    <div class="hello">
        <div class="sce">
            <el-button>預設按鈕</el-button>
            <el-button size="large">大型按鈕</el-button>
            <el-button size="small">小型按鈕</el-button>
        </div>
        <div class="sce">
            <el-button type="primary">一般按鈕</el-button>
            <el-button type="success">成功按鈕</el-button>
            <el-button type="info">資訊按鈕</el-button>
            <el-button type="warning">警告按鈕</el-button>
            <el-button type="danger">危險按鈕</el-button>
        </div>
        <div class="sce">
            <el-button type="primary" :plain="true">描邊</el-button>
            <el-button type="primary" :round="true">圓角</el-button>
            <el-button type="primary" :circle="true">圓形</el-button>
            <el-button type="primary" :disable="true">禁用</el-button>
            <el-button type="primary" :loading="true">載入</el-button>
        </div>
        <div class="sce">
            <el-button type="primary" icon="Share"></el-button>
            <el-button type="primary" icon="Delete"></el-button>
            <el-button type="primary" icon="Search">圖示在前</el-button>
            <el-button type="primary">圖示在後<el-icon class="el-icon--right"><Upload /></el-icon></el-button>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementButton'
}
</script>
  