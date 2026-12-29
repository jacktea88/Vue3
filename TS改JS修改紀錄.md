# 修改紀錄（第7～17章）

## 通用規則

本次對 `d:\Vue3` 下第7～17章的所有範例做了兩類處理：

1. 簡體中文改為繁體中文（臺灣用語）。範圍包含註解、畫面文字、字串與說明文件。程式識別字（變數、函式、元件名稱）維持英文原樣。
2. TypeScript 改為 JavaScript（僅限第12～17章的 Vue CLI / Vite 專案）。

### 臺灣用語對照

| 簡體 | 繁體 | 簡體 | 繁體 |
| --- | --- | --- | --- |
| 组件 | 元件 | 数据 | 資料 |
| 对象 | 物件 | 用户 | 使用者 |
| 加载 | 載入 | 设置 | 設定 |
| 调用 | 呼叫 | 监听 | 偵聽 |
| 帖子 | 貼文 | 评论 | 留言 |
| 账号 | 帳號 | 昵称 | 暱稱 |
| 登录 / 退出 | 登入 / 登出 | 发布 | 發佈 |
| 删除 | 刪除 | 搜索 | 搜尋 |
| 网络 | 網路 | 接口 | 介面 |
| 模块 | 模組 | 首页 | 首頁 |

### TypeScript 改 JavaScript 的共通做法

| 項目 | 處理方式 | 原因 |
| --- | --- | --- |
| `<script lang="ts">` | 改為 `<script>` | 不再使用 TypeScript |
| `class` 元件與 `@Options` | 改為 `export default { name, props, data(), computed, methods, mounted }` | 去除 `vue-class-component` 與裝飾器語法 |
| 型別標註、`interface`、`as any` | 移除 | JavaScript 不支援型別語法 |
| `main.ts` | 改名為 `main.js` | 與 JavaScript 專案一致 |
| `tsconfig.json`、`shims-vue.d.ts` | 刪除 | 只有 TypeScript 編譯需要 |
| `package.json` | 移除 `typescript`、`vue-class-component`、`@vue/cli-plugin-typescript`、`@typescript-eslint/*`、`@vue/eslint-config-typescript` | 對應的程式碼已不存在 |
| `.eslintrc.js` | 移除 `'@vue/typescript/recommended'` 與 TypeScript parser 設定 | 避免 ESLint 套用不存在的 TypeScript 規則 |
| `public/index.html`、`index.html` | `lang` 改為 `zh-Hant`，noscript 提示與註解改為繁體 | 語系與用語一致 |
| `README.md` | 改為繁體標準範本（專案設定、編譯並熱重載、編譯並壓縮、檢查並修正檔案、自訂設定） | 說明文件改為繁體 |

> 第7～11章是以 CDN 載入 Vue 的單頁 HTML 範例，不含 TypeScript，只做簡體轉繁體。

---

## 第7章

只做簡體轉繁體。內容為註解、畫面文字、按鈕與提示字串。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| 第7章/1.event.html | 註解與畫面文字轉繁體 | 統一為繁體 |
| 第7章/2.eventType.html | 同上 | 同上 |
| 第7章/3.ball.html | 同上 | 同上 |
| 第7章/4.game.html | 同上 | 同上 |

## 第8章

只做簡體轉繁體。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| 第8章/1.application.html | 註解與畫面文字轉繁體 | 統一為繁體 |
| 第8章/2.component.html | 同上 | 同上 |
| 第8章/3.slot.html | 同上 | 同上 |
| 第8章/4.dynamic.html | 同上 | 同上 |
| 第8章/5.switch.html | 同上 | 同上 |

## 第9章

只做簡體轉繁體。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| 第9章/1.life.html | 註解與畫面文字轉繁體 | 統一為繁體 |
| 第9章/2.app.html | 同上 | 同上 |
| 第9章/3.com.html | 同上 | 同上 |
| 第9章/4.props.html | 同上 | 同上 |
| 第9章/5.provide.html | 同上 | 同上 |
| 第9章/6.mixin.html | 同上 | 同上 |
| 第9章/7.directive.html | 同上 | 同上 |
| 第9章/8.teleport.html | 同上 | 同上 |

## 第10章

只做簡體轉繁體。內容為響應式相關範例的註解與畫面文字。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| 第10章/1.react.html | 註解與畫面文字轉繁體 | 統一為繁體 |
| 第10章/2.reactObj.html | 同上 | 同上 |
| 第10章/3.computed.html | 同上 | 同上 |
| 第10章/4.effect.html | 同上 | 同上 |
| 第10章/5.watch.html | 同上 | 同上 |
| 第10章/6.setup.html | 同上 | 同上 |
| 第10章/7.normal.html | 同上 | 同上 |
| 第10章/8.combination.html | 同上 | 同上 |

## 第11章

只做簡體轉繁體。內容為動畫與過渡範例的註解與畫面文字。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| 第11章/1.transition.html | 註解與畫面文字轉繁體 | 統一為繁體 |
| 第11章/2.keyframes.html | 同上 | 同上 |
| 第11章/3.jsAnimation.html | 同上 | 同上 |
| 第11章/4.vueTransition.html | 同上 | 同上 |
| 第11章/5.observer.html | 同上 | 同上 |
| 第11章/6.vueMTransition.html | 同上 | 同上 |
| 第11章/7.listAnimation.html | 同上 | 同上 |
| 第11章/8.demo.html | 同上 | 同上 |

---

## 第12章

包含三個專案：`1-hello-world`、`1-hello-world-u`（Vue CLI）與 `viteDemo`（Vite）。

### 1-hello-world

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| src/main.ts | 改名為 src/main.js，移除型別 | TypeScript 改 JavaScript |
| src/shims-vue.d.ts | 刪除 | 型別宣告檔，已不需要 |
| tsconfig.json | 刪除 | 已不使用 TypeScript |
| src/App.vue、src/components/HelloWorld.vue | `lang="ts"` 改為 JavaScript，class 元件改為物件寫法，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| package.json | 移除 TypeScript 相關依賴 | 對應程式碼已刪除 |
| .eslintrc.js | 移除 TypeScript 設定 | 避免套用不存在的規則 |
| public/index.html、README.md | 轉繁體，`lang="zh-Hant"` | 簡轉繁 |

### 1-hello-world-u

改動與 1-hello-world 相同：`main.ts` 改為 `main.js`，刪除 `shims-vue.d.ts` 與 `tsconfig.json`，`App.vue`、`HelloWorld.vue` 改寫，`package.json`、`public/index.html`、`README.md` 同步調整。此專案沒有 `.eslintrc.js` 需要修改。

### viteDemo

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| src/main.ts | 改名為 src/main.js | TypeScript 改 JavaScript |
| vite.config.ts | 改名為 vite.config.js | 設定檔改為 JavaScript |
| tsconfig.json、tsconfig.node.json、src/vite-env.d.ts | 刪除 | 型別設定與型別宣告檔，已不需要 |
| index.html | 入口改為 `/src/main.js`，`lang="zh-Hant"` | 配合改名與語系 |
| src/App.vue、src/components/HelloWorld.vue | `<script setup lang="ts">` 改為 JavaScript，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| package.json | `build` 由 `vue-tsc && vite build` 改為 `vite build`，移除 `typescript`、`vue-tsc` | 沒有 TypeScript 就不需要型別檢查 |
| README.md | 轉繁體 | 簡轉繁 |
| .vscode/extensions.json | 推薦清單移除 `Vue.vscode-typescript-vue-plugin`，只保留 `Vue.volar` | 已無 TypeScript 相關擴充需求 |

---

## 第13章

包含 `1.element.html` 與兩個 Vue CLI 專案。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| 1.element.html | 註解與畫面文字轉繁體 | 簡轉繁 |
| 1_hello-world/src/main.ts | 改名為 main.js | TypeScript 改 JavaScript |
| 1_hello-world/src/shims-vue.d.ts、tsconfig.json | 刪除 | 已不需要 |
| 1_hello-world/src/App.vue | 改寫為物件式元件，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| 1_hello-world/src/components/ElementAlert、ElementButton、ElementContainer、ElementEmpty、ElementForm、ElementImage、ElementPicker、ElementSlider、ElementSwitch、ElementTag、ETagDemo、HelloWorld、SkeletonDemo（.vue） | 移除 `lang="ts"`，型別標註去除，Element Plus 範例文字轉繁體 | 同上 |
| 1_hello-world/package.json、.eslintrc.js | 移除 TypeScript 依賴與設定 | 同上 |
| 1_hello-world/public/index.html、README.md | 轉繁體 | 簡轉繁 |
| 2_office_demo/src/main.ts | 改名為 main.js | TypeScript 改 JavaScript |
| 2_office_demo/src/shims-vue.d.ts、tsconfig.json | 刪除 | 已不需要 |
| 2_office_demo/src/App.vue、src/components/HelloWorld.vue | 改寫為 JavaScript，文字轉繁體 | 同上 |
| 2_office_demo/package.json、.eslintrc.js | 移除 TypeScript 依賴與設定 | 同上 |
| 2_office_demo/public/index.html、README.md | 轉繁體 | 簡轉繁 |

---

## 第14章（1_net-demo）

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| src/main.ts | 改名為 main.js | TypeScript 改 JavaScript |
| src/shims-vue.d.ts、tsconfig.json | 刪除 | 已不需要 |
| src/App.vue、src/components/HelloWorld.vue、src/components/Weather.vue | 改寫為物件式元件，移除型別，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| vue.config.js | 代理設定的註解轉繁體，程式邏輯不變 | 簡轉繁 |
| package.json、.eslintrc.js | 移除 TypeScript 依賴與設定 | 同上 |
| .vscode/launch.json | 註解轉繁體 | 簡轉繁 |
| public/index.html、README.md | 轉繁體 | 簡轉繁 |

---

## 第15章（1_router_demo）

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| src/main.ts | 改名為 main.js，路由設定寫在其中，移除型別 | TypeScript 改 JavaScript |
| src/shims-vue.d.ts、tsconfig.json | 刪除 | 已不需要 |
| src/App.vue | 改寫為 JavaScript，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| src/components/Category、Demo1、Demo2、Friends、HelloWorld、User、UserSetting（.vue） | 改寫為物件式元件，路由守衛（如 `beforeRouteEnter`）直接寫成元件選項，文字轉繁體 | 去除 class 元件與裝飾器 |
| package.json、.eslintrc.js | 移除 TypeScript 依賴與設定 | 同上 |
| public/index.html、README.md | 轉繁體 | 簡轉繁 |

`package-lock.json` 未修改。

---

## 第16章（1_vuex_demo）

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| src/main.ts | 改名為 main.js，Vuex store 寫成純 JavaScript | TypeScript 改 JavaScript |
| src/shims-vue.d.ts、tsconfig.json | 刪除 | 已不需要 |
| src/App.vue、src/components/HelloWorld.vue、src/components/HelloWorld2.vue | 改寫為物件式元件，移除型別，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| package.json、.eslintrc.js | 移除 TypeScript 依賴與設定 | 同上 |
| .vscode/launch.json | 註解轉繁體 | 簡轉繁 |
| public/index.html、README.md | 轉繁體 | 簡轉繁 |

`package-lock.json` 未修改。

---

## 第17章

### technique_forum（前端，TypeScript 改 JavaScript）

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| src/main.ts | 改名為 src/main.js | TypeScript 改 JavaScript |
| src/tools/Network.ts、Router.ts、Store.ts | 改名為 .js，移除型別與泛型，路由守衛改為純 JavaScript | 同上 |
| src/tools/Model.ts | 改名後刪除 | 只含 `interface`／型別，JavaScript 用不到 |
| src/shims-vue.d.ts、tsconfig.json | 刪除 | 已不需要 |
| src/App.vue | 改寫為 JavaScript，文字轉繁體 | TypeScript 改 JavaScript、簡轉繁 |
| src/components/home/Home.vue、PublishPost.vue、SearchPage.vue | 重寫為物件式元件，移除型別與 `(this as any)`，註解與畫面文字轉繁體（帖子改貼文） | 去除 class 元件、簡轉繁 |
| src/components/layout/Layout.vue | 同上 | 同上 |
| src/components/login/Login.vue、SignUp.vue | 同上（登录改登入，账号改帳號） | 同上 |
| src/components/post/PostDetail.vue | 同上（评论改留言） | 同上 |
| package.json | 移除 `typescript`、`vue-class-component`、`@typescript-eslint/*`、`@vue/cli-plugin-typescript`、`@vue/eslint-config-typescript` | 對應程式碼已刪除 |
| .eslintrc.js | 移除 TypeScript 設定 | 同上 |
| .vscode/launch.json | 註解轉繁體 | 簡轉繁 |
| public/index.html、README.md | 轉繁體 | 簡轉繁 |

### technique_forum_backend（後端，原本就是 JavaScript）

只改註解與回傳訊息，SQL 與程式邏輯完全不變。

| 檔案 | 改動 | 原因 |
| --- | --- | --- |
| app.js | 跨域設定的註解轉繁體 | 簡轉繁 |
| db/db.js | 全部註解轉繁體（開啟資料庫、定義 SQL 語句、查詢所有資料等） | 同上 |
| format/response.js | 回傳結構欄位的註解轉繁體 | 同上 |
| routes/comment.js | 註解與錯誤訊息轉繁體：缺少必填參數、留言發佈失敗、缺少必要參數、刪除失敗 | 同上 |
| routes/post.js | 註解與錯誤訊息轉繁體：貼文發佈失敗、貼文不存在 等 | 同上 |
| routes/users.js | 註解與錯誤訊息轉繁體：帳號已存在，請更換後再註冊、註冊失敗、帳號或密碼不能為空、密碼錯誤、不存在的帳號，請先註冊 | 同上 |

---

## 注意事項

- 所有改動只做了靜態檢查，沒有重新執行 `npm install`、`npm run serve` 或 `npm run build`。
- 第12～17章專案的 `package-lock.json` 沒有更新，仍可能記錄舊的 TypeScript 相依套件。建議刪除後重新執行 `npm install`。
- `第17章/technique_forum_backend/db/forum.db` 是二進位檔，種子資料仍是簡體，沒有修改。
- 後端的 SQL 仍是字串拼接寫法，有 SQL Injection 風險。這屬於教學範例原有設計，本次不在處理範圍。
- 圖片、`.DS_Store` 與 `node_modules` 沒有改動。
