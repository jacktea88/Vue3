<template>
    <div class="hello">
        <div class="sce">
            <div>
                <el-switch
                v-model="switch1"
                active-text="會員"
                inactive-text="非會員"
                active-color="#00FF00"
                inactive-color="#FF0000"
                ></el-switch>
            </div>
            <div>
                <el-switch
                v-model="switch2"
                active-text="載入中"
                :loading="true"
                ></el-switch>
            </div>
            <div>
                <el-switch
                v-model="switch3"
                inactive-text="禁用"
                :disabled="true"
                ></el-switch>
            </div>
            </div>
    </div>
</template>

<script>
export default {
  name: 'ElementSwitch',
  data() {
    return {
      switch1: false,
      switch2: false,
      switch3: false
    }
  }
}
</script>