// 引入 sqlite3 模組
const sqlite3 = require('sqlite3').verbose();
// 專案中的資料庫檔案路徑，以根目錄為參照
const dbName = './db/forum.db';
// 此方法為測試方法，將查詢到庫中所有使用者資訊
function queryAllUsersInfoFromDB(callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句
    const sql = 'SELECT * FROM user;';
    // 查詢所有資料
    db.all(sql, [], (err, rows)=>{
        // 進行回呼
        callback(err, rows)
    });
    // 關閉資料庫
    db.close();
}

// 判斷帳號是否已經存在
function accountIfExist(account, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句
    const sql = `SELECT account FROM user where account = '${account}';`;
    // 查詢所有資料
    db.all(sql, [], (err, rows)=>{
        if (rows.length > 0) {
            callback(true)
        } else {
            callback(false)
        }
    });
    // 關閉資料庫
    db.close();
}
// 新建一個帳號
function createAccount(nickname, account, password, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句
    const sql = `INSERT INTO user (nickname, account, password) VALUES ('${nickname}', '${account}', '${password}');`;
    db.run(sql, (res, err)=>{
        if (err) {
            callback(err, null);
        } else {
            db.get(`SELECT * FROM user WHERE account = '${account}';`, (err, row) => {
                console.log(err);
                callback(null, row);
            });
        }
    });
    // 關閉資料庫
    db.close();
}

function queryUser(account, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句
    const sql = `SELECT * FROM user where account = '${account}';`;
    // 查詢所有資料
    db.get(sql, [], (err, row)=>{
        callback(err, row)
    });
    // 關閉資料庫
    db.close();
}
// 取得所有類別資料
function queryAllCategories(callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句，這裡查詢所有類別資料並按照 position 進行排序
    const sql = `SELECT * FROM category order by 'position';`;
    // 查詢所有資料
    db.all(sql, [], (err, rows)=>{
        if (!err) {
            callback(rows)
        } else {
            callback(undefined)
        }
    });
    // 關閉資料庫
    db.close();
}
// 查詢貼文列表資料
function queryPosts(category, offset, limit, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句，這裡查詢指定類別下的貼文資料並按照發佈時間進行排序
    const sql = `SELECT id,category_id,title,summary,author_id,publish_time FROM post where category_id = '${category}' order by publish_time DESC limit ${limit} offset ${offset};`;
    // 查詢所有資料
    db.all(sql, [], (err, posts)=>{
        if (!err) {
            // 如果沒有任何貼文，直接回傳
            if (posts.length == 0) {
                callback(posts)
                return
            }
            // 定義變數標記需要二次查詢資料的次數
            var queryCount = posts.length * 2
            // 目前已經查詢的次數
            var currentQueryCount = 0
            for (var i = 0; i < posts.length; i++) {
                let post = posts[i];
                // 查詢作者資訊，拼接到文章物件裡
                const sql1 = `SELECT * FROM user where id = ${post.author_id};`;
                db.get(sql1, (err, row)=>{
                    post.author = row
                    currentQueryCount += 1
                    if (currentQueryCount == queryCount) {
                        callback(posts)
                        db.close();
                    }
                });
                 // 查詢類別資訊，拼接到文章物件裡
                 const sql2 = `SELECT * FROM category where id = ${post.category_id};`;
                 db.get(sql2, (err, row)=>{            
                    post.category = row
                    currentQueryCount += 1
                    if (currentQueryCount == queryCount) {
                        callback(posts)
                        db.close();
                    }
                });
            }
        } else {
            callback()
            db.close();
        }
    });
}

function createPost(category_id, title, summary, content, author_id, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義插入貼文資料的 SQL 語句
    const sql = `INSERT INTO post (category_id, title, summary, content, author_id) 
    VALUES (${category_id}, '${title}', '${summary}', '${content}', ${author_id})`;
    db.run(sql, (res, err)=>{
        if (err) {
            callback(false);
        } else {
            callback(true);
        }
    });
    // 關閉資料庫
    db.close();
}

// 取得某個貼文的詳情資訊
function queryPostDetail(id, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句，這裡查詢出貼文資料的所有欄位
    const sql = `SELECT * FROM post where id = ${id};`;
    // 查詢資料
    db.get(sql, [], (err, post)=>{
        if (!err) {
            // 如果沒有查詢到貼文，直接回傳
            if (!post) {
                callback()
                return
            }
            // 查詢作者資訊，拼接到文章物件裡
            const sql1 = `SELECT * FROM user where id = ${post.author_id};`;
            db.get(sql1, (err, row)=>{
                post.author = row
                // 查詢類別資訊，拼接到文章物件裡
                const sql2 = `SELECT * FROM category where id = ${post.category_id};`;
                db.get(sql2, (err, row)=>{            
                    post.category = row
                    callback(post)
                    db.close();
                });
            });
        } else {
            callback()
            db.close();
        }
    });
}

// 刪除貼文
function deletePost(id, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義刪除資料的 SQL 語句
    const sql = `DELETE FROM post WHERE id=${id};`;
    db.run(sql, (res, err)=>{
        if (err) {
            callback(false);
        } else {
            callback(true);
        }
    });
    // 關閉資料庫
    db.close();
}

// 建立留言
function createComment(postId, author_id, reply_to, content, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義插入留言資料的 SQL 語句
    var sql = ""
    if (reply_to) {
        sql = `INSERT INTO comment (post_id, author_id, reply_to, content)
        VALUES (${postId}, ${author_id}, ${reply_to}, '${content}')`;
    } else {
        sql = `INSERT INTO comment (post_id, author_id, content)
        VALUES (${postId}, ${author_id}, '${content}')`; 
    }
    db.run(sql, (res, err)=>{
        if (err) {
            callback(false);
        } else {
            callback(true);
        }
    });
    // 關閉資料庫
    db.close();
}

// 刪除留言
function deleteComment(id, callback) {
        // 開啟資料庫
        const db = new sqlite3.Database(dbName);
        // 定義刪除資料的 SQL 語句
        const sql = `DELETE FROM comment WHERE id=${id};`;
        db.run(sql, (res, err)=>{
            if (err) {
                callback(false);
            } else {
                callback(true);
            }
        });
        // 關閉資料庫
        db.close();
}

// 查詢留言列表資料
function queryComments(postId, offset, limit, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句，這裡查詢指定貼文下的留言資料並按照發佈時間進行排序
    const sql = `SELECT * FROM comment where post_id = '${postId}' order by publish_time DESC limit ${limit} offset ${offset};`;
    // 查詢所有資料
    db.all(sql, [], (err, comments)=>{
        if (!err) {
            // 如果沒有任何留言，直接回傳
            if (comments.length == 0) {
                callback(comments)
                return
            }
            // 定義變數標記需要二次查詢資料的次數，查詢作者和回覆者
            var queryCount = comments.length * 2
            // 目前已經查詢的次數
            var currentQueryCount = 0
            for (var i = 0; i < comments.length; i++) {
                let comment = comments[i];
                // 查詢作者資訊，拼接到留言物件裡
                const sql1 = `SELECT * FROM user where id = ${comment.author_id};`;
                db.get(sql1, (err, row)=>{
                    comment.author = row
                    currentQueryCount += 1
                    if (currentQueryCount == queryCount) {
                        callback(comments)
                        db.close();
                    }
                });
                if (!comment.reply_to) {
                    currentQueryCount += 1
                } else {
                    // 查詢回覆資訊，拼接到留言物件裡
                    const sql2 = `SELECT * FROM user where id = ${comment.reply_to};`;
                    db.get(sql2, (err, row)=>{            
                    comment.reply = row
                    currentQueryCount += 1
                    if (currentQueryCount == queryCount) {
                        callback(comments)
                        db.close();
                    }
                    });
                }  
            }
        } else {
            callback()
            db.close();
        }
    });
}

// 搜尋貼文列表資料
function searchPosts(keyword, offset, limit, callback) {
    // 開啟資料庫
    const db = new sqlite3.Database(dbName);
    // 定義 SQL 語句，這裡查詢所有標題中包含關鍵字的貼文資料並按照發佈時間進行排序
    const sql = `SELECT id,category_id,title,summary,author_id,publish_time FROM post where title LIKE '%${keyword}%' order by publish_time DESC limit ${limit} offset ${offset};`;
    // 查詢所有資料
    db.all(sql, [], (err, posts)=>{
        if (!err) {
            // 如果沒有任何貼文，直接回傳
            if (posts.length == 0) {
                callback(posts)
                return
            }
            // 定義變數標記需要二次查詢資料的次數
            var queryCount = posts.length * 2
            // 目前已經查詢的次數
            var currentQueryCount = 0
            for (var i = 0; i < posts.length; i++) {
                let post = posts[i];
                // 查詢作者資訊，拼接到文章物件裡
                const sql1 = `SELECT * FROM user where id = ${post.author_id};`;
                db.get(sql1, (err, row)=>{
                    post.author = row
                    currentQueryCount += 1
                    if (currentQueryCount == queryCount) {
                        callback(posts)
                        db.close();
                    }
                });
                 // 查詢類別資訊，拼接到文章物件裡
                 const sql2 = `SELECT * FROM category where id = ${post.category_id};`;
                 db.get(sql2, (err, row)=>{            
                    post.category = row
                    currentQueryCount += 1
                    if (currentQueryCount == queryCount) {
                        callback(posts)
                        db.close();
                    }
                });
            }
        } else {
            callback()
            db.close();
        }
    });
}

// 匯出模組
module.exports = {
    queryAllUsersInfoFromDB,
    accountIfExist,
    createAccount,
    queryUser,
    queryAllCategories,
    queryPosts,
    createPost,
    queryPostDetail,
    deletePost,
    createComment,
    deleteComment,
    queryComments,
    searchPosts
}

