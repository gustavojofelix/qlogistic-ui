import { Injectable, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco'; // ✅ new scope
import { DateAdapter } from '@angular/material/core'; // optional

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private transloco = inject(TranslocoService);
  private dateAdapter = inject(DateAdapter<any>, { optional: true });

  init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const lang = saved || 'en';
    this.setLang(lang, false);
  }
  setLang(lang: string, persist = true) {
    this.transloco.setActiveLang(lang);
    this.dateAdapter?.setLocale(lang);
    if (persist) localStorage.setItem(STORAGE_KEY, lang);
  }
  get active() {
    return this.transloco.getActiveLang();
  }

  // robust getter (Transloco can return array of strings or objects)
  get langs(): string[] {
    const langs = this.transloco.getAvailableLangs();
    return (Array.isArray(langs) ? langs : []).map((l: any) =>
      typeof l === 'string' ? l : l.id
    );
  }
}
