import { createSSRApp } from 'vue'
import App from './App.vue'
// #ifdef H5
import './favicon.js'
import '../../scrollbars.css'
import './h5.css'
import { installH5A11y } from '@vunojs-ui/uni/h5-a11y'
// #endif
export function createApp() {
  // #ifdef H5
  installH5A11y()
  // #endif
  return {app:createSSRApp(App)}
}
