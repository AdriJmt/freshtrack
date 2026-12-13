import { TestBed } from '@angular/core/testing';
import { StorageFormModalComponent } from './storage-form-modal.component';
describe('Formulaire unique de stockage', () => {
  it('crée un placard ou un réfrigérateur depuis le même formulaire et reprend le type en édition', () => {
    TestBed.configureTestingModule({ imports: [StorageFormModalComponent] });
    const fixture = TestBed.createComponent(StorageFormModalComponent); fixture.detectChanges();
    const form = fixture.componentInstance, save = jasmine.createSpy('save'); form.save.subscribe(save);
    form.name.set(' Réserves '); form.type.set('CUPBOARD'); form.submit();
    expect(save).toHaveBeenCalledWith({ name: 'Réserves', type: 'CUPBOARD' });
    fixture.componentRef.setInput('storage', { id: 'fridge', name: 'Cuisine', type: 'FRIDGE' }); fixture.detectChanges();
    expect(form.name()).toBe('Cuisine'); expect(form.type()).toBe('FRIDGE');
    fixture.componentRef.setInput('saving', true); form.submit(); expect(save).toHaveBeenCalledTimes(1); fixture.destroy();
  });
});
