<template>
    <el-container class="container">
        <el-header>
            <el-input placeholder="請輸入" class="input" v-model="city">
                <template #prepend>城市名：</template>
            </el-input>
        </el-header>
        <el-main class="main">
            <div class="today">
                今天：
                <span>{{todayData?.weather ?? plc}} {{todayData?.temperature ?? plc}}</span>
                <span style="margin-left:20px">{{todayData?.direct ?? plc}}</span>
                <span style="margin-left:100px">{{todayData?.date}}</span>
            </div>
            <div class="real">
                <span class="temp">{{realtime?.temperature ?? plc}}°</span>
                <span class="realInfo">{{realtime?.info ?? plc}}</span>
                <span class="realInfo" style="margin-left:20px">{{realtime?.direct ?? plc}}</span>
                <span class="realInfo" style="margin-left:20px">{{realtime?.power ?? plc}}</span>
            </div>
            <div class="real">
                <span class="realInfo">空氣品質：{{realtime?.aqi ?? plc}}°</span>
                <span class="realInfo" style="margin-left:20px">濕度：{{realtime?.humidity ?? plc}}</span>
            </div>
            <div class="future">
                <div class="header">5日天氣預報</div>
                <el-table :data="futureData" style="margin-top:30px">
                    <el-table-column prop="date" label="日期"></el-table-column>
                    <el-table-column prop="temperature" label="溫度"></el-table-column>
                    <el-table-column prop="weather" label="天氣"></el-table-column>
                    <el-table-column prop="direct" label="風向"></el-table-column>
                </el-table>
            </div>
        </el-main>
    </el-container>
</template>

<script>
export default {
    name: 'Weather',
    data() {
        return {
            city: "上海",
            weatherData: null,
            // 當日資訊
            todayData: null,
            // 預設文案
            plc: "暫無資料",
            // 即時資訊
            realtime: null,
            // 未來幾日天氣
            futureData: []
        }
    },
    // 定義 Vue 屬性偵聽
    watch: {
        city() {
            // 當選擇的城市發生變化時，重新請求資料
            this.requestData()
        }
    },
    mounted() {
        // 元件掛載時，進行預設資料的初始化
        this.axios.defaults.baseURL = '/myApi'
        this.requestData()
    },
    methods: {
        // 進行資料請求
        requestData() {
            let city = encodeURI(this.city)
            // 建構 URL
            let api = `/simpleWeather/query?city=${city}&key=cffe158caf3fe63aa2959767a503xxxx`
            // 進行資料請求
            this.axios.get(api).then((response)=>{
                // 介面失效時可以使用此測試資料
                let data = JSON.parse('{"reason":"查詢成功!","result":{"city":"蘇州","realtime":{"temperature":"15","humidity":"79","info":"陰","wid":"02","direct":"西北風","power":"4級","aqi":"39"},"future":[{"date":"2023-05-07","temperature":"12/18℃","weather":"陰","wid":{"day":"02","night":"02"},"direct":"北風"},{"date":"2023-05-08","temperature":"10/21℃","weather":"晴","wid":{"day":"00","night":"00"},"direct":"東北風"},{"date":"2023-05-09","temperature":"11/23℃","weather":"晴","wid":{"day":"00","night":"00"},"direct":"東北風"},{"date":"2023-05-10","temperature":"15/24℃","weather":"多雲轉陰","wid":{"day":"01","night":"02"},"direct":"東風"},{"date":"2023-05-11","temperature":"16/25℃","weather":"多雲","wid":{"day":"01","night":"01"},"direct":"東風"}]},"error_code":0}')
                this.weatherData = response.data
                this.todayData = this.weatherData?.result.future[0]
                this.realtime = this.weatherData?.result.realtime
                this.futureData = this.weatherData?.result.future
                console.log(response.data)
            })
        }
    }
}
</script>

<style>
.container {
    background: linear-gradient(rgb(13, 104, 188), rgb(54, 131, 195));
}
.input {
    width: 300px;
    margin-top: 20px;
}
.today {
    font-size: 20px;
    color: white;
}
.temp {
    font-size: 79px;
    color: white;
}
.realInfo {
    color: white;
}
.future {
    margin-top: 40px;
}
.header {
    color: white;
    font-size: 27px;
}
</style>