import type { MicroAppProps } from '@cdlab/micro-shared'
import type { App as VueApp } from 'vue'
import { createApp } from 'vue'
import type { RouterHistory } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'

import App from './App.vue'
import { routes } from './router'

let app: VueApp | undefined
let history: RouterHistory | undefined

function render({ container }: MicroAppProps = {}) {
  // Module code runs once, so everything a mount needs is created here and dropped in unmount.
  history = createWebHistory(
    window.__POWERED_BY_QIANKUN__ ? '/vue' : import.meta.env.BASE_URL,
  )
  app = createApp(App).use(createRouter({ history, routes }))
  // Only look inside our own container: other apps may use the same id.
  app.mount((container ?? document).querySelector('#app')!)
}

export async function bootstrap() {
  console.log('[vue] bootstrap')
}

export async function mount(props: MicroAppProps) {
  console.log('[vue] mount', props.type)
  render(props)
}

export async function unmount() {
  console.log('[vue] unmount')
  app?.unmount()
  // createWebHistory() adds a popstate listener on creation, app.unmount() does not remove it.
  history?.destroy()
  app = undefined
  history = undefined
}

if (!window.__POWERED_BY_QIANKUN__) {
  render()
}
