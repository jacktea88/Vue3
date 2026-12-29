var express = require('express');
var router = express.Router();
// 引入資料庫工具
var dbManager = require('../db/db')
// 引入資料結構化方法
var FormatResponse = require('../format/response')
// 取得所有分類介面
router.get('/categories', function(req, res, next){
    // 讀取資料庫類別資料
    dbManager.queryAllCategories((data)=>{
        res.status(200).json(FormatResponse.FormatResponse(true, "", data));
    })
});

// 取得某個分類下的貼文列表
router.get('/posts', function(req, res, next){
    // 參數物件
    var params = req.query;
    // 子模組 id 參數
    var category_id = params.category_id;
    // 用來進行分頁的參數
    var offset = params.offset ? params.offset : 0;
    var limit = params.limit ? params.limit : 10;
    if (!category_id) {
        res.status(500).json(FormatResponse.FormatResponse(false, "缺少必要參數", ""));
        return;
    }
    // 讀取資料庫貼文資料
    dbManager.queryPosts(category_id, offset, limit, (data)=>{
        res.status(200).json(FormatResponse.FormatResponse(true, "", data));
    });
});

// 新建貼文
router.post('/create', function(req, res, next){
    // 首先從請求的資料中取得參數
    var params = req.body;
    // 分類 id
    var category_id = params.category_id;
    // 標題
    var title = params.title;
    // 摘要
    var summary = params.summary;
    // 內容
    var content = params.content;
    // 作者
    var author_id = params.author_id;
    // 進行有效性校驗
    if (!title || !summary || !content || !author_id) {
        res.status(404).json(FormatResponse.FormatResponse(false, "缺少必填參數", ""));
        return;
    }
    // 進行入庫操作
    dbManager.createPost(category_id, title, summary, content, author_id, (success)=>{
        if (success) {
            res.status(200).json(FormatResponse.FormatResponse(true, "", ""));
        } else {
            res.status(404).json(FormatResponse.FormatResponse(false, "貼文發佈失敗", ""));
        }
    });
});

// 取得貼文詳情
router.get('/detail', function(req, res, next){
    // 參數物件
    var params = req.query;
    // 貼文 id 參數
    var id = params.id;
    if (!id) {
        res.status(404).json(FormatResponse.FormatResponse(false, "缺少必要參數", ""));
        return;
    }
    // 讀取資料庫資料
    dbManager.queryPostDetail(id, (data)=>{
        if (data) {
            // 查詢到資料，直接回傳
            res.status(200).json(FormatResponse.FormatResponse(true, "", data));
        } else {
            // 查詢不到資料，提示異常
            res.status(404).json(FormatResponse.FormatResponse(false, "貼文不存在", ""));
        }
    });
});

// 刪除指定貼文
router.delete('/delete', function(req, res, next){
    // 參數物件
    var params = req.body;
    // 貼文 id 參數
    var id = params.id;
    if (!id) {
        res.status(404).json(FormatResponse.FormatResponse(false, "缺少必要參數", ""));
        return;
    }
    // 刪除資料庫中資料
    dbManager.deletePost(id, (success)=>{
        if (success) {
            // 刪除成功
            res.status(200).json(FormatResponse.FormatResponse(true, "", ""));
        } else {
            // 刪除失敗
            res.status(404).json(FormatResponse.FormatResponse(false, "刪除失敗", ""));
        }
    });
});

// 搜尋貼文列表
router.get('/search', function(req, res, next){
    // 參數物件
    var params = req.query;
    // 查詢關鍵詞
    var keyword = params.keyword;
    // 用來進行分頁的參數
    var offset = params.offset ? params.offset : 0;
    var limit = params.limit ? params.limit : 10;
    if (!keyword) {
        res.status(500).json(FormatResponse.FormatResponse(false, "缺少必要參數", ""));
        return;
    }
    // 查詢資料庫貼文資料
    dbManager.searchPosts(keyword, offset, limit, (data)=>{
        res.status(200).json(FormatResponse.FormatResponse(true, "", data));
    });
});

module.exports = router;
