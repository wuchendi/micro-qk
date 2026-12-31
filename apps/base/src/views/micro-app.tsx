import type { MicroAppName } from '@cdlab/micro-shared'
import { microApps } from '@cdlab/micro-shared'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@cdlab/micro-ui/components/alert'
import { Skeleton } from '@cdlab/micro-ui/components/skeleton'
import { MicroApp } from '@qiankunjs/react'
import { CircleAlert, ExternalLink } from 'lucide-react'

import { getEntry } from '@/entry'
import { IconButton } from '@/shell/layout/icon-button'
import { PageHeader } from '@/shell/layout/page-header'

// Relies on CSS @scope: Chrome 118+, Safari 17.4+, Firefox 146+.
const settings = { sandbox: { styleIsolation: true } }

export function MicroAppView({ name }: { name: MicroAppName }) {
  const { title } = microApps.find((app) => app.name === name)!

  return (
    <>
      <PageHeader
        title={title}
        actions={
          <IconButton
            label="Open standalone"
            icon={ExternalLink}
            onClick={() => window.open(getEntry(name), '_blank', 'noopener')}
          />
        }
      />
      <MicroApp
        name={name}
        entry={getEntry(name)}
        settings={settings}
        // Any other prop is handed to the micro app's lifecycles.
        type={`${name}App`}
        loader={(loading) =>
          loading && (
            <div className="space-y-4 pt-6">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-40 w-full" />
            </div>
          )
        }
        errorBoundary={(error) => (
          <Alert variant="destructive" className="mt-6">
            <CircleAlert />
            <AlertTitle>Failed to load the {name} app</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}
      />
    </>
  )
}
