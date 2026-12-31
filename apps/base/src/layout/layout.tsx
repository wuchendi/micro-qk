import { microAppPages, microApps } from '@cdlab/micro-shared'
import { Outlet } from '@tanstack/react-router'
import { FileText } from 'lucide-react'
import { useCallback, useState } from 'react'

import { AppShell } from '@/shell/layout/app-shell'
import { useShellNavigate } from '@/shell/router'
import type { ShellSearchResult } from '@/shell/search/search-dialog'
import { SearchDialog } from '@/shell/search/search-dialog'

import { panels } from './panels'
import { spaces } from './spaces'

const pages = microApps.flatMap(({ name, title }) =>
  microAppPages.map((page) => ({
    href: `/${name}${page.path}`,
    label: `${title} ${page.title}`,
  })),
)

export function Layout() {
  const navigate = useShellNavigate()
  const [searchOpen, setSearchOpen] = useState(false)

  const search = useCallback(
    async (query: string): Promise<ShellSearchResult[]> =>
      pages
        .filter(({ label }) =>
          label.toLowerCase().includes(query.toLowerCase()),
        )
        .map(({ href, label }) => ({
          id: href,
          label,
          detail: href,
          icon: FileText,
          onSelect: () => navigate(href),
        })),
    [navigate],
  )

  return (
    <AppShell
      spaces={spaces}
      panels={panels}
      homeHref="/"
      logo={<span className="text-xs font-bold">QK</span>}
      logoLabel="micro-qk"
      onSearch={() => setSearchOpen(true)}
    >
      <Outlet />
      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        spaces={spaces}
        search={search}
        resultsLabel="Pages"
      />
    </AppShell>
  )
}
