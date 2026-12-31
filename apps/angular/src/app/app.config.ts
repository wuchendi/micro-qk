import { APP_BASE_HREF, LocationStrategy } from '@angular/common'
import type { ApplicationConfig } from '@angular/core'
import { provideBrowserGlobalErrorListeners } from '@angular/core'
import { provideRouter } from '@angular/router'

import { routes } from './app.routes'
import { BASE, MicroLocationStrategy } from './micro-location-strategy'

// Zoneless is the default since Angular 21, so neither app has to ship zone.js any more.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: APP_BASE_HREF, useValue: BASE },
    { provide: LocationStrategy, useClass: MicroLocationStrategy },
  ],
}
