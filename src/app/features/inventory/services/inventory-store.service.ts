import { remainingQuantity } from '../utils/product-quantity';
import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ProductDto, StorageDto } from '../../../core/api/models';
import { InventoryService } from '../../../core/services/inventory.service';
import { StorageSummary } from '../types/storage-summary';
import { expiryInfo } from '../utils/product-expiry';

/** One inventory snapshot feeds pages, counts and storage previews. */
@Injectable()
export class InventoryStore {
  private readonly api = inject(InventoryService);
  readonly storages = signal<StorageDto[]>([]);
  readonly products = signal<ProductDto[]>([]);
  readonly activeProducts = computed(() =>
    this.products().filter((product) => remainingQuantity(product) > 0),
  );
  readonly loading = signal(false);
  readonly error = signal('');
  private pending?: Promise<void>;
  private loadedAt = 0;

  readonly storageNames = computed(
    () =>
      new Map(
        this.storages().map((storage) => [
          storage.id,
          storage.name ?? 'Sans nom',
        ]),
      ),
  );
  readonly summaries = computed(() => {
    const result = new Map<string, StorageSummary>();
    for (const storage of this.storages()) {
      if (storage.id)
        result.set(storage.id, {
          references: 0,
          quantity: 0,
          urgent: 0,
          preview: [],
        });
    }
    // Group once instead of scanning the complete product list again for every storage.
    for (const product of this.activeProducts()) {
      const summary = result.get(product.storageId ?? '');
      if (!summary) continue;
      summary.references++;
      summary.quantity += remainingQuantity(product);
      if (['expired', 'soon'].includes(expiryInfo(product.expiryDate).status))
        summary.urgent++;
      if (summary.preview.length < 3) summary.preview.push(product);
    }
    return result;
  });

  load(force = false): Promise<void> {
    if (!force && !this.error() && Date.now() - this.loadedAt < 30000)
      return Promise.resolve();
    return (this.pending ??= this.fetch().finally(
      () => (this.pending = undefined),
    ));
  }

  private async fetch(): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      const inventory = await firstValueFrom(this.api.getInventory());
      // One response contains both collections, regardless of the number of storages.
      this.storages.set(inventory.storages ?? []);
      this.products.set(inventory.products ?? []);
      this.loadedAt = Date.now();
    } catch {
      this.error.set(
        'Impossible de charger votre inventaire. Vérifiez votre connexion puis réessayez.',
      );
    } finally {
      this.loading.set(false);
    }
  }
}
