<template>
  <!-- 標題輸入模組 -->
  <div id="container">
    <input placeholder="請輸入貼文標題"  class="title" v-model="title"/>
  </div>
  <!-- 摘要輸入模組 -->
  <div id="container">
    <textarea placeholder="請輸入摘要"  class="summary" v-model="summary"/>
  </div>
  <!-- 內容輸入模組 -->
  <div id="container">
      <Toolbar
        :editor="editorRef"
        :defaultConfig="toolbarConfig"
        :mode="mode"
        style="border-bottom: 1px solid #ccc;width: 800px;"
      />
      <Editor
        :defaultConfig="editorConfig"
        :mode="mode"
        v-model="valueHtml"
        style="height: 400px; width: 800px; overflow-y: hidden"
        @onCreated="handleCreated"
      />
  </div>
  <!-- 發佈按鈕 -->
  <div id="container">
    <div class="button" v-on:click="publish">發佈貼文</div>
  </div>
</template>
  
<script>
import '@wangeditor/editor/dist/css/style.css';
import { onBeforeUnmount, ref, shallowRef, getCurrentInstance} from 'vue';
import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
import store from '../../tools/Store';
import networkPath from '../../tools/Network';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

export default {
    components: { Editor, Toolbar },
    props: {
      category_id: String
    },
    setup(props) {
      // 目前實例
      const instance = getCurrentInstance();
      // 路由實例
      const router = useRouter();
      // 編輯器實例
      const editorRef = shallowRef();
      // 內容 HTML 文字
      const valueHtml = ref('');
      // 標題文字
      const title = ref('')
      // 摘要文字
      const summary = ref('')
      // 過濾編輯器不需要的功能
      const toolbarConfig = {
        excludeKeys: [
        'group-video',
        'group-image',
        'fullScreen'
      ]};
      const editorConfig = { placeholder: '請輸入內容...' };
  
      // 元件銷毀時，也及時銷毀編輯器
      onBeforeUnmount(() => {
        const editor = editorRef.value;
        if (editor == null) return;
        editor.destroy();
      });
  
      // 編輯器回呼函式
      const handleCreated = (editor) => {
        console.log('created', editor);
        editorRef.value = editor; // 記錄 editor 實例
      };

      const publish = () => {
        // 整體建立貼文所需要的參數
        let content = valueHtml.value;
        let t = title.value;
        let s = summary.value;
        let author_id = store.state.id;
        let category_id = props.category_id;
        // 進行參數是否為空檢查
        if (!content) {
          ElMessage({
            message: '請先編寫貼文內容',
            type: 'error',
          });
          return;
        }
        if (!t) {
          ElMessage({
            message: '必須設定貼文標題',
            type: 'error',
          });
          return;
        }
        if (!s) {
          ElMessage({
            message: '必須設定貼文摘要內容',
            type: 'error',
          });
          return;
        }
        if (!author_id) {
          ElMessage({
            message: '請先登入再發佈貼文',
            type: 'error',
          });
          return;
        }
        if (!category_id) {
          ElMessage({
            message: '發佈貼文必須選擇分類模組',
            type: 'error',
          });
          return;
        }
        // 進行貼文發佈
        instance?.appContext.app.axios.post(networkPath.createPost, {
            title: t,
            summary: s,
            category_id: category_id,
            content: content,
            author_id: author_id
        }).then(()=>{
            ElMessage({
                message: '發佈成功，即將跳轉到首頁~',
                type: 'success',
            });
            // 3 秒後自動跳轉到首頁
            setTimeout(()=>{
              router.push({name:"home"})
            }, 3000);
        }).catch((error)=>{
            ElMessage.error(error.response.data.msg)
        })
        
      };
      // 組合式 API
      return {
        editorRef,
        mode: 'default',
        title,
        summary,
        valueHtml,
        toolbarConfig,
        editorConfig,
        handleCreated,
        publish
      };
    }
  };
</script>
  

<style scoped>

#container {
    margin: 0 auto;
    width: 800px;
    background-color: white;
    box-shadow: 5px 5px 10px #c1c1c1;
    border-radius: 5px;
    overflow:hidden;
    position: relative;
    margin-bottom: 20px;
}

.title {
  border: transparent;
  width: 80%;
  height: 50px;
  font-size: 30px;
  max-lines: 1;
  margin: 20px;
  outline: none;
}

.summary {
  border: transparent;
  width: 100%;
  height: 50px;
  font-size: 18px;
  max-lines: 1;
  margin: 20px;
  outline: none;
}

.button {
  width: 100%;
  height: 60px;
  font-size: 25px;
  line-height: 60px;
  text-align: center;
  background-color: cornflowerblue;
  color: white;
}

</style>