// 標準化回傳結構
function FormatResponse(success, msg, content) {
    return {
        success: success,  // 呼叫是否成功
        msg: success ? "ok" : msg, // 如果呼叫失敗，失敗原因
        content: content // 如果呼叫成功，回傳的具體資料
    }
}

module.exports = {
    FormatResponse
};