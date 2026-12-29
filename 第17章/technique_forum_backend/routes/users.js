var express = require('express');
var router = express.Router();
// 引入資料庫工具
var dbManager = require('../db/db')
// 引入資料結構化方法
var FormatResponse = require('../format/response')
// 使用者路由
router.get('/', function(req, res, next) {
  // 從資料庫中讀取資料
  dbManager.queryAllUsersInfoFromDB((err, data)=>{
    // 定義 response 的結構，設定 Response Code 並將資料進行 JSON 化回傳
    res.status(200).json(data);
  })
});

router.post('/create', function(req, res, next) {
    // 首先從請求的資料中取得參數
    var params = req.body;
    var account = params.account;
    var password = params.password;
    var nickname = params.nickname;
    // 進行有效性校驗
    if (!account || !password || !nickname) {
      res.status(404).json(FormatResponse.FormatResponse(false, "缺少必填參數", ""));
      return;
    }
    // 查詢資料庫中使用者是否已經存在
    dbManager.accountIfExist(account, (exist)=>{
      if (exist) {
        // 帳號已經存在
        res.status(409).json(FormatResponse.FormatResponse(false, "帳號已存在，請更換後再註冊", ""));
      } else {
        // 帳號不存在，進行寫庫註冊
        dbManager.createAccount(nickname, account, password, (err, user)=>{
          if (err) {
            // 寫入異常，回傳註冊失敗
            res.status(404).json(FormatResponse.FormatResponse(false, "註冊失敗", ""));
          } else {
            // 寫入成功，將完整的使用者資料進行回傳
            res.status(200).json(FormatResponse.FormatResponse(true, "", user));
          }
        })
      }
    })
});

// 登入介面
router.get('/login', function(req, res, next){
  // 取得登入的帳號和密碼參數
  var params = req.query;
  var account = params.account;
  var password = params.password;
  // 進行有效性校驗
  if (!account || !password) {
    res.status(404).json(FormatResponse.FormatResponse(false, "帳號或密碼不能為空", ""));
    return;
  }
  // 讀取資料庫使用者資料
  dbManager.queryUser(account, (err, user)=>{
    console.log(password, user);
    if (user) {
      // 如果讀取到使用者資料，判斷密碼是否正確
      if (user.password == password) {
        res.status(200).json(FormatResponse.FormatResponse(true, "", user));
      } else {
        res.status(500).json(FormatResponse.FormatResponse(false, "密碼錯誤", ""));
      }
    } else {
      // 沒有讀取到使用者資料，回傳提示註冊
      res.status(404).json(FormatResponse.FormatResponse(false, "不存在的帳號，請先註冊", ""));
    }
  })
});

module.exports = router;
