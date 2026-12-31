declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean
  }
}

/** Props passed to the lifecycles: `container` comes from qiankun, the rest from the host. */
export interface MicroAppProps {
  container?: HTMLElement
  type?: string
}

export const microApps = [
  {
    name: 'vue',
    title: 'Vue',
    stack: 'Vue 3 + Vue Router 5',
  },
  {
    name: 'react',
    title: 'React',
    stack: 'React 19 + React Router 8',
  },
  {
    name: 'angular',
    title: 'Angular',
    stack: 'Angular 22, zoneless',
  },
] as const

/** Pages every micro app has, relative to its prefix. */
export const microAppPages = [
  { path: '', title: 'Home' },
  { path: '/about', title: 'About' },
] as const

export type MicroAppName = (typeof microApps)[number]['name']

/** Where a built micro app is served, `/<name>` itself is a route of the host. */
export const microAppBase = (name: MicroAppName) => `/apps/${name}/`
