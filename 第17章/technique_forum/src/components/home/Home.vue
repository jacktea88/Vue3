<template>
    <div id="container">
        <!-- 頂部的子模組導覽部分 -->
        <el-menu mode="horizontal" @select="selectedItem" default-active="0">
            <el-menu-item v-for="(item, index) in categoryData" :index="`${index}`" :key="index">{{item.label}}</el-menu-item>
        </el-menu>
        <!-- 貼文列表部分 -->
        <div>
            <!-- 透過 for 迴圈來建立列表 -->
            <div class="post" v-for="(post, index) in posts" :key="`${index}`" v-on:click="goDetail(index)">
                <span class="avatar">
                    {{ post.author.nickname.charAt(0) }}
                </span>
                <span class="content">
                    <div class="title">
                        {{ post.title }}
                    </div>
                    <div class="summary">
                        {{ post.summary }}
                    </div>
                    <div class="time">
                        發佈時間：{{ post.publish_time }}
                    </div>
                </span>
                <div class="line"></div>
            </div>
            <!-- 分頁時載入更多按鈕 -->
            <div class="more" v-on:click="loadMore">{{ bottomViewText }}</div>
        </div>
    </div>
    <div class="publish">
        <el-button type="primary" style="width: 50px; height: 50px; font-size: 30px;" icon="Edit" circle v-on:click="publishPost" />
    </div>
</template>

<script>
import networkPath from '../../tools/Network';
import { ElMessage } from 'element-plus';
import { ElMessageBox } from 'element-plus'

export default {
    name: 'Home',
    data() {
        return {
            // 子模組類別資料
            categoryData: [],
            // 貼文列表資料
            posts: [],
            // 目前選中的子模組 id
            selectedCategoryId: 0,
            // 標記是否有更多資料可以載入
            hasMore: true,
            // 底部載入更多資料按鈕的文案
            bottomViewText: "點擊載入更多"
        }
    },
    // 生命週期方法，元件掛載時請求分類資料
    mounted() {
        this.loadDataCategories()
    },
    methods: {
        // 請求全部子模組資料
        loadDataCategories() {
            this.axios.get(networkPath.categories).then((response)=>{
                // 賦值分類資料，響應式的變數會自動更新頁面
                this.categoryData =  response.data.content;
                // 設定目前選中的子模組
                this.selectedCategoryId = this.categoryData[0].id;
                // 載入對應子模組的貼文資料
                this.loadPosts();
            }).catch(()=>{
                ElMessage.error("網路失敗，請稍後重新整理頁面")
            })
        },
        // 載入貼文資料
        loadPosts() {
            // 請求貼文資料
            this.axios.get(networkPath.posts + `?category_id=${this.selectedCategoryId}&offset=0&limit=5`).then((response)=>{
                // 賦值貼文列表變數，響應式的更新頁面
                this.posts =  response.data.content;
                // 處理是否可以載入更多資料的邏輯
                if (response.data.content.length < 5) {
                    this.bottomViewText = "到底啦~"
                    this.hasMore = false
                } else {
                    this.bottomViewText = "點擊載入更多"
                    this.hasMore = true
                }
            }).catch(()=>{
                ElMessage.error("網路失敗，請稍後重新整理頁面")
            })
        },
        // 載入更多資料
        loadMore() {
            if (!this.hasMore) {
                return;
            }
            this.axios.get(networkPath.posts + `?category_id=${this.selectedCategoryId}&offset=${this.posts.length}&limit=5`).then((response)=>{
                // 將新請求到的資料追加到目前列表的末尾
                this.posts.push(...response.data.content);
                console.log(this.posts);
                if (response.data.content.length < 5) {
                    this.bottomViewText = "到底啦~"
                    this.hasMore = false
                } else {
                    this.bottomViewText = "點擊載入更多"
                    this.hasMore = true
                }
            }).catch(()=>{
                ElMessage.error("網路失敗，請稍後重新整理頁面")
            })
        },
        // 選中某個子模組呼叫的方法
        selectedItem(index) {
            this.selectedCategoryId = this.categoryData[index].id;
            console.log(this.selectedCategoryId);
            this.loadPosts();
        },
        // 發佈貼文
        publishPost() {
            ElMessageBox.confirm(`確認在目前模組下發佈新的貼文？`).then(() => {
                // 跳轉到貼文發佈頁面
                this.$router.push({name:"publish", params:{category_id: this.selectedCategoryId}})
            }).catch(()=>{
                console.log("取消發佈");
            });
        },
        // 跳轉詳情
        goDetail(index) {
            let postId = this.posts[index].id;
            this.$router.push({name:'detail', params:{id: postId}});
        }
    }
}
</script>

<style scoped>
/* 容器的樣式 */
#container {
    margin: 0 auto;
    width: 950px;
    background-color: white;
    box-shadow: 5px 5px 10px #c1c1c1;
    border-radius: 5px;
    overflow:hidden;
    position: relative;
}
/* 貼文項的樣式 */
.post {
    height: 130px;
    background-color: white;
    position: relative;
}
/* 頭像樣式 */
.avatar {
    margin-top: 15px;
    margin-left: 15px;
    width: 50px;
    height: 50px;
    background-color:azure;
    color: black;
    font-size: 30px;
    font-weight: bold;
    display:inline-block;
    text-align: center;
    line-height: 50px;
    border-radius: 10px;
    position: absolute;
}
/* 內容部分樣式 */
.content {
    margin-top: 0px;
    padding: 0px;
    display:inline-block;
    margin-left: 80px;
    margin-right: 80px;
    position: absolute;
}
/* 標題樣式 */
.title {
    margin-top: 10px;
    width: 100%;
    font-weight: bold;
    color: #444444;
    font-size: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
}
/* 摘要樣式 */
.summary {
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    margin-top: 5px;
    font-size: 15px;
    line-height: 25px;
    color: #777777;
}
/* 時間模組樣式 */
.time {
    font-size: 14px;
    margin-top: 5px;
    color: #a1a1a1;
}
/* 分隔線樣式 */
.line {
    background-color: #e1e1e1;
    width: 100%;
    height: 1px;
    position:absolute; 
    bottom:0;
}
/* 載入更多按鈕的樣式 */
.more {
    height: 50px;
    line-height: 50px;
    text-align: center;

}
/* 發佈按鈕樣式 */
.publish {
    position: fixed;
    right: 100px;
    top: 110px;
}

</style>
