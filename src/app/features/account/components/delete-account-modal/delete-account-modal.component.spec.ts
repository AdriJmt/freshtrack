import { TestBed } from '@angular/core/testing';
import { DeleteAccountModalComponent } from './delete-account-modal.component';
describe('Confirmation de suppression du compte', () => {
  it('exige le mot de passe et la confirmation explicite avant de transmettre la demande', () => {
    TestBed.configureTestingModule({ imports: [DeleteAccountModalComponent] });
    const fixture = TestBed.createComponent(DeleteAccountModalComponent); fixture.detectChanges();
    const form = fixture.componentInstance, confirm = jasmine.createSpy('confirm'); form.confirm.subscribe(confirm);
    form.password = 'current-password'; form.submit(); expect(confirm).not.toHaveBeenCalled();
    form.acknowledged = true; form.submit(); expect(confirm).toHaveBeenCalledOnceWith('current-password');
    fixture.componentRef.setInput('busy', true); form.submit(); expect(confirm).toHaveBeenCalledTimes(1); fixture.destroy();
  });
});
