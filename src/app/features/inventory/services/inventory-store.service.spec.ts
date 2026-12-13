import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { InventoryStore } from './inventory-store.service';
import { InventoryService } from '../../../core/services/inventory.service';
import { InventoryDto } from '../../../core/api/models';

describe('Chargement groupé de l’inventaire', () => {
  function setup() {
    const api = { getInventory: jasmine.createSpy().and.returnValue(of({
      storages: [{ id: 'fridge', name: 'Cuisine' }, { id: 'pantry', name: 'Placard' }],
      products: [{ id: 'p1', storageId: 'fridge', quantity: 3, expiryDate: '2000-01-01' },
        { id: 'p2', storageId: 'fridge', quantity: 2, expiryDate: '2099-01-01' }],
    })) };
    TestBed.configureTestingModule({ providers: [InventoryStore, { provide: InventoryService, useValue: api }] });
    return { store: TestBed.inject(InventoryStore), api };
  }
  it('charge tous les stockages et produits avec un seul appel API', async () => {
    const { store, api } = setup(); await store.load();
    expect(api.getInventory).toHaveBeenCalledTimes(1);
    expect(store.summaries().get('fridge')).toEqual(jasmine.objectContaining({ quantity: 5, references: 2, urgent: 1 }));
    expect(store.summaries().get('pantry')?.quantity).toBe(0);
    expect(store.storageNames().get('fridge')).toBe('Cuisine');
  });
  it('mutualise deux demandes simultanées', async () => {
    const { store, api } = setup(); const response = new Subject<InventoryDto>(); api.getInventory.and.returnValue(response);
    const first = store.load(), second = store.load(); expect(first).toBe(second);
    response.next({ storages: [], products: [] }); response.complete(); await first;
    expect(api.getInventory).toHaveBeenCalledTimes(1); expect(store.loading()).toBeFalse();
  });
  it('réutilise le cache entre pages et permet un rafraîchissement explicite', async () => {
    const { store, api } = setup(); await store.load(); await store.load();
    expect(api.getInventory).toHaveBeenCalledTimes(1); await store.load(true); expect(api.getInventory).toHaveBeenCalledTimes(2);
  });
  it('conserve un état d’erreur puis permet de réessayer sans appels par stockage', async () => {
    const { store, api } = setup(); api.getInventory.and.returnValue(throwError(() => new Error('offline')));
    await store.load(); expect(store.error()).toContain('Impossible'); expect(store.loading()).toBeFalse();
    api.getInventory.and.returnValue(of({ storages: [], products: [] })); await store.load(); expect(store.error()).toBe('');
  });
});
