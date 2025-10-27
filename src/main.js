import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router'
import routes from './routes'
import store from './components/store/store'

Vue.use(VueRouter)
const router = new VueRouter({
  mode: 'history',
  routes: routes
})

// router.beforeEach((toolbar, from, next) => {
//   console.log('before each');

//   next()
// })
Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App),
  store,
  
}).$mount('#app')
