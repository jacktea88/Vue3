const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      // 對以 /myApi 開頭的請求進行代理
      '/myApi': {
        // 將請求目標指定到介面服務位址
        target: 'http://apis.juhe.cn/',
        // 設定允許跨域
        changeOrigin: true,
        // 設定非 https 請求
        secure:false,
        // 重寫路徑，將 /myApi 及之前的內容清除
        pathRewrite:{
					'^/myApi':''  
				}
      }
    }
  }
})
