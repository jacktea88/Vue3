<template>
    <div class="hello">
        <div class="sce">
            <el-radio v-model="radio1" label="0">男</el-radio>
            <el-radio v-model="radio1" label="1">女</el-radio> 
        </div>
        <div class="sce">
            <el-radio-group v-model="radio2">
                <el-radio label="1">選項1</el-radio>
                <el-radio label="2">選項2</el-radio>
                <el-radio label="3">選項3</el-radio>
                <el-radio label="4">選項4</el-radio>
            </el-radio-group>
        </div>
        <div class="sce">
            <el-radio-group v-model="city">
                <el-radio-button label="1">北京</el-radio-button>
                <el-radio-button label="2">上海</el-radio-button>
                <el-radio-button label="3">廣州</el-radio-button>
                <el-radio-button label="4">深圳</el-radio-button>
            </el-radio-group>
        </div>
        <div class="sce">
            <el-checkbox label="1" v-model="checkBox1">A</el-checkbox>
            <el-checkbox label="2" v-model="checkBox2">B</el-checkbox>
            <el-checkbox label="3" v-model="checkBox3">C</el-checkbox>
            <el-checkbox label="4" v-model="checkBox4">D</el-checkbox>
        </div>
        <div class="sce">
            <el-checkbox-group v-model="checkBox" :min="1" :max="3">
                <el-checkbox label="1">A</el-checkbox>
                <el-checkbox label="2">B</el-checkbox>
                <el-checkbox label="3">C</el-checkbox>
                <el-checkbox label="4">D</el-checkbox>
            </el-checkbox-group>
        </div>
        <div class="sce">
            <el-input v-model="inputValue" 
            placeholder="請輸入內容"
            :disabled="false"
            :show-password="true"
            :clearable="true"
            prefix-icon="Search"
            type="text"/>
        </div>
        <div class="sce">
            <el-input v-model="inputValue" type="text">
                <template #prepend>Http://</template>
                <template #append>.com</template>
            </el-input>
        </div>
        <div class="sce">
            <el-autocomplete v-model="inputValue" 
                :fetch-suggestions="queryData"
                placeholder="請輸入內容"
                @select="selected"
                :highlight-first-item="true"
            ></el-autocomplete>
        </div>

        <div class="sce">
            <el-input-number :min="1" :max="10" :step="1" v-model="numValue"></el-input-number>
        </div>

        <div class="sce">
            <el-select :multiple="true" :clearable="true" v-model="selectedValue">
                <el-option v-for="item in options" 
                :value="item.value" 
                :label="item.label"
                :key="item.value">	
                </el-option>
            </el-select>
        </div>

        <div class="sce">
            <el-select :multiple="true" :clearable="true" v-model="selectedValue2">
                <el-option-group v-for="group in options2"
                :key="group.label"
                :label="group.label">
                <el-option v-for="item in group.options" 
                :value="item.value" 
                :label="item.label"
                :key="item.value">
                </el-option>
                </el-option-group>
            </el-select>
        </div>

        <div class="sce">
            <el-cascader
                v-model="cascadervalue"
                :options="datas"
                :props="{ expandTrigger: 'hover' }"
            ></el-cascader>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementForm',
  data() {
    return {
      radio1: "",
      radio2: "",
      city: "",
      checkBox: [],
      checkBox1: false,
      checkBox2: false,
      checkBox3: false,
      checkBox4: false,
      inputValue: "",
      numValue: 0,
      selectedValue: "",
      options: [{
        value: '選項1',
        label: '足球'
      }, {
        value: '選項2',
        label: '籃球',
        disabled: true
      }, {
        value: '選項3',
        label: '排球'
      }, {
        value: '選項4',
        label: '乒乓球'
      }, {
        value: '選項5',
        label: '排球'
      }],
      selectedValue2: "",
      options2: [{
        label: "球類",
        options: [{
          value: '選項1',
          label: '足球'
        }, {
          value: '選項2',
          label: '籃球',
          disabled: true
        }, {
          value: '選項3',
          label: '排球'
        }, {
          value: '選項4',
          label: '乒乓球'
        }]
      }, {
        label: "休閒",
        options: [{
          value: '選項5',
          label: '散步'
        }, {
          value: '選項6',
          label: '游泳',
        }]
      }],
      cascadervalue: "",
      datas: [
        {
          value: "爸1",
          label: "運動",
          children: [
            {
              value: "子1",
              label: "足球",
            },
            {
              value: "子2",
              label: "籃球",
            },
          ],
        },
        {
          value: "爸2",
          label: "休閒",
          children: [
            {
              value: "子1",
              label: "遊戲",
            },
            {
              value: "子2",
              label: "魔方",
            },
          ],
        },
      ]
    }
  },
  methods: {
    // 模擬推薦資料的請求
    queryData(queryString, callback) {
      let array = []
      if (queryString.length > 0) {
        array.push({ value: queryString })
      }
      // 新增一些測試資料
      array.push(...[{ value: "衣服" }, { value: "褲子" }, { value: "帽子" }, { value: "鞋子" }])
      callback(array)
    },

    // 選中了某個推薦項後，使用 alert 提示
    selected(obj) {
      alert(obj.value)
    }
  }
}
</script>