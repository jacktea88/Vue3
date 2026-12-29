<template>
    <div class="hello">
        <div class="sce">
            <el-empty description="設定空態圖的描述文案" :image-size="400"></el-empty>
        </div>         
        <div class="sce">
            <el-empty>
                <!-- image 具名插槽用來取代預設的圖片部分 -->
                <template v-slot:image>
                <div>這裡是自訂圖片位置</div>
                </template>
                <!-- description 具名插槽用來取代預設的描述部分 -->
                <template v-slot:description>
                <h3>自訂描述內容</h3>
                </template>
                <!-- 預設的插槽用來在空態圖的尾部追加內容 -->
                <el-button>看看其他內容</el-button>
            </el-empty>
        </div>
        <div class="sce">
            <el-skeleton :rows="10" :animated="true"></el-skeleton>
        </div>
        <div class="sce">
            <el-skeleton :animated="true">
                <template #template>
                <!-- 定義標題骨架 -->
                <el-skeleton-item variant="h1" style="width: 100px; height: 30px; padding:0"/>
                <!-- 定義圖片骨架 -->
                <el-skeleton-item variant="image" style="width: 240px; height: 240px; padding:0" />
                <!-- 定義段落骨架 -->
                <el-skeleton-item variant="p" style="width: 30%; padding:0; margin-top:20px"/>
                <el-skeleton-item variant="p" style="width: 90%; padding:0"/>
                <el-skeleton-item variant="p" style="width: 90%; padding:0"/>
                </template>
            </el-skeleton>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementEmpty'
}
</script>