import type { Component } from 'vue'
import { createApp } from 'vue'

import App from './App.vue'
import 'virtual:uno.css'

const app = createApp(App as Component)
app.mount('#app')
