<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="歡迎使用 Vue.js + JavaScript 應用程式"/>
  <ElementButton/>
  <ElementTag/>
  <ETagDemo/>
  <ElementEmpty/>
  <SkeletonDemo/>
  <ElementImage/>
  <ElementForm/>
  <ElementSwitch/>
  <ElementSlider/>
  <ElementPicker/>
  <ElementAlert/>
  <ElementContainer/>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue';
import ElementButton from './components/ElementButton.vue';
import ElementTag from './components/ElementTag.vue';
import ETagDemo from './components/ETagDemo.vue';
import ElementEmpty from './components/ElementEmpty.vue';
import SkeletonDemo from './components/SkeletonDemo.vue';
import ElementImage from './components/ElementImage.vue';
import ElementForm from './components/ElementForm.vue';
import ElementSwitch from './components/ElementSwitch.vue';
import ElementSlider from './components/ElementSlider.vue';
import ElementPicker from './components/ElementPicker.vue';
import ElementAlert from './components/ElementAlert.vue';
import ElementContainer from './components/ElementContainer.vue';

export default {
  name: 'App',
  components: {
    HelloWorld,
    ElementButton,
    ElementTag,
    ETagDemo,
    ElementEmpty,
    SkeletonDemo,
    ElementImage,
    ElementForm,
    ElementSwitch,
    ElementSlider,
    ElementPicker,
    ElementAlert,
    ElementContainer
  }
}
</script>

<style>
  body {
    text-align: center;
  }
  .hello {
    margin: 60px;
  }
  .sce {
    margin: 20px;
  }
</style>
