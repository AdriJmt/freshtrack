import { Component, input } from '@angular/core';
@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
})
export class AlertComponent {
  readonly type = input<'info' | 'success' | 'warning' | 'error'>('info');
}
