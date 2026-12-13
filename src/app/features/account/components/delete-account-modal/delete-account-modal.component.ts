import { AlertComponent } from '../../../../shared/ui/alert/alert.component';
import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { PasswordFieldComponent } from '../../../../shared/ui/password-field/password-field.component';
@Component({
  selector: 'app-delete-account-modal',
  imports: [
    AlertComponent,
    FormsModule,
    ModalComponent,
    PasswordFieldComponent,
  ],
  templateUrl: './delete-account-modal.component.html',
  styleUrl: './delete-account-modal.component.scss',
})
export class DeleteAccountModalComponent {
  readonly busy = input(false);
  readonly error = input('');
  readonly cancel = output<void>();
  readonly confirm = output<string>();
  password = '';
  acknowledged = false;
  submit(): void {
    if (!this.busy() && this.password && this.acknowledged)
      this.confirm.emit(this.password);
  }
}
