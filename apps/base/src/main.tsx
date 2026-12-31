import '@cdlab/micro-ui/globals.css'

import { TooltipProvider } from '@cdlab/micro-ui/components/tooltip'
import { RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { router } from './router'

createRoot(document.getElementById('base-root')!).render(
  <StrictMode>
    <TooltipProvider>
      <RouterProvider router={router} />
    </TooltipProvider>
  </StrictMode>,
)
