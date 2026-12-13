import { AlertComponent } from '../../../../shared/ui/alert/alert.component';
import { Component, computed, input, output, signal } from '@angular/core';
import {
  ProductDto,
  StorageDto,
  StorageDeletionDto,
} from '../../../../core/api/models';
import { ModalComponent } from '../../../../shared/ui/modal/modal.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';

@Component({
  selector: 'app-storage-delete-modal',
  imports: [AlertComponent, ModalComponent, SelectComponent],
  templateUrl: './storage-delete-modal.component.html',
  styleUrl: './storage-delete-modal.component.scss',
})
export class StorageDeleteModalComponent {
  readonly storage = input.required<StorageDto>();
  readonly storages = input<StorageDto[]>([]);
  readonly products = input<ProductDto[]>([]);
  readonly deleting = input(false);
  readonly errorMessage = input('');
  readonly confirm = output<StorageDeletionDto>();
  readonly cancel = output<void>();
  readonly mode = signal<StorageDeletionDto['mode']>(undefined);
  readonly destination = signal('');
  // Include consumed products: the API moves every reference linked to the storage.
  readonly contents = computed(() =>
    this.products().filter((p) => p.storageId === this.storage().id),
  );
  readonly destinations = computed(() =>
    this.storages()
      .filter((s) => s.id && s.id !== this.storage().id)
      .map((s) => ({ value: s.id!, label: s.name ?? 'Stockage' })),
  );
  readonly valid = computed(
    () =>
      !this.deleting() &&
      (!this.contents().length ||
        this.mode() === 'DELETE_PRODUCTS' ||
        (this.mode() === 'MOVE_PRODUCTS' &&
          this.destinations().some((s) => s.value === this.destination()))),
  );

  submit(): void {
    if (!this.valid()) return;
    const mode = this.contents().length ? this.mode()! : 'DELETE_PRODUCTS';
    this.confirm.emit({
      mode,
      productDestinations:
        mode === 'MOVE_PRODUCTS'
          ? Object.fromEntries(
              this.contents().map((p) => [p.id!, this.destination()]),
            )
          : {},
    });
  }
}
