import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NotificationService } from './notification.service';

describe('Notifications partagées', () => {
  it('garde le pending visible puis remplace la même toast par le succès', fakeAsync(() => {
    const notifications = TestBed.inject(NotificationService);
    let resolve!: (value: number) => void;
    const action = notifications.track(
      () => new Promise<number>((done) => (resolve = done)),
      { pending: 'En cours', success: 'Terminé', error: 'Échec' },
    );
    tick(20000);
    expect(notifications.items().length).toBe(1);
    expect(notifications.items()[0].type).toBe('pending');
    const id = notifications.items()[0].id;
    resolve(42);
    tick();
    expect(notifications.items()[0]).toEqual(
      jasmine.objectContaining({ id, type: 'success', message: 'Terminé' }),
    );
    tick(5000);
    expect(notifications.items()).toEqual([]);
    void action;
  }));
  it('affiche l’erreur sans absorber l’échec de l’opération', async () => {
    const notifications = TestBed.inject(NotificationService);
    const failure = new Error('offline');
    await expectAsync(
      notifications.track(
        async () => {
          throw failure;
        },
        { pending: 'En cours', success: 'Terminé', error: 'Échec' },
      ),
    ).toBeRejectedWith(failure);
    expect(notifications.items().length).toBe(1);
    expect(notifications.items()[0].type).toBe('error');
  });
  it('suspend la disparition pendant la lecture et permet de fermer un avertissement', fakeAsync(() => {
    const notifications = TestBed.inject(NotificationService);
    const id = notifications.show('warning', 'Stock insuffisant');
    notifications.pause(id);
    tick(15000);
    expect(notifications.items().length).toBe(1);
    notifications.resume(id);
    tick(9999);
    expect(notifications.items().length).toBe(1);
    notifications.dismiss(id);
    tick(1);
    expect(notifications.items()).toEqual([]);
  }));
  it('reprend le temps restant sans redémarrer le compte à rebours', fakeAsync(() => {
    const notifications = TestBed.inject(NotificationService);
    const id = notifications.show('success', 'Enregistré');
    tick(2000);
    notifications.pause(id);
    expect(notifications.items()[0].remaining).toBe(3000);
    tick(20000);
    expect(notifications.items().length).toBe(1);
    notifications.resume(id);
    tick(2999);
    expect(notifications.items().length).toBe(1);
    tick(1);
    expect(notifications.items()).toEqual([]);
  }));
  it('regroupe les messages identiques, compte les répétitions et renouvelle leur délai', fakeAsync(() => {
    const notifications = TestBed.inject(NotificationService);
    const first = notifications.show('warning', 'Stock insuffisant');
    tick(9000);
    notifications.show('warning', 'Stock insuffisant');
    expect(notifications.items().length).toBe(1);
    expect(notifications.items()[0].count).toBe(2);
    tick(1000);
    expect(notifications.items().length).toBe(1);
    notifications.pause(first);
    tick(15000);
    expect(notifications.items().length).toBe(1);
    notifications.resume(first);
    tick(9000);
    expect(notifications.items()).toEqual([]);
  }));
  it('garde les opérations concurrentes indépendantes puis regroupe leurs succès', fakeAsync(() => {
    const notifications = TestBed.inject(NotificationService);
    const first = notifications.show('pending', 'En cours');
    const second = notifications.show('pending', 'En cours');
    expect(notifications.items().length).toBe(1);
    expect(notifications.items()[0].count).toBe(2);
    notifications.update(first, 'success', 'Terminé');
    expect(notifications.items().map((item) => item.type)).toEqual([
      'success',
      'pending',
    ]);
    notifications.update(second, 'success', 'Terminé');
    expect(notifications.items().length).toBe(1);
    expect(notifications.items()[0].count).toBe(2);
    notifications.dismiss(notifications.items()[0].id);
    tick(10000);
    expect(notifications.items()).toEqual([]);
  }));
});
