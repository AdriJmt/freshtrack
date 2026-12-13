import {
  afterRenderEffect,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { NotificationService } from '../../../core/notifications/notification.service';
@Component({
  selector: 'app-toasts',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
})
export class ToastComponent {
  readonly notifications = inject(NotificationService);
  readonly titles = {
    pending: 'En cours',
    success: 'C’est fait',
    warning: 'À noter',
    error: 'Une erreur est survenue',
  };
  resume(id: number, event: Event): void {
    const toast = event.currentTarget as HTMLElement;
    if (!toast.matches(':hover, :focus-within')) this.notifications.resume(id);
  }
  private readonly layer = viewChild.required<ElementRef<HTMLElement>>('layer');
  private displayed = '';
  constructor() {
    afterRenderEffect(() => {
      const items = this.notifications.items();
      const layer = this.layer().nativeElement;
      // The top layer keeps feedback visible above native modal dialogs without taking focus.
      const displayed = items
        .map((item) => `${item.id}:${item.type}`)
        .join(',');
      if (!items.length) layer.hidePopover();
      else if (displayed !== this.displayed) {
        // Reorder only on actual notification changes, never during hover/focus pauses.
        layer.hidePopover();
        layer.showPopover();
      }
      this.displayed = displayed;
    });
  }
}
