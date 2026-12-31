import { microApps } from '@cdlab/micro-shared'
import { buttonVariants } from '@cdlab/micro-ui/components/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@cdlab/micro-ui/components/card'
import { ArrowRight, ExternalLink } from 'lucide-react'

import { getEntry } from '@/entry'
import { PageHeader } from '@/shell/layout/page-header'
import { ShellLink } from '@/shell/router'

export function Home() {
  return (
    <>
      <PageHeader title="Micro apps" />
      <div className="grid gap-4 pt-6 lg:grid-cols-3">
        {microApps.map(({ name, title, stack }) => (
          <Card key={name}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{stack}</CardDescription>
            </CardHeader>
            <CardFooter className="gap-2">
              <ShellLink
                href={`/${name}`}
                className={buttonVariants({ size: 'sm' })}
              >
                Open <ArrowRight />
              </ShellLink>
              <a
                href={getEntry(name)}
                target="_blank"
                rel="noopener"
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                Standalone <ExternalLink />
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  )
}
