import { microApps } from '@cdlab/micro-shared'
import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'

import { Layout } from '@/layout/layout'
import { Home } from '@/views/home'
import { MicroAppView } from '@/views/micro-app'

const root = createRootRoute({ component: Layout })

const home = createRoute({
  getParentRoute: () => root,
  path: '/',
  component: Home,
})

const microAppRoutes = microApps.map(({ name }) =>
  createRoute({
    getParentRoute: () => root,
    // Matches the bare prefix too, everything below it belongs to the micro app's own router.
    path: `${name}/$`,
    component: () => <MicroAppView name={name} />,
  }),
)

// Reloading a page of a standalone app lands here, only its index.html exists. Show it in the host.
const standalone = createRoute({
  getParentRoute: () => root,
  path: 'apps/$',
  beforeLoad: () => {
    const { href, origin } = window.location
    // Not a router redirect, that would re-encode the micro app's query.
    window.location.replace(
      href.slice(origin.length).replace(/^\/apps\/+/, '/'),
    )
  },
})

export const router = createRouter({
  routeTree: root.addChildren([home, standalone, ...microAppRoutes]),
  // Micro apps own their URLs, do not normalize `/vue/` to `/vue`.
  trailingSlash: 'preserve',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
