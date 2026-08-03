import Vue from 'vue'
import App from './App.vue'
import Sample1 from './Sample1.vue'

import '../src/assets/css/base.scss';

// import '../src/assets/js/base.js';

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')

new Vue({
  render: h => h(Sample1),
}).$mount('#sample1')
