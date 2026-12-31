import type { MicroAppName } from '@cdlab/micro-shared'
import { microApps } from '@cdlab/micro-shared'
import type { LucideIcon } from 'lucide-react'
import { Atom, House, Shield, Triangle } from 'lucide-react'

import type { ShellSpace } from '@/shell/core/spaces'

const icons: Record<MicroAppName, LucideIcon> = {
  vue: Triangle,
  react: Atom,
  angular: Shield,
}

export const spaces: ShellSpace[] = [
  { key: 'home', href: '/', label: 'Home', icon: House, exact: true },
  ...microApps.map(({ name, title }) => ({
    key: name,
    href: `/${name}`,
    label: title,
    icon: icons[name],
  })),
]
