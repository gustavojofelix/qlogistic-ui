import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslocoLoader, Translation } from '@jsverse/transloco';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);
  getTranslation(lang: string) {
    // If your app is deployed under a sub-path, change to `./assets/...`
    return this.http.get<Translation>(`/assets/i18n/${lang}.json`);
  }
}
