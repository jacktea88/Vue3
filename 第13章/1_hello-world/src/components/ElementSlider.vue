<template>
    <div class="hello">
        <div class="sce">
            <el-slider v-model="sliderValue" :format-tooltip="format"></el-slider>
        </div>
        <div class="sce">
            <el-slider
                v-model="sliderValue"
                :format-tooltip="format"
                :step="10"
                :show-stops="true"
            ></el-slider>
        </div>
        <div class="sce">
            <el-slider v-model="sliderValue" :marks="marks"></el-slider>
        </div>
    </div>
</template>

<script>
export default {
  name: 'ElementSlider',
  data() {
    return {
      sliderValue: 0,
      marks: {
        0: "起點",
        50: "半程啦！",
        90: {
          style: {
            color: "#ff0000",
          },
          label: "就到終點啦",
        }
      }
    }
  },
  methods: {
    // 對顯示的文案進行格式化
    format(value) {
      return `${value}%`
    }
  }
}
</script>