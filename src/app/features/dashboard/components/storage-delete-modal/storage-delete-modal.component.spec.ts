import { TestBed } from '@angular/core/testing';
import { StorageDeleteModalComponent } from './storage-delete-modal.component';

describe('Suppression d’un stockage', () => {
  function setup() {
    TestBed.configureTestingModule({ imports: [StorageDeleteModalComponent] });
    const fixture = TestBed.createComponent(StorageDeleteModalComponent);
    fixture.componentRef.setInput('storage', { id: 'source', name: 'Cuisine' });
    fixture.componentRef.setInput('storages', [
      { id: 'source' },
      { id: 'destination', name: 'Réserves' },
    ]);
    fixture.componentRef.setInput('products', [
      { id: 'fresh', storageId: 'source' },
      { id: 'consumed', storageId: 'source', consumedAt: '2026-11-01' },
      { id: 'other', storageId: 'destination' },
    ]);
    fixture.detectChanges();
    const confirm = jasmine.createSpy('confirm');
    fixture.componentInstance.confirm.subscribe(confirm);
    return { fixture, modal: fixture.componentInstance, confirm };
  }

  it('exige un choix explicite puis transmet toutes les destinations, y compris les produits consommés', () => {
    const { fixture, modal, confirm } = setup();
    modal.submit();
    expect(confirm).not.toHaveBeenCalled();
    expect(modal.destinations().map((s) => s.value)).toEqual(['destination']);
    modal.mode.set('MOVE_PRODUCTS');
    modal.submit();
    expect(confirm).not.toHaveBeenCalled();
    modal.destination.set('source');
    modal.submit();
    expect(confirm).not.toHaveBeenCalled();
    modal.destination.set('destination');
    modal.submit();
    expect(confirm).toHaveBeenCalledOnceWith({
      mode: 'MOVE_PRODUCTS',
      productDestinations: { fresh: 'destination', consumed: 'destination' },
    });
    fixture.destroy();
  });

  it('autorise la suppression des produits sans destination et bloque les doubles soumissions', () => {
    const { fixture, modal, confirm } = setup();
    fixture.componentRef.setInput('storages', [{ id: 'source' }]);
    fixture.detectChanges();
    modal.mode.set('MOVE_PRODUCTS');
    expect(modal.valid()).toBeFalse();
    modal.mode.set('DELETE_PRODUCTS');
    modal.submit();
    expect(confirm).toHaveBeenCalledOnceWith({
      mode: 'DELETE_PRODUCTS',
      productDestinations: {},
    });
    fixture.componentRef.setInput('deleting', true);
    modal.submit();
    expect(confirm).toHaveBeenCalledTimes(1);
    fixture.destroy();
  });

  it('supprime un stockage vide sans imposer une destination', () => {
    const { fixture, modal, confirm } = setup();
    fixture.componentRef.setInput('products', []);
    fixture.detectChanges();
    modal.submit();
    expect(confirm).toHaveBeenCalledOnceWith({
      mode: 'DELETE_PRODUCTS',
      productDestinations: {},
    });
    fixture.destroy();
  });
});
