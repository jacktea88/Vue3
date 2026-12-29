<template>
    <div class="hello">
        <div class="sce">
            <el-tag>一般標籤</el-tag>
            <el-tag :hit="true">描邊標籤</el-tag>
            <el-tag color="purple">紫色背景標籤</el-tag>
        </div>
        <div class="sce">
            <el-check-tag :checked="true">足球</el-check-tag>
            <el-check-tag :checked="false">篮球</el-check-tag>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementTag'
}
</script>