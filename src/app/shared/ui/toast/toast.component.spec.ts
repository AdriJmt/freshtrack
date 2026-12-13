import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast.component';
import { ModalComponent } from '../modal/modal.component';
import { NotificationService } from '../../../core/notifications/notification.service';

@Component({
  imports: [ToastComponent, ModalComponent],
  template: '<app-modal title="Préférences" /><app-toasts />',
})
class NotificationTestHost {}

describe('Affichage global des toasts', () => {
  it('affiche les notifications au-dessus des modales sans voler le focus', async () => {
    TestBed.configureTestingModule({ imports: [NotificationTestHost] });
    const fixture = TestBed.createComponent(NotificationTestHost);
    fixture.detectChanges();
    const focused = document.activeElement;
    const notifications = TestBed.inject(NotificationService);
    const id = notifications.show('pending', 'Enregistrement…');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(
      fixture.nativeElement.querySelector('[popover]').matches(':popover-open'),
    ).toBeTrue();
    expect(
      fixture.nativeElement.querySelector('[role="status"]').textContent,
    ).toContain('Enregistrement');
    expect(document.activeElement).toBe(focused);
    notifications.update(id, 'error', 'Connexion interrompue');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(
      fixture.nativeElement.querySelector('[role="alert"]').textContent,
    ).toContain('Connexion interrompue');
    expect(document.activeElement).toBe(focused);
    fixture.nativeElement.querySelector('app-toasts button').click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(notifications.items()).toEqual([]);
    expect(
      fixture.nativeElement.querySelector('[popover]').matches(':popover-open'),
    ).toBeFalse();
    fixture.destroy();
  });
});
