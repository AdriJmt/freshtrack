import { TestBed } from '@angular/core/testing';
import { ConsumeProductModalComponent } from './consume-product-modal.component';
describe('Confirmation de consommation', () => {
  it('propose une quantité bornée aux réserves et n’émet rien pendant la sauvegarde', () => {
    TestBed.configureTestingModule({ imports: [ConsumeProductModalComponent] });
    const fixture = TestBed.createComponent(ConsumeProductModalComponent);
    fixture.componentRef.setInput('product', {
      name: 'Yaourt',
      quantity: 5,
      consumedQuantity: 2,
    });
    fixture.detectChanges();
    const form = fixture.componentInstance,
      emitted = jasmine.createSpy('consumed');
    form.confirm.subscribe(emitted);
    form.quantity = 4;
    form.submit();
    expect(emitted).not.toHaveBeenCalled();
    form.quantity = 2;
    form.submit();
    expect(emitted).toHaveBeenCalledOnceWith(2);
    fixture.componentRef.setInput('busy', true);
    form.submit();
    expect(emitted).toHaveBeenCalledTimes(1);
    fixture.destroy();
  });
});
