var express = require('express');
var router = express.Router();
// 引入資料庫工具
var dbManager = require('../db/db')
// 引入資料結構化方法
var FormatResponse = require('../format/response')

// 新建留言
router.post('/create', function(req, res, next){
    // 首先從請求的資料中取得參數
    var params = req.body;
    // 貼文 id
    var post_id = params.post_id;
    // 內容
    var content = params.content;
    // 作者
    var author_id = params.author_id;
    // 回覆者
    var reply_to = params.reply_to;
    // 進行有效性校驗
    if (!post_id || !author_id || !content) {
        res.status(404).json(FormatResponse.FormatResponse(false, "缺少必填參數", ""));
        return;
    }
    // 進行入庫操作
    dbManager.createComment(post_id, author_id, reply_to, content, (success)=>{
        if (success) {
            res.status(200).json(FormatResponse.FormatResponse(true, "", ""));
        } else {
            res.status(404).json(FormatResponse.FormatResponse(false, "留言發佈失敗", ""));
        }
    });
});

// 刪除指定留言
router.delete('/delete', function(req, res, next){
    // 參數物件
    var params = req.body;
    // 留言 id 參數
    var id = params.id;
    if (!id) {
        res.status(404).json(FormatResponse.FormatResponse(false, "缺少必要參數", ""));
        return;
    }
    // 刪除資料庫中資料
    dbManager.deleteComment(id, (success)=>{
        if (success) {
            // 刪除成功
            res.status(200).json(FormatResponse.FormatResponse(true, "", ""));
        } else {
            // 刪除失敗
            res.status(404).json(FormatResponse.FormatResponse(false, "刪除失敗", ""));
        }
    });
});

// 取得某個貼文下的留言列表
router.get('/comments', function(req, res, next){
    // 參數物件
    var params = req.query;
    // 貼文 id 參數
    var post_id = params.post_id;
    // 用來進行分頁的參數
    var offset = params.offset ? params.offset : 0;
    var limit = params.limit ? params.limit : 10;
    if (!post_id) {
        res.status(500).json(FormatResponse.FormatResponse(false, "缺少必要參數", ""));
        return;
    }
    // 讀取資料庫留言資料
    dbManager.queryComments(post_id, offset, limit, (data)=>{
        res.status(200).json(FormatResponse.FormatResponse(true, "", data));
    });
});


module.exports = router;
