<template>
  <h1>計數器1:{{ this.$store.state.helloWorld1.count1 }}</h1>
  <button @click="increment">增加</button>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'HelloWorld',
  computed: mapGetters([
    "countText"
  ]),
  methods: {
    increment() {
      this.$store.commit({type:'helloWorld1/increment1', n:2})
      // this.$store.dispatch('asyncIncrement',{n:2})
    }
  }
}
</script>

