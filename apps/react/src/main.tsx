import './index.css'

import type { MicroAppProps } from '@cdlab/micro-shared'
import { StrictMode } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'

import App from './App'

let root: Root | undefined

function render({ container }: MicroAppProps = {}) {
  root = createRoot((container ?? document).querySelector('#root')!)
  root.render(
    <StrictMode>
      <App
        basename={
          window.__POWERED_BY_QIANKUN__ ? '/react' : import.meta.env.BASE_URL
        }
      />
    </StrictMode>,
  )
}

export async function bootstrap() {
  console.log('[react] bootstrap')
}

export async function mount(props: MicroAppProps) {
  console.log('[react] mount', props.type)
  render(props)
}

export async function unmount() {
  console.log('[react] unmount')
  root?.unmount()
  root = undefined
}

if (!window.__POWERED_BY_QIANKUN__) {
  render()
}
