import App from '@/App.vue'
import router from '@/router/index'
import '@/style.css'
import { Amplify } from "aws-amplify"
import { createApp } from 'vue'
import outputs from "../amplify_outputs.json"

// Amplify 初期化
Amplify.configure(outputs)

createApp(App)
.use(router)  
.mount('#app')
