import { createApp } from 'vue'
import App from './App.vue'
import UniComponents from '@/index'
import '@/styles/index.scss'

const app = createApp(App)

app.use(UniComponents)

app.mount('#app')
