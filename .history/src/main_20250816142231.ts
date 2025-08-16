import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import App from '@/App.vue'
import router from '@/router'

const app = createApp(App)

// register pinia
const pinia = createPinia()
app.use(pinia)

// register router
app.use(router)

// register Element Plus
app.use(ElementPlus)

// register Element Plus icons globally
Object.entries(ElementPlusIconsVue).forEach(([name, comp]) => {
  app.component(name, (comp as any))
})

// mount app
app.mount('#app')
