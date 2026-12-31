import type { MicroAppName } from '@cdlab/micro-shared'
import { microAppBase } from '@cdlab/micro-shared'

export function getEntry(name: MicroAppName) {
  const { host } = window.location
  // The dev servers are siblings of the host: micro-qk.<domain> -> micro-qk-vue.<domain>
  return import.meta.env.DEV
    ? `//${host.replace(/^[^.:]+/, `$&-${name}`)}/`
    : `//${host}${microAppBase(name)}`
}
