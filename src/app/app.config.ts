import {
  ApplicationConfig,
  APP_INITIALIZER,
  provideZoneChangeDetection,
  isDevMode,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import {
  provideHttpClient,
  withFetch,
  withInterceptorsFromDi,
  HTTP_INTERCEPTORS,
} from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';

import { TokenInterceptor } from './core/interceptors/token-interceptor';
import { ErrorInterceptor } from './core/interceptors/error-interceptor';

// i18n
import { provideTransloco, translocoConfig } from '@jsverse/transloco';
import { TranslocoHttpLoader } from './transloco-loader';
import { LanguageService } from './core/i18n/language.service';

export function initLang(lang: LanguageService) {
  return () => lang.init();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    provideHttpClient(withFetch(), withInterceptorsFromDi()),
    importProvidersFrom(HttpClientModule),

    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },

    provideTransloco({
      config: translocoConfig({
        // ✅ what you asked: English, Spanish, French
        availableLangs: ['en', 'es', 'fr'],
        defaultLang: 'en',
        fallbackLang: 'en',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
        missingHandler: { useFallbackTranslation: true, allowEmpty: false },
      }),
      loader: TranslocoHttpLoader, // ✅ make sure loader is wired
    }),

    {
      provide: APP_INITIALIZER,
      useFactory: initLang,
      deps: [LanguageService],
      multi: true,
    },
  ],
};
