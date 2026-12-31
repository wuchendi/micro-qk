import type { ApplicationRef } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import type { MicroAppProps } from '@cdlab/micro-shared'

import { App } from './app/app'
import { appConfig } from './app/app.config'

let appRef: ApplicationRef | undefined

async function render({ container }: MicroAppProps = {}) {
  appRef = await createApplication(appConfig)
  // Pass the host element explicitly, otherwise Angular searches the whole document for app-root.
  appRef.bootstrap(App, (container ?? document).querySelector('app-root')!)
}

export async function bootstrap() {
  console.log('[angular] bootstrap')
}

// No catch here: a failed start has to reach qiankun.
export async function mount(props: MicroAppProps) {
  console.log('[angular] mount', props.type)
  await render(props)
}

export async function unmount() {
  console.log('[angular] unmount')
  appRef?.destroy()
  appRef = undefined
}

if (!window.__POWERED_BY_QIANKUN__) {
  render().catch((err) => console.error(err))
}
