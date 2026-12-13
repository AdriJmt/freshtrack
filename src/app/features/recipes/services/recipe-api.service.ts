import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { MealSlot, RecipePreferences, RecipeState } from '../types/recipe';

/** The server owns saved choices; recommendations use the shared inventory snapshot. */
@Injectable({ providedIn: 'root' })
export class RecipeApiService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/recipes`;
  get(week: string): Promise<RecipeState> {
    return firstValueFrom(
      this.http.get<RecipeState>(this.url, {
        params: { week },
        withCredentials: true,
      }),
    );
  }
  async getWeek(week: string): Promise<MealSlot[]> {
    const response = await firstValueFrom(
      this.http.get<{ slots: MealSlot[] }>(`${this.url}/weeks/${week}`, {
        withCredentials: true,
      }),
    );
    return response.slots;
  }
  savePreferences(preferences: RecipePreferences): Promise<RecipePreferences> {
    return firstValueFrom(
      this.http.put<RecipePreferences>(`${this.url}/preferences`, preferences, {
        withCredentials: true,
      }),
    );
  }
  saveWeek(week: string, slots: MealSlot[]): Promise<void> {
    return firstValueFrom(
      this.http.put<void>(
        `${this.url}/weeks/${week}`,
        { slots },
        { withCredentials: true },
      ),
    );
  }
}
