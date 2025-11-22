import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest, // inject is not exported from @angular/common/http
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthStore } from '../services/auth.store';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  private readonly store = inject(AuthStore);

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const token = this.store.token();

    // Only attach for API calls (optional but tidy)
    const isApi =
      req.url.startsWith('/api') ||
      req.url.startsWith('http://localhost:3000') ||
      req.url.includes('/api/');
    if (token && isApi) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
    }

    return next.handle(req);
  }
}
