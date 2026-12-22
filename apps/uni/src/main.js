import { createSSRApp } from 'vue'
import App from './App.vue'
// #ifdef H5
import './favicon.js'
// #endif
export function createApp() { return {app:createSSRApp(App)} }
