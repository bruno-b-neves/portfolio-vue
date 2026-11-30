import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap-grid.min.css'
import './styles.css'

// Native links give every page its own complete, crawlable HTML document.
const appFactory = document.querySelector('#app').children.length ? createSSRApp : createApp
appFactory(App, { path: window.location.pathname }).mount('#app')
