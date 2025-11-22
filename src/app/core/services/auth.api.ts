// src/app/core/services/auth.api.service.ts (example)
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import {
  LoginRequest,
  LoginResponse,
  UserDto,
  TenantDto,
} from '@qlogistics/shared/models';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClient);
  login(body: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/auth/login', body);
  }
  me(): Observable<UserDto> {
    return this.http.get<UserDto>('/api/auth/me');
  }
  tenant(): Observable<TenantDto> {
    return this.http.get<TenantDto>('/api/auth/tenant');
  }
}
