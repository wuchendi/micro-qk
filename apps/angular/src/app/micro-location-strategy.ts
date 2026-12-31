import type { LocationChangeListener } from '@angular/common'
import { PathLocationStrategy } from '@angular/common'
import { Injectable } from '@angular/core'

export const BASE = window.__POWERED_BY_QIANKUN__
  ? '/angular'
  : import.meta.env.BASE_URL

/**
 * When the host navigates away, this app still sees the popstate before it is unmounted.
 * The router cannot match the foreign URL and restores its own, which cancels the host's
 * navigation, so URLs outside our prefix must never reach it.
 */
@Injectable()
export class MicroLocationStrategy extends PathLocationStrategy {
  override onPopState(fn: LocationChangeListener) {
    super.onPopState((event) => {
      if (`${window.location.pathname}/`.startsWith(BASE)) fn(event)
    })
  }
}
