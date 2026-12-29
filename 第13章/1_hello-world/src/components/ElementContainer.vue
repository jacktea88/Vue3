<template>
    <div class="hello">
        <div class="sce">
            <el-table :data="tableData">
                <el-table-column prop="name" label="姓名"></el-table-column>
                <el-table-column prop="age" label="年齡"></el-table-column>
                <el-table-column prop="subject" label="科目"></el-table-column>
            </el-table>
        </div>
        <div class="sce">
            <el-menu mode="horizontal">
                <el-menu-item index="1">首頁</el-menu-item>
                <el-sub-menu index="2">
                <template #title>廣場</template>
                <el-menu-item index="2-1">音樂</el-menu-item>
                <el-menu-item index="2-2">影片</el-menu-item>
                <el-menu-item index="2-3">遊戲</el-menu-item>
                <el-sub-menu index="2-4">
                    <template #title>體育</template>
                    <el-menu-item index="2-4-1">籃球</el-menu-item>
                    <el-menu-item index="2-4-2">足球</el-menu-item>
                    <el-menu-item index="2-4-3">排球</el-menu-item>
                </el-sub-menu>
                </el-sub-menu>
                <el-menu-item index="3" :disabled="true">個人中心</el-menu-item>
                <el-menu-item index="4">設定</el-menu-item>
            </el-menu>
        </div>
        <div class="sce">
            <el-tabs type="border-card">
                <el-tab-pane label="頁面1" name="1">頁面1</el-tab-pane>
                <el-tab-pane label="頁面2" name="2">頁面2</el-tab-pane>
                <el-tab-pane label="頁面3" name="3">頁面3</el-tab-pane>
                <el-tab-pane label="頁面4" name="4">頁面4</el-tab-pane>
            </el-tabs>
        </div>
        <div class="sce">
            <div>
                <el-button @click="drawer = true" type="primary">
                    點我打開抽岜
                </el-button>
            </div>
            <el-drawer
            title="抽岜面板的標題"
            v-model="drawer"
            direction="ltr">
            抽岜面板的內容
            </el-drawer>
        </div>
        <div class="sce">
            <el-container>
                <el-header height="80px" style="background-color:gray">Header</el-header>
                <el-container>
                    <el-aside width="200px" style="background-color:red">Aside</el-aside>
                    <el-container>
                    <el-main>
                        <div style="height:300px;background-color:#f1f1f1">內容</div>
                    </el-main>
                    <el-footer height="80px" style="background-color:gray">Footer</el-footer>
                    </el-container>
                </el-container>
            </el-container>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementContainer',
  data() {
    return {
      tableData: [
        {
          name: "小王",
          age: 29,
          subject: "Java",
        },
        {
          name: "小李",
          age: 30,
          subject: "C++",
        },
        {
          name: "小張",
          age: 28,
          subject: "JavaScript",
        },
      ],
      drawer: false
    }
  }
}
</script>