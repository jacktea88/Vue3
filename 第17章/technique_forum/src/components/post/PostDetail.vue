<template>
    <!-- 顯示目前的子模組名稱 -->
    <div class="category">
        目前模組：{{ post?.category.label ?? "" }}
    </div>
    <!-- 內容部分 -->
    <div id="container">
        <!-- 貼文標題 -->
         <div class="title">
            {{ post?.title }}
         </div>
         <!-- 作者、發佈時間等 -->
         <div>
            <span class="tag">作者：{{ post?.author.nickname }}</span>
            <span class="tag">發佈時間：{{ post?.publish_time }}</span>
            <span class="tag delete" v-if="post?.author.id == userId" v-on:click="deletePost">刪除貼文</span>
         </div>
         <!-- 摘要部分 -->
         <div class="summary">
            <div class="summary_title">摘要</div>
            <div class="summary_content">{{ post?.summary }}</div>
         </div>
         <!-- 貼文內容 -->
         <div v-html="post?.content" class="content editor-content-view"></div>
    </div>
    <!-- 留言部分 -->
    <div id="container">
        <!-- 標題 -->
         <div class="comment_title">
            <span>使用者留言</span>
            <span style="margin-left: 10px; font-size: 12px; padding: 10px; font-weight: bold; background-color: antiquewhite; border-radius: 10px;" v-on:click="publicComment">發佈留言</span>
         </div>
         <div v-for="(item, index) in comments" :key="index" v-on:click="publishReply(index)">
            <div class="comment_icon">
                {{ item.author.nickname[0] }}
            </div>
            <div class="comment_container">
                <div v-if="item.reply" class="reply">
                    回覆{{ item.reply?.nickname }}:
                </div>
                <div class="comment_content">
                    {{ item.author.nickname }}說: {{ item.content }}
                </div>
                <div class="comment_tags">
                    <span>
                        發佈時間: {{ item.publish_time }}
                    </span>
                    <span v-if="item.author.id == userId" style="color: red;" v-on:click="deleteComment(item.id)">
                        刪除
                    </span>
                </div>
            </div>
        </div>
        <div v-if="hasMoreComments" class="comment_more" v-on:click="loadComment">
            點擊載入更多
         </div>
    </div>
    <!-- 發佈留言的對話框 -->
    <el-dialog v-model="conmentPannelOpen" title="發佈留言">
        <div style="margin-bottom: 30px; font-size: 22px;" v-if="replyTo">回覆：{{ replyTo.nickname }}</div>
        <div>
            <el-input
                v-model="commentText"
                :rows="4"
                type="textarea"
                placeholder="請輸入留言"
            />
        </div>
        <div style="margin-top: 30px;">
            <el-button size="large" type="primary" :disabled="canPublishComment" v-on:click="toPublishComment">留言</el-button>
        </div>
    </el-dialog>
</template>

<script>

import networkPath from '../../tools/Network';
import { ElMessage, ElMessageBox } from 'element-plus';
import store from '../../tools/Store';

export default {
    name: 'PostDetail',
    props: {
        id: String // 目前貼文的 id，由路由傳遞過來
    },
    data() {
        return {
            // 貼文資料
            post: null,
            // 目前登入的使用者 id，如果未登入，為 NaN
            userId: store.state.id,
            // 留言列表的資料
            comments: [],
            // 標記是否還有更多留言
            hasMoreComments: true,
            // 是否展示發佈留言的視窗
            conmentPannelOpen: false,
            // 回覆的使用者，如果沒有回覆的使用者，則為 null
            replyTo: null,
            // 綁定到輸入框的留言內容
            commentText: ""
        }
    },
    computed: {
        // 計算屬性，標記發佈留言對話框中的發佈按鈕是否可用
        canPublishComment() {
            return this.commentText.length <= 0
        }
    },
    // 元件掛載時，請求貼文詳情資料和留言資料
    mounted() {
        // 請求貼文資料
        this.loadData();
        // 請求留言資料
        this.loadComment();
    },
    methods: {
        // 載入貼文資料
        loadData() {
            this.axios.get(networkPath.detail + `?id=${this.id}`).then((response)=>{
                this.post = response.data.content;
            }).catch((error)=>{
                ElMessage.error(error.response.msg);
            });
        },
        // 載入留言資料
        loadComment() {
            this.axios.get(networkPath.comments + `?post_id=${this.id}&offset=${this.comments.length}&limit=5`).then((response)=>{
                // 賦值留言資料
                this.comments.push(...response.data.content);
                // 對應修改是否有更多留言資料的變數
                this.hasMoreComments = response.data.content.length == 5;
            }).catch((error)=>{
                ElMessage.error(error.response.msg);
            })
        },
        // 刪除貼文的方法
        deletePost() {
            // 彈出訊息框，刪除操作需要使用者二次確認
            ElMessageBox.confirm(`確認刪除目前貼文？刪除後將不可恢復！`).then(() => {
                this.axios.delete(networkPath.deletePost,{
                    data: {
                        id: this.id
                    }
                }).then(()=>{
                    ElMessage.success('刪除成功');
                    // 3 秒後自動跳轉到首頁
                    setTimeout(()=>{
                        this.$router.push({name:"home"})
                    }, 3000);
                }).catch((error)=>{
                    ElMessage.error(error.response.msg);
                });
            }).catch(()=>{
                console.log("取消刪除");
            });
        },
        // 刪除留言
        deleteComment(id) {
            // 彈出訊息框，刪除操作需要使用者二次確認
            ElMessageBox.confirm(`確認刪除目前留言？刪除後將不可恢復！`).then(() => {
                this.axios.delete(networkPath.deleteComment,{
                    data: {
                        id: id
                    }
                }).then(()=>{
                    ElMessage.success('刪除成功');
                    // 3 秒後自動重新整理留言區
                    setTimeout(()=>{
                        this.comments = [];
                        this.loadComment();
                    }, 3000);
                }).catch((error)=>{
                    ElMessage.error(error.response.msg);
                });
            }).catch(()=>{
                console.log("取消刪除");
            });
        },
        // 發佈留言
        publicComment() {
            this.replyTo = null;
            this.conmentPannelOpen = true;
        },
        // 發佈回覆
        publishReply(index) {
            this.replyTo = this.comments[index].author;
            this.conmentPannelOpen = true;
        },
        // 呼叫發佈方法
        toPublishComment() {
            var params = {
                post_id: this.id,
                content: this.commentText,
                author_id: this.userId
            }
            if (this.replyTo) {
                params.reply_to = this.replyTo.id;
            }
            this.axios.post(networkPath.createComment, params).then(()=>{
                ElMessage.success('留言成功');
                setTimeout(()=>{
                    this.comments = [];
                    this.loadComment();
                    this.conmentPannelOpen = false;
                    this.commentText = "";
                }, 3000);
            }).catch((error)=>{
                ElMessage.error(error.response.msg);
            });
        }
    }
}
</script>

<!-- 區域 CSS 樣式，只在 PostDetail 元件內生效 -->
<style scoped>

#container {
    margin-left: 80px;
    margin-top: 10px;
    width: 950px;
    background-color: white;
    box-shadow: 5px 5px 10px #c1c1c1;
    border-radius: 5px;
    overflow:hidden;
    position: relative;
}
.category {
    color: #777777;
    margin-left: 80px;
}

.title {
    font-size: 40px;
    margin-left: 15px;
    margin-top: 15px;
    margin-right: 15px;
}

.tag {
    margin-left: 20px;
    color: #777777;
}

.delete {
    color: red;
}

.summary {
    background-color: #EEF1FE;
    border-radius: 10px;
    margin: 10px;
    margin-top: 40px;
    padding: 20px;
}

.summary_title {
    font-weight: bold;
}

.summary_content {
    margin-top: 20px;
    color:#333333;
}

.content {
    margin: 20px;
}

.comment_title {
    font-size: 20px;
    margin-left: 15px;
    margin-top: 15px;
    margin-right: 15px;
}

.comment_icon {
    width: 50px;
    height: 50px;
    display: inline-block;
    background-color: #c1c1c1;
    border-radius: 5px;
    margin: 15px;
    text-align: center;
    font-size: 30px;
    line-height: 50px;
    font-weight: bold;
    vertical-align: top;
}

.reply {
  font-size: 14px;
  color: #777777;  
}

.comment_container {
    display: inline-block;
    margin-right: 20px;
    margin-top: 15px;
    vertical-align: top;
}

.comment_content {
    font-size: 18px;
}

.comment_tags {
    margin-top: 5px;
    font-size: 14px;
    color: #c1c1c1;
}

.comment_more {
    text-align: center;
    font-size: 18px;
    margin: 10px;
    padding-top: 20px;
    border-top: #f1f1f1 1px solid;
    margin-bottom: 50px;
}

</style>
<!-- 全域 CSS 樣式，用來渲染富文字樣式 -->
<style>

.editor-content-view {
  padding: 0 10px;
  margin-top: 20px;
  overflow-x: auto;
}

.editor-content-view p,
.editor-content-view li {
  white-space: pre-wrap; /* 保留空格 */
}

.editor-content-view blockquote {
  border-left: 8px solid #d0e5f2;
  padding: 10px 10px;
  margin: 10px 0;
  background-color: #f1f1f1;
}

.editor-content-view code {
  font-family: monospace;
  background-color: #eee;
  padding: 3px;
  border-radius: 3px;
}
.editor-content-view pre>code {
  display: block;
  padding: 10px;
}

.editor-content-view table {
  border-collapse: collapse;
}
.editor-content-view td,
.editor-content-view th {
  border: 1px solid #ccc;
  min-width: 50px;
  height: 20px;
}
.editor-content-view th {
  background-color: #f1f1f1;
}

.editor-content-view ul,
.editor-content-view ol {
  padding-left: 20px;
}

.editor-content-view input[type="checkbox"] {
  margin-right: 5px;
}

</style>
