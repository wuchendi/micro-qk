import { Component, signal } from '@angular/core'

@Component({
  selector: 'app-home',
  template: `
    <h1>{{ title() }} app is running!</h1>
    <button type="button" (click)="count.update((n) => n + 1)">count is {{ count() }}</button>
  `,
})
export class Home {
  protected readonly title = signal('qiankun-angular')
  protected readonly count = signal(0)
}
