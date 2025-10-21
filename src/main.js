import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'

const allowedPaths = new Set(['/login', '/signup', '/notification', '/calendar', '/tasks'])
if (typeof window !== 'undefined' && !allowedPaths.has(window.location.pathname)) {
  window.history.replaceState({}, '', '/login')
}

createApp(App).mount('#app')
