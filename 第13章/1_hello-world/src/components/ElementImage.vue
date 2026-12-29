<template>
    <div class="hello">
        <div class="sce">
            <el-image style="width:500px" src="http://huishao.cc/img/head-img.png"></el-image>
        </div>
        <div class="sce">
            <el-image style="width:500px" src="http://huishao.cc/img/head-img.png">
                <template #placeholder>
                <h1>載入中...</h1>
                </template>
                <template #error>
                <h1>載入失敗</h1>
                </template>
            </el-image>
        </div>
        <div class="sce">
            <!-- 使用文字類型的頭像 -->
            <el-avatar style="margin:20px">使用者</el-avatar>
            <!-- 使用圖示類型的頭像 -->
            <el-avatar style="margin:20px" icon="User"></el-avatar>
            <!-- 使用圖片類型的頭像 -->
            <el-avatar style="margin:20px" :size="100" src="http://huishao.cc/img/avatar.jpg"></el-avatar>
            <el-avatar style="margin:20px" src="http://huishao.cc/img/avatar.jpg"></el-avatar>
            <el-avatar style="margin:20px" shape="square"  src="http://huishao.cc/img/avatar.jpg"></el-avatar>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementImage'
}
</script>