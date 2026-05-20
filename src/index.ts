import { createApp } from 'vue'
import * as components from './components'

import App from './App.vue'
const app = createApp(App)
app.use(components) // 全量注册
app.mount('#app')