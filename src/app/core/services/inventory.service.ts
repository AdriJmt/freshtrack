import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InventoryDto } from '../api/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private readonly http = inject(HttpClient);
  getInventory(): Observable<InventoryDto> {
    return this.http.get<InventoryDto>(`${environment.apiUrl}/inventory`, { withCredentials: true });
  }
}
