import { createApp } from 'vue'
import './styles/base.css'
import './styles/landing.css'
import './styles/dashboard.css'
import App from './App.vue'
import { startRouter } from './router.js'

startRouter()
createApp(App).mount('#app')
