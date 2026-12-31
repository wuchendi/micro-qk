import { microAppPages, microApps } from '@cdlab/micro-shared'
import { FileText } from 'lucide-react'

import { PanelFrame, PanelRow, PanelSection } from '@/shell/layout/panel'
import { useShellPathname } from '@/shell/router'

/** Lists the pages of the active micro app, its rows navigate inside the app from the host. */
function MicroAppPanel() {
  const pathname = useShellPathname().replace(/\/$/, '')
  const app = microApps.find(({ name }) => pathname.split('/')[1] === name)
  if (!app) return null

  return (
    <PanelFrame title={app.title}>
      <PanelSection label="Pages">
        {microAppPages.map(({ path, title }) => (
          <PanelRow
            key={path}
            href={`/${app.name}${path}`}
            icon={FileText}
            active={pathname === `/${app.name}${path}`}
          >
            {title}
          </PanelRow>
        ))}
      </PanelSection>
    </PanelFrame>
  )
}

export const panels = Object.fromEntries(
  microApps.map(({ name }) => [name, MicroAppPanel]),
)
